(()=>{var Ph=0,Zl=1,Lh=2;var zn=1,Nh=2,Cs=3,Tn=0,Je=1,ti=2,Hn=0,Is=1,mr=2,Jl=3,Kl=4,Dh=5;var Gn=100,Uh=101,Fh=102,Oh=103,kh=104,Bh=200,zh=201,Hh=202,Gh=203,jl=204,Ql=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,$h=211,Zh=212,Jh=213,Kh=214,xa=0,ya=1,_a=2,ps=3,va=4,ba=5,Ma=6,Sa=7,Xa=0,jh=1,Qh=2,Wi=0,tc=1,ec=2,ic=3,gr=4,nc=5,sc=6,rc=7;var ac=300,hn=301,En=302,xr=303,yr=304,Bi=1e3,Oi=1001,wa=1002,fe=1003,qa=1004;var oc=1005;var $e=1006,tu=1007;var Vn=1008;var ei=1009,lc=1010,cc=1011,Ps=1012,Ya=1013,Li=1014,ii=1015,hi=1016,$a=1017,Za=1018,Wn=1020,hc=35902,uc=35899,dc=1021,fc=1022,Ni=1023,zi=1026,Xi=1027,pc=1028,Ja=1029,An=1030,Ka=1031;var ja=1033,_r=33776,vr=33777,br=33778,Mr=33779,Qa=35840,to=35841,eo=35842,io=35843,no=36196,so=37492,ro=37496,ao=37488,oo=37489,Sr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,yo=37816,_o=37817,vo=37818,bo=37819,Mo=37820,So=37821,wo=36492,To=36494,Eo=36495,Ao=36283,Ro=36284,wr=36285,Co=36286;var Ys=2300,Ta=2301,ma=2302,kl=2303,Bl=2400,zl=2401,Hl=2402;var eu=3200;var Tr=0,iu=1,un="",Ie="srgb",$s="srgb-linear",Zs="linear",Qt="srgb";var ga=7680;var nu=519,su=512,ru=513,au=514,mc=515,ou=516,lu=517,gc=518,xc=519,yc=35044;var _c="300 es",yi=2e3,ms=2001;function fd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var pd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pd.Float16Array=Float16Array);function md(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cu(){let s=Js("canvas");return s.style.display="block",s}var jc={},gs=null;function Ks(...s){let t="THREE."+s.shift();gs?gs("log",t,...s):console.log(t,...s)}function hu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=hu(s);let t="THREE."+s.shift();if(gs)gs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Rt(...s){s=hu(s);let t="THREE."+s.shift();if(gs)gs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ki(...s){let t=s.join(" ");t in jc||(jc[t]=!0,Dt(...s))}function uu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var du={[xa]:xa,[_a]:Ma,[va]:va,[ps]:ba,[ya]:ya,[Ma]:_a,[Sa]:Sa,[ba]:ps},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,js=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function gd(s,t){return(s%t+t)%t}function pl(s,t,e){return(1-e)*s+e*t}function Io(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Po(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Po(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Po(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let x=1-o;if(g<.9995){let T=Math.acos(g),R=Math.sin(T);x=Math.sin(x*T)/R,o=Math.sin(o*T)/R,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o;let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new L,Qc=new Gi,Ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=n[0],g=n[3],x=n[6],T=n[1],R=n[4],v=n[7],b=n[2],_=n[5],m=n[8];return r[0]=a*y+o*T+l*b,r[3]=a*g+o*R+l*_,r[6]=a*x+o*v+l*m,r[1]=c*y+h*T+u*b,r[4]=c*g+h*R+u*_,r[7]=c*x+h*v+u*m,r[2]=d*y+f*T+p*b,r[5]=d*g+f*R+p*_,r[8]=d*x+f*v+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(n*c-h*i)*y,t[2]=(o*i-n*a)*y,t[3]=d*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Ft,th=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let s={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(n.r=fs(n.r),n.g=fs(n.g),n.b=fs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?Zs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[$s]:{primaries:t,whitePoint:i,transfer:Zs,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:Qt,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}var Yt=xd();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Jn,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jn===void 0&&(Jn=Js("canvas")),Jn.width=t.width,Jn.height=t.height;let n=Jn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Jn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=an(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yd=0,xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(xl(n[a].image)):r.push(xl(n[a]))}else r=xl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var _d=0,yl=new L,Ze=class s extends Hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Oi,n=Oi,r=$e,a=Vn,o=Ni,l=ei,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Xn(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=ac;Ze.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(f+1)/2,b=(x+1)/2,_=(h+d)/4,m=(u+y)/4,w=(p+g)/4;return R>v&&R>b?R<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(R),n=_/i,r=m/i):v>b?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=_/n,r=w/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=m/r,n=w/r),this.set(i,n,r,e),this}let T=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(u-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new xs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Aa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qs=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,g)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Kn.setFromMatrixColumn(t,0).length(),r=1/Kn.setFromMatrixColumn(t,1).length(),a=1/Kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,bd)}lookAt(t,e,i){let n=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),pn.crossVectors(i,si),pn.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),pn.crossVectors(i,si)),pn.normalize(),Br.crossVectors(si,pn),n[0]=pn.x,n[4]=Br.x,n[8]=si.x,n[1]=pn.y,n[5]=Br.y,n[9]=si.y,n[2]=pn.z,n[6]=Br.z,n[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],x=i[14],T=i[3],R=i[7],v=i[11],b=i[15],_=n[0],m=n[4],w=n[8],I=n[12],A=n[1],D=n[5],U=n[9],P=n[13],O=n[2],H=n[6],q=n[10],G=n[14],K=n[3],W=n[7],j=n[11],yt=n[15];return r[0]=a*_+o*A+l*O+c*K,r[4]=a*m+o*D+l*H+c*W,r[8]=a*w+o*U+l*q+c*j,r[12]=a*I+o*P+l*G+c*yt,r[1]=h*_+u*A+d*O+f*K,r[5]=h*m+u*D+d*H+f*W,r[9]=h*w+u*U+d*q+f*j,r[13]=h*I+u*P+d*G+f*yt,r[2]=p*_+y*A+g*O+x*K,r[6]=p*m+y*D+g*H+x*W,r[10]=p*w+y*U+g*q+x*j,r[14]=p*I+y*P+g*G+x*yt,r[3]=T*_+R*A+v*O+b*K,r[7]=T*m+R*D+v*H+b*W,r[11]=T*w+R*U+v*q+b*j,r[15]=T*I+R*P+v*G+b*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],g=t[11],x=t[15],T=l*f-c*d,R=o*f-c*u,v=o*d-l*u,b=a*f-c*h,_=a*d-l*h,m=a*u-o*h;return e*(y*T-g*R+x*v)-i*(p*T-g*b+x*_)+n*(p*R-y*b+x*m)-r*(p*v-y*_+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],g=t[14],x=t[15],T=e*o-i*a,R=e*l-n*a,v=e*c-r*a,b=i*l-n*o,_=i*c-r*o,m=n*c-r*l,w=h*y-u*p,I=h*g-d*p,A=h*x-f*p,D=u*g-d*y,U=u*x-f*y,P=d*x-f*g,O=T*P-R*U+v*D+b*A-_*I+m*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*P-l*U+c*D)*H,t[1]=(n*U-i*P-r*D)*H,t[2]=(y*m-g*_+x*b)*H,t[3]=(d*_-u*m-f*b)*H,t[4]=(l*A-a*P-c*I)*H,t[5]=(e*P-n*A+r*I)*H,t[6]=(g*v-p*m-x*R)*H,t[7]=(h*m-d*v+f*R)*H,t[8]=(a*U-o*A+c*w)*H,t[9]=(i*A-e*U-r*w)*H,t[10]=(p*_-y*v+x*T)*H,t[11]=(u*v-h*_-f*T)*H,t[12]=(o*I-a*D-l*w)*H,t[13]=(e*D-i*I+n*w)*H,t[14]=(y*R-p*b-g*T)*H,t[15]=(h*b-u*R+d*T)*H,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,x=o*u,T=l*c,R=l*h,v=l*u,b=i.x,_=i.y,m=i.z;return n[0]=(1-(y+x))*b,n[1]=(f+v)*b,n[2]=(p-R)*b,n[3]=0,n[4]=(f-v)*_,n[5]=(1-(d+x))*_,n[6]=(g+T)*_,n[7]=0,n[8]=(p+R)*m,n[9]=(g-T)*m,n[10]=(1-(d+y))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Kn.set(n[0],n[1],n[2]).length(),o=Kn.set(n[4],n[5],n[6]).length(),l=Kn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=yi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===yi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ms)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=yi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===yi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ms)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Kn=new L,Ai=new te,vd=new L(0,0,0),bd=new L(1,1,1),pn=new L,Br=new L,si=new L,ih=new te,nh=new Gi,Vi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Md=0,sh=new L,jn=new Gi,tn=new te,zr=new L,zs=new L,Sd=new L,wd=new Gi,rh=new L(1,0,0),ah=new L(0,1,0),oh=new L(0,0,1),lh={type:"added"},Td={type:"removed"},Qn={type:"childadded",child:null},_l={type:"childremoved",child:null},vl=!0,bl=!0,Le=class s extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Vi,i=new Gi,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new Ft}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.multiply(jn),this}rotateOnWorldAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.premultiply(jn),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zr.copy(t):zr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(zs,zr,this.up):tn.lookAt(zr,zs,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(tn),this.quaternion.premultiply(jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};Le.DEFAULT_UP=new L(0,1,0);var Jt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function Ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=gd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ml(a,r,t+1/3),this.g=Ml(a,r,t),this.b=Ml(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=mu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Yt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,n=Ve.g,r=Ve.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ie){Yt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,n=Ve.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ln),Ri.s===0&&(Ri.h=Ln.h),Ln.s===0&&(Ln.h=Ri.h);let i=pl(Ri.h,Ln.h,e),n=pl(Ri.s,Ln.s,e),r=pl(Ri.l,Ln.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Ct;Ct.NAMES=mu;var tr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var On=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new L,en=new L,Sl=new L,nn=new L,ts=new L,es=new L,ch=new L,wl=new L,Tl=new L,El=new L,Al=new ee,Rl=new ee,Cl=new ee,vs=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ci.subVectors(t,e),n.cross(Ci);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ci.subVectors(n,e),en.subVectors(i,e),Sl.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(en),l=Ci.dot(Sl),c=en.dot(en),h=en.dot(Sl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,i,n){return Ci.subVectors(i,e),en.subVectors(t,e),Ci.cross(en).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Ci.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ts.subVectors(n,i),es.subVectors(r,i),wl.subVectors(t,i);let l=ts.dot(wl),c=es.dot(wl);if(l<=0&&c<=0)return e.copy(i);Tl.subVectors(t,n);let h=ts.dot(Tl),u=es.dot(Tl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ts,a);El.subVectors(t,r);let f=ts.dot(El),p=es.dot(El);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(es,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return ch.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(ch,o);let x=1/(g+y+d);return a=y*x,o=d*x,e.copy(i).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hs),Gr.subVectors(this.max,Hs),is.subVectors(t.a,Hs),ns.subVectors(t.b,Hs),ss.subVectors(t.c,Hs),!Il(Ad,is,ns,ss,Gr)))return!1;mn.subVectors(ns,is),gn.subVectors(ss,ns),Nn.subVectors(is,ss);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-Nn.z,Nn.y,mn.z,0,-mn.x,gn.z,0,-gn.x,Nn.z,0,-Nn.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-Nn.y,Nn.x,0];return Il(e,is,ns,ss,Gr)?(Vr.crossVectors(mn,gn),e=[Vr.x,Vr.y,Vr.z],Il(e,is,ns,ss,Gr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],Ii=new L,Hr=new yn,is=new L,ns=new L,ss=new L,mn=new L,gn=new L,Nn=new L,Hs=new L,Gr=new L,Vr=new L,Dn=new L,Ad=[1,0,0,0,1,0,0,0,1];function Il(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Dn.fromArray(s,r);let o=n.x*Math.abs(Dn.x)+n.y*Math.abs(Dn.y)+n.z*Math.abs(Dn.z),l=t.dot(Dn),c=e.dot(Dn),h=i.dot(Dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Me=new L,Wr=new Ut,Rd=0,Pe=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Po(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var bs=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ms=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cd=new yn,Gs=new L,Pl=new L,kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Gs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Pl)),this.expandByPoint(Gs.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Id=0,xi=new te,Ll=new Le,rs=new L,ri=new yn,Vs=new yn,Ui=new L,Xr=new L,qr=new L,Se=class s extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?Ms:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,ri.min),qr.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(ri.min,Vs.min),qr.addVectors(ri.max,Vs.max),ri.expandByPoint(Xr),ri.expandByPoint(qr)):(ri.expandByPoint(Vs.min),ri.expandByPoint(Vs.max))}ri.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ui.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(t,c),Ui.add(rs)),n=Math.max(n,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new Ut,p=new Ut,y=new Ut,g=new L,x=new L;function T(I,A,D){c[I]=c[A]=c[D]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[I].add(g),o[A].add(g),o[D].add(g),l[I].add(x),l[A].add(x),l[D].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,A=R.length;I<A;++I){let D=R[I],U=D.start,P=D.count;for(let O=U,H=Math.min(t.count,U+P);O<H;O+=3)T(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new L,b=new L,_=new L,m=new L;function w(I){_.fromBufferAttribute(n,I),m.copy(_);let A=o[I];v.copy(A),v.sub(_.multiplyScalar(_.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),b.crossVectors(m,A);let U=b.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,U)}for(let I=0,A=i.count;I<A;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Pe(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},er=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ye=new L,Ss=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Po(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ks("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ks("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.data.array)}},Nl=new L,Pd=new L,Ld=new Ft,ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Nl.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ld.getNormalMatrix(t),n=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nd=0,Pi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Is,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},as,Ws=new L,os=new L,ls=new L,cs=new Ut,Xs=new Ut,gu=new te,Yr=new L,qs=new L,$r=new L,uh=new Ut,Dl=new Ut,dh=new Ut,ir=class extends Le{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new er(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Ss(i,3,0,!1)),as.setAttribute("uv",new Ss(i,2,3,!1))}this.geometry=as,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Zr(Yr.set(-.5,-.5,0),ls,a,os,n,r),Zr(qs.set(.5,-.5,0),ls,a,os,n,r),Zr($r.set(.5,.5,0),ls,a,os,n,r),uh.set(0,0),Dl.set(1,0),dh.set(1,1);let o=t.ray.intersectTriangle(Yr,qs,$r,!1,Ws);if(o===null&&(Zr(qs.set(-.5,.5,0),ls,a,os,n,r),Dl.set(0,1),o=t.ray.intersectTriangle(Yr,$r,qs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:vs.getInterpolation(Ws,Yr,qs,$r,uh,Dl,dh,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Zr(s,t,e,i,n,r){cs.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Xs.x=r*cs.x-n*cs.y,Xs.y=n*cs.x+r*cs.y):Xs.copy(cs),s.copy(t),s.x+=Xs.x,s.y+=Xs.y,s.applyMatrix4(gu)}var rn=new L,Ul=new L,Jr=new L,Kr=new L,Ts=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ul.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),o=Kr.dot(this.direction),l=-Kr.dot(Jr),c=Kr.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ul).addScaledVector(Jr,d),f}intersectSphere(t,e){if(t.radius<0)return null;rn.subVectors(t.center,this.origin);let i=rn.dot(this.direction),n=rn.dot(rn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=i.x-a.x,T=i.y-a.y,R=i.z-a.z,v=Math.abs(l),b=Math.abs(c),_=Math.abs(h),m,w,I,A,D,U,P,O,H,q,G,K;if(v>=b&&v>=_?(I=l,U=u,H=p,K=x,l>=0?(m=c,w=h,A=d,D=f,P=y,O=g,q=T,G=R):(m=h,w=c,A=f,D=d,P=g,O=y,q=R,G=T)):b>=_?(I=c,U=d,H=y,K=T,c>=0?(m=h,w=l,A=f,D=u,P=g,O=p,q=R,G=x):(m=l,w=h,A=u,D=f,P=p,O=g,q=x,G=R)):(I=h,U=f,H=g,K=R,h>=0?(m=l,w=c,A=u,D=d,P=p,O=y,q=x,G=T):(m=c,w=l,A=d,D=u,P=y,O=p,q=T,G=x)),I===0)return null;let W=m/I,j=w/I,yt=1/I,_t=A-W*U,Wt=D-j*U,Z=P-W*H,pt=O-j*H,bt=q-W*K,At=G-j*K,mt=bt*pt-At*Z,kt=_t*At-Wt*bt,ve=Z*Wt-pt*_t;if(n){if(mt<0||kt<0||ve<0)return null}else if((mt<0||kt<0||ve<0)&&(mt>0||kt>0||ve>0))return null;let It=mt+kt+ve;if(It===0)return null;let ie=yt*(mt*U+kt*H+ve*K);return(It>0?ie<0:ie>0)?null:this.at(ie/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fh=new te,Un=new Ts,jr=new kn,ph=new L,Qr=new L,ta=new L,ea=new L,mh=new L,gh=new L,xh=new L,ia=new Ut,na=new Ut,sa=new Ut,Fl=new ee,ra=new ee,yh=new L,aa=new L,xt=class extends Le{constructor(t=new Se,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ra.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Fl.fromBufferAttribute(a[c],e),o?ra.addScaledVector(Fl,u):ra.addScaledVector(Fl.sub(i),u))}i.add(ra)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(jr.containsPoint(Un.origin)===!1&&(Un.intersectSphere(jr,ph)===null||Un.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(fh.copy(r).invert(),Un.copy(t.ray).applyMatrix4(fh),!(i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],T=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,b=R;v<b;v+=3){let _=o.getX(v),m=o.getX(v+1),w=o.getX(v+2);n=oa(this,x,t,i,c,h,u,_,m,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let T=o.getX(g),R=o.getX(g+1),v=o.getX(g+2);n=oa(this,a,t,i,c,h,u,T,R,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],T=Math.max(g.start,f.start),R=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,b=R;v<b;v+=3){let _=v,m=v+1,w=v+2;n=oa(this,x,t,i,c,h,u,_,m,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let T=g,R=g+1,v=g+2;n=oa(this,a,t,i,c,h,u,T,R,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Dd(s,t,e,i,n,r,a,o){let l;if(t.side===Je?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Tn,o),l===null)return null;aa.copy(o),aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:s}}function oa(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Qr),s.getVertexAttribute("position",l,ta),s.getVertexAttribute("position",c,ea);let h=Dd(s,t,e,i,Qr,ta,ea,yh);if(h){let u=new L;vs.getBarycoord(yh,Qr,ta,ea,u),n&&(s.getVertexAttribute("uv",o,ia),s.getVertexAttribute("uv",l,na),s.getVertexAttribute("uv",c,sa),h.uv=new Ut().addScaledVector(ia,u.x).addScaledVector(na,u.y).addScaledVector(sa,u.z)),r&&(s.getVertexAttribute("uv1",o,ia),s.getVertexAttribute("uv1",l,na),s.getVertexAttribute("uv1",c,sa),h.uv1=new Ut().addScaledVector(ia,u.x).addScaledVector(na,u.y).addScaledVector(sa,u.z)),a&&(s.getVertexAttribute("normal",o,mh),s.getVertexAttribute("normal",l,gh),s.getVertexAttribute("normal",c,xh),h.normal=new L().addScaledVector(mh,u.x).addScaledVector(gh,u.y).addScaledVector(xh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};vs.getNormal(Qr,ta,ea,d.normal),h.face=d,h.barycoord=u}return h}var Ca=class extends Ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=fe,h=fe,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=new kn,Ud=new Ut(.5,.5),la=new L,_n=class{constructor(t=new ai,e=new ai,i=new ai,n=new ai,r=new ai,a=new ai){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],x=r[11],T=r[12],R=r[13],v=r[14],b=r[15];if(n[0].setComponents(c-a,f-h,x-p,b-T).normalize(),n[1].setComponents(c+a,f+h,x+p,b+T).normalize(),n[2].setComponents(c+o,f+u,x+y,b+R).normalize(),n[3].setComponents(c-o,f-u,x-y,b-R).normalize(),i)n[4].setComponents(l,d,g,v).normalize(),n[5].setComponents(c-l,f-d,x-g,b-v).normalize();else if(n[4].setComponents(c-l,f-d,x-g,b-v).normalize(),e===yi)n[5].setComponents(c+l,f+d,x+g,b+v).normalize();else if(e===ms)n[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=Ud.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(la.x=n.normal.x>0?t.max.x:t.min.x,la.y=n.normal.y>0?t.max.y:t.min.y,la.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new te,Ia=class s{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new _n),i[n].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new _n),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Es=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new te,Gl=new Ts,ca=new kn,ha=new L,nr=class extends Le{constructor(t=new Se,e=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(n),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;vh.copy(n).invert(),Gl.copy(t.ray).applyMatrix4(vh);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);ha.fromBufferAttribute(u,g),bh(ha,g,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)ha.fromBufferAttribute(u,p),bh(ha,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bh(s,t,e,i,n,r,a){let o=Gl.distanceSqToPoint(s);if(o<e){let l=new L;Gl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sr=class extends Ze{constructor(t=[],e=hn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends Ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends Ze{constructor(t,e,i=Li,n,r,a,o=fe,l=fe,c,h=zi,u=1){if(h!==zi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends on{constructor(t,e=Li,i=hn,n,r,a=fe,o=fe,l,c=zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ht=class s extends Se{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(y,g,x,T,R,v,b,_,m,w,I){let A=v/m,D=b/w,U=v/2,P=b/2,O=_/2,H=m+1,q=w+1,G=0,K=0,W=new L;for(let j=0;j<q;j++){let yt=j*D-P;for(let _t=0;_t<H;_t++){let Wt=_t*A-U;W[y]=Wt*T,W[g]=yt*R,W[x]=O,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[x]=_>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/m),u.push(1-j/w),G+=1}}for(let j=0;j<w;j++)for(let yt=0;yt<m;yt++){let _t=d+yt+H*j,Wt=d+yt+H*(j+1),Z=d+(yt+1)+H*(j+1),pt=d+(yt+1)+H*j;l.push(_t,Wt,pt),l.push(Wt,Z,pt),K+=6}o.addGroup(f,K,I),f+=K,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ln=class s extends Se{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},le=class s extends Se{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,x=0;T(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function T(){let v=new L,b=new L,_=0,m=(e-t)/i;for(let w=0;w<=r;w++){let I=[],A=w/r,D=A*(e-t)+t;for(let U=0;U<=n;U++){let P=U/n,O=P*l+o,H=Math.sin(O),q=Math.cos(O);b.x=D*H,b.y=-A*i+g,b.z=D*q,u.push(b.x,b.y,b.z),v.set(H,m,q).normalize(),d.push(v.x,v.y,v.z),f.push(P,1-A),I.push(p++)}y.push(I)}for(let w=0;w<n;w++)for(let I=0;I<r;I++){let A=y[I][w],D=y[I+1][w],U=y[I+1][w+1],P=y[I][w+1];(t>0||I!==0)&&(h.push(A,D,P),_+=3),(e>0||I!==r-1)&&(h.push(D,U,P),_+=3)}c.addGroup(x,_,0),x+=_}function R(v){let b=p,_=new Ut,m=new L,w=0,I=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let D=p;for(let U=0;U<=n;U++){let O=U/n*l+o,H=Math.cos(O),q=Math.sin(O);m.x=I*q,m.y=g*A,m.z=I*H,u.push(m.x,m.y,m.z),d.push(0,A,0),_.x=H*.5+.5,_.y=q*.5*A+.5,f.push(_.x,_.y),p++}for(let U=0;U<n;U++){let P=b+U,O=D+U;v===!0?h.push(O,O+1,P):h.push(O+1,O,P),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class s extends le{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ne=class s extends Se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let T=x*d-a;for(let R=0;R<c;R++){let v=R*u-r;p.push(v,-T,0),y.push(0,0,1),g.push(R/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let T=0;T<o;T++){let R=T+c*x,v=T+c*(x+1),b=T+1+c*(x+1),_=T+1+c*x;f.push(R,v,_),f.push(v,b,_)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var li=class s extends Se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],y=[],g=[];for(let x=0;x<=i;x++){let T=[],R=x/i,v=a+R*o,b=t*Math.cos(v),_=Math.sqrt(t*t-b*b),m=0;x===0&&a===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let w=0;w<=e;w++){let I=w/e,A=n+I*r;u.x=-_*Math.cos(A),u.y=b,u.z=_*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(I+m,1-R),T.push(c++)}h.push(T)}for(let x=0;x<i;x++)for(let T=0;T<e;T++){let R=h[x][T+1],v=h[x][T],b=h[x+1][T],_=h[x+1][T+1];(x!==0||a>0)&&f.push(R,v,_),(x!==i-1||l<Math.PI)&&f.push(v,b,_)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var De=class s extends Se{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let x=0;x<=n;x++){let T=x/n*r;f.x=(t+e*Math.cos(g))*Math.cos(T),f.y=(t+e*Math.cos(g))*Math.sin(T),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(T),d.y=t*Math.sin(T),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=n;g++){let x=(n+1)*y+g-1,T=(n+1)*(y-1)+g-1,R=(n+1)*(y-1)+g,v=(n+1)*y+g;l.push(x,T,v),l.push(T,R,v)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Mh(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Mh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let i=qn(s[e]);for(let n in i)t[n]=i[n]}return t}function Mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Fd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Lo={clone:qn,merge:We},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qn(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new te().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var or=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var bn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends bn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:r=t,o=2*e-i;break;case Hl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=t,l=2*i-e;break;case Hl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),y=p*p,g=y*p,x=-d*g+2*d*y-d*p,T=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,R=(-1-f)*g+(1.5+f)*y+.5*p,v=f*g-f*y;for(let b=0;b!==o;++b)r[b]=x*a[h+b]+T*a[c+b]+R*a[l+b]+v*a[u+b];return r}},Ua=class extends bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fa=class extends bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends bn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],x=f*d+p*2,T=u[x],R=u[x+1],v=t*d+p*2,b=h[v],_=h[v+1],m=zd(i,e,T,b,n);r[p]=xu(m,y,R,_,g)}return r}};function xu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Bd(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function zd(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=xu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Bd(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ua(t.settings)&&(i.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ua(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ua(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&md(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ua(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function wh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ta;var Mn=class extends ci{constructor(t,e,i){super(t,e,i)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Ys;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};ka.prototype.ValueTypeName="color";var Ba=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="number";var za=class extends bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends ci{constructor(t,e,i){super(t,e,i)}};Sn.prototype.ValueTypeName="string";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=Ys;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yu=new Ga,Va=class{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var wn=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cr=class extends wn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ol=new te,Th=new L,Eh=new L,As=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _n,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},da=new L,fa=new Gi,Fi=new L,hr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,fa,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(da,fa,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Fi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},xn=new L,Ah=new Ut,Rh=new Ut,ye=class extends hr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Rh),e.subVectors(Rh,Ah)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vl=class extends As{constructor(){super(new ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=js*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ur=class extends wn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Wl=class extends As{constructor(){super(new ye(90,1,.5,500)),this.isPointLightShadow=!0}},dr=class extends wn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends hr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xl=class extends As{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cn=class extends wn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},pr=class extends wn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var us=-90,ds=1,Rs=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ye(us,ds,t,e);n.layers=this.layers,this.add(n);let r=new ye(us,ds,t,e);r.layers=this.layers,this.add(r);let a=new ye(us,ds,t,e);a.layers=this.layers,this.add(a);let o=new ye(us,ds,t,e);o.layers=this.layers,this.add(o);let l=new ye(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new ye(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wa=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",Hd=new RegExp("["+bc+"]","g"),Mc="[^"+bc+"]",Gd="[^"+bc.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Wd=/(WCOD+)?/.source.replace("WCOD",Gd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Yd=new RegExp("^"+Vd+Wd+Xd+qd+"$"),$d=["material","materials","bones","map"],pa=["__proto__","constructor","prototype"],ql=class{constructor(t,e,i){let n=i||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){let e=Yd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);$d.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pa.includes(i)||pa.includes(e.objectIndex)||pa.includes(n)||pa.includes(r)){Rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=ql;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ix=new Float32Array(1);var Ch=new te,Bn=class{constructor(t,e,i=0,n=1/0){this.ray=new Ts(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Rt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(t,e=!0,i=[]){return Yl(t,this,i,e),i.sort(Ih),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Yl(t[n],this,i,e);return i.sort(Ih),i}};function Ih(s,t){return s.distance-t.distance}function Yl(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Yl(r[a],t,e,!0)}}var $l=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Sc(s,t,e,i){let n=Zd(i);switch(e){case dc:return s*t;case pc:return s*t/n.components*n.byteLength;case Ja:return s*t/n.components*n.byteLength;case An:return s*t*2/n.components*n.byteLength;case Ka:return s*t*2/n.components*n.byteLength;case fc:return s*t*3/n.components*n.byteLength;case Ni:return s*t*4/n.components*n.byteLength;case ja:return s*t*4/n.components*n.byteLength;case _r:case vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case br:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:case io:return Math.max(s,16)*Math.max(t,8)/4;case Qa:case eo:return Math.max(s,8)*Math.max(t,8)/2;case no:case so:case ao:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case Sr:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wo:case To:case Eo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ao:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wr:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zd(s){switch(s){case ei:case lc:return{byteLength:1,components:1};case Ps:case cc:case hi:return{byteLength:2,components:1};case $a:case Za:return{byteLength:2,components:4};case Li:case Ya:case ii:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function nf(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zf=`#ifdef USE_ANISOTROPY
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`uniform sampler2D dfgLUT;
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
}`,ip=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform float backgroundBlurriness;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:af,alphamap_pars_fragment:of,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:xf,bumpmap_pars_fragment:yf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:wf,color_pars_vertex:Tf,color_vertex:Ef,common:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:Nf,colorspace_pars_fragment:Df,envmap_fragment:Uf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:kf,envmap_physical_pars_fragment:Zf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Gf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Yf,lights_pars_begin:$f,lights_toon_fragment:Jf,lights_toon_pars_fragment:Kf,lights_phong_fragment:jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:ip,lights_fragment_maps:np,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:yp,morphtarget_pars_vertex:_p,morphtarget_vertex:vp,normal_fragment_begin:bp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Tp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Np,project_vertex:Dp,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:$p,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:im,background_vert:nm,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distance_vert:um,distance_frag:dm,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:ym,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:bm,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Nm,shadow_frag:Dm,sprite_vert:Um,sprite_frag:Fm},Rr=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ht(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Hn});r.uniforms.tEquirect.value=e;let a=new xt(n,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=$e),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new xt(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hn||t.mapping===En?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(s,t,e){return new Rr(s,{minFilter:Vn,generateMipmaps:t,type:hi,colorSpace:$s,depthBuffer:e})}function Ns(s,t,e){return new _i({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Je,blending:Hn,depthTest:!1,depthWrite:!1})}function _u(s){return Ns(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(s){return Ns(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Om=256,bu=256,km=512,Ec=class{constructor(t){this._cubeMapGenerator=new Uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Io(6/r),16),Om),o=Math.min(2*a,bu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fo(a,!1,!1),i.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===hn||t.mapping===En?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Io(n),bu),km);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bm(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ft={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Yi={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Yi.physical={uniforms:We([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var No={r:0,b:0,g:0},zm=new te,Hu=new Ft;Hu.set(-1,0,0,0,1,0,0,0,1);function Hm(s,t,e,i,n,r){let a=new Ct(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let m=_.mapping;(m===hn||m===En||m===xr||m===yr)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(b):_=t.get(_)}return _}function g(b){let _=b.background,m=f.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(b,m));let w=b.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==w){let I=_.image;if(!(I&&(_.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Ec(s)),m.renderTarget=p.fromTexture(_,w,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function x(b){let _=!1,m=y(b);m===null?R(a,o):m&&m.isColor&&(R(m,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function T(b,_){let m=y(_);m&&m.isCubeTexture?(c===void 0&&(c=new xt(new Ht(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:qn(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hu),c.material.toneMapped=Yt.getTransfer(m.colorSpace)!==Qt,(h!==m||u!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new xt(new Ne(2,2),new _i({name:"BackgroundMaterial",uniforms:qn(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(m.colorSpace)!==Qt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function R(b,_){b.getRGB(No,vc(s)),e.buffers.color.setClear(No.r,No.g,No.b,_,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,R(a,o)},render:x,addToRenderList:T,dispose:v}}function Gm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,U,P,O,H){let q=!1,G=u(D,O,P,U);r!==G&&(r=G,c(r.object)),q=f(D,O,P,H),q&&p(D,O,P,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(D,U,P,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,U,P,O){let H=O.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let G=D.isInstancedMesh===!0?D.id:0,K=q[G];K===void 0&&(K={},q[G]=K);let W=K[P.id];W===void 0&&(W={},K[P.id]=W);let j=W[H];return j===void 0&&(j=d(l()),W[H]=j),j}function d(D){let U=[],P=[],O=[];for(let H=0;H<e;H++)U[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,U,P,O){let H=r.attributes,q=U.attributes,G=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let yt=H[W],_t=q[W];if(_t===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),yt===void 0||yt.attribute!==_t||_t&&yt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(D,U,P,O){let H={},q=U.attributes,G=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let yt=q[W];yt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor));let _t={};_t.attribute=yt,yt&&yt.data&&(_t.data=yt.data),H[W]=_t,G++}r.attributes=H,r.attributesNum=G,r.index=O}function y(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function g(D){x(D,0)}function x(D,U){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;P[D]=1,O[D]===0&&(s.enableVertexAttribArray(D),O[D]=1),H[D]!==U&&(s.vertexAttribDivisor(D,U),H[D]=U)}function T(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,O=U.length;P<O;P++)U[P]!==D[P]&&(s.disableVertexAttribArray(P),U[P]=0)}function R(D,U,P,O,H,q,G){G===!0?s.vertexAttribIPointer(D,U,P,H,q):s.vertexAttribPointer(D,U,P,O,H,q)}function v(D,U,P,O){y();let H=O.attributes,q=P.getAttributes(),G=U.defaultAttributeValues;for(let K in q){let W=q[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let yt=j.normalized,_t=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let Z=Wt.buffer,pt=Wt.type,bt=Wt.bytesPerElement,At=pt===s.INT||pt===s.UNSIGNED_INT||j.gpuType===Ya;if(j.isInterleavedBufferAttribute){let mt=j.data,kt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ve=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let It=0;It<W.locationSize;It++)x(W.location+It,mt.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<W.locationSize;It++)g(W.location+It);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let It=0;It<W.locationSize;It++)R(W.location+It,_t/W.locationSize,pt,yt,kt*bt,(ve+_t/W.locationSize*It)*bt,At)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)x(W.location+mt,j.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let mt=0;mt<W.locationSize;mt++)R(W.location+mt,_t/W.locationSize,pt,yt,_t*bt,_t/W.locationSize*mt*bt,At)}}else if(G!==void 0){let yt=G[K];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(W.location,yt);break;case 3:s.vertexAttrib3fv(W.location,yt);break;case 4:s.vertexAttrib4fv(W.location,yt);break;default:s.vertexAttrib1fv(W.location,yt)}}}}T()}function b(){I();for(let D in i){let U=i[D];for(let P in U){let O=U[P];for(let H in O){let q=O[H];for(let G in q)h(q[G].object),delete q[G];delete O[H]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let P in U){let O=U[P];for(let H in O){let q=O[H];for(let G in q)h(q[G].object),delete q[G];delete O[H]}}delete i[D.id]}function m(D){for(let U in i){let P=i[U];for(let O in P){let H=P[O];if(H[D.id]===void 0)continue;let q=H[D.id];for(let G in q)h(q[G].object),delete q[G];delete H[D.id]}}}function w(D){for(let U in i){let P=i[U],O=D.isInstancedMesh===!0?D.id:0,H=P[O];if(H!==void 0){for(let q in H){let G=H[q];for(let K in G)h(G[K].object),delete G[K];delete H[q]}delete P[O],Object.keys(P).length===0&&delete i[U]}}}function I(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:T}}function Vm(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==Ni&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ei&&m!==ii&&!w&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:v,maxSamples:b,samples:_}}function Xm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new ai,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let T=r?0:i,R=T*4,v=x.clippingState||null;l.value=v,v=h(p,d,R,f);for(let b=0;b!==R;++b)v[b]=e[b];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=f+y*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let R=0,v=f;R!==y;++R,v+=4)a.copy(u[R]).applyMatrix4(T,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Mu=256,qm=3,Ym=20,Gu=256,Vu=16,$m=3,Zm=new L,Jm=new Ct,Oo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Zm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Jm));let g=new Rs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Io(t))}_fromTexture(t,e){t.mapping===hn||t.mapping===En?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),i=Math.log2(t)-qm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=jm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-$m)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Km(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function jm(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function Qm(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function t0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xr||f===yr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Rr(p.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xr||f===yr,y=f===hn||f===En;if(p||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Oo(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return p&&T&&T.height>0||y&&T&&l(T)?(i===null&&(i=new Oo(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===xr?d.mapping=hn:f===yr&&(d.mapping=En),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function e0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ki("WebGLRenderer: "+i+" extension not supported."),n}}}function i0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],s.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let T=y!==null?y.count:g.count-1,R=g.count>=65535?Ms:bs,v=new R(Math.ceil(T/3)*6,1),b=v.array;if(y!==null){let m=y.array;x=y.version;for(let w=0,I=0;w<T;w+=3){let A=m[w+0],D=m[w+1],U=m[w+2];b[I++]=A,b[I++]=D,b[I++]=D,b[I++]=U,b[I++]=U,b[I++]=A}}else{x=g.version;for(let m=0,w=0;m<T;m+=3){let I=m+0,A=m+1,D=m+2;b[w++]=I,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=I}}v.version=x;let _=r.get(p);_&&t.remove(_),r.set(p,v)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let y=n[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function n0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function r0(s,t,e){let i=new WeakMap,n=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;f===!0&&(R=1),p===!0&&(R=2),y===!0&&(R=3);let v=o.attributes.position.count*R,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*b*4*u),m=new Qs(_,v,b,u);m.type=ii,m.needsUpdate=!0;let w=R*4;for(let A=0;A<u;A++){let D=g[A],U=x[A],P=T[A],O=v*b*4*A;for(let H=0;H<D.count;H++){let q=H*w;f===!0&&(n.fromBufferAttribute(D,H),_[O+q+0]=n.x,_[O+q+1]=n.y,_[O+q+2]=n.z,_[O+q+3]=0),p===!0&&(n.fromBufferAttribute(U,H),_[O+q+4]=n.x,_[O+q+5]=n.y,_[O+q+6]=n.z,_[O+q+7]=0),y===!0&&(n.fromBufferAttribute(P,H),_[O+q+8]=n.x,_[O+q+9]=n.y,_[O+q+10]=n.z,_[O+q+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:m,size:new Ut(v,b)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function a0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var o0={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[gr]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[nc]:"CUSTOM_TONE_MAPPING"};function l0(s,t,e,i,n,r){let a=new ke(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,u),f=new fr(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,T=null,R=[],v=!1,b=performance.now();this.setSize=function(_,m){a.setSize(_,m),o!==null&&o.setSize(_,m),l!==null&&l.setSize(_,m);for(let w=0;w<R.length;w++){let I=R[w];I.setSize&&I.setSize(_,m)}},this.setEffects=function(_){R=_,v=R.length>0&&R[0].isRenderPass===!0;let m=a.width,w=a.height;R.length>0&&o===null&&(o=new ke(m,w,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new ke(m,w,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&R.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new on(m,w),r===!0&&(c.format=Xi,c.type=Wn)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<R.length;A++){let D=R[A];D.setSize&&D.setSize(m,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,m){if(g||_.toneMapping===Wi&&R.length===0)return!1;if(T=m,m!==null){let w=m.width,I=m.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return v===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=Wi,!0},this.hasRenderPass=function(){return v},this.end=function(_){_.toneMapping=x,g=!0;let m=performance.now(),w=(m-b)/1e3;b=m;let I=a,A=o;for(let D=0;D<R.length;D++){let U=R[D];U.enabled!==!1&&(U.render(_,A,I,w),U.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==_.outputColorSpace||y!==_.toneMapping){p=_.outputColorSpace,y=_.toneMapping,u.defines={},Yt.getTransfer(p)===Qt&&(u.defines.SRGB_TRANSFER="");let D=o0[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,_.setRenderTarget(T),_.render(d,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wu=new Ze,Xu=new on(1,1),qu=new rr(1),Yu=new Qs,$u=new Ra,Zu=new sr,Su=[],wu=[],Tu=new Float32Array(16),Eu=new Float32Array(9),Au=new Float32Array(4);function Ds(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Su[n];if(r===void 0&&(r=new Float32Array(n),Su[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Bo(s,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function c0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function h0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function u0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function d0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function f0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,i))return;Au.set(i),s.uniformMatrix2fv(this.addr,!1,Au),Ae(e,i)}}function p0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,i))return;Eu.set(i),s.uniformMatrix3fv(this.addr,!1,Eu),Ae(e,i)}}function m0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,i))return;Tu.set(i),s.uniformMatrix4fv(this.addr,!1,Tu),Ae(e,i)}}function g0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function v0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function S0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function zo(s){return s.version===0&&(s.compareFunction=xc,s.needsUpdate=!0),s}function w0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=zo(Xu):r=Wu,e.setTexture2D(t||r,n)}function T0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$u,n)}function E0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zo(qu):r=Zu,e.setTextureCube(t||r,n)}function A0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yu,n)}function R0(s){switch(s){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return x0;case 35668:case 35672:return y0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return b0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return A0}}function C0(s,t){s.uniform1fv(this.addr,t)}function I0(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function P0(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function L0(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function N0(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D0(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function U0(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function F0(s,t){s.uniform1iv(this.addr,t)}function O0(s,t){s.uniform2iv(this.addr,t)}function k0(s,t){s.uniform3iv(this.addr,t)}function B0(s,t){s.uniform4iv(this.addr,t)}function z0(s,t){s.uniform1uiv(this.addr,t)}function H0(s,t){s.uniform2uiv(this.addr,t)}function G0(s,t){s.uniform3uiv(this.addr,t)}function V0(s,t){s.uniform4uiv(this.addr,t)}function W0(s,t,e){let i=this.cache,n=t.length,r=Bo(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zo(Xu):a=Wu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function X0(s,t,e){let i=this.cache,n=t.length,r=Bo(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||$u,r[a])}function q0(s,t,e){let i=this.cache,n=t.length,r=Bo(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zo(qu):a=Zu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Y0(s,t,e){let i=this.cache,n=t.length,r=Bo(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function $0(s){switch(s){case 5126:return C0;case 35664:return I0;case 35665:return P0;case 35666:return L0;case 35674:return N0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return H0;case 36295:return G0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}var Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}},Rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Ru(s,t){s.seq.push(t),s.map[t.id]=t}function Z0(s,t,e){let i=s.name,n=i.length;for(wc.lastIndex=0;;){let r=wc.exec(i),a=wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ru(e,c===void 0?new Ac(o,s,t):new Rc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Cc(o),Ru(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z0(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Cu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var J0=37297,K0=0;function j0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Iu=new Ft;function Q0(s){Yt._getMatrix(Iu,Yt.workingColorSpace,s);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Zs:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Pu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j0(s.getShaderSource(t),o)}else return r}function tg(s,t){let e=Q0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eg={[tc]:"Linear",[ec]:"Reinhard",[ic]:"Cineon",[gr]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[nc]:"Custom"};function ig(s,t){let e=eg[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new L;function ng(){Yt.getLuminanceCoefficients(Do);let s=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function rg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ag(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ar(s){return s!==""}function Lu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(s){return s.replace(og,lg)}function lg(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ic(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(s){return s.replace(cg,hg)}function hg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Uu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ug={[zn]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function dg(s){return ug[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[En]:"ENVMAP_MODE_REFRACTION"};function pg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mg={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function gg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":mg[s.combine]||"ENVMAP_BLENDING_NONE"}function xg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pg(e),u=gg(e),d=sg(e),f=rg(r),p=n.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),g.length>0&&(g+=`
`)):(y=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),g=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Ic(a),a=Lu(a,e),a=Nu(a,e),o=Ic(o),o=Lu(o,e),o=Nu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+y+a,R=x+g+o,v=Cu(n,n.VERTEX_SHADER,T),b=Cu(n,n.FRAGMENT_SHADER,R);n.attachShader(p,v),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function _(A){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(v)||"",P=n.getShaderInfoLog(b)||"",O=D.trim(),H=U.trim(),q=P.trim(),G=!0,K=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,b);else{let W=Pu(n,v,"vertex"),j=Pu(n,b,"fragment");Rt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Dt("WebGLProgram: Program Info Log:",O):(H===""||q==="")&&(K=!1);K&&(A.diagnostics={runnable:G,programLog:O,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:g}})}n.deleteShader(v),n.deleteShader(b),m=new Ls(n,p),w=ag(n,p)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,J0)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var yg=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lc(t),e.set(t,i)),i}},Lc=class{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}};function _g(s){return s===An||s===Sr||s===wr}function vg(s,t,e,i,n,r){let a=new ys,o=new Pc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,w,I,A,D,U){let P=A.fog,O=D.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=t.get(m.envMap||H,q),K=d[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=j!==void 0?j.length:0,_t=0;O.morphAttributes.position!==void 0&&(_t=1),O.morphAttributes.normal!==void 0&&(_t=2),O.morphAttributes.color!==void 0&&(_t=3);let Wt,Z,pt,bt;if(K){let dt=Yi[K];Wt=dt.vertexShader,Z=dt.fragmentShader}else{Wt=m.vertexShader,Z=m.fragmentShader;let dt=o.getVertexShaderStage(m),zt=o.getFragmentShaderStage(m);o.update(m,dt,zt),pt=dt.id,bt=zt.id}let At=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,It=!!m.map,ie=!!m.matcap,ce=!!G,Xt=ce&&G.isPMREMTexture===!0,Fe=!!m.aoMap,ge=!!m.lightMap,fi=!!m.bumpMap&&m.wireframe===!1,he=!!m.normalMap,wi=!!m.displacementMap,Oe=!!m.emissiveMap,ni=!!m.metalnessMap,pi=!!m.roughnessMap,mi=m.anisotropy>0,F=m.clearcoat>0,gi=m.diffuseRoughness>0,ue=m.dispersion>0,de=m.retroreflectivity>0,at=m.iridescence>0,we=m.sheen>0,Pt=m.transmission>0,Ot=mi&&!!m.anisotropyMap,E=F&&!!m.clearcoatMap,M=F&&!!m.clearcoatNormalMap,k=F&&!!m.clearcoatRoughnessMap,Q=gi&&!!m.diffuseRoughnessMap,J=at&&!!m.iridescenceMap,st=at&&!!m.iridescenceThicknessMap,ot=we&&!!m.sheenColorMap,Y=we&&!!m.sheenRoughnessMap,$=!!m.specularMap,rt=!!m.specularColorMap,vt=!!m.specularIntensityMap,C=Pt&&!!m.transmissionMap,X=Pt&&!!m.thicknessMap,tt=!!m.gradientMap,it=!!m.alphaMap,ht=m.alphaTest>0,ut=!!m.alphaHash,Lt=!!m.extensions,et=Wi;m.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=s.toneMapping);let Bt=Xt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Wt,fragmentShader:Z,defines:m.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:It,matcap:ie,envMap:ce,envMapMode:ce&&G.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Bt.length-1:null,envMapSize:Xt?Bt[0].width:null,aoMap:Fe,lightMap:ge,bumpMap:fi,normalMap:he,displacementMap:wi,emissiveMap:Oe,normalMapObjectSpace:he&&m.normalMapType===iu,normalMapTangentSpace:he&&m.normalMapType===Tr,packedNormalMap:he&&m.normalMapType===Tr&&_g(m.normalMap.format),metalnessMap:ni,roughnessMap:pi,anisotropy:mi,anisotropyMap:Ot,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:gi,diffuseRoughnessMap:Q,dispersion:ue,retroreflection:de,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:st,sheen:we,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:$,specularColorMap:rt,specularIntensityMap:vt,transmission:Pt,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:m.transparent===!1&&m.blending===Is&&m.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:m.combine,mapUv:It&&f(m.map.channel),aoMapUv:Fe&&f(m.aoMap.channel),lightMapUv:ge&&f(m.lightMap.channel),bumpMapUv:fi&&f(m.bumpMap.channel),normalMapUv:he&&f(m.normalMap.channel),displacementMapUv:wi&&f(m.displacementMap.channel),emissiveMapUv:Oe&&f(m.emissiveMap.channel),metalnessMapUv:ni&&f(m.metalnessMap.channel),roughnessMapUv:pi&&f(m.roughnessMap.channel),anisotropyMapUv:Ot&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:$&&f(m.specularMap.channel),specularColorMapUv:rt&&f(m.specularColorMap.channel),specularIntensityMapUv:vt&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:it&&f(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(he||mi),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(It||it),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&he===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:_t,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:It&&m.map.isVideoTexture===!0&&Yt.getTransfer(m.map.colorSpace)===Qt,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(m.emissiveMap.colorSpace)===Qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ti,flipSided:m.side===Je,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Lt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&m.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)w.push(I),w.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(g(w,m),x(w,m)),w.push(m.customProgramCacheKey),w.join()}function g(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function x(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function T(m){let w=d[m.type],I;if(w){let A=Yi[w];I=Lo.clone(A.uniforms)}else I=m.uniforms;return I}function R(m,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new xg(s,w,m,n),c.push(I),h.set(w,I)),I}function v(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:T,acquireProgram:R,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:_}}function bg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ou(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,x){let T=s[t];return T===void 0?(T={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},s[t]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=p,T.materialVariant=a(d),T.groupOrder=y,T.renderOrder=d.renderOrder,T.z=g,T.group=x),t++,T}function l(d,f,p,y,g,x,T){T.reversedDepth===!0&&(g=-g);let R=o(d,f,p,y,g,x);p.transmission>0?i.push(R):p.transparent===!0?n.push(R):e.push(R)}function c(d,f,p,y,g,x){let T=o(d,f,p,y,g,x);p.transmission>0?i.unshift(T):p.transparent===!0?n.unshift(T):e.unshift(T)}function h(d,f){e.length>1&&e.sort(d||Mg),i.length>1&&i.sort(f||Fu),n.length>1&&n.sort(f||Fu)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Sg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Ou,s.set(i,[a])):n>=r.length?(a=new Ou,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ct};break;case"SpotLight":e={position:new L,direction:new L,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Tg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Eg=0;function Ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rg(s){let t=new wg,e=Tg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new L,r=new te,a=new te;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,x=0,T=0,R=0,v=0,b=0,_=0,m=0,w=0,I=0;c.sort(Ag);for(let D=0,U=c.length;D<U;D++){let P=c[D],O=P.color,H=P.intensity,q=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===An?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*H,u+=O.g*H,d+=O.b*H;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=G;let yt=W.getViewportCount();for(let _t=0;_t<yt;_t++)i.sunShadowMatrix[y+_t]=W.getMatrix(_t),i.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=yt,p++}i.sun[f]=K,f++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=P.shadow.matrix,b++}i.directional[g]=K,g++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=q,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[T]=K;let W=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[T]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[T]=j,i.spotShadowMap[T]=G,m++}T++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[R]=K,R++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=P.shadow.matrix,_++}i.point[x]=K,x++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[v]=K,v++}}R>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==T||A.rectAreaLength!==R||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==_||A.numSpotShadows!==m||A.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=T,i.rectArea.length=R,i.point.length=x,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=x,A.spotLength=T,A.rectAreaLength=R,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=_,A.numSpotShadows=m,A.numSpotMaps=w,i.version=Eg++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let T=0,R=c.length;T<R;T++){let v=c[T];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(x),d++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function ku(s){let t=new Rg(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ku(s),t.set(n,[o])):r>=a.length?(o=new ku(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`,Lg=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ng=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Bu=new te,Er=new L,Tc=new L;function Dg(s,t,e){let i=new _n,n=new Ut,r=new Ut,a=new ee,o=new La,l=new Na,c={},h=e.maxTextureSize,u={[Tn]:Je,[Je]:Tn,[ti]:ti},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Ig,fragmentShader:Pg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zn;let x=this.type;this.render=function(_,m,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Nh&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zn);let I=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Hn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=x!==this.type;P&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=_.length;O<H;O++){let q=_[O],G=q.shadow;if(G===void 0){Dt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let K=G.getFrameExtents();n.multiply(K),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,G.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Cs){if(q.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ke(n.x,n.y,{format:An,type:hi,minFilter:$e,magFilter:$e,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new on(n.x,n.y,ii),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=zi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fe,G.map.depthTexture.magFilter=fe}else q.isPointLight?(G.map=new Rr(n.x),G.map.depthTexture=new rr(n.x,Li)):(G.map=new ke(n.x,n.y),G.map.depthTexture=new on(n.x,n.y,Li)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=zi,this.type===zn?(G.map.depthTexture.compareFunction=W?gc:mc,G.map.depthTexture.minFilter=$e,G.map.depthTexture.magFilter=$e):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fe,G.map.depthTexture.magFilter=fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,w);let yt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let _t=0;_t<j;_t++){let Wt=G.getCamera(_t);if(q.isPointLight){let Z=G.camera,pt=G.matrix,bt=q.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Er.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Er),Tc.copy(Z.position),Tc.add(Lg[_t]),Z.up.copy(Ng[_t]),Z.lookAt(Tc),Z.updateMatrixWorld(),pt.makeTranslation(-Er.x,-Er.y,-Er.z),Bu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Bu,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=G.getFrustum(_t),v(m,w,Wt,q,yt,this.type)}G.isPointLightShadow!==!0&&this.type===Cs&&T(G,w),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(I,A,D)};function T(_,m){let w=t.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new ke(n.x,n.y,{format:An,type:hi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(m,null,w,d,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(m,null,w,f,y,null)}function R(_,m,w,I){let A=null,D=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=A.uuid,P=m.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let H=O[P];H===void 0&&(H=A.clone(),O[P]=H,m.addEventListener("dispose",b)),A=H}if(A.visible=m.visible,A.wireframe=m.wireframe,I===Cs?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:u[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function v(_,m,w,I,A,D){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Cs)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let O=t.update(_),H=_.material;if(Array.isArray(H)){let q=O.groups;for(let G=0,K=q.length;G<K;G++){let W=q[G],j=H[W.materialIndex];if(j&&j.visible){let yt=R(_,j,I,D);_.onBeforeShadow(s,_,m,w,O,yt,W),s.renderBufferDirect(w,null,O,yt,_,W),_.onAfterShadow(s,_,m,w,O,yt,W)}}}else if(H.visible){let q=R(_,H,I,D);_.onBeforeShadow(s,_,m,w,O,q,null),s.renderBufferDirect(w,null,O,q,_,null),_.onAfterShadow(s,_,m,w,O,q,null)}}let P=_.children;for(let O=0,H=P.length;O<H;O++)v(P[O],m,w,I,A,D)}function b(_){_.target.removeEventListener("dispose",b);for(let w in c){let I=c[w],A=_.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Ug(s,t){function e(){let C=!1,X=new ee,tt=null,it=new ee(0,0,0,0);return{setMask:function(ht){tt!==ht&&!C&&(s.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){C=ht},setClear:function(ht,ut,Lt,et,Bt){Bt===!0&&(ht*=et,ut*=et,Lt*=et),X.set(ht,ut,Lt,et),it.equals(X)===!1&&(s.clearColor(ht,ut,Lt,et),it.copy(X))},reset:function(){C=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,tt=null,it=null,ht=null;return{setReversed:function(ut){if(X!==ut){let Lt=t.get("EXT_clip_control");ut?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),X=ut;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ut){ut?mt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!C&&(s.depthMask(ut),tt=ut)},setFunc:function(ut){if(X&&(ut=du[ut]),it!==ut){switch(ut){case xa:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case _a:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=ut}},setLocked:function(ut){C=ut},setClear:function(ut){ht!==ut&&(ht=ut,X&&(ut=1-ut),s.clearDepth(ut))},reset:function(){C=!1,tt=null,it=null,ht=null,X=!1}}}function n(){let C=!1,X=null,tt=null,it=null,ht=null,ut=null,Lt=null,et=null,Bt=null;return{setTest:function(Tt){C||(Tt?mt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Tt){X!==Tt&&!C&&(s.stencilMask(Tt),X=Tt)},setFunc:function(Tt,dt,zt){(tt!==Tt||it!==dt||ht!==zt)&&(s.stencilFunc(Tt,dt,zt),tt=Tt,it=dt,ht=zt)},setOp:function(Tt,dt,zt){(ut!==Tt||Lt!==dt||et!==zt)&&(s.stencilOp(Tt,dt,zt),ut=Tt,Lt=dt,et=zt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Bt!==Tt&&(s.clearStencil(Tt),Bt=Tt)},reset:function(){C=!1,X=null,tt=null,it=null,ht=null,ut=null,Lt=null,et=null,Bt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,x=null,T=null,R=null,v=null,b=null,_=null,m=null,w=new Ct(0,0,0),I=0,A=!1,D=null,U=null,P=null,O=null,H=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let j=null,yt={},_t=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),Z=new ee().fromArray(_t),pt=new ee().fromArray(Wt);function bt(C,X,tt,it){let ht=new Uint8Array(4),ut=s.createTexture();s.bindTexture(C,ut),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<tt;Lt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(X+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return ut}let At={};At[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(ps),he(!1),wi(Zl),mt(s.CULL_FACE),ge(Hn);function mt(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function kt(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function ve(C,X){return C===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===X&&d[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),d[s.DRAW_FRAMEBUFFER]=X,d[s.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(s.bindFramebuffer(C,X),d[C]=X,!0)}function It(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),d[C]||null}function ie(C,X){let tt=p,it=!1;if(C){tt=f.get(X),tt===void 0&&(tt=[],f.set(X,tt));let ht=C.textures;if(tt.length!==ht.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Lt=ht.length;ut<Lt;ut++)tt[ut]=s.COLOR_ATTACHMENT0+ut;tt.length=ht.length,it=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,it=!0);it&&s.drawBuffers(tt)}function ce(C){return y!==C?(s.useProgram(C),y=C,!0):!1}let Xt={[Gn]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};Xt[Oh]=s.MIN,Xt[kh]=s.MAX;let Fe={[Bh]:s.ZERO,[zh]:s.ONE,[Hh]:s.SRC_COLOR,[jl]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Ql]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[Zh]:s.ONE_MINUS_CONSTANT_COLOR,[Jh]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(C,X,tt,it,ht,ut,Lt,et,Bt,Tt){if(C===Hn){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),C!==Dh){if(C!==x||Tt!==A){if((T!==Gn||b!==Gn)&&(s.blendEquation(s.FUNC_ADD),T=Gn,b=Gn),Tt)switch(C){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Rt("WebGLState: Invalid blending: ",C);break}else switch(C){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jl:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",C);break}R=null,v=null,_=null,m=null,w.set(0,0,0),I=0,x=C,A=Tt}return}ht=ht||X,ut=ut||tt,Lt=Lt||it,(X!==T||ht!==b)&&(s.blendEquationSeparate(Xt[X],Xt[ht]),T=X,b=ht),(tt!==R||it!==v||ut!==_||Lt!==m)&&(s.blendFuncSeparate(Fe[tt],Fe[it],Fe[ut],Fe[Lt]),R=tt,v=it,_=ut,m=Lt),(et.equals(w)===!1||Bt!==I)&&(s.blendColor(et.r,et.g,et.b,Bt),w.copy(et),I=Bt),x=C,A=!1}function fi(C,X){C.side===ti?kt(s.CULL_FACE):mt(s.CULL_FACE);let tt=C.side===Je;X&&(tt=!tt),he(tt),C.blending===Is&&C.transparent===!1?ge(Hn):ge(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let it=C.stencilWrite;o.setTest(it),it&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ni(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){D!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),D=C)}function wi(C){C!==Ph?(mt(s.CULL_FACE),C!==U&&(C===Zl?s.cullFace(s.BACK):C===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),U=C}function Oe(C){C!==P&&(G&&s.lineWidth(C),P=C)}function ni(C,X,tt){C?(mt(s.POLYGON_OFFSET_FILL),(O!==X||H!==tt)&&(O=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):kt(s.POLYGON_OFFSET_FILL)}function pi(C){C?mt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function mi(C){C===void 0&&(C=s.TEXTURE0+q-1),j!==C&&(s.activeTexture(C),j=C)}function F(C,X,tt){tt===void 0&&(j===null?tt=s.TEXTURE0+q-1:tt=j);let it=yt[tt];it===void 0&&(it={type:void 0,texture:void 0},yt[tt]=it),(it.type!==C||it.texture!==X)&&(j!==tt&&(s.activeTexture(tt),j=tt),s.bindTexture(C,X||At[C]),it.type=C,it.texture=X)}function gi(){let C=yt[j];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ue(){try{s.compressedTexImage2D(...arguments)}catch(C){Rt("WebGLState:",C)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(C){Rt("WebGLState:",C)}}function at(){try{s.texSubImage2D(...arguments)}catch(C){Rt("WebGLState:",C)}}function we(){try{s.texSubImage3D(...arguments)}catch(C){Rt("WebGLState:",C)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(C){Rt("WebGLState:",C)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(C){Rt("WebGLState:",C)}}function E(){try{s.texStorage2D(...arguments)}catch(C){Rt("WebGLState:",C)}}function M(){try{s.texStorage3D(...arguments)}catch(C){Rt("WebGLState:",C)}}function k(){try{s.texImage2D(...arguments)}catch(C){Rt("WebGLState:",C)}}function Q(){try{s.texImage3D(...arguments)}catch(C){Rt("WebGLState:",C)}}function J(C){return u[C]!==void 0?u[C]:s.getParameter(C)}function st(C,X){u[C]!==X&&(s.pixelStorei(C,X),u[C]=X)}function ot(C){Z.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Y(C){pt.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function $(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let it=tt.get(C);it===void 0&&(it=s.getUniformBlockIndex(X,C.name),s.uniformBlockBinding(X,it,it),tt.set(C,it))}function rt(C,X,tt){let ht=c.get(X).get(C);l[ht]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,tt),l[ht]=tt)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,yt={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,x=null,T=null,R=null,v=null,b=null,_=null,m=null,w=new Ct(0,0,0),I=0,A=!1,D=null,U=null,P=null,O=null,H=null,Z.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:kt,bindFramebuffer:ve,getBoundFramebuffer:It,drawBuffers:ie,useProgram:ce,setBlending:ge,setMaterial:fi,setFlipSided:he,setCullFace:wi,setLineWidth:Oe,setPolygonOffset:ni,setScissorTest:pi,activeTexture:mi,bindTexture:F,unbindTexture:gi,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:k,texImage3D:Q,pixelStorei:st,getParameter:J,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:E,texStorage3D:M,texSubImage2D:at,texSubImage3D:we,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:ot,viewport:Y,reset:vt}}function Fg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return g?new OffscreenCanvas(E,M):Js("canvas")}function T(E,M,k){let Q=1,J=Ot(E);if((J.width>k||J.height>k)&&(Q=k/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let st=Math.floor(Q*J.width),ot=Math.floor(Q*J.height);d===void 0&&(d=x(st,ot));let Y=M?x(st,ot):d;return Y.width=st,Y.height=ot,Y.getContext("2d").drawImage(E,0,0,st,ot),Dt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+ot+")."),Y}else return"data"in E&&Dt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function R(E){return E.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,M,k,Q,J,st=!1){if(E!==null){if(s[E]!==void 0)return s[E];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ot;Q&&(ot=t.get("EXT_texture_norm16"),ot||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8),k===s.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),k===s.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),M===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8),k===s.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),k===s.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),k===s.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){let $=st?Zs:Yt.getTransfer(J);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=$===Qt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),k===s.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function m(E,M){let k;return E?M===null||M===Li||M===Wn?k=s.DEPTH24_STENCIL8:M===ii?k=s.DEPTH32F_STENCIL8:M===Ps&&(k=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===Wn?k=s.DEPTH_COMPONENT24:M===ii?k=s.DEPTH_COMPONENT32F:M===Ps&&(k=s.DEPTH_COMPONENT16),k}function w(E,M){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==fe&&E.minFilter!==$e?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function I(E){let M=new WeakRef(E);i.get(E).__ref=M,p.add(M),y.register(E,M,M)}function A(E){let M=i.get(E).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function D(E){P(E.target)}function U(E){O(E.target)}function P(E){E.removeEventListener("dispose",D),A(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function O(E){E.removeEventListener("dispose",U),A(E),K(E)}function H(){for(let E of p){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):P(M))}p.clear(),u.clear()}function q(E){let M=i.get(E);if(M.__webglInit===void 0)return;let k=E.source,Q=f.get(k);if(Q){let J=Q[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(E),Object.keys(Q).length===0&&f.delete(k)}i.remove(E)}function G(E){let M=i.get(E);s.deleteTexture(M.__webglTexture);let k=E.source,Q=f.get(k);delete Q[M.__cacheKey],a.memory.textures--}function K(E){let M=i.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&P(k),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let st=0;st<M.__webglFramebuffer[J].length;st++)s.deleteFramebuffer(M.__webglFramebuffer[J][st]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=E.textures;for(let J=0,st=Q.length;J<st;J++){let ot=i.get(Q[J]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(Q[J])}i.remove(E)}let W=0;function j(){W=0}function yt(){return W}function _t(E){W=E}function Wt(){let E=W;return E>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,E}function Z(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function pt(E,M){let k=i.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let Q=E.image;if(Q===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(k,E,M);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function bt(E,M){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ge(k,E,M);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function At(E,M){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ge(k,E,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function mt(E,M){let k=i.get(E);if(E.version>0&&k.__version!==E.version){fi(k,E,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}let kt={[Bi]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[wa]:s.MIRRORED_REPEAT},ve={[fe]:s.NEAREST,[qa]:s.NEAREST_MIPMAP_NEAREST,[oc]:s.NEAREST_MIPMAP_LINEAR,[$e]:s.LINEAR,[tu]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},It={[su]:s.NEVER,[xc]:s.ALWAYS,[ru]:s.LESS,[mc]:s.LEQUAL,[au]:s.EQUAL,[gc]:s.GEQUAL,[ou]:s.GREATER,[lu]:s.NOTEQUAL};function ie(E,M){let k=M.magFilter,Q=M.minFilter;if(M.type===ii&&M.format!==zi&&M.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((k!==fe||Q!==fe&&Q!==qa)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=fe,Q=Q!==fe&&Q!==$e&&M.mipmaps.length>0?qa:fe),s.texParameteri(E,s.TEXTURE_WRAP_S,kt[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,kt[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,kt[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ve[k]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ve[Q]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fe||M.minFilter!==oc&&M.minFilter!==Vn||M.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ce(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",D),I(M));let Q=M.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let st=Z(M);if(st!==E.__cacheKey){J[st]===void 0&&(J[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[st].usedTimes++;let ot=J[E.__cacheKey];ot!==void 0&&(J[E.__cacheKey].usedTimes--,ot.usedTimes===0&&G(M)),E.__cacheKey=st,E.__webglTexture=J[st].texture}return k}function Xt(E,M,k){return Math.floor(Math.floor(E/k)/M)}function Fe(E,M,k,Q){let st=E.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,Q,M.data);else{st.sort((vt,C)=>vt.start-C.start);let ot=0;for(let vt=1;vt<st.length;vt++){let C=st[ot],X=st[vt],tt=C.start+C.count,it=Xt(X.start,M.width,4),ht=Xt(C.start,M.width,4);X.start<=tt+1&&it===ht&&Xt(X.start+X.count-1,M.width,4)===it?C.count=Math.max(C.count,X.start+X.count-C.start):(++ot,st[ot]=X)}st.length=ot+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let vt=0,C=st.length;vt<C;vt++){let X=st[vt],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ht=tt%M.width,ut=Math.floor(tt/M.width),Lt=it,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(s.TEXTURE_2D,0,ht,ut,Lt,et,k,Q,M.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt)}}function ge(E,M,k){let Q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=s.TEXTURE_3D);let J=ce(E,M),st=M.source;e.bindTexture(Q,E.__webglTexture,s.TEXTURE0+k);let ot=i.get(st);if(st.version!==ot.__version||J===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let et=Yt.getPrimaries(Yt.workingColorSpace),Bt=M.colorSpace===un?null:Yt.getPrimaries(M.colorSpace),Tt=M.colorSpace===un||et===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let $=T(M.image,!1,n.maxTextureSize);$=Pt(M,$);let rt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),C=_(M.internalFormat,rt,vt,M.normalized,M.colorSpace,M.isVideoTexture);ie(Q,M);let X,tt=M.mipmaps,it=M.isVideoTexture!==!0,ht=ot.__version===void 0||J===!0,ut=st.dataReady,Lt=w(M,$);if(M.isDepthTexture)C=m(M.format===Xi,M.type),ht&&(it?e.texStorage2D(s.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,C,$.width,$.height,0,rt,vt,null));else if(M.isDataTexture)if(tt.length>0){it&&ht&&e.texStorage2D(s.TEXTURE_2D,Lt,C,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,rt,vt,X.data):e.texImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,rt,vt,X.data);M.generateMipmaps=!1}else it?(ht&&e.texStorage2D(s.TEXTURE_2D,Lt,C,$.width,$.height),ut&&Fe(M,$,rt,vt)):e.texImage2D(s.TEXTURE_2D,0,C,$.width,$.height,0,rt,vt,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,C,tt[0].width,tt[0].height,$.depth);for(let et=0,Bt=tt.length;et<Bt;et++)if(X=tt[et],M.format!==Ni)if(rt!==null)if(it){if(ut)if(M.layerUpdates.size>0){let Tt=Sc(X.width,X.height,M.format,M.type);for(let dt of M.layerUpdates){let zt=X.data.subarray(dt*Tt/X.data.BYTES_PER_ELEMENT,(dt+1)*Tt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,dt,X.width,X.height,1,rt,zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,$.depth,rt,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,C,X.width,X.height,$.depth,0,X.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,$.depth,rt,vt,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,C,X.width,X.height,$.depth,0,rt,vt,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(s.TEXTURE_2D,Lt,C,tt[0].width,tt[0].height);for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],M.format!==Ni?rt!==null?it?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,rt,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,rt,vt,X.data):e.texImage2D(s.TEXTURE_2D,et,C,X.width,X.height,0,rt,vt,X.data)}else if(M.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,C,$.width,$.height,$.depth),ut)if(M.layerUpdates.size>0){let et=Sc($.width,$.height,M.format,M.type);for(let Bt of M.layerUpdates){let Tt=$.data.subarray(Bt*et/$.data.BYTES_PER_ELEMENT,(Bt+1)*et/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,$.width,$.height,1,rt,vt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,vt,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,rt,vt,$.data);else if(M.isData3DTexture)it?(ht&&e.texStorage3D(s.TEXTURE_3D,Lt,C,$.width,$.height,$.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,vt,$.data)):e.texImage3D(s.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,rt,vt,$.data);else if(M.isFramebufferTexture){if(ht)if(it)e.texStorage2D(s.TEXTURE_2D,Lt,C,$.width,$.height);else{let et=$.width,Bt=$.height;for(let Tt=0;Tt<Lt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,C,et,Bt,0,rt,vt,null),et>>=1,Bt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==et){et.appendChild($),u.add(M),et.onpaint=zt=>{let be=zt.changedElements;for(let Ti of u)be.includes(Ti.image)&&(Ti.needsUpdate=!0)},et.requestPaint();return}let Bt;try{Bt=et.getElementImageDefaultSize($)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;et.requestPaint();return}let Tt=Math.ceil(Bt.width),dt=Math.ceil(Bt.height);if(Tt===0||dt===0)return;(ht||E.__width!==Tt||E.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Tt,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Tt,E.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:Tt,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ht){let et=Ot(tt[0]);e.texStorage2D(s.TEXTURE_2D,Lt,C,et.width,et.height)}for(let et=0,Bt=tt.length;et<Bt;et++)X=tt[et],it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,rt,vt,X):e.texImage2D(s.TEXTURE_2D,et,C,rt,vt,X);M.generateMipmaps=!1}else if(it){if(ht){let et=Ot($);e.texStorage2D(s.TEXTURE_2D,Lt,C,et.width,et.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,vt,$)}else e.texImage2D(s.TEXTURE_2D,0,C,rt,vt,$);R(M)&&M.mipmapsAutoUpdate===!0&&v(Q),ot.__version=st.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function fi(E,M,k){if(M.image.length!==6)return;let Q=ce(E,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let st=i.get(J);if(J.version!==st.__version||Q===!0){e.activeTexture(s.TEXTURE0+k);let ot=Yt.getPrimaries(Yt.workingColorSpace),Y=M.colorSpace===un?null:Yt.getPrimaries(M.colorSpace),$=M.colorSpace===un||ot===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!rt&&!vt?C[dt]=T(M.image[dt],!0,n.maxCubemapSize):C[dt]=vt?M.image[dt].image:M.image[dt],C[dt]=Pt(M,C[dt]);let X=C[0],tt=r.convert(M.format,M.colorSpace),it=r.convert(M.type),ht=_(M.internalFormat,tt,it,M.normalized,M.colorSpace),ut=M.isVideoTexture!==!0,Lt=st.__version===void 0||Q===!0,et=J.dataReady,Bt=w(M,X);ie(s.TEXTURE_CUBE_MAP,M);let Tt;if(M.isDepthTexture){if(ht=m(M.format===Xi,M.type),Lt)if(ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,X.width,X.height,0,tt,it,null)}else if(rt){ut&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ht,X.width,X.height);for(let dt=0;dt<6;dt++){Tt=C[dt].mipmaps;for(let zt=0;zt<Tt.length;zt++){let be=Tt[zt];M.format!==Ni?tt!==null?ut?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,0,0,be.width,be.height,tt,be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,ht,be.width,be.height,0,be.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,0,0,be.width,be.height,tt,it,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,ht,be.width,be.height,0,tt,it,be.data)}}}else{if(Tt=M.mipmaps,ut&&Lt){Tt.length>0&&Bt++;let dt=Ot(C[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,tt,it,C[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,C[dt].width,C[dt].height,0,tt,it,C[dt].data);for(let zt=0;zt<Tt.length;zt++){let Ti=Tt[zt].image[dt].image;ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,0,0,Ti.width,Ti.height,tt,it,Ti.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,ht,Ti.width,Ti.height,0,tt,it,Ti.data)}}else{ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,it,C[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,tt,it,C[dt]);for(let zt=0;zt<Tt.length;zt++){let be=Tt[zt];ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,0,0,tt,it,be.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,ht,tt,it,be.image[dt])}}}R(M)&&M.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),st.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function he(E,M,k,Q,J,st){let ot=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),$=_(k.internalFormat,ot,Y,k.normalized,k.colorSpace),rt=i.get(M),vt=i.get(k);if(vt.__renderTarget=M,!rt.__hasExternalTextures){let C=Math.max(1,M.width>>st),X=Math.max(1,M.height>>st);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,st,$,C,X,M.depth,0,ot,Y,null):e.texImage2D(J,st,$,C,X,0,ot,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,vt.__webglTexture,0,de(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,vt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function wi(E,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){let Q=M.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,st=m(M.stencilBuffer,J),ot=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),st,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),st,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,E)}else{let Q=M.textures;for(let J=0;J<Q.length;J++){let st=Q[J],ot=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),$=_(st.internalFormat,ot,Y,st.normalized,st.colorSpace);at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),$,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),$,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,$,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(E,M,k){let Q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let st=Q?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||st.width!==M.width||st.height!==M.height)&&(st.width=M.width,st.height=M.height,M.depthTexture.needsUpdate=!0),Q?mt(M.depthTexture,0):pt(M.depthTexture,0);let ot=J.__webglTexture,Y=de(M),$=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,rt=M.depthTexture.format===Xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,$,ot,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,rt,$,ot,0);else if(M.depthTexture.format===Xi)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,$,ot,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,rt,$,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(E){let M=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=Q}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let Q=0;Q<6;Q++)Oe(M.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],E,0):Oe(M.__webglFramebuffer,E,0);else if(k){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=s.createRenderbuffer(),wi(M.__webglDepthbuffer[Q],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),wi(M.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(E,M,k){let Q=i.get(E);M!==void 0&&he(Q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ni(E)}function mi(E){let M=E.texture,k=i.get(E),Q=i.get(M);E.addEventListener("dispose",U),I(E);let J=E.textures,st=E.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=M.version,a.memory.textures++),st){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[Y][$]=s.createFramebuffer()}else k.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ot)for(let Y=0,$=J.length;Y<$;Y++){let rt=i.get(J[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&at(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let $=J[Y];k.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let rt=r.convert($.format,$.colorSpace),vt=r.convert($.type),C=_($.internalFormat,rt,vt,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),X=de(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,C,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),wi(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ie(s.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)he(k.__webglFramebuffer[Y][$],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else he(k.__webglFramebuffer[Y],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);R(M)?v(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,$=J.length;Y<$;Y++){let rt=J[Y],vt=i.get(rt),C=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(C,vt.__webglTexture),ie(C,rt),he(k.__webglFramebuffer,E,rt,s.COLOR_ATTACHMENT0+Y,C,0),R(rt)&&v(C)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,Q.__webglTexture),ie(Y,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)he(k.__webglFramebuffer[$],E,M,s.COLOR_ATTACHMENT0,Y,$);else he(k.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,Y,0);R(M)?v(Y):M.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ni(E)}function F(E){let M=E.textures;for(let k=0,Q=M.length;k<Q;k++){let J=M[k];if(R(J)&&J.mipmapsAutoUpdate===!0){let st=b(E),ot=i.get(J).__webglTexture;e.bindTexture(st,ot),v(st),e.unbindTexture()}}}let gi=[];function ue(E){if(E.samples>0){if(at(E)===!1){let M=E.textures,k=E.width,Q=E.height,J=s.COLOR_BUFFER_BIT,st=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(E),Y=M.length>1;if(Y)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let vt=i.get(M[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,k,Q,0,0,k,Q,J,s.NEAREST),l===!0&&(gi.length=0,gi.push(s.COLOR_ATTACHMENT0+rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&gi.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let vt=i.get(M[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(E){return Math.min(n.maxSamples,E.samples)}function at(E){let M=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Pt(E,M){let k=E.colorSpace,Q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==$s&&k!==un&&(Yt.getTransfer(k)===Qt?(Q!==Ni||J!==ei)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",k)),M}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=j,this.getTextureUnits=yt,this.setTextureUnits=_t,this.setTexture2D=pt,this.setTexture2DArray=bt,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=pi,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=he,this.useMultisampledRTT=at,this.dispose=H}function Og(s,t){function e(i,n=un){let r,a=Yt.getTransfer(n);if(i===ei)return s.UNSIGNED_BYTE;if(i===$a)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return s.BYTE;if(i===cc)return s.SHORT;if(i===Ps)return s.UNSIGNED_SHORT;if(i===Ya)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===ii)return s.FLOAT;if(i===hi)return s.HALF_FLOAT;if(i===dc)return s.ALPHA;if(i===fc)return s.RGB;if(i===Ni)return s.RGBA;if(i===zi)return s.DEPTH_COMPONENT;if(i===Xi)return s.DEPTH_STENCIL;if(i===pc)return s.RED;if(i===Ja)return s.RED_INTEGER;if(i===An)return s.RG;if(i===Ka)return s.RG_INTEGER;if(i===ja)return s.RGBA_INTEGER;if(i===_r||i===vr||i===br||i===Mr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===to||i===eo||i===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===so||i===ro||i===ao||i===oo||i===Sr||i===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===no||i===so)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ao)return r.COMPRESSED_R11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sr)return r.COMPRESSED_RG11_EAC;if(i===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===yo||i===_o||i===vo||i===bo||i===Mo||i===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===po)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===go)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_o)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===To||i===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wo)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ao||i===Ro||i===wr||i===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _i({vertexShader:kg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends Hi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Nc,x={},T=e.getContextAttributes(),R=null,v=null,b=[],_=[],m=new Ut,w=null,I=null,A=new ye;A.viewport=new ee;let D=new ye;D.viewport=new ee;let U=[A,D],P=new Wa,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=b[Z];return pt===void 0&&(pt=new _s,b[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=b[Z];return pt===void 0&&(pt=new _s,b[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=b[Z];return pt===void 0&&(pt=new _s,b[Z]=pt),pt.getHandSpace()};function q(Z){let pt=_.indexOf(Z.inputSource);if(pt===-1)return;let bt=b[pt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let pt=_[Z];pt!==null&&(_[Z]=null,b[Z].disconnect(pt))}O=null,H=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(R),f=null,d=null,u=null,n=null,v=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(R=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",G),n.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,At=null,mt=null;T.depth&&(mt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=T.stencil?Xi:zi,At=T.stencil?Wn:Li);let kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ke(d.textureWidth,d.textureHeight,{format:Ni,type:ei,depthTexture:new on(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ke(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Z){for(let pt=0;pt<Z.removed.length;pt++){let bt=Z.removed[pt],At=_.indexOf(bt);At>=0&&(_[At]=null,b[At].disconnect(bt))}for(let pt=0;pt<Z.added.length;pt++){let bt=Z.added[pt],At=_.indexOf(bt);if(At===-1){for(let kt=0;kt<b.length;kt++)if(kt>=_.length){_.push(bt),At=kt;break}else if(_[kt]===null){_[kt]=bt,At=kt;break}if(At===-1)break}let mt=b[At];mt&&mt.connect(bt)}}function W(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let pt=Z.near,bt=Z.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),P.near=D.near=A.near=pt,P.far=D.far=A.far=bt,(O!==P.near||H!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,H=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let At=Z.parent,mt=P.cameras;W(P,At);for(let kt=0;kt<mt.length;kt++)W(mt[kt],At);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,P,At)};function j(Z,pt,bt){bt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return x[Z]};let yt=null;function _t(Z,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let At=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let It=0;It<bt.length;It++){let ie=bt[It],ce=null;if(f!==null)ce=f.getViewport(ie);else{let Fe=u.getViewSubImage(d,ie);ce=Fe.viewport,It===0&&(t.setRenderTargetTextures(v,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(v))}let Xt=U[It];Xt===void 0&&(Xt=new ye,Xt.layers.enable(It),Xt.viewport=new ee,U[It]=Xt),Xt.matrix.fromArray(ie.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(ie.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),It===0&&(P.matrix.copy(Xt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Xt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let It=u.getDepthInformation(bt[0]);It&&It.isValid&&It.texture&&g.init(It,n.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<bt.length;It++){let ie=bt[It].camera;if(ie){let ce=x[ie];ce||(ce=new ar,x[ie]=ce);let Xt=u.getCameraImage(ie);ce.sourceTexture=Xt}}}}for(let bt=0;bt<b.length;bt++){let At=_[bt],mt=b[bt];At!==null&&mt!==void 0&&mt.update(At,pt,c||a)}yt&&yt(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),p=null}let Wt=new zu;Wt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},zg=new te,Ju=new Ft;Ju.set(-1,0,0,0,1,0,0,0,1);function Hg(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,vc(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function n(g,x,T,R,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,T,R):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Je&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Je&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=t.get(x),R=T.envMap,v=T.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ju),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,T,R){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=R*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Je&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let T=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Gg(s,t,e,i){let n={},r={};function a(T,R){let v=R.program;i.uniformBlockBinding(T,v,n[T.id])}function o(T,R){let v=n[T.id];v===void 0&&(p(T),v=l(T),n[T.id]=v,T.addEventListener("dispose",g));let b=R.program;i.updateUBOMapping(T,b);let _=t.render.frame;r[T.id]!==_&&(c(T),r[T.id]=_)}function l(T){let R=s.createBuffer(),v=T.__size,b=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function c(T){let R=n[T.id],v=T.uniforms,b=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let _=0,m=v.length;_<m;_++){let w=v[_];if(Array.isArray(w))for(let I=0,A=w.length;I<A;I++)h(w[I],_,I,b);else h(w,_,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(T,R,v,b){if(d(T,R,v,b)===!0){let _=T.__offset,m=T.value;if(Array.isArray(m)){let w=0;for(let I=0;I<m.length;I++){let A=m[I],D=y(A,!0);u(A,T.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,T.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,T.__data)}}function u(T,R,v){typeof T=="number"||typeof T=="boolean"?R[v]=T:T.isMatrix3?(R[v]=T.elements[0],R[v+1]=T.elements[1],R[v+2]=T.elements[2],R[v+3]=0,R[v+4]=T.elements[3],R[v+5]=T.elements[4],R[v+6]=T.elements[5],R[v+7]=0,R[v+8]=T.elements[6],R[v+9]=T.elements[7],R[v+10]=T.elements[8],R[v+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-v),v):T.toArray(R,v)}function d(T,R,v,b){let _=T.value,m=R+"_"+v;if(Array.isArray(_)){b[m]===void 0&&(b[m]=[]);let w=b[m],I=!1;for(let A=0;A<_.length;A++)f(_[A],w,A)===!0&&(I=!0);return I}return f(_,b,m)}function f(T,R,v){if(R[v]===void 0)return typeof T=="number"||typeof T=="boolean"?R[v]=T:ArrayBuffer.isView(T)?R[v]=T.slice():R[v]=T.clone(),!0;{let b=R[v];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return R[v]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function p(T){let R=T.uniforms,v=0,b=16;for(let m=0,w=R.length;m<w;m++){let I=Array.isArray(R[m])?R[m]:[R[m]];for(let A=0,D=I.length;A<D;A++){let U=I[A],P=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(R[m])||Array.isArray(U.value),H=v;for(let G=0,K=P.length;G<K;G++){let W=P[G],j=y(W,O),yt=v%b,_t=yt%j.boundary,Wt=yt+_t;v+=_t,Wt!==0&&b-Wt<j.storage&&(v+=b-Wt),G===0&&(H=v),v+=j.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((v-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let _=v%b;return _>0&&(v+=b-_),T.__size=v,T.__cache={},this}function y(T,R){let v={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(v.boundary=4,v.storage=4):T.isVector2?(v.boundary=8,v.storage=8):T.isVector3||T.isColor?(v.boundary=16,v.storage=12):T.isVector4?(v.boundary=16,v.storage=16):T.isMatrix3?(v.boundary=16,v.storage=48):T.isMatrix4?(v.boundary=16,v.storage=64):T.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(v.boundary=16,v.storage=T.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(T){let R=T.target;R.removeEventListener("dispose",g),s.deleteBuffer(n[R.id]),delete n[R.id],delete r[R.id]}function x(){for(let T in n)s.deleteBuffer(n[T]);n={},r={}}return{bind:a,update:o,dispose:x}}var Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Wg(){return qi===null&&(qi=new Ca(Vg,16,16,An,hi),qi.name="DFG_LUT",qi.minFilter=$e,qi.magFilter=$e,qi.wrapS=Oi,qi.wrapT=Oi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ko=class{constructor(t={}){let{canvas:e=cu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([ja,Ka,Ja]),x=new Set([ei,Li,Ps,Wn,$a,Za]),T=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,m=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,P=null,O=null,H=null;this._outputColorSpace=Ie;let q=0,G=0,K=null,W=-1,j=null,yt=new ee,_t=new ee,Wt=null,Z=new Ct(0),pt=0,bt=e.width,At=e.height,mt=1,kt=null,ve=null,It=new ee(0,0,bt,At),ie=new ee(0,0,bt,At),ce=!1,Xt=new _n,Fe=new Ia,ge=!1,fi=!1,he=new te,wi=new L,Oe=new ee,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function mi(){return K===null?mt:1}let F=i;function gi(S,N){return e.getContext(S,N)}let ue,de,at,we,Pt,Ot,E,M,k,Q,J,st,ot,Y,$,rt,vt,C,X,tt,it,ht,ut;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){let N="webgl2";if(F=gi(N,S),F===null)throw gi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(S){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Rt("WebGLRenderer: "+S.message),S}function Lt(){ue=new e0(F),ue.init(),it=new Og(F,ue),de=new Wm(F,ue,t,it),at=new Ug(F,ue),de.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),P=F.createFramebuffer(),O=F.createFramebuffer(),H=F.createFramebuffer(),we=new s0(F),Pt=new bg,Ot=new Fg(F,ue,at,Pt,de,it,we),E=new t0(A),M=new nf(F),ht=new Gm(F,M),k=new i0(F,M,we,ht),Q=new a0(F,k,M,ht,we),C=new r0(F,de,Ot),$=new Xm(Pt),J=new vg(A,E,ue,de,ht,$),st=new Hg(A,Pt),ot=new Sg,Y=new Cg(ue),vt=new Hm(A,E,at,Q,p,l),rt=new Dg(A,Q,de),ut=new Gg(F,we,de,at),X=new Vm(F,ue,we),tt=new n0(F,ue,we),we.programs=J.programs,A.capabilities=de,A.extensions=ue,A.properties=Pt,A.renderLists=ot,A.shadowMap=rt,A.state=at,A.info=we}y!==ei&&(I=new l0(y,e.width,e.height,o,n,r));let et=new Dc(A,F);this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S===void 0||S===mt||(mt=S,this.setSize(bt,At,!1))},this.getSize=function(S){return S.set(bt,At)},this.setSize=function(S,N,V=!0){if(et.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=S,At=N,e.width=Math.floor(S*mt),e.height=Math.floor(N*mt),V===!0&&(e.style.width=S+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(bt*mt,At*mt).floor()},this.setDrawingBufferSize=function(S,N,V){bt=S,At=N,mt=V,e.width=Math.floor(S*V),e.height=Math.floor(N*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===ei){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(yt)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,N,V,B){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,N,V,B),at.viewport(yt.copy(It).multiplyScalar(mi()).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,N,V,B){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,N,V,B),at.scissor(_t.copy(ie).multiplyScalar(mi()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){at.setScissorTest(ce=S)},this.setOpaqueSort=function(S){kt=S},this.setTransparentSort=function(S){ve=S},this.getClearColor=function(S){return S.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let B=0;if(S){let z=!1;if(K!==null){let lt=K.texture.format;z=g.has(lt)}if(z){let lt=K.texture.type,Mt=x.has(lt),ct=vt.getClearColor(),gt=vt.getClearAlpha(),Et=ct.r,Nt=ct.g,qt=ct.b;Mt?(T[0]=Et,T[1]=Nt,T[2]=qt,T[3]=gt,F.clearBufferuiv(F.COLOR,0,T)):(R[0]=Et,R[1]=Nt,R[2]=qt,R[3]=gt,F.clearBufferiv(F.COLOR,0,R))}else B|=F.COLOR_BUFFER_BIT}N&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),I!==null&&I.dispose(),vt.dispose(),ot.dispose(),Y.dispose(),Ot.dispose(),Pt.dispose(),E.dispose(),Q.dispose(),k.dispose(),ht.dispose(),ut.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",Gc),et.removeEventListener("sessionend",Vc),Cn.stop()};function Bt(S){S.preventDefault(),Ks("WebGLRenderer: Context Lost."),D=!0}function Tt(){Ks("WebGLRenderer: Context Restored."),D=!1;let S=we.autoReset,N=rt.enabled,V=rt.autoUpdate,B=rt.needsUpdate,z=rt.type;Lt(),we.autoReset=S,rt.enabled=N,rt.autoUpdate=V,rt.needsUpdate=B,rt.type=z}function dt(S){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){let N=S.target;N.removeEventListener("dispose",zt),be(N)}function be(S){Ti(S),Pt.remove(S)}function Ti(S){let N=Pt.get(S).programs;N!==void 0&&(N.forEach(function(V){J.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,B,z,lt){N===null&&(N=ni);let Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ct=hd(S,N,V,B,z);at.setMaterial(B,Mt);let gt=V.index,Et=1;if(B.wireframe===!0){if(gt=k.getWireframeAttribute(V),gt===void 0)return;Et=2}let Nt=V.drawRange,qt=V.attributes.position,wt=Nt.start*Et,Vt=(Nt.start+Nt.count)*Et;lt!==null&&(wt=Math.max(wt,lt.start*Et),Vt=Math.min(Vt,(lt.start+lt.count)*Et)),gt!==null?(wt=Math.max(wt,0),Vt=Math.min(Vt,gt.count)):qt!=null&&(wt=Math.max(wt,0),Vt=Math.min(Vt,qt.count));let xe=Vt-wt;if(xe<0||xe===1/0)return;ht.setup(z,B,ct,V,gt);let se,ne=X;if(gt!==null&&(se=M.get(gt),ne=tt,ne.setIndex(se)),z.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*mi()),ne.setMode(F.LINES)):ne.setMode(F.TRIANGLES);else if(z.isLine){let ze=B.linewidth;ze===void 0&&(ze=1),at.setLineWidth(ze*mi()),z.isLineSegments?ne.setMode(F.LINES):z.isLineLoop?ne.setMode(F.LINE_LOOP):ne.setMode(F.LINE_STRIP)}else z.isPoints?ne.setMode(F.POINTS):z.isSprite&&ne.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ze=z._multiDrawStarts,St=z._multiDrawCounts,qe=z._multiDrawCount,jt=gt?M.get(gt).bytesPerElement:1,In=Pt.get(B).currentProgram.getUniforms();for(let He=0;He<qe;He++)In.setValue(F,"_gl_DrawID",He),ne.render(ze[He]/jt,St[He])}else if(z.isInstancedMesh)ne.renderInstances(wt,xe,z.count);else if(V.isInstancedBufferGeometry){let ze=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,ze);ne.renderInstances(wt,xe,St)}else ne.render(wt,xe)};function Hc(S,N,V,B){U!==null&&S.isNodeMaterial&&U.setObject(B,S),ge===!0&&$.setState(S,V,!1),S.transparent===!0&&S.side===ti&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,Bs(S,N,B),S.side=Tn,S.needsUpdate=!0,Bs(S,N,B),S.side=ti):Bs(S,N,B)}this.compile=function(S,N,V=null){V===null&&(V=S),U!==null&&U.renderStart(S,N,V),_=Y.get(V),_.init(N),w.push(_),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),fi=this.localClippingEnabled,ge=$.init(this.clippingPlanes,fi),ge===!0&&$.setGlobalState(this.clippingPlanes,N),U!==null&&rt.render(_.state.shadowsArray,V,N);let B=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let ct=lt[Mt];Hc(ct,V,N,z),B.add(ct)}else Hc(lt,V,N,z),B.add(lt)}),_=w.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(S,N,V=null){let B=this.compile(S,N,V);return new Promise(z=>{function lt(){if(B.forEach(function(Mt){let gt=Pt.get(Mt).currentProgram;(gt===void 0||gt.isReady())&&B.delete(Mt)}),B.size===0){z(S);return}setTimeout(lt,10)}ue.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ul=null;function ld(S){ul&&ul(S)}function Gc(){Cn.stop()}function Vc(){Cn.start()}let Cn=new zu;Cn.setAnimationLoop(ld),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(S){ul=S,et.setAnimationLoop(S),S===null?Cn.stop():Cn.start()},et.addEventListener("sessionstart",Gc),et.addEventListener("sessionend",Vc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,N);let V=et.enabled===!0&&et.isPresenting===!0,B=I!==null&&(K===null||V)&&I.begin(A,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,N,K),_=Y.get(S,w.length),_.init(N),_.state.textureUnits=Ot.getTextureUnits(),w.push(_),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Fe.setFromArrayCamera(N):Xt.setFromProjectionMatrix(he,yi,N.reversedDepth),fi=this.localClippingEnabled,ge=$.init(this.clippingPlanes,fi),b=ot.get(S,m.length),b.init(),m.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&dl(Mt,N,-1/0,A.sortObjects)}dl(S,N,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(_.state.lightsArray),A.sortObjects===!0&&b.sort(kt,ve),pi=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,pi&&vt.addToRenderList(b,S),this.info.autoReset===!0&&this.info.reset(),ge===!0&&$.beginShadows();let z=_.state.shadowsArray;if(rt.render(z,S,N),ge===!0&&$.endShadows(),(B&&I.hasRenderPass())===!1){let Mt=b.opaque,ct=b.transmissive;if(_.setupLights(),N.isArrayCamera){let gt=N.cameras;if(ct.length>0)for(let Et=0,Nt=gt.length;Et<Nt;Et++){let qt=gt[Et];Xc(Mt,ct,S,qt)}pi&&vt.render(S);for(let Et=0,Nt=gt.length;Et<Nt;Et++){let qt=gt[Et];Wc(b,S,qt,qt.viewport)}}else ct.length>0&&Xc(Mt,ct,S,N),pi&&vt.render(S),Wc(b,S,N)}K!==null&&G===0&&(Ot.updateMultisampleRenderTarget(K),Ot.updateRenderTargetMipmap(K)),B&&I.end(A),S.isScene===!0&&S.onAfterRender(A,S,N),ht.resetDefaultState(),W=-1,j=null,w.pop(),w.length>0?(_=w[w.length-1],Ot.setTextureUnits(_.state.textureUnits),ge===!0&&$.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,U!==null&&U.renderEnd()};function dl(S,N,V,B){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)_.pushLight(S),S.castShadow&&_.pushShadow(S);else if(S.isSprite){let Mt=N.isArrayCamera?Fe:Xt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){B&&Oe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let ct=Q.update(S),gt=S.material;gt.visible&&b.push(S,ct,gt,V,Oe.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=N.isArrayCamera?Fe:Xt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ct=Q.update(S),gt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Oe.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Oe.copy(ct.boundingSphere.center)),Oe.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(gt)){let Et=ct.groups;for(let Nt=0,qt=Et.length;Nt<qt;Nt++){let wt=Et[Nt],Vt=gt[wt.materialIndex];Vt&&Vt.visible&&b.push(S,ct,Vt,V,Oe.z,wt,N)}}else gt.visible&&b.push(S,ct,gt,V,Oe.z,null,N)}}}let lt=S.children;for(let Mt=0,ct=lt.length;Mt<ct;Mt++)dl(lt[Mt],N,V,B)}function Wc(S,N,V,B){let{opaque:z,transmissive:lt,transparent:Mt}=S;_.setupLightsView(V),ge===!0&&$.setGlobalState(A.clippingPlanes,V),B&&at.viewport(yt.copy(B)),z.length>0&&Or(z,N,V),lt.length>0&&Or(lt,N,V),Mt.length>0&&Or(Mt,N,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xc(S,N,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[B.id]===void 0){let wt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[B.id]=new ke(1,1,{generateMipmaps:!0,type:wt?hi:ei,minFilter:Vn,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let lt=_.state.transmissionRenderTarget[B.id],Mt=B.viewport||yt;lt.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let ct=A.getRenderTarget(),gt=A.getActiveCubeFace(),Et=A.getActiveMipmapLevel();A.setRenderTarget(lt),A.getClearColor(Z),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),pi&&vt.render(V);let Nt=A.toneMapping;A.toneMapping=Wi;let qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),_.setupLightsView(B),ge===!0&&$.setGlobalState(A.clippingPlanes,B),Or(S,V,B),Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Vt=0,xe=N.length;Vt<xe;Vt++){let se=N[Vt],{object:ne,geometry:ze,material:St,group:qe}=se;if(St.side===ti&&ne.layers.test(B.layers)){let jt=St.side;St.side=Je,St.needsUpdate=!0,qc(ne,V,B,ze,St,qe),St.side=jt,St.needsUpdate=!0,wt=!0}}wt===!0&&(Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt))}A.setRenderTarget(ct,gt,Et),A.setClearColor(Z,pt),qt!==void 0&&(B.viewport=qt),A.toneMapping=Nt}function Or(S,N,V){let B=N.isScene===!0?N.overrideMaterial:null;for(let z=0,lt=S.length;z<lt;z++){let Mt=S[z],{object:ct,geometry:gt,group:Et}=Mt,Nt=Mt.material;Nt.allowOverride===!0&&B!==null&&(Nt=B),ct.layers.test(V.layers)&&qc(ct,N,V,gt,Nt,Et)}}function qc(S,N,V,B,z,lt){U!==null&&z.isNodeMaterial&&U.setObject(S,z),S.onBeforeRender(A,N,V,B,z,lt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(A,N,V,B,S,lt),z.transparent===!0&&z.side===ti&&z.forceSinglePass===!1?(z.side=Je,z.needsUpdate=!0,A.renderBufferDirect(V,N,B,z,S,lt),z.side=Tn,z.needsUpdate=!0,A.renderBufferDirect(V,N,B,z,S,lt),z.side=ti):A.renderBufferDirect(V,N,B,z,S,lt),S.onAfterRender(A,N,V,B,z,lt)}function Yc(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function Bs(S,N,V){N.isScene!==!0&&(N=ni);let B=Pt.get(S),z=_.state.lights,lt=_.state.shadowsArray,Mt=z.state.version,ct=J.getParameters(S,z.state,lt,N,V,_.state.lightProbeGridArray),gt=J.getProgramCacheKey(ct),Et=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=E.get(S.envMap||B.environment,Nt),B.envMapRotation=B.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",zt),Et=new Map,B.programs=Et,B.programVariants=new Map);let qt=Et.get(gt);if(qt!==void 0){if(B.currentProgram===qt&&B.lightsStateVersion===Mt)return Zc(S,ct),qt}else ct.uniforms=J.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,V,ct),S.onBeforeCompile(ct,A),qt=J.acquireProgram(ct,gt),Et.set(gt,qt),B.uniforms=ct.uniforms;let wt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=$.uniform),Zc(S,ct),B.needsLights=dd(S),B.lightsStateVersion=Mt,B.needsLights&&(wt.ambientLightColor.value=z.state.ambient,wt.sunLights.value=z.state.sun,wt.sunLightShadows.value=z.state.sunShadow,wt.directionalLights.value=z.state.directional,wt.directionalLightShadows.value=z.state.directionalShadow,wt.spotLights.value=z.state.spot,wt.spotLightShadows.value=z.state.spotShadow,wt.rectAreaLights.value=z.state.rectArea,wt.ltc_1.value=z.state.rectAreaLTC1,wt.ltc_2.value=z.state.rectAreaLTC2,wt.pointLights.value=z.state.point,wt.pointLightShadows.value=z.state.pointShadow,wt.hemisphereLights.value=z.state.hemi,wt.sunShadowMatrix.value=z.state.sunShadowMatrix,wt.sunShadowCascade.value=z.state.sunShadowCascade,wt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,wt.spotLightMatrix.value=z.state.spotLightMatrix,wt.spotLightMap.value=z.state.spotLightMap,wt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Yc(_.state.lightProbeGridArray),B.currentProgram=qt,B.uniformsList=null,qt}function cd(S,N,V,B,z){let lt=Pt.get(S),Mt=lt.currentProgram.id+","+B+","+z,ct=lt.programVariants.get(Mt);return ct===void 0?(ct=Bs(S,N,V),lt.programVariants.set(Mt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=B,lt.toneMapping=z),ct}function $c(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ls.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Zc(S,N){let V=Pt.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function hd(S,N,V,B,z){N.isScene!==!0&&(N=ni),Ot.resetTextureUnits();let lt=N.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ct=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yt.workingColorSpace,gt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=E.get(B.envMap||Mt,gt),Nt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),wt=!!V.morphAttributes.position,Vt=!!V.morphAttributes.normal,xe=!!V.morphAttributes.color,se=Wi;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(se=A.toneMapping);let ne=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ze=ne!==void 0?ne.length:0,St=Pt.get(B),qe=_.state.lights;if(ge===!0&&(fi===!0||S!==j)){let re=S===j&&B.id===W;$.setState(B,S,re)}let jt=!1,In=!1;B.version===St.__version?St.needsLights&&St.lightsStateVersion!==qe.state.version||z.isBatchedMesh&&St.batching===!1||!z.isBatchedMesh&&St.batching===!0||z.isBatchedMesh&&St.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&St.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&St.instancing===!1||!z.isInstancedMesh&&St.instancing===!0||z.isSkinnedMesh&&St.skinning===!1||!z.isSkinnedMesh&&St.skinning===!0||z.isInstancedMesh&&St.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&St.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&St.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&St.instancingMorph===!1&&z.morphTexture!==null||St.envMap!==Et||B.fog===!0&&St.fog!==lt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==$.numPlanes||St.numIntersection!==$.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==qt||St.morphTargets!==wt||St.morphNormals!==Vt||St.morphColors!==xe||St.morphTargetsCount!==ze||St.numLightProbeGrids!==Yc(_.state.lightProbeGridArray)?jt=!0:(St.outputColorSpace!==ct||St.toneMapping!==se)&&(In=!0):(jt=!0,St.__version=B.version);let He=St.currentProgram;(jt===!0||In===!0)&&(He=In===!0?cd(B,N,z,ct,se):Bs(B,N,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,He,St));let kr=!1,fn=!1,Pn=!1,Kt=He.getUniforms(),Ce=St.uniforms;if(at.useProgram(He.program)&&(kr=!0,fn=!0,Pn=!0),B.id!==W&&(W=B.id,fn=!0),kr||j!==S){at.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Kt.setValue(F,"projectionMatrix",S.projectionMatrix),Kt.setValue(F,"viewMatrix",S.matrixWorldInverse);let Te=Kt.map.cameraPosition;Te!==void 0&&Te.setValue(F,wi.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&Kt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Kt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,fn=!0,Pn=!0)}if(St.needsLights&&(qe.state.sunShadowMap.length>0&&Kt.setValue(F,"sunShadowMap",qe.state.sunShadowMap,Ot),qe.state.directionalShadowMap.length>0&&Kt.setValue(F,"directionalShadowMap",qe.state.directionalShadowMap,Ot),qe.state.spotShadowMap.length>0&&Kt.setValue(F,"spotShadowMap",qe.state.spotShadowMap,Ot),qe.state.pointShadowMap.length>0&&Kt.setValue(F,"pointShadowMap",qe.state.pointShadowMap,Ot)),z.isSkinnedMesh){Kt.setOptional(F,z,"bindMatrix"),Kt.setOptional(F,z,"bindMatrixInverse");let re=z.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Kt.setValue(F,"boneTexture",re.boneTexture,Ot))}z.isBatchedMesh&&(Kt.setOptional(F,z,"batchingTexture"),Kt.setValue(F,"batchingTexture",z._matricesTexture,Ot),Kt.setOptional(F,z,"batchingIdTexture"),Kt.setValue(F,"batchingIdTexture",z._indirectTexture,Ot),Kt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Kt.setValue(F,"batchingColorTexture",z._colorsTexture,Ot));let Ei=V.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&C.update(z,V,He),(fn||St.receiveShadow!==z.receiveShadow)&&(St.receiveShadow=z.receiveShadow,Kt.setValue(F,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Ce.envMapIntensity.value=N.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=Wg()),fn){if(Kt.setValue(F,"toneMappingExposure",A.toneMappingExposure),St.needsLights&&ud(Ce,Pn),lt&&B.fog===!0&&st.refreshFogUniforms(Ce,lt),st.refreshMaterialUniforms(Ce,B,mt,At,_.state.transmissionRenderTarget[S.id]),St.needsLights&&St.numLightProbeGrids>0){let re=v,Te=0;for(let Di of _.state.lightProbeGridArray)Di.texture!==null&&(re.textures[Te]=Di.texture,re.min[Te]=Di.boundingBox.min,re.max[Te]=Di.boundingBox.max,re.resolution[Te]=Di.resolution,re.intensity[Te]=Di.intensity,Te++);for(let Di in re)re[Di].length=Te;Ce.probesSH.value=re.textures,Ce.probesMin.value=re.min,Ce.probesMax.value=re.max,Ce.probesResolution.value=re.resolution,Ce.probesIntensity.value=re.intensity}Ls.upload(F,$c(St),Ce,Ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ls.upload(F,$c(St),Ce,Ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Kt.setValue(F,"center",z.center),Kt.setValue(F,"modelViewMatrix",z.modelViewMatrix),Kt.setValue(F,"normalMatrix",z.normalMatrix),Kt.setValue(F,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let re=B.uniformsGroups;for(let Te=0,Di=re.length;Te<Di;Te++){let Kc=re[Te];ut.update(Kc,He),ut.bind(Kc,He)}}return He}function ud(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function dd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,N,V){let B=Pt.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Pt.get(S.texture).__webglTexture=N,Pt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=Pt.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){K=S,q=N,G=V;let B=null,z=!1,lt=!1;if(S){let ct=Pt.get(S);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),yt.copy(S.viewport),_t.copy(S.scissor),Wt=S.scissorTest,at.viewport(yt),at.scissor(_t),at.setScissorTest(Wt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Ot.setupRenderTarget(S);else if(ct.__hasExternalTextures)Ot.rebindTextures(S,Pt.get(S.texture).__webglTexture,Pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Nt=S.depthTexture;if(ct.__boundDepthTexture!==Nt){if(Nt!==null&&Pt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(S)}}let gt=S.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);let Et=Pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[N])?B=Et[N][V]:B=Et[N],z=!0):S.samples>0&&Ot.useMultisampledRTT(S)===!1?B=Pt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[V]:B=Et,yt.copy(S.viewport),_t.copy(S.scissor),Wt=S.scissorTest}else yt.copy(It).multiplyScalar(mt).round(),_t.copy(ie).multiplyScalar(mt).round(),Wt=ce;if(V!==0&&(B=P),at.bindFramebuffer(F.FRAMEBUFFER,B)&&at.drawBuffers(S,B),at.viewport(yt),at.scissor(_t),at.setScissorTest(Wt),z){let ct=Pt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,V)}else if(lt){let ct=N;for(let gt=0;gt<S.textures.length;gt++){let Et=Pt.get(S.textures[gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+gt,Et.__webglTexture,V,ct)}}else if(S!==null&&V!==0){let ct=Pt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,V)}W=-1};function Jc(S){let N=Pt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=de.textureFormatReadable(S.format),N.__typeReadable=de.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,B,z,lt,Mt,ct=0){if(!(S&&S.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Et=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);try{let Nt=S.textures[ct],qt=Nt.format,wt=Nt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Vt=Jc(Nt);if(Vt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-B&&V>=0&&V<=S.height-z&&F.readPixels(N,V,B,z,it.convert(qt),it.convert(wt),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,B,z,lt,Mt,ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(N>=0&&N<=S.width-B&&V>=0&&V<=S.height-z){let Et=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);let Nt=S.textures[ct],qt=Nt.format,wt=Nt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Vt=Jc(Nt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(N,V,B,z,it.convert(qt),it.convert(wt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Et);let se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uu(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(xe),F.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let B=Math.pow(2,-V),z=Math.floor(S.image.width*B),lt=Math.floor(S.image.height*B),Mt=N!==null?N.x:0,ct=N!==null?N.y:0;Ot.setTexture2D(S,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Mt,ct,z,lt),at.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,B=null,z=0,lt=0){let Mt,ct,gt,Et,Nt,qt,wt,Vt,xe,se=S.isCompressedTexture?S.mipmaps[lt]:S.image;if(V!==null)Mt=V.max.x-V.min.x,ct=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Et=V.min.x,Nt=V.min.y,qt=V.isBox3?V.min.z:0;else{let Kt=Math.pow(2,-z);Mt=Math.floor(S.width*Kt),ct=Math.floor(S.height*Kt),S.isDataArrayTexture?gt=se.depth:S.isData3DTexture?gt=Math.floor(se.depth*Kt):gt=1,Et=0,Nt=0,qt=0}B!==null?(wt=B.x,Vt=B.y,xe=B.z):(wt=0,Vt=0,xe=0);let ne=it.convert(N.format),ze=it.convert(N.type),St;N.isData3DTexture?(Ot.setTexture3D(N,0),St=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),St=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),St=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let qe=at.getParameter(F.UNPACK_ROW_LENGTH),jt=at.getParameter(F.UNPACK_IMAGE_HEIGHT),In=at.getParameter(F.UNPACK_SKIP_PIXELS),He=at.getParameter(F.UNPACK_SKIP_ROWS),kr=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,se.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),at.pixelStorei(F.UNPACK_SKIP_ROWS,Nt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);let fn=S.isDataArrayTexture||S.isData3DTexture,Pn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Kt=Pt.get(S),Ce=Pt.get(N),Ei=Pt.get(Kt.__renderTarget),re=Pt.get(Ce.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,Ei.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Te=0;Te<gt;Te++)fn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(S).__webglTexture,z,qt+Te),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,lt,xe+Te)),F.blitFramebuffer(Et,Nt,Et+Mt,Nt+ct,wt,Vt,wt+Mt,Vt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Pt.has(S)){let Kt=Pt.get(S),Ce=Pt.get(N);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Ei=0;Ei<gt;Ei++)fn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,z,qt+Ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,z),Pn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.__webglTexture,lt,xe+Ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,lt),z!==0?F.blitFramebuffer(Et,Nt,Et+Mt,Nt+ct,wt,Vt,wt+Mt,Vt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):Pn?F.copyTexSubImage3D(St,lt,wt,Vt,xe+Ei,Et,Nt,Mt,ct):F.copyTexSubImage2D(St,lt,wt,Vt,Et,Nt,Mt,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pn?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(St,lt,wt,Vt,xe,Mt,ct,gt,ne,ze,se.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(St,lt,wt,Vt,xe,se.width,se.height,gt,ne,se.data):F.texSubImage3D(St,lt,wt,Vt,xe,Mt,ct,gt,ne,ze,se):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,wt,Vt,Mt,ct,ne,ze,se.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,wt,Vt,se.width,se.height,ne,se.data):F.texSubImage2D(F.TEXTURE_2D,lt,wt,Vt,Mt,ct,ne,ze,se);at.pixelStorei(F.UNPACK_ROW_LENGTH,qe),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt),at.pixelStorei(F.UNPACK_SKIP_PIXELS,In),at.pixelStorei(F.UNPACK_SKIP_ROWS,He),at.pixelStorei(F.UNPACK_SKIP_IMAGES,kr),lt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(St),at.unbindTexture()},this.initRenderTarget=function(S){Pt.get(S).__webglFramebuffer===void 0&&Ot.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ot.setTextureCube(S,0):S.isData3DTexture?Ot.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ot.setTexture2DArray(S,0):Ot.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){q=0,G=0,K=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Cr=class s extends xt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=e.color!==void 0?new Ct(e.color):new Ct(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||s.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ai,u=new L,d=new L,f=new L,p=new te,y=new L(0,0,-1),g=new ee,x=new L,T=new L,R=new ee,v=new te,b=new ke(r,a,{samples:c,type:hi}),_=new _i({name:l.name!==void 0?l.name:"unspecified",uniforms:Lo.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});_.uniforms.tDiffuse.value=b.texture,_.uniforms.color.value=n,_.uniforms.textureMatrix.value=v,this.material=_,this.onBeforeRender=function(m,w,I){let A=this.getReflectionCamera(I);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),x.subVectors(d,f),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(d),p.extractRotation(I.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),T.subVectors(d,y),T.reflect(u).negate(),T.add(d),A.position.copy(x),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(T),A.far=I.far,A.updateMatrixWorld(),A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=A.projectionMatrix;A.isOrthographicCamera?(R.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],R.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],R.z=-I.far,R.w=1):(R.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],R.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],R.z=-1,R.w=(1+U.elements[10])/U.elements[14]),g.multiplyScalar(2/g.dot(R)),U.elements[2]=g.x,U.elements[6]=g.y,A.isOrthographicCamera?(U.elements[10]=g.z-o,U.elements[14]=g.w-1):(U.elements[10]=g.z+1-o,U.elements[14]=g.w),i.visible=!1;let P=m.getRenderTarget(),O=m.xr.enabled,H=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(b),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(w,A),m.xr.enabled=O,m.shadowMap.autoUpdate=H,m.setRenderTarget(P);let q=I.viewport;q!==void 0&&m.state.viewport(q),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),i.material.dispose()},this.getReflectionCamera=function(m){let w=this._reflectionCameras.get(m);return w===void 0&&(w=m.clone(),this._reflectionCameras.set(m,w)),w}}};Cr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ir=new L;function vi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Ir.copy(t),Ir[i]=0,Ir.normalize();let c=.5*a/(a+o),h=1-Ir.angleTo(s)/l;return Math.sign(Ir[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ho=class s extends Ht{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,y=new L,g=.5/a;for(let x=0,T=0;x<u.length;x+=3,T+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/p)){case 0:y.set(1,0,0),f[T+0]=vi(y,c,"z","y",r,i),f[T+1]=1-vi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[T+0]=1-vi(y,c,"z","y",r,i),f[T+1]=1-vi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[T+0]=1-vi(y,c,"x","z",r,t),f[T+1]=vi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[T+0]=1-vi(y,c,"x","z",r,t),f[T+1]=1-vi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[T+0]=1-vi(y,c,"x","y",r,t),f[T+1]=1-vi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[T+0]=vi(y,c,"x","y",r,t),f[T+1]=1-vi(y,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var $i={player:{radius:.27,eye:1.62,crouchEye:1.02,walk:2.1,sprint:3.7,crouch:1.05,gravity:14,jump:4.2},reach:2.3,wallHeight:2.7,director:{interval:[0,999,38,30,24,22,26],jitter:.4,calmAfterMajor:45,sightingGap:80},defaults:{sensitivity:1,master:.9,music:.6,effects:.9,scares:1,brightness:1,quality:"high",fpsCap:0,motion:!0,subtitles:!0,resolution:1}},Uc={bedroom:{name:"Bedroom",b:[-6,-1.2,-8,-3]},bathroom:{name:"Bathroom",b:[1.2,4.5,-8,-4.5]},storage:{name:"Storage room",b:[1.2,4.5,-4.5,-1.5]},living:{name:"Living room",b:[-7,-1.2,-3,6]},kitchen:{name:"Kitchen",b:[1.2,6.5,-1.5,6]},garage:{name:"Garage",b:[6.5,11.5,-1.5,6]},hallway:{name:"Hallway",b:[-1.2,1.2,-8,6]},basement:{name:"Basement",b:[-4,4,-19,-8]},attic:{name:"Attic",b:[56,68,-6,6]},shed:{name:"Shed",b:[6.5,10,9,12.5]},backyard:{name:"Backyard",b:[-7,11.5,6,14]},hidden:{name:"The other room",b:[4.5,8,-6,-1.5]},corridor:{name:"The long hall",b:[38.8,41.2,-16,14]},herroom:{name:"Her room",b:[37,43,-22,-16]}};function Zi(s,t){for(let[e,i]of Object.entries(Uc)){let[n,r,a,o]=i.b;if(s>=n&&s<=r&&t>=a&&t<=o)return e}return"hallway"}var Rn=(s,t)=>s>20||t>=-8||Math.abs(s)>4.2?0:t>-12?-3*(-8-t)/4:-3;function Yn(s,t,e){let i=document.createElement("canvas");return i.width=s,i.height=t,e(i.getContext("2d"),s,t),i}function Fs(s,t){let e=new oi(s);return e.colorSpace=Ie,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Bi,e.repeat.set(t[0],t[1])),e}function Us(s,t,e,i,n){for(let r=0;r<i;r++){let a=Math.random()<.5?0:255;s.fillStyle=`rgba(${a},${a},${a},${Math.random()*n})`,s.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)}}var Ue={wall:s=>Yn(256,256,(t,e,i)=>{t.fillStyle=s,t.fillRect(0,0,e,i),Us(t,e,i,3500,.07);for(let r=0;r<e;r+=32)t.fillStyle="rgba(0,0,0,0.035)",t.fillRect(r,0,2,i);let n=t.createLinearGradient(0,i*.75,0,i);n.addColorStop(0,"rgba(30,20,10,0)"),n.addColorStop(1,"rgba(30,20,10,0.22)"),t.fillStyle=n,t.fillRect(0,0,e,i)}),wood:s=>Yn(512,512,(t,e,i)=>{t.fillStyle=s,t.fillRect(0,0,e,i);for(let n=0;n<i;n+=64){t.fillStyle=`rgba(0,0,0,${Math.random()*.18})`,t.fillRect(0,n,e,64),t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,n,e,2),t.fillRect(Math.random()*e,n,2,64);for(let r=0;r<22;r++){t.strokeStyle=`rgba(20,8,0,${.08+Math.random()*.12})`,t.beginPath();let a=n+Math.random()*64;t.moveTo(0,a),t.bezierCurveTo(e/3,a+6*Math.random()-3,2*e/3,a+6*Math.random()-3,e,a),t.stroke()}}Us(t,e,i,2500,.08)}),tile:(s,t)=>Yn(256,256,e=>{for(let i=0;i<4;i++)for(let n=0;n<4;n++)e.fillStyle=(i+n)%2?s:t,e.fillRect(i*64,n*64,64,64),e.strokeStyle="rgba(40,40,35,0.7)",e.lineWidth=2,e.strokeRect(i*64,n*64,64,64);Us(e,256,256,1800,.1)}),concrete:()=>Yn(256,256,s=>{s.fillStyle="#6b6964",s.fillRect(0,0,256,256),Us(s,256,256,9e3,.18);for(let t=0;t<7;t++){s.strokeStyle="rgba(15,12,10,0.45)",s.beginPath();let e=Math.random()*256,i=Math.random()*256;s.moveTo(e,i);for(let n=0;n<8;n++)e+=Math.random()*30-15,i+=Math.random()*30-8,s.lineTo(e,i);s.stroke()}}),grass:()=>Yn(256,256,s=>{s.fillStyle="#34482e",s.fillRect(0,0,256,256);for(let t=0;t<4e3;t++){s.strokeStyle=`rgba(${40+Math.random()*40},${60+Math.random()*50},30,0.6)`;let e=Math.random()*256,i=Math.random()*256;s.beginPath(),s.moveTo(e,i),s.lineTo(e+Math.random()*4-2,i-3-Math.random()*5),s.stroke()}})};function Xg(s,t,e,i,n,r){for(let a of String(t).split(`
`)){let o="";for(let l of a.split(" ")){let c=o?o+" "+l:l;s.measureText(c).width>n&&o?(s.fillText(o,e,i),i+=r,o=l):o=c}s.fillText(o,e,i),i+=r}return i}function Ke(s,{bg:t="#d9d2bf",ink:e="#22201c",size:i=26,w:n=512,h:r=512,font:a="Georgia, serif"}={}){return Fs(Yn(n,r,o=>{o.fillStyle=t,o.fillRect(0,0,n,r),Us(o,n,r,2500,.05),o.fillStyle=e,o.font=`${i}px ${a}`,o.textBaseline="top",Xg(o,s,34,40,n-68,i*1.35)}))}function bi(s,t,e,i,{shirt:n,face:r="normal",hair:a="#2b1d14",long:o=!1}){s.fillStyle=n,s.beginPath(),s.moveTo(t-38*i,e),s.lineTo(t-26*i,e-95*i),s.quadraticCurveTo(t,e-112*i,t+26*i,e-95*i),s.lineTo(t+38*i,e),s.fill();let l=e-130*i;if(s.fillStyle=a,s.beginPath(),s.ellipse(t,l-3*i,25*i,29*i,0,0,7),s.fill(),o&&s.fillRect(t-25*i,l-5*i,50*i,42*i),r==="blank"){s.fillStyle="#eeeae0",s.fillRect(t-19*i,l-22*i,38*i,47*i),s.strokeStyle="#111",s.lineWidth=1.5;for(let c=0;c<40;c++)s.beginPath(),s.moveTo(t-17*i+Math.random()*34*i,l-20*i+Math.random()*43*i),s.lineTo(t-17*i+Math.random()*34*i,l-20*i+Math.random()*43*i),s.stroke();return}s.fillStyle="#c89f82",s.beginPath(),s.ellipse(t,l+3*i,19*i,23*i,0,0,7),s.fill(),s.fillStyle="#1a120d",s.fillRect(t-10*i,l-2*i,5*i,3*i),s.fillRect(t+5*i,l-2*i,5*i,3*i),s.strokeStyle="#5c2f28",s.lineWidth=2*i,s.beginPath(),r==="wide"?(s.ellipse(t,l+15*i,5*i,9*i,0,0,7),s.fillStyle="#100808",s.fill()):(s.moveTo(t-7*i,l+14*i),s.quadraticCurveTo(t,l+18*i,t+7*i,l+14*i)),s.stroke()}function Ji(s="alone"){return Fs(Yn(384,288,(t,e,i)=>{let n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8d9aa0"),n.addColorStop(.6,"#b9ae92"),n.addColorStop(1,"#4d4a34"),t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="#3f4a46",t.fillRect(0,150,e,40);let r={shirt:"#394b63"},a={shirt:"#8a3a30",long:!0};s==="alone"&&bi(t,140,288,1.25,r),s==="two"&&(bi(t,135,288,1.25,r),bi(t,255,288,1.1,a)),s==="closer"&&(bi(t,135,288,1.25,r),bi(t,255,288,1.1,a),bi(t,196,250,.8,{shirt:"#0b0b0b",face:"blank"})),s==="blank"&&(bi(t,135,288,1.25,r),bi(t,255,288,1.1,{...a,face:"blank"})),s==="hers"&&(bi(t,135,288,1.25,{...r,face:"blank"}),bi(t,255,288,1.1,a)),s==="wrong"&&(bi(t,135,288,1.25,{...r,face:"wide"}),bi(t,255,288,1.1,{...a,face:"wide"})),s==="empty"&&(t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(110,110,50,178)),t.fillStyle="rgba(120,80,30,0.18)",t.fillRect(0,0,e,i),Us(t,e,i,3e3,.09),t.strokeStyle="#e6e0d0",t.lineWidth=16,t.strokeRect(0,0,e,i)}))}var dn=$i.wallHeight,Pr=class{constructor(t,e){this.game=t,this.scene=t.scene,this.colliders=[],this.solids=[],this.interactables=new Map,this.doors=new Map,this.props={},this.mirrors=[],this.matCache=new Map,e?e.build(this):this.build()}mat(t,e=.8,i){let n=t+":"+e;return i?new Zt({color:t,roughness:e,...i}):(this.matCache.has(n)||this.matCache.set(n,new Zt({color:t,roughness:e})),this.matCache.get(n))}texMat(t,e,i,n=.9){let r=Fs(t,[e,i]);return new Zt({map:r,roughness:n,bumpMap:r,bumpScale:.5})}box(t,e,i,n,r,a,o,{solid:l=!1,parent:c,sight:h=!1,shadow:u=!0}={}){let d=Math.min(t,e,i)>.14&&Math.max(t,e,i)<2.6&&this.game.settings.quality!=="potato"?new Ho(t,e,i,1,.028):new Ht(t,e,i),f=new xt(d,typeof n=="number"?this.mat(n):n);return f.position.set(r,a+e/2,o),f.castShadow=u,f.receiveShadow=!0,(c||this.scene).add(f),l&&this.colliders.push({x0:r-t/2,x1:r+t/2,z0:o-i/2,z1:o+i/2,y0:a,y1:a+e}),h&&this.solids.push(f),f}cyl(t,e,i,n,r,a,o){let l=new xt(new le(t,t,e,14),typeof i=="number"?this.mat(i):i);return l.position.set(n,r+e/2,a),l.castShadow=!0,l.receiveShadow=!0,(o||this.scene).add(l),l}plane(t,e,i,n,r,a,o=0,l){let c=new xt(new Ne(t,e),i);return c.position.set(n,r,a),c.rotation.y=o,c.receiveShadow=!0,(l||this.scene).add(c),c}interact(t,e,i,n){let r={id:t,mesh:e,label:i,enabled:!0,onUse:n||(()=>this.game.story.use(t))};return e.userData.interact=r,this.interactables.set(t,r),r}setEnabled(t,e){let i=this.interactables.get(t);i&&(i.enabled=e,i.mesh.visible=e)}wall(t,e,i,n,r,a,o=[],l=0,c=dn){let u=(f,p,y,g)=>{if(p-f<.01||g-y<.01)return;let x=p-f,T=(f+p)/2,R=this.wallMat(r),v=this.wallMat(a),b=this.mat(2827808),_=t==="x"?[b,b,b,b,v,R]:[v,R,b,b,b,b],m=t==="x"?[x,g-y,.16]:[.16,g-y,x],w=new Ht(...m),I=w.attributes.uv;for(let P=0;P<I.count;P++)I.setXY(P,I.getX(P)*Math.max(1,x/2.4),I.getY(P)*((g-y)/dn));let A=new xt(w,_);A.position.set(t==="x"?T:e,(y+g)/2,t==="x"?e:T),A.castShadow=!0,A.receiveShadow=!0,this.scene.add(A),this.solids.push(A);let D=m[0]/2,U=m[2]/2;for(let[P,O,H]of[[0,.11,3023900],[dn-.07,.07,12103840]])P<y-.01||P+O>g+.01||this.box(t==="x"?x:.195,O,t==="x"?.195:x,H,A.position.x,P,A.position.z,{shadow:!1});this.colliders.push({x0:A.position.x-D,x1:A.position.x+D,z0:A.position.z-U,z1:A.position.z+U,y0:y,y1:g})},d=i;for(let f of[...o].sort((p,y)=>p.c-y.c))u(d,f.c-f.w/2,l,c),u(f.c-f.w/2,f.c+f.w/2,l,f.lo??l),u(f.c-f.w/2,f.c+f.w/2,f.hi??2.15,c),d=f.c+f.w/2;u(d,n,l,c)}wallMat(t){let e="w"+t;if(!this.matCache.has(e)){let i=this.texMat(Ue.wall(t),1,1);i.bumpMap=i.map,i.bumpScale=.6,this.matCache.set(e,i)}return this.matCache.get(e)}floor(t,e,i,n,r,a=0,o=!0){let l=e-t,c=n-i,h=new xt(new Ne(l,c),r);if(h.rotation.x=-Math.PI/2,h.position.set((t+e)/2,a,(i+n)/2),h.receiveShadow=!0,this.scene.add(h),o){let u=new xt(new Ne(l,c),this.mat(10196620,1));u.rotation.x=Math.PI/2,u.position.set((t+e)/2,a+dn,(i+n)/2),u.receiveShadow=!0,this.scene.add(u)}}door(t,e,i,n,{w:r=1,color:a="#5a3d28",locked:o=!1,swing:l=1,label:c="door"}={}){let h=new Jt,u=n-r/2;h.position.set(e==="x"?u:i,0,e==="x"?i:u),this.scene.add(h);let d=new xt(new Ht(e==="x"?r-.03:.07,2.12,e==="x"?.07:r-.03),this.texMat(Ue.wood(a),.6,1.4,.6));d.position.set(e==="x"?r/2:0,1.07,e==="x"?0:r/2),d.castShadow=!0,d.receiveShadow=!0,h.add(d),this.solids.push(d);for(let g of[-1,1])for(let[x,T]of[[.5,.72],[-.48,.82]]){let R=new xt(new Ht(e==="x"?r*.66:.012,T,e==="x"?.012:r*.66),this.mat(3811355,.55));R.position.set(e==="x"?0:g*.04,x,e==="x"?g*.04:0),d.add(R)}for(let g of[-1,1]){let x=new xt(new li(.035,10,8),this.mat(11901528,.3));x.position.set(e==="x"?r*.34:g*.07,-.05,e==="x"?g*.07:r*.34),d.add(x)}let f=.08,p=e==="x"?{x0:n-r/2,x1:n+r/2,z0:i-f,z1:i+f,y0:0,y1:2.15}:{x0:i-f,x1:i+f,z0:n-r/2,z1:n+r/2,y0:0,y1:2.15};this.colliders.push(p);let y={id:t,pivot:h,leaf:d,col:p,open:!1,locked:o,swing:e==="x"?-l:l,angle:0,pos:new L(p.x0/2+p.x1/2,1.1,p.z0/2+p.z1/2),label:c};return this.doors.set(t,y),this.interact(t,d,()=>`${y.open?"Close":"Open"} ${c}`),y}setDoor(t,e,{quiet:i=!1,instant:n=!1}={}){let r=this.doors.get(t);!r||r.open===e||(r.open=e,r.col.off=e,n&&(r.angle=e?1:0,r.pivot.rotation.y=r.angle*1.7*r.swing),i||this.game.audio.creak(r.pos,.7))}drawer(t,e,i,n,r,a,o,l,c,h){let u=new Jt;u.position.set(e,i,n),u.rotation.y=l,this.scene.add(u);let d=new Jt;u.add(d);let f=this.box(r,a,.03,this.mat(c,.6),0,0,o/2,{parent:d});this.box(r-.06,.02,o-.05,c,0,.02,0,{parent:d}),this.box(.12,.025,.03,11901528,0,a/2,o/2+.03,{parent:d});let p={slide:d,open:0,target:0,depth:o,contents:d};return this.props[t]=p,this.interact(t,f,()=>`${p.target?"Close":"Open"} ${h}`),p}cabinet(t,e,i,n,r,a,o,l,c){let h=new Jt;h.position.set(e,i,n),h.rotation.y=o,this.scene.add(h);let u=new Jt;u.position.x=-r/2,h.add(u);let d=this.box(r,a,.035,this.mat(l,.6),r/2,0,0,{parent:u});this.box(.03,.14,.03,11901528,r*.82,a/2-.07,.035,{parent:u});let f={pivot:u,open:0,target:0,group:h};return this.props[t]=f,this.interact(t,d,()=>`${f.target?"Close":"Open"} ${c}`),f}setOpen(t,e,i){let n=this.props[t];n&&(n.target=e?1:0,i||this.game.audio.creak({x:n.slide?.parent.position.x??n.group.position.x,y:1,z:n.slide?.parent.position.z??n.group.position.z},.35))}pickup(t,e,i,n,r,a,o){e.position.set(i,n,r),e.castShadow=!0,(o||this.scene).add(e);let l=new xt(new Ht(.22,.14,.22),new _e({transparent:!0,opacity:0,depthWrite:!1}));return e.add(l),this.interact(t,e,a),e}note(t,e,i,n,r,{parent:a,color:o=14209210}={}){return this.pickup(t,new xt(new Ht(.21,.008,.28),this.mat(o,.9)),e,i,n,r,a)}frame(t,e,i,n,r,a,o,l=.5){let c=new Jt;c.position.set(e,i,n),c.rotation.y=r,this.scene.add(c);let h=this.box(l+.07,l*.75+.07,.035,2102799,0,-(l*.75+.07)/2,0,{parent:c}),u=this.plane(l,l*.75,new Zt({map:Ji(a),roughness:.5}),0,0,.022,0,c),d={group:c,pic:u,back:h,variant:a};return this.props[t]=d,o&&this.interact(t,c,o),d}setPhoto(t,e){let i=this.props[t];!i||i.variant===e||(i.variant=e,i.pic.material.map.dispose(),i.pic.material.map=Ji(e))}clock(t,e,i,n,r,a){let o=new Jt;o.position.set(e,i,n),o.rotation.y=r,this.scene.add(o);let l=this.cyl(.2,.05,14209728,0,0,0,o);l.position.set(0,0,0),l.rotation.x=Math.PI/2;let c=new xt(new De(.2,.02,8,28),this.mat(2759954));c.position.z=.02,o.add(c);let h=(d,f)=>{let p=new Jt;return p.position.z=.035,this.box(f,d,.006,1118481,0,-.01,0,{parent:p}),o.add(p),p},u={group:o,hour:h(.1,.018),min:h(.16,.011),h:11,m:12,running:!0,acc:0};return this.props[t]=u,a&&this.interact(t,o,a),this.setClock(t,11,12),u}setClock(t,e,i){let n=this.props[t];n.h=e,n.m=i,n.hour.rotation.z=-(e%12+i/60)*(Math.PI/6),n.min.rotation.z=-i*(Math.PI/30)}mirror(t,e,i,n,r,a){let o=new Cr(new Ne(r,a),{textureWidth:512,textureHeight:768,color:10134692,clipBias:.003});o.position.set(t,e,i),o.rotation.y=n,this.scene.add(o),this.mirrors.push(o),this.interact("mirror"+this.mirrors.length,o,"Look into the mirror");let l=new Jt;l.position.set(t,e,i),l.rotation.y=n,this.scene.add(l);for(let[h,u,d,f]of[[r+.08,.04,0,a/2],[r+.08,.04,0,-a/2-.04],[.04,a,-r/2-.02,-a/2],[.04,a,r/2+.02,-a/2]])this.box(h,u,.04,3811866,d,f,0,{parent:l});let c=o.onBeforeRender;return o.onBeforeRender=(...h)=>{this.game.entity.mirrorPass(!0),c.apply(o,h),this.game.entity.mirrorPass(!1)},o}lamp(t,e,i,n,r){let a=new xt(new le(.11,.17,.2,16,1,!0),new Zt({color:14272412,emissive:16762992,emissiveIntensity:.9,side:ti}));a.position.set(e,i,n),this.scene.add(a),this.cyl(.015,.25,3813154,e,i-.3,n),this.cyl(.08,.03,3813154,e,i-.33,n),this.game.lighting.add(t,{x:e,y:i+.02,z:n,mesh:a,...r}),this.interact("lamp_"+t,a,()=>`Turn lamp ${this.game.lighting.isOn(t)?"off":"on"}`,()=>this.game.story.toggleLight(t,a.position))}ceilingLight(t,e,i,n,r=dn){let a=new xt(new le(.17,.17,.05,18),new Zt({color:12301472,emissive:16768168,emissiveIntensity:.9}));a.position.set(e,r-.03,i),this.scene.add(a),this.game.lighting.add(t,{x:e,y:r-.62,z:i,mesh:a,...n})}switchPlate(t,e,i,n,r){let a=new Jt;a.position.set(e,i,n),a.rotation.y=r,this.scene.add(a),this.box(.11,.16,.02,14999248,0,-.08,0,{parent:a}),this.box(.03,.06,.02,5591112,0,-.03,.015,{parent:a}),this.interact("switch_"+t,a,()=>`Switch light ${this.game.lighting.isOn(t)?"off":"on"}`,()=>this.game.story.toggleLight(t,a.position))}windowPane(t,e,i,n,r,a=1.2,o=1){let l=new Jt;l.position.set(e,i,n),l.rotation.y=r,this.scene.add(l);let c=this.plane(a,o,new Zt({color:725536,emissive:1713984,emissiveIntensity:.5,roughness:.1,metalness:.4}),0,0,0,0,l);for(let[h,u,d,f]of[[a+.1,.06,0,o/2],[a+.1,.06,0,-o/2-.06],[.06,o,-a/2,-o/2],[.06,o,a/2,-o/2],[.035,o,0,-o/2],[a,.035,0,0]])this.box(h,u,.05,13617336,d,f,.01,{parent:l});this.props[t]={group:l,glass:c},this.interact(t,l,"Look out of the window")}simple(t,e,i){return this.interact(t,e,i),e}build(){let t={oak:this.texMat(Ue.wood("#6a472c"),2,2,.65),dark:this.texMat(Ue.wood("#47301f"),2,3,.6),bath:this.texMat(Ue.tile("#8fa3a0","#c8cfc8"),2,2,.35),kitchen:this.texMat(Ue.tile("#7d766a","#b5ab97"),3,4,.45),concrete:this.texMat(Ue.concrete(),3,3),grass:this.texMat(Ue.grass(),8,4,1)},e={bed:"#6f7482",hall:"#9a8c74",living:"#7d6a58",bath:"#8d9e9a",kit:"#a49a7a",sto:"#77705f",gar:"#6a6a66",base:"#5b574f",out:"#3f4448",hid:"#584049"};this.floor(-6,-1.2,-8,-3,t.oak),this.floor(1.2,4.5,-8,-4.5,t.bath),this.floor(1.2,4.5,-4.5,-1.5,t.dark),this.floor(-7,-1.2,-3,6,t.oak),this.floor(1.2,6.5,-1.5,6,t.kitchen),this.floor(6.5,11.5,-1.5,6,t.concrete),this.floor(-1.2,1.2,-8,6,t.dark),this.floor(4.5,8,-6,-1.5,t.dark),this.floor(-4,4,-19,-12,t.concrete,-3),this.floor(-7,11.5,6,14,t.grass,0,!1),this.wall("z",-1.2,-8,6,e.hall,e.bed,[{c:-5.5,w:1},{c:1,w:1}]),this.wall("z",1.2,-8,6,e.bath,e.hall,[{c:-6.2,w:1},{c:-3,w:1},{c:1.5,w:1}]),this.wall("x",-8,-6,4.5,e.bed,e.base,[{c:0,w:1}]),this.wall("x",-3,-7,-1.28,e.living,e.bed),this.wall("z",-6,-8,-3,e.bed,e.out),this.wall("z",-7,-3,6,e.living,e.out),this.wall("x",6,-7,11.5,e.out,e.living,[{c:0,w:1}]),this.wall("x",-4.5,1.28,4.5,e.sto,e.bath),this.wall("z",4.5,-8,-4.5,e.out,e.bath),this.wall("z",4.5,-4.5,-1.5,e.hid,e.sto,[{c:-3,w:1.1}]),this.wall("x",-1.5,1.28,11.5,e.kit,e.sto),this.wall("z",6.5,-1.5,6,e.gar,e.kit,[{c:2,w:1}]),this.wall("z",11.5,-1.5,6,e.out,e.gar),this.wall("z",8,-6,-1.5,e.out,e.hid),this.wall("x",-6,4.5,8,e.hid,e.out),this.door("door_bedroom","z",-1.2,-5.5,{label:"bedroom door",swing:-1}),this.door("door_living","z",-1.2,1,{label:"living room door",swing:-1}),this.door("door_bathroom","z",1.2,-6.2,{label:"bathroom door"}),this.door("door_storage","z",1.2,-3,{label:"storage room door",locked:!0}),this.door("door_kitchen","z",1.2,1.5,{label:"kitchen door"}),this.door("door_basement","x",-8,0,{label:"basement door",locked:!0,swing:-1,color:"#3b2a1e"}),this.door("door_back","x",6,0,{label:"back door",color:"#48544a",swing:-1}),this.door("door_garage","z",6.5,2,{label:"garage door",color:"#8a8578"});for(let v=0;v<12;v++)this.box(1.8,.25,.34,t.dark,0,-.25*(v+1)-.03,-8.17-v*.333);this.wall("z",-.9,-12,-8.08,e.base,e.base,[],-3.1,dn),this.wall("z",.9,-12,-8.08,e.base,e.base,[],-3.1,dn),this.plane(1.8,4,this.mat(4867647,1),0,dn,-10).rotation.x=Math.PI/2,this.wall("x",-12,-4,4,e.base,e.base,[{c:0,w:1.8,hi:-.55}],-3,dn),this.wall("x",-19,-4,4,e.base,e.base,[],-3,-.3),this.wall("z",-4,-19,-12,e.base,e.base,[],-3,-.3),this.wall("z",4,-19,-12,e.base,e.base,[],-3,-.3);let i=this.plane(8,7,this.mat(4867647,1),0,-.3,-15.5);i.rotation.x=Math.PI/2,this.ceilingLight("basement",0,-15.5,{intensity:4.5,color:14209192,on:!1},-.3),this.switchPlate("basement",.8,1.25,-8.4,-Math.PI/2);let n=this.box(1.1,1.7,.8,7171952,-2.6,-3,-18.4,{solid:!0});this.cyl(.14,1,5722698,-2.6,-1.3,-18.5),this.box(.5,.35,.02,1182214,-2.6,-2.5,-17.99),this.props.flame=this.box(.3,.06,.01,new _e({color:16742938}),-2.6,-2.4,-17.97),this.simple("furnace",n,"Examine the furnace");let r=new xt(new De(.11,.022,8,20),this.mat(10496538,.5));r.position.set(-1.8,-1.8,-18.85),this.scene.add(r),this.cyl(.035,2.6,5591114,-1.8,-3,-18.9),this.simple("valve",r,"Turn the gas valve");let a=this.box(.16,.16,.04,9078138,-.9,-1.5,-18.9);this.simple("detector_mount",a,"Empty detector bracket"),this.props.detector=this.cyl(.12,.05,15262936,-.9,-1.42,-18.86),this.props.detector.rotation.x=Math.PI/2,this.props.detector.visible=!1,this.box(.9,.35,1.9,4014640,3.2,-3,-17.4,{solid:!0});let o=this.box(.92,.09,1.3,7221034,3.2,-2.65,-17.15);this.box(.6,.12,.35,12433060,3.2,-2.65,-18.1),this.simple("cot",o,"Look at the cot"),this.box(.5,.55,.5,5060644,2.3,-3,-18.5,{solid:!0}),this.note("tape1",2.3,-2.44,-18.5,"Pick up cassette",{color:2500140}),this.note("servicenotice",-3.3,-1.98,-13.6,"Take the envelope",{color:13220238}),this.box(.7,1,1.4,5718320,-3.5,-3,-13.6,{solid:!0});for(let v=0;v<3;v++)this.box(.6,.45,.6,9072458,3.5,-3+v*.46,-12.6,{solid:v===0});this.box(1.6,.38,2.1,4207402,-4.9,0,-6.85,{solid:!0});let l=this.box(1.55,.18,1.7,5660793,-4.9,.38,-6.65);this.box(.6,.12,.38,14012352,-4.9,.4,-7.65),this.box(1.7,.9,.08,3089694,-4.9,0,-7.9),this.simple("bed",l,()=>this.game.story.chapter>=6?"Lie down and sleep":"Your bed"),this.box(.55,.4,.45,4008991,-3.7,.16,-7.65,{solid:!0}),this.note("bednote",-3.7,.57,-7.55,"Read the note");let c=this.box(.2,.07,.26,1315860,-3.52,.56,-7.75);this.simple("phone",c,()=>this.game.story.phoneRinging?"ANSWER":"Telephone"),this.drawer("nightdrawer",-3.7,.26,-7.65,.45,.2,.45,0,4863526,"drawer"),this.pickup("battery",new xt(new Ht(.06,.04,.11),this.mat(12749602,.4)),0,.07,.1,"Take 9V battery",this.props.nightdrawer.contents),this.lamp("bedlamp",-3.88,.89,-7.75,{intensity:3.2,color:16759146,dist:7}),this.box(1.3,.05,.65,5192232,-2.2,.72,-3.45,{solid:!0});for(let v of[-.6,.6])this.box(.05,.72,.55,3943454,-2.2+v,0,-3.45);this.box(.62,.4,.04,1381653,-2.2,.85,-3.28),this.props.screen=this.plane(.56,.34,new _e({color:2968422}),-2.2,1.05,-3.305,Math.PI),this.box(.4,.02,.14,2236962,-2.2,.77,-3.6),this.simple("computer",this.props.screen,"Use the computer"),this.box(.45,.45,.45,2894896,-2.9,0,-4.1,{solid:!0}),this.box(1.3,2.1,.04,2365970,-5.9,0,-4.2);for(let v of[-.65,.65])this.box(.6,2.1,.05,4008991,-5.62,0,-4.2+v,{solid:!0});this.box(.6,.05,1.35,4008991,-5.62,2.1,-4.2);for(let v=0;v<4;v++)this.box(.06,.8,.22,[3754851,5591114,2829099,9058864][v],-5.75,.85,-4.65+v*.3);this.cabinet("closet",-5.3,.05,-4.2,1.2,2,Math.PI/2,4863526,"closet"),this.colliders.push({x0:-5.36,x1:-5.24,z0:-4.85,z1:-3.55,y0:0,y1:2.1}),this.windowPane("win_bed",-5.91,1.5,-6.1,Math.PI/2),this.switchPlate("bedroom",-1.29,1.25,-4.75,-Math.PI/2),this.ceilingLight("bedroom",-3.6,-5.5,{intensity:5,on:!1}),this.frame("frame_bed",-3.6,1.65,-3.09,Math.PI,"alone","Look at the photograph",.4),this.box(1.8,.55,.8,14277074,3.5,0,-7.5,{solid:!0}),this.box(1.6,.02,.62,new Zt({color:3491658,roughness:.05}),3.5,.552,-7.5),this.simple("bathtub",this.box(.06,.2,.06,11579568,4.3,.55,-7.5),"The bathtub tap"),this.box(.4,.42,.55,14474452,1.62,0,-7.55,{solid:!0}),this.box(.5,.82,.62,13223612,4.1,0,-5.4,{solid:!0});let h=this.box(.1,.09,.16,11184810,4.25,.83,-5.4);this.simple("sink",h,"Wash your face"),this.mirror(4.405,1.55,-5.4,-Math.PI/2,.75,1),this.cabinet("medcab",2.5,1.35,-4.7,.5,.6,Math.PI,12567744,"medicine cabinet"),this.box(.52,.62,.02,2763306,2.5,1.34,-4.57),this.simple("pills",this.cyl(.035,.11,13133342,2.6,1.37,-4.62),"Read the pill bottle"),this.switchPlate("bathroom",1.29,1.25,-5.3,Math.PI/2),this.ceilingLight("bathroom",2.8,-6.2,{intensity:4.2,color:14675688,on:!0,dist:6}),this.clock("hallclock",-1.1,1.75,-2.1,Math.PI/2,"Examine the clock"),this.frame("frame_hall",-1.095,1.55,-.6,Math.PI/2,"alone","Take down the photograph"),this.frame("frame_hall2",1.095,1.55,-.6,-Math.PI/2,"alone","Look at the photograph",.4),this.box(.3,.75,.8,4008991,-.93,0,3.4,{solid:!0}),this.simple("keybowl",this.cyl(.13,.06,7178886,-.93,.75,3.4),"Key bowl"),this.switchPlate("hall",1.11,1.25,2.5,-Math.PI/2),this.ceilingLight("hall",0,-1,{intensity:3.6,on:!0,dist:9}),this.ceilingLight("hall2",0,-6,{intensity:2,on:!0,dist:6}),this.box(.9,.42,2.3,4865871,-3.2,0,1.6,{solid:!0}),this.box(.25,.5,2.3,4274250,-2.85,.42,1.6,{solid:!0});for(let v of[-1.1,1.1])this.box(.9,.25,.18,4274250,-3.2,.42,1.6+v);this.box(.6,.35,1.1,4863526,-4.5,0,1.6,{solid:!0}),this.box(.5,.5,1.5,3154970,-6.65,0,1.6,{solid:!0}),this.box(.12,.75,1.25,921102,-6.7,.55,1.6),this.props.tv=this.plane(1.14,.65,new _e({color:328965}),-6.63,.925,1.6,Math.PI/2),this.simple("tv",this.props.tv,"Television"),this.box(.35,.8,.9,4008991,-6.7,0,-1.6,{solid:!0});let u=this.box(.22,.24,.42,8018486,-6.68,.8,-1.8);this.simple("radio",u,"Radio");let d=this.box(.24,.1,.32,3355448,-6.68,.8,-1.3);this.box(.02,.02,.08,11149858,-6.6,.9,-1.3),this.simple("recorder",d,"Cassette recorder"),this.box(1.6,1.9,.35,3088920,-4.4,0,-2.74,{solid:!0});for(let v=0;v<4;v++)for(let b=0;b<11;b++)this.box(.09,.3+(b*7+v)%3*.03,.2,[7024426,3099226,8022586,4151871][(b+v)%4],-5.05+b*.125,.12+v*.45,-2.52);this.simple("books",this.box(1.5,.4,.04,new _e({transparent:!0,opacity:0,depthWrite:!1}),-4.4,1,-2.4,{shadow:!1}),"Browse the books"),this.clock("livclock",-2.2,1.9,-2.9,0,"Look at the clock"),this.frame("frame_living",-6.9,1.8,1.6,Math.PI/2,"alone","Look at the photograph",.7),this.windowPane("win_liv",-4,1.5,5.9,Math.PI,1.6,1.1),this.lamp("livlamp",-2.3,1,3.6,{intensity:4.2,on:!1,color:16759664}),this.box(.5,.67,.5,4008991,-2.3,0,3.6,{solid:!0}),this.switchPlate("living",-1.29,1.25,1.75,-Math.PI/2),this.ceilingLight("living",-4.2,1.2,{intensity:4.5,on:!0}),this.box(3.2,.86,.62,7037523,3.4,0,5.6,{solid:!0}),this.box(3.3,.05,.68,2894376,3.4,.86,5.58),this.box(.55,.02,.4,10133664,3,.912,5.55);let f=this.box(.05,.25,.05,11579568,3,.91,5.82);this.simple("ktap",f,"Kitchen tap"),this.simple("glass",this.cyl(.045,.13,new Zt({color:12575982,transparent:!0,opacity:.55,roughness:.1}),2.45,.91,5.5),()=>this.game.story.flags.glass?"The glass":"Fill a glass of water"),this.windowPane("win_kit",3.2,1.6,5.9,Math.PI),this.cabinet("cupboard",4.55,.08,5.27,.75,.72,Math.PI,8024158,"cupboard");let p=this.mat(14211280,.35);this.box(.75,1.85,.06,p,5.95,0,5.87);for(let v of[-.355,.355])this.box(.04,1.85,.68,p,5.95+v,0,5.55);for(let v of[0,1.22,1.81])this.box(.75,.04,.68,p,5.95,v,5.55);this.colliders.push({x0:5.55,x1:6.35,z0:5.15,z1:5.9,y0:0,y1:1.85}),this.cabinet("fridge",5.95,.03,5.17,.75,1.18,Math.PI,13948108,"refrigerator"),this.cabinet("freezer",5.95,1.25,5.17,.75,.57,Math.PI,13948108,"freezer"),this.pickup("basementkey",new xt(new Ht(.14,.09,.14),new Zt({color:12574954,transparent:!0,opacity:.75,roughness:.1})),5.95,1.31,5.4,"Take the block of ice"),this.note("fridgenote",5.57,1.42,5.3,"Read the list",{}).rotation.z=Math.PI/2,this.box(1.1,.05,1.5,5914410,3.6,.72,2,{solid:!0});for(let[v,b]of[[-.48,-.68],[.48,-.68],[-.48,.68],[.48,.68]])this.box(.06,.72,.06,4008991,3.6+v,0,2+b);for(let[v,b]of[[2.75,2],[4.45,1.7]])this.box(.42,.05,.42,4863526,v,.45,b),this.box(.05,.5,.42,4863526,v+(v<3.6?-.2:.2),.45,b),this.box(.36,.45,.36,3088920,v,0,b,{solid:!0});this.simple("plates",this.cyl(.14,.02,14999764,3.3,.77,2.3),"The second plate"),this.cyl(.14,.02,14999764,3.9,.77,1.7),this.note("phonebill",3.7,.775,2.35,"Read the phone bill",{});let y=this.box(.14,.28,.08,9054754,2.2,1.25,-1.37);this.simple("wallphone",y,"Wall telephone"),this.note("calendar",6.4,1.6,4,"Read the calendar").rotation.z=Math.PI/2,this.switchPlate("kitchen",1.29,1.25,2.35,Math.PI/2),this.ceilingLight("kitchen",3.8,2.4,{intensity:5,color:16773328,on:!0}),this.box(2,.55,3.6,2569021,9.4,.28,2.3,{solid:!0}),this.box(1.8,.55,1.8,1844782,9.4,.83,2.5);for(let[v,b]of[[-1,-1.3],[1,-1.3],[-1,1.3],[1,1.3]]){let _=this.cyl(.3,.22,789516,9.4+v,0,2.3+b);_.rotation.z=Math.PI/2,_.position.y=.3}this.cabinet("glovebox",8.2,.62,1.2,.45,.2,-Math.PI/2,3490639,"glovebox"),this.note("halfphoto",8.3,.66,1.2,"Take torn photograph").scale.set(.7,1,.5),this.box(.5,.04,1.8,5917236,11.1,1,-.4),this.box(.5,.04,1.8,5917236,11.1,1.6,-.4),this.pickup("detector",new xt(new le(.11,.11,.05,18),this.mat(15262936,.5)),11.05,1.07,-.2,"Take CO detector");for(let v=0;v<3;v++)this.box(.35,.3,.4,9072458,11.05,1.64,-1+v*.55);this.simple("tools",this.box(1.6,.9,.5,5522222,7.7,0,5.6,{solid:!0}),"Workbench"),this.ceilingLight("garage",8.2,2.2,{intensity:5,color:13623528,on:!0}),this.switchPlate("garage",6.59,1.25,2.85,Math.PI/2),this.cabinet("stocab",3.9,.02,-4.02,.7,1.5,0,5919560,"metal cabinet");for(let v of[-.37,.37])this.box(.04,1.55,.36,4867130,3.9+v,0,-4.22,{solid:!0});this.box(.78,.04,.36,4867130,3.9,1.55,-4.22),this.box(.74,.03,.34,4867130,3.9,.7,-4.22),this.note("tape2",3.9,.75,-4.2,"Pick up cassette",{color:2500140}),this.box(.6,.55,.6,9072458,2,0,-4.05,{solid:!0}),this.box(.55,.45,.55,8020032,2,.56,-4.05),this.note("drawing",2,1.02,-4.05,"Take the child's drawing"),this.box(.7,.6,.6,9072458,2.1,0,-1.95,{solid:!0}),this.simple("boxes",this.box(.65,.5,.55,10124370,2.1,.61,-1.95),"Box marked KEEP");let g=new Jt;g.position.set(4.3,0,-3),this.scene.add(g);for(let v of[.05,.7,1.35,2])this.box(.22,.05,1.25,4863526,0,v,0,{parent:g});for(let v of[-.6,.6])this.box(.22,2.1,.05,4863526,0,0,v,{parent:g});this.box(.04,2.1,1.25,3088920,.09,0,0,{parent:g});for(let v=0;v<5;v++)this.box(.18,.2+v%3*.08,.16,[9072458,5595242,7031354][v%3],-.02,v<3?.75:1.4,-.4+v%3*.35+(v>2?.2:0),{parent:g});let x={x0:4.18,x1:4.52,z0:-3.65,z1:-2.35,y0:0,y1:2.15};this.colliders.push(x),this.props.shelf={group:g,col:x,open:!1},this.interact("shelf",g,"Heavy shelving unit"),this.ceilingLight("storage",2.8,-3,{intensity:3.2,on:!1,dist:5}),this.switchPlate("storage",1.29,1.25,-2.25,Math.PI/2);for(let[v,b,_,m]of[[-7,10,.1,8],[11.5,10,.1,8],[2.25,14,18.5,.1]])this.box(_,1.9,m,this.texMat(Ue.wood("#3a3128"),5,1),v,0,b,{solid:!0,sight:!0});this.cyl(.22,2.6,2891800,-4.5,0,11),this.colliders.push({x0:-4.75,x1:-4.25,z0:10.75,z1:11.25,y0:0,y1:2.6});for(let v=0;v<7;v++)this.cyl(.04,1.4,2891800,-4.5+Math.sin(v*2.4)*.45,2.1+v%3*.3,11+Math.cos(v*2.4)*.45).rotation.set(Math.cos(v*2.4)*.9,0,-Math.sin(v*2.4)*.9);this.box(.02,1.3,.02,7827552,-3.9,1.3,11.2);let T=this.box(.45,.06,.2,5914410,-3.9,1.25,11.2);this.props.swing=T,this.simple("swing",T,"The swing"),this.box(.5,.06,.35,7039588,4,0,11.5),this.simple("stone",this.box(.42,.5,.12,7828846,4,.06,11.65,{solid:!0}),"Small flat stone");let R=new cn(6979760,0);this.scene.add(R),this.game.lighting.add("porch",{x:.9,y:2.3,z:6.6,color:10138856,intensity:7,on:!0,dist:14}),this.game.lighting.add("moon",{x:-2,y:3.6,z:10.8,color:8558800,intensity:9,on:!0,dist:16}),this.buildHidden(),this.buildOther(t),this.buildFragments()}buildHidden(){this.box(.8,.05,1.4,4008991,7.45,.7,-3.4,{solid:!0}),this.note("herletter",7.3,.755,-3,"Read the letter"),this.frame("frame_hidden",7.89,1.5,-3.4,-Math.PI/2,"empty","The empty frame",.6),this.lamp("hidlamp",7.55,1.08,-3.95,{intensity:3.6,color:13208218,on:!0,dist:6}),this.box(.5,.45,.5,3088920,6.6,0,-3.3);let t=new xt(new Ht(1,2.12,.07),this.texMat(Ue.wood("#2a1a14"),.6,1.4));t.position.set(6.2,1.06,-5.9),t.castShadow=!0,this.scene.add(t),this.box(.07,.07,.06,11901528,6.55,1,-5.84),this.simple("farDoor",t,"A door that cannot fit here")}buildOther(t){let e="#8a8474",i="#566a70";this.floor(38.8,41.2,-16,14,this.texMat(Ue.wood("#47301f"),2,14)),this.wall("z",38.8,-16,14,e,e),this.wall("z",41.2,-16,14,e,e),this.wall("x",14,38.8,41.2,e,e);let n=this.texMat(Ue.wood("#5a3d28"),.6,1.4);for(let r=11;r>-15;r-=4)for(let[a,o]of[[38.9,1],[41.1,-1]])this.box(.05,2.1,.95,n,a,0,r),this.box(.05,.05,.05,11901528,a+o*.04,1.02,r+.3),this.frame(`cf${r}${o}`,a+o*.02,1.55,r-2,o*Math.PI/2,"hers",null,.4);for(let r=12,a=0;r>-16;r-=4,a++)this.ceilingLight("corr"+a,40,r,{intensity:2.6,color:12574936,on:!0,dist:6});this.simple("corridorExit",this.box(1,2.1,.08,n,40,0,13.88),"Go back"),this.floor(37,43,-22,-16,t.oak),this.wall("x",-16,37,43,e,i,[{c:40,w:2.4,hi:2.4}]),this.wall("x",-22,37,43,i,e),this.wall("z",37,-22,-16,i,e),this.wall("z",43,-22,-16,e,i),this.box(1.6,.55,2.1,7221034,41.9,0,-20.8,{solid:!0}),this.box(1.2,.05,.6,5192232,37.8,.72,-20.5,{solid:!0}),this.note("herjournal",37.8,.775,-20.35,"Read her journal"),this.note("herhalf",41.6,.57,-20.2,"Take torn photograph").scale.set(.7,1,.5),this.mirror(40,1.3,-21.9,0,.9,1.7),this.lamp("herlamp",37.6,1.1,-20.85,{intensity:4,color:10475728,on:!0}),this.clock("herclock",37.1,1.8,-19,Math.PI/2,"Look at the clock"),this.setClock("herclock",2,47)}buildFragments(){this.fragmentSpots=[[[-5.6,.03,-5.25],[-3,.03,-3.6]],[[1.55,.03,-6.9],[4.3,.03,-6.6]],[[-2.45,.45,2.4],[-6.3,.03,4.8]],[[6.3,.03,-1.3],[1.6,.03,-1.1]],[[11,.03,5.6],[7.1,.93,5.6]],[[-3.6,-2.97,-18.6],[3.7,-2.97,-15.2]],[[-4,.03,11],[4,.58,11.6]]],this.fragments=this.fragmentSpots.map((t,e)=>{let i=new xt(new Ht(.09,.006,.06),this.mat(14867659,.6));return this.pickup("frag"+e,i,...t[0],"Pick up a paper scrap")})}placeFragments(t){t.forEach((e,i)=>this.fragments[i].position.set(...this.fragmentSpots[i][e]))}setShelf(t){this.props.shelf.open=t,this.props.shelf.col.off=t}update(t){for(let n of this.doors.values()){let r=n.open?1:0;n.angle!==r&&(n.angle+=Math.sign(r-n.angle)*Math.min(Math.abs(r-n.angle),t*(n.slow?.12:2.2)),n.pivot.rotation.y=n.angle*n.angle*(3-2*n.angle)*1.7*n.swing)}for(let n of Object.values(this.props))n.target!==void 0&&(n.open+=(n.target-n.open)*Math.min(1,t*7),n.slide&&(n.slide.position.z=n.open*n.depth*.8),n.pivot&&(n.pivot.rotation.y=-n.open*1.8));let e=this.props.shelf;if(!e)return;let i=e.open?-1.75:-3;e.group.position.z+=(i-e.group.position.z)*Math.min(1,t*1.2),this.props.flame&&(this.props.flame.visible=!this.game.story.flags.valveOff&&Math.random()>.05);for(let n of["hallclock","livclock"]){let r=this.props[n];r?.running&&(r.acc+=t,r.acc>8&&(r.acc=0,this.setClock(n,r.m===59?r.h+1:r.h,(r.m+1)%60)))}}};var Ki=$i.player,Go=class{constructor(t,e){this.game=t,this.camera=e,this.pos=new L(-4,0,-5.6),this.yaw=-Math.PI/2,this.pitch=0,this.smoothYaw=this.yaw,this.smoothPitch=0,this.vy=0,this.air=0,this.eye=Ki.eye,this.bob=0,this.keys=new Set,this.moved=0,this.stillFor=0,this.vx=this.vz=0,this.dip=this.dipV=0,this.amp=0,this.roll=0,this.breathT=0,this.stamina=null,this.winded=!1}look(t,e){let i=.0022*this.game.settings.sensitivity;Math.abs(t)>600||Math.abs(e)>600||(this.yaw-=t*i,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-e*i)))}teleport(t,e,i){this.pos.set(t,Rn(t,e),e),this.vy=0,this.air=0,this.vx=this.vz=0,i!==void 0&&(this.yaw=this.smoothYaw=i)}forward(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}blocked(t,e){let i=Ki.radius,n=this.pos.y+this.air+.3,r=this.pos.y+this.air+(this.crouching?1.1:1.75);for(let a of this.game.env.colliders){if(a.off||a.y1<n||a.y0>r)continue;let o=Math.max(a.x0,Math.min(t,a.x1)),l=Math.max(a.z0,Math.min(e,a.z1));if((t-o)**2+(e-l)**2<i*i)return a}return null}update(t){let e=this.keys;if(this.hidden){let v=this.hidden;this.yaw=Math.max(v.yaw-.8,Math.min(v.yaw+.8,this.yaw)),this.pitch=Math.max(-.5,Math.min(.5,this.pitch)),this.smoothYaw=this.yaw,this.smoothPitch=this.pitch,this.moved=0,this.stillFor+=t,this.camera.position.set(v.x,v.y,v.z),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");return}let i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),n=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0);this.crouching=e.has("ControlLeft")||e.has("ControlRight")||e.has("KeyC");let r=(e.has("ShiftLeft")||e.has("ShiftRight"))&&!this.crouching&&(i||n);this.stamina!==null&&(this.winded&&this.stamina>.35&&(this.winded=!1),this.winded&&(r=!1),this.stamina=Math.max(0,Math.min(1,this.stamina+(r?-t/6:t/7))),this.stamina===0&&(this.winded=!0));let a=this.crouching?Ki.crouch:r?Ki.sprint:Ki.walk,o=0,l=0;if(i||n){let v=Math.hypot(i,n);i/=v,n/=v;let b=Math.sin(this.yaw),_=Math.cos(this.yaw);o=(-b*i+_*n)*a,l=(-_*i-b*n)*a}let c=1-Math.exp(-t*(i||n?11:14));this.vx+=(o-this.vx)*c,this.vz+=(l-this.vz)*c,!i&&!n&&Math.hypot(this.vx,this.vz)<.04&&(this.vx=this.vz=0);let h=0,u=Math.max(1,Math.ceil(t/.02));for(let v=0;v<u;v++)h+=this.slide(this.vx*t/u,this.vz*t/u);let d=Rn(this.pos.x,this.pos.z);e.has("Space")&&this.air<=.001&&!this.crouching&&(this.vy=Ki.jump),this.vy-=Ki.gravity*t,this.air+=this.vy*t,this.air<=0&&(this.vy<-3&&(this.game.audio.step(this.pos,!1,1.6),this.dipV=-.7),this.air=0,this.vy=0),this.pos.y+=(d-this.pos.y)*(1-Math.exp(-t*16)),this.moved=h,this.stillFor=h>.001?0:this.stillFor+t;let f=h/Math.max(t,1e-4),p=Math.floor(this.bob/Math.PI);if(h>.001&&this.air===0&&(this.bob+=h*3.6,Math.floor(this.bob/Math.PI)!==p)){let v=this.pos.x>1.2&&this.pos.z>-1.5;this.game.audio.step({x:this.pos.x,y:this.pos.y,z:this.pos.z},v,this.crouching?.25:r?1.3:.7),this.game.story.onFootstep()}this.sprinting=r&&f>2.4;let y=this.game.settings.motion;this.eye+=((this.crouching?Ki.crouchEye:Ki.eye)-this.eye)*(1-Math.exp(-t*9)),this.dipV+=(-this.dip*90-this.dipV*13)*t,this.dip+=this.dipV*t,this.amp+=(Math.min(1,f/Ki.walk)*(r?1.6:1)-this.amp)*(1-Math.exp(-t*7)),this.breathT+=t;let g=y?Math.abs(Math.sin(this.bob))*.036*this.amp-.018*this.amp+Math.sin(this.breathT*1.6)*.004:0,x=y?Math.cos(this.bob)*.016*this.amp:0,T=y?-n*.012-Math.cos(this.bob)*.0035*this.amp:0;this.roll+=(T-this.roll)*(1-Math.exp(-t*8));let R=72+(y&&this.sprinting?7:0);Math.abs(this.camera.fov-R)>.05&&(this.camera.fov+=(R-this.camera.fov)*(1-Math.exp(-t*7)),this.camera.updateProjectionMatrix()),this.smoothYaw=this.yaw,this.smoothPitch=this.pitch,this.camera.position.set(this.pos.x+Math.cos(this.yaw)*x,this.pos.y+this.eye+this.air+g+(y?this.dip:0),this.pos.z-Math.sin(this.yaw)*x),this.camera.rotation.set(this.pitch,this.yaw,this.roll,"YXZ")}slide(t,e){let i=this.blocked(this.pos.x,this.pos.z),n=(a,o)=>{let l=this.blocked(a,o);return!l||l===i},r=0;for(let[a,o]of[[t,0],[0,e]]){if(!a&&!o)continue;if(n(this.pos.x+a,this.pos.z+o)){this.pos.x+=a,this.pos.z+=o,r+=Math.hypot(a,o);continue}let l=Math.abs(a||o);if(!(l<Math.abs(a?e:t)))for(let c of[1,-1]){let h=a?0:c*.16,u=a?c*.16:0,d=this.pos.x+(a?0:c*l),f=this.pos.z+(a?c*l:0);if(n(this.pos.x+h+a,this.pos.z+u+o)&&n(d,f)){this.pos.x=d,this.pos.z=f,r+=l;break}}}return t&&!n(this.pos.x+Math.sign(t)*.02,this.pos.z)&&(this.vx*=.6),e&&!n(this.pos.x,this.pos.z+Math.sign(e)*.02)&&(this.vz*=.6),r}};var Vo=class{constructor(t){this.game=t,this.ray=new Bn,this.current=null}targets(){let t=this.game.env,e=[...t.solids];for(let i of t.interactables.values())i.enabled&&e.push(i.mesh);return e}find(t){this.ray.setFromCamera({x:0,y:0},t),this.ray.far=$i.reach;for(let e of this.ray.intersectObjects(this.targets(),!0)){let i=e.object,n=!0,r=null;for(let a=i;a;a=a.parent)a.visible||(n=!1),!r&&a.userData.interact&&(r=a.userData.interact);if(n)return r&&r.enabled?r:null}return null}update(t){if(this.game.extras.hidden){this.current=null,this.game.ui.prompt("Get out");return}this.current=this.find(t);let e=this.current?typeof this.current.label=="function"?this.current.label():this.current.label:"";this.game.ui.prompt(e)}use(){if(this.game.extras.hidden)return this.game.extras.unhide();this.current&&(this.game.director.noteUse(this.current.id),this.current.onUse())}},Wo=class{constructor(t){this.renderer=t,this.scene=new On,this.camera=new ye(40,1,.01,10),this.camera.position.z=1.15,this.scene.add(new pr(16777215,1.3));let e=new cn(16772829,1.6);e.position.set(1,1,2),this.scene.add(e),this.obj=null}open(t,e){this.close(),this.obj=t,t.position.y=.08,this.scene.add(t),this.onBack=e,this.zoom=1.15}close(){this.obj&&(this.scene.remove(this.obj),this.obj.traverse(t=>{t.geometry?.dispose(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.obj=null,this.onBack=null)}rotate(t,e){this.obj&&(this.obj.rotateOnWorldAxis(new L(0,1,0),t*.012),this.obj.rotateOnWorldAxis(new L(1,0,0),e*.012))}wheel(t){this.zoom=Math.max(.6,Math.min(1.8,this.zoom+t*.001))}get showingBack(){return this.obj?new L(0,0,1).applyQuaternion(this.obj.quaternion).z<-.55:!1}render(t){if(!this.obj)return;if(this.camera.aspect=t,this.camera.position.z=this.zoom/Math.min(1,t),this.camera.updateProjectionMatrix(),this.onBack&&this.showingBack){let n=this.onBack;this.onBack=null,n()}let e=this.renderer,i=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=i}};var Re={bednote:{title:"Note on the nightstand",cat:"messages",text:`Sam \u2014

Take the pill. Check your mail.
Drink a glass of water before you decide anything.

The furnace man can wait until next week.

(This is your handwriting.)`,again:`

Under the last line, pressed so hard the paper tore:
YOU HAVE READ THIS BEFORE.`},fridgenote:{title:"Grocery list",cat:"messages",text:`eggs
coffee
bread
oat milk
batteries (9V)

At the bottom, in a second hand, rounder than yours:
"the cherry yogurt!! not the other one"

You don't eat yogurt.`},calendar:{title:"Kitchen calendar",cat:"discoveries",text:`FEBRUARY

6th \u2014 N. arrives (crossed out)
7th \u2014 N. arrives
9th \u2014 dinner. DON'T start anything.
10th \u2014 furnace service (crossed out, "reschedule")

Every day after the 9th has been circled once, then left empty.`},phonebill:{title:"Telephone statement",cat:"discoveries",text:`ELLIS, S. \u2014 itemised calls

Feb 9   18:12   outgoing   2 min
Feb 10  02:47   INCOMING from: HOUSE EXTENSION (BASEMENT)   not answered   rang 52 seconds
Feb 10  07:31   outgoing   911

Someone has underlined 52 seconds three times.`},servicenotice:{title:"Envelope from Hearthside Heating",cat:"discoveries",text:`UNOPENED UNTIL NOW. Postmarked January 22.

URGENT: At your last inspection we found a cracked flue on the furnace. It can release carbon monoxide, which has no smell. Symptoms include headache, confusion, hearing voices and seeing people who are not there.

Do not use the furnace. Fit a working CO detector. Call us.`},drawing:{title:"Child's drawing",cat:"memories",text:`Crayon. A house with a red roof. Two children holding hands, labelled SAM and NORA.

In every upstairs window there is a third figure, very tall, with a white square where its face should be.

In a grown-up's writing: "Sam, age 8. Says the tall one 'lives in the remembering.'"

Sam's age. Not Nora's. You drew this.`},herletter:{title:"Letter, never sent",cat:"messages",text:`Sam,

You're asleep upstairs. I can hear the radiator tick. I'm sorry about dinner. I didn't mean that you only remember things the way that suits you.

I have a headache and I keep thinking somebody is standing on the stairs.

If I call you, please pick up.

\u2014 N.`},herjournal:{title:"Nora's journal",cat:"messages",text:`March 2
They say I found Sam at 7:31. I was on the cot. I woke up and Sam didn't.

March 9
Sam called me at 2:47 from the basement. I saw it was Sam and I turned the phone over.

April 1
The house keeps putting out two plates. I let it.

April 30
If I remember Sam hard enough, someone walks around downstairs. I don't think it's Sam. I think it's learning.`},medrecord:{title:"Scan: discharge summary",cat:"discoveries",text:`ST. BRIGID'S \u2014 patient: ELLIS, SAMUEL/SAMANTHA 'SAM'
Admitted Feb 10. Carbon monoxide poisoning, severe.
Patient reports a sister. Next of kin form lists NO SIBLINGS.
Note: confabulation is common. Do not argue with the patient. Do not agree.`}},Fc=`ELLIS, S. \u2014 'For sleep. One at night.'
The fill date is February 11.
The bottle holds sixty tablets. You count sixty.`,Ku=`N. & me, the lake.
Spare key is where we keep cold things.
\u2014 she says I always forget`,ju=[["Hearthside Heating","Your appointment","Hi Sam, no problem, we've moved your furnace visit to next week as requested. Please do read the letter we posted. It is important."],["Mum","Are you sleeping?","Love, you sounded foggy on the phone. You asked me twice how your sister was. Sweetheart, we should talk about that. Call me."],["(you)","READ WHEN YOU FORGET","The password is her name."]],Qu={"family_record.txt":`Ellis household, born to M. and D. Ellis:

1. Sam

(one child)`,"family_record (2).txt":`Ellis household, born to M. and D. Ellis:

1. Sam
2. Nora

Nora, deceased February 10.`,"family_record (3).txt":`Ellis household, born to M. and D. Ellis:

1. Nora

Sam, deceased February 10.`,"discharge_summary.pdf":Re.medrecord.text},Xo={tape1:{title:'Cassette: "BASEMENT \u2014 FEB"',lines:[["[A click. A woman laughing, close to the microphone.]",0],["NORA: Testing. Sam gave me the dungeon. Sam turned the spare room into a box museum.",1],["SAM (far off): It is one week.",.7],["NORA: It hums down here. The furnace. Do you hear it humming?",1],["NORA: ...Sam? Are you on the stairs?",1],["SAM (far off): I'm in the kitchen.",.7],["NORA: Then who is on the stairs.",1]]},tape2:{title:`Cassette: "when you can't sleep"`,lines:[["NORA: When you can't sleep we count the lights, remember? Dark first. All four dark.",1],["NORA: Then yours, by the bed. So you know where you are.",1],["NORA: Then the kitchen. Then the bathroom. The big light in the living room last.",1],["NORA: And the door in the storage room opens, and we go to the room we made up.",1],["NORA: One thing. In the long hall, never walk facing where you're going. It only lets you arrive if you're looking back.",1],['[Silence. Then your own voice, very close: "I remember it differently."]',.3]]}},ji=[{word:"SUPPER",pitch:392,at:[3.6,.07,2.3]},{word:"STAIRS",pitch:330,at:[3.6,-2.93,-14.2]},{word:"RINGING",pitch:494,at:[-5.55,.07,-3.82]},{word:"DARK",pitch:262,at:[9.6,.98,11.4]},{word:"MORNING",pitch:587,at:[7,.06,-1.05]}];Object.assign(Re,{rhyme:{title:"Card in the trunk",cat:"messages",text:`A counting song, in two children's handwriting.

First we sat to SUPPER,
then someone took the STAIRS,
then came all the RINGING,
then DARK got in the chairs,
and last of all comes MORNING,
and one of us is there.`},bells:{title:"What the bells said",cat:"discoveries",text:`When the last bell stops, a voice speaks from the floorboards:

'Not yet. You have not seen the other version.
Ring them again when you have.'`}});var Lr=[{id:"rules",at:[-2.65,.775,-3.6],cat:"messages",label:"Read the yellow note",color:14271066,title:"Yellow note on the desk",text:`IF YOU HEAR THREE BELLS

Get out of sight. Under the bed. In the coats. A wardrobe. The pantry.
Do not come out while it is in the room.
When it stops beside you, do not breathe.

This is my handwriting. I do not remember learning this.`},{id:"shedkey",at:[-.93,.76,3.7],cat:"discoveries",title:"Note by the key bowl",text:`Padlocked the shed again. Code is the dinner. You know the one.

Pole for the loft hatch is in there. Don't go up after dark.`},{id:"towel",at:[4.1,.83,-5.2],cat:"messages",title:"Damp paper",text:`Written on the back of a pharmacy bag:

'The mirror is slow tonight.'`},{id:"sofa",at:[-3.2,.43,.9],cat:"memories",title:"Down the side of the sofa",text:`A birthday card. 'To my BIG sister. You're still not the boss. Love, N.'

Big sister, or big brother, has been scribbled over so many times that the card is torn.`},{id:"piano",at:[-6.3,1.06,3.2],cat:"memories",title:"Sheet music",text:`A child's exercise, 'For Two Players.'

One part is fingered in pencil. The other part has been cut out with scissors.`},{id:"neighbor",at:[5,.92,5.45],cat:"messages",title:"Note from next door",text:"Hi Sam, not to complain, but someone was ringing a bell in your yard around 3 again. Tall person? Didn't answer when I called out. \u2014 Dee"},{id:"mechanic",at:[7.6,.93,5.45],cat:"events",title:"Workshop list",text:`seal flue (SOON)
new battery for alarm
hang her bells back up
stop hearing things`},{id:"gloves",at:[9.4,1.4,2.6],cat:"discoveries",title:"Under the wiper",text:`A parking stub dated February 10, 08:02.
ST. BRIGID'S \u2014 EMERGENCY.

You were not driven there. You drove.`},{id:"cellar",at:[-3.3,-1.98,-14.1],cat:"events",title:"Tally on cardboard",text:`Nights it has stood at the foot of the cot:
|||| |||| |||| ||||

The last four strokes are still wet.`},{id:"shed",at:[9.6,.955,10.4],cat:"memories",title:"Shed journal",text:`Took her bells down. Couldn't stand them. Put one here, one by the car, one under the supper table, one downstairs, one with her coat.

They belong on the rack upstairs, but not yet.`},{id:"attic1",at:[59,.68,.75],cat:"memories",title:"Height marks, copied out",text:`SAM 5 \u2014 N 3
SAM 8 \u2014 N 6
SAM 11 \u2014 N 9
TALL ONE \u2014 7 feet 2
TALL ONE \u2014 7 feet 2
TALL ONE \u2014 7 feet 2`},{id:"attic2",at:[65.5,.68,-.65],cat:"messages",title:"Page from a therapy workbook",text:`'Each time we remember, we rebuild. What we rebuild most often, we believe most.'

In the margin: 'So which one of us have I rebuilt?'`}],Be={keycard:{name:"Keycard",cat:"Keys",desc:"St. Brigid's. The photograph is scratched out."},fuse1:{name:"Fuse (pharmacy)",cat:"Puzzle items",desc:"For the panel in the boiler room."},fuse2:{name:"Fuse (theatre)",cat:"Puzzle items",desc:"For the panel in the boiler room."},fuse3:{name:"Fuse (laundry)",cat:"Puzzle items",desc:"For the panel in the boiler room."},wristband:{name:"Her wristband",cat:"Personal belongings",desc:"ELLIS, N."},hook:{name:"Hooked pole",cat:"Puzzle items",desc:"For a cord that hangs from a ceiling."},bell1:{name:'Bell "SUPPER"',cat:"Unusual objects",desc:"It rings louder than something this small should."},bell2:{name:'Bell "STAIRS"',cat:"Unusual objects",desc:"Cold as the basement."},bell3:{name:'Bell "RINGING"',cat:"Unusual objects",desc:"It was in the pocket of the fourth coat."},bell4:{name:'Bell "DARK"',cat:"Unusual objects",desc:"The clapper is wrapped in hair."},bell5:{name:'Bell "MORNING"',cat:"Unusual objects",desc:"Warm, as if just held."},hallphoto:{name:"Hallway photograph",cat:"Photographs",desc:"A framed photo from the lake. Drag to turn it over."},ice:{name:"Block of ice",cat:"Unusual objects",desc:"A key is frozen in the middle. Warm water would free it."},basementkey:{name:"Basement key",cat:"Keys",desc:"Still cold. It was frozen inside a block of ice."},storagekey:{name:"Storage room key",cat:"Keys",desc:"From inside the hallway clock. A paper tag says KEEP."},tape1:{name:"Cassette (basement)",cat:"Recordings",desc:"Play it on the recorder in the living room."},tape2:{name:"Cassette (sleep)",cat:"Recordings",desc:"Play it on the recorder in the living room."},phonebill:{name:"Telephone statement",cat:"Documents",desc:"",doc:"phonebill"},servicenotice:{name:"Heating company letter",cat:"Documents",desc:"",doc:"servicenotice"},drawing:{name:"Child's drawing",cat:"Documents",desc:"",doc:"drawing"},herletter:{name:"Unsent letter",cat:"Notes",desc:"",doc:"herletter"},battery:{name:"9V battery",cat:"Puzzle items",desc:"New. It was in your own drawer the whole time."},detector:{name:"CO detector (no battery)",cat:"Puzzle items",desc:"The battery bay is empty."},armed:{name:"CO detector (working)",cat:"Puzzle items",desc:"A green light. It belongs near the furnace."},halfphoto:{name:"Torn photograph (left)",cat:"Photographs",desc:"Half of a picture. A shoulder in a blue shirt."},herhalf:{name:"Torn photograph (right)",cat:"Photographs",desc:"Half of a picture. Long hair, a red coat."},whole:{name:"Whole photograph",cat:"Photographs",desc:"Two people. And between them, when you tilt it, a third."},fragments:{name:"Paper scraps",cat:"Unusual objects",desc:"Pieces of one torn page."}},td=[["battery","detector","armed"],["halfphoto","herhalf","whole"]],Nr=['Scrap 1: "...the first time, you said she laughed."','Scrap 2: "...the second time, you said she cried."','Scrap 3: "...each time you tell it, I build it again."','Scrap 4: "...I did not take her. I did not take you."','Scrap 5: "...I am what is left holding the shape."','Scrap 6: "...someone rang. Someone did not answer. I no longer know which."','Scrap 7: "...sit where it happened. Put out the light. Be still. I will tell you what I have."'],qo={discharged:{title:"DISCHARGED",text:`The doors part and the February air takes your breath.

Behind you every window on the ward is lit, and in one of them someone very tall lifts a hand. Not to stop you.

You have her wristband in your pocket. You do not remember picking it up, and you do not throw it away.`},visiting:{title:"VISITING HOURS",text:`You lie down on the red blanket and put the band round your own wrist. It fits.

The tall one draws the curtain.

'Which of you is visiting?' it asks, and for once nobody needs to answer. Two people breathe in the dark until morning, and it listens to both, and keeps both.`},bells:{title:"THE FIVE BELLS",text:`You ring them as the song has it, and the house rings back.

One by one the rooms fill with that night as it was, not as you tell it: her laughing at supper, you saying the cruel thing, her feet on the stairs, the telephone, your hand not moving, then your own hand, later, reaching for it from the cot while she did not answer.

Two memories. One night. Each of you the one who was left.

The tall one takes the bells from you, gently, and hangs them where neither of you can reach.

'Now it is kept,' it says. 'You may stop holding it.'`},call:{title:"THE CALL",text:`You pick up.

For fifty-two seconds there is breathing, and a furnace humming, and then her voice, thick and slow: 'Sam? I don't feel right.'

'I know,' you say. 'I'm coming down.'

You go down. The cot is empty. It was always going to be empty. But this time you went.

In the morning there is one plate on the table. You leave the chair pulled out.`},air:{title:"FRESH AIR",text:`The detector screams. You shut the valve, throw open the back door, and stand in the February air until your head clears.

No voices. No figure. A cracked flue explains all of it, the technician says, writing it down.

He asks, on his way out, whether your friend downstairs is all right.

'What friend?'

'Tall,' he says. 'Didn't say anything.'`},only:{title:"ONLY CHILD",text:`The photograph curls in the furnace. The blue shirt goes last.

Upstairs, one bed, one cup, one coat. Your mother says how well you sound. You have never had a sister. It is a relief to be so certain.

On the hall wall hangs a new photograph of you at the lake, smiling, with your arm around someone who has no face.`},other:{title:"THE OTHER VERSION",text:`You set the whole photograph in the empty frame and scratch out your own face until the paper gives.

Somewhere upstairs a woman wakes and says your name, then frowns, unsure who she means.

She will live here. She will put out two plates. You will walk the hall at night, very carefully, so as not to frighten her.

You are taller than you remember.`},stay:{title:"STAY",text:`You pull the blanket up. The radiator ticks. Someone sits down on the edge of the bed, and the mattress sinks.

'Again?' it asks, in your voice.

You nod.

Sam \u2014
Take the pill. Check your mail.
Drink a glass of water before you decide anything.`},rehearsal:{title:"WHAT IT REMEMBERED",text:`In the dark it kneels beside the cot and plays you everything it has.

You, telling the doctor she died. You, telling your mother she never existed. You, at eight, inventing a room. Her, at thirty, telling it the other way round.

It has no face because nobody ever gave it one that lasted.

'Which should I keep?'

For the first time, you say: 'I don't know.'

It waits with you until morning. The furnace is off. The phone does not ring. Neither of you needs it to.`}},ed=[null,"Read the note by the bed. The kitchen has the glass; the computer is on your desk.","The hallway photograph has something written behind it. Keep cold things in mind, then warm water.","Play the cassette. The telephone statement on the kitchen table gives a time. Set the hallway clock to it.","Play the cassette from the metal cabinet. All four lights off, then on in her order.","The hidden room. In the long hall, only arrive while looking behind you.","There is more than one way to end this. The basement, the garage, the yard, the hidden room, your bed."],Dr=[null,"FAMILIAR","SOMETHING IS WRONG","THE DISAGREEMENT","THE HOUSE REMEMBERS","THE OTHER VERSION","WHAT YOU REMEMBER"],id=`THE THINGS YOU REMEMBER

A psychological horror game.
Built with Three.js and the Web Audio API.
Every texture and sound is generated by the game itself.

Headphones recommended. Lights off.`;var Yo=class{constructor(t){this.game=t,this.items=[]}has(t){return this.items.includes(t)}add(t,e){this.has(t)||(this.items.push(t),e||(this.game.ui.toast(`Taken: ${Be[t].name}`),this.game.audio.rustle()))}remove(t){this.items=this.items.filter(e=>e!==t)}combine(t,e){let i=td.find(([n,r])=>n===t&&r===e||n===e&&r===t);return i?(this.remove(t),this.remove(e),this.add(i[2]),this.game.story.onCombine(i[2]),i[2]):null}model(t){let e=o=>new Zt(o),i=(o,l,c=.6,h=.6)=>{let u=e({color:13617332});return new xt(new Ht(c,h,.015),[u,u,u,u,e({map:o}),e({map:l})])},n=Be[t].doc;if(n)return i(Ke(Re[n].text,{size:19}),Ke(n==="drawing"?"it counts too":"",{size:30}),.66,.66);if(t==="hallphoto")return i(Ji(this.game.story.chapter>=4?"closer":"two"),Ke(this.game.story.backText(),{size:34,w:512,h:384}),.68,.51);if(t==="whole")return i(Ji("closer"),Ke(`WHICH ONE OF YOU
IS TELLING IT?`,{size:40,w:512,h:384}),.68,.51);if(t==="halfphoto")return i(Ji("alone"),Ke("...she says I",{size:36}),.34,.5);if(t==="herhalf")return i(Ji("hers"),Ke("...always forget.",{size:36}),.34,.5);let r=new Jt,a=(o,l,c=0,h=0,u={})=>{let d=new xt(o,e({color:l,roughness:.4,...u}));return d.position.set(c,h,0),r.add(d),d};if(t==="keycard")a(new Ht(.5,.32,.02),14209594),a(new Ht(.13,.16,.025),2236962,-.14,.02);else if(t.startsWith("fuse")){a(new le(.09,.09,.34,20),14206090).rotation.z=1.2;for(let o of[-1,1])a(new le(.1,.1,.07,20),10066329,o*-.18,o*.07,{metalness:.8}).rotation.z=1.2}else if(t==="wristband")a(new De(.22,.04,8,32),15262936).rotation.x=.7;else if(t.startsWith("bell"))a(new le(.08,.24,.32,28),13215306,0,0,{metalness:.7}),a(new li(.07,14,10),13215306,0,.21,{metalness:.7});else if(t==="hook")a(new le(.02,.02,.8,10),9073744).rotation.z=.7,a(new De(.07,.016,8,16,4),10066329,-.27,.32);else if(t==="ice")a(new Ht(.46,.34,.34),12574954,0,0,{transparent:!0,opacity:.45,roughness:.05,depthWrite:!1}),a(new De(.06,.018,8,16),11901528,-.08),a(new Ht(.2,.03,.02),11901528,.07);else if(t==="basementkey"||t==="storagekey"){a(new De(.1,.028,10,24),11901528,-.18,0,{metalness:.7}),a(new Ht(.36,.045,.03),11901528,.09,0,{metalness:.7}),a(new Ht(.04,.09,.03),11901528,.22,-.06,{metalness:.7});let o=i(Ke(t==="storagekey"?"KEEP":"DOWN",{size:120}),Ke(t==="storagekey"?`clock time:
when it rang`:"don't",{size:70}),.18,.18);o.position.set(-.2,-.22,0),r.add(o)}else if(t==="tape1"||t==="tape2"){a(new Ht(.56,.36,.06),2236968);let o=i(Ke(t==="tape1"?`BASEMENT
FEB`:`when you
can't sleep`,{size:80}),Ke(`side B:
erased`,{size:70}),.4,.15);o.position.set(0,.07,.03),r.add(o);for(let l of[-.12,.12])a(new De(.035,.012,8,16),14540253,l,-.08).position.z=.035}else if(t==="battery"){a(new Ht(.22,.36,.13),12749602);for(let o of[-.05,.05])a(new le(.028,.028,.05,10),13421772,o,.2)}else if(t==="detector"||t==="armed"){a(new le(.28,.28,.1,32),15262936).rotation.x=Math.PI/2,a(new li(.025,10,8),t==="armed"?2293589:3355443,.14,.1,{emissive:t==="armed"?1148979:0}).position.z=.06;let o=i(Ke(`CO ALARM
Do not remove
battery`,{size:56}),Ke(t==="armed"?"OK":"EMPTY",{size:110}),.22,.22);o.rotation.y=Math.PI,o.position.z=-.06,r.add(o)}else for(let o=0;o<5;o++){let l=a(new Ht(.2,.13,.008),14867659,o%3*.17-.17,o%2*.14-.07);l.rotation.z=o*.7}return r}},nd={memories:"Memories",events:"Events",photographs:"Photographs",messages:"Messages",unexplained:"Unexplained",discoveries:"Important discoveries"},$o=class{constructor(t){this.game=t,this.entries=[]}has(t){return this.entries.some(e=>e.id===t)}add(t,e,i,n,r){return this.has(t)?!1:(this.entries.push({id:t,cat:e,title:i,text:n}),r||this.game.ui.toast("Journal updated"),!0)}};var qg=(s,t,e)=>new L(s,t,e),Zo=class{constructor(t){this.game=t,this.history=[],this.moved=[],this.registry=this.define()}count(t){return this.history.filter(e=>e.id===t).length}eligible(t,e){let i=this.game;return!(i.story.chapter<t.ch||this.count(t.id)>=(t.max??1)||this.history.slice(-5).some(r=>r.id===t.id)||t.near&&!t.near.includes(e)||t.away&&t.away.includes(e)||t.unseen&&i.entity.visibleToPlayer(qg(...t.unseen))||t.when&&!t.when())}run(t){this.history.push({id:t.id,chapter:this.game.story.chapter,room:Zi(this.game.player.pos.x,this.game.player.pos.z)}),t.run(t.variant?.()??0)}trigger(t){let e=this.registry.find(i=>i.id===t);return e&&this.run(e),!!e}persist(t){this.moved.push(t),this.apply(t)}apply(t){let e=this.game.env;t[0]==="photo"&&e.setPhoto(t[1],t[2]),t[0]==="clock"&&(e.setClock(t[1],t[2],t[3]),e.props[t[1]].running=!1),t[0]==="shift"&&e.props[t[1]].group.position.set(...t[2]),t[0]==="tilt"&&(e.props[t[1]].group.rotation.z=t[2]),t[0]==="chair"&&this.spawnChair(t[1],t[2]),t[0]==="handprint"&&e.props[t[1]].glass.material.emissive.setHex(3359322),t[0]==="writing"&&this.spawnWriting(...t.slice(1)),t[0]==="light"&&this.game.lighting.set(t[1],t[2])}restore(t,e){this.history=t||[],this.moved=[],(e||[]).forEach(i=>this.persist(i))}spawnChair(t,e){let i=this.game.env;i.box(.42,.05,.42,4863526,t,.45,e),i.box(.42,.55,.05,4863526,t,.45,e+.2);for(let n of[-.17,.17])for(let r of[-.17,.17])i.box(.04,.45,.04,4008991,t+n,0,e+r)}spawnWriting(t,e,i,n,r){let a=document.createElement("canvas");a.width=512,a.height=128;let o=a.getContext("2d");o.fillStyle="rgba(25,8,6,0.9)",o.font="italic 46px Georgia",o.textAlign="center",o.fillText(r,256,78);let l=new oi(a);this.game.env.plane(1.5,.375,new Zt({map:l,transparent:!0}),t,e,i,n)}sighting(t,e){let i=this.game.entity.spot(t,!1);i&&this.game.entity.appear(i,e)}define(){let t=this.game,e=()=>t.audio,i=()=>t.env,n=(l,c,h)=>t.journal.add("x_"+l,"unexplained",c,h),r=()=>t.player.pos,a=(l,c=1.3)=>{let h=t.player.forward();return{x:r().x-h.x*l,y:r().y+c,z:r().z-h.z*l}};return[{id:"steps_hall",cat:"C",ch:2,max:3,away:["hallway"],variant:(l=>()=>Math.floor(Math.random()*l))(2),run:l=>e().footsteps(l?{x:0,z:-7}:{x:0,z:5},l?{x:0,z:2}:{x:0,z:-4},8,.62,2.2)},{id:"door_far",cat:"C",ch:2,max:2,run:()=>e().slam(r().z<-1?{x:6.5,z:2}:{x:-1.2,z:-5.5})},{id:"pipes",cat:"C",ch:1,max:4,run:()=>e().pipes({x:2.5,y:.5,z:-7})},{id:"voices",cat:"C",ch:2,max:2,away:["kitchen"],run:()=>{e().murmur({x:3.6,y:1.2,z:2},16,190),e().murmur({x:3,y:1.2,z:1.4},7,120),t.ui.subtitle("[Two people talking quietly in the kitchen]")}},{id:"knock_below",cat:"C",ch:2,max:2,away:["basement"],run:()=>{e().knock({x:0,y:-1.5,z:-10},3,.7),t.ui.subtitle("[Three knocks, from under the floor]")}},{id:"knock_closet",cat:"C",ch:4,near:["bedroom"],unseen:[-5.3,1,-4.2],run:()=>{e().knock({x:-5.6,y:1.2,z:-4.2},2,.3),t.ui.subtitle("[Knocking. From inside the closet.]"),n("closet","The closet","Something knocked from the inside.")}},{id:"breath",cat:"C",ch:3,max:3,when:()=>t.player.stillFor>2.5,run:()=>{e().silence(6),e().breath(a(.55,1.75),1.6),t.ui.subtitle("[Breathing, just behind your ear]")}},{id:"whisper",cat:"C",ch:3,max:3,run:()=>{e().whisper(a(1.4,1.6),9),t.ui.subtitle('[A whisper: "...you left it ringing..."]')}},{id:"silence",cat:"C",ch:2,max:3,run:()=>e().silence(14)},{id:"follow_steps",cat:"C",ch:3,max:3,when:()=>t.player.stillFor<.3,run:()=>{t.story.echoArmed=!0}},{id:"lure_basement",cat:"C",ch:2,max:2,away:["basement"],when:()=>t.director.avoids("basement"),run:()=>{e().murmur({x:2,y:-2,z:-15},10,230),e().creak({x:0,y:-1,z:-10},2),t.ui.subtitle("[Downstairs, someone is humming]")}},{id:"hum_stops",cat:"C",ch:3,max:2,away:["bathroom"],run:()=>e().loop("humming",{x:3.8,y:1.2,z:-6},{kind:"static",gain:.07,stopNear:2.6,onStop:()=>e().creak({x:3.5,y:.6,z:-7.5})})},{id:"clock_wrong",cat:"A",ch:2,unseen:[-2.2,1.9,-2.9],run:()=>this.persist(["clock","livclock",2,47])},{id:"light_off",cat:"A",ch:2,max:3,away:["kitchen"],unseen:[3.8,2.4,2.4],when:()=>t.lighting.isOn("kitchen")&&!(t.story.flags.tape2&&!t.story.flags.shelf),run:()=>{t.lighting.set("kitchen",!1),e().click({x:1.3,y:1.2,z:2.3})}},{id:"frame_tilt",cat:"A",ch:2,unseen:[1.1,1.55,-.6],run:()=>this.persist(["tilt","frame_hall2",.13])},{id:"door_shift",cat:"A",ch:2,max:3,unseen:[-1.2,1.1,1],when:()=>!i().doors.get("door_living").open,run:()=>i().setDoor("door_living",!0)},{id:"door_slow",cat:"A",ch:3,max:2,near:["hallway"],when:()=>!i().doors.get("door_bathroom").open,run:()=>{let l=i().doors.get("door_bathroom");l.slow=!0,i().setDoor("door_bathroom",!0),e().creak(l.pos,6),t.after(9,()=>l.slow=!1)}},{id:"extra_chair",cat:"A",ch:3,away:["kitchen"],unseen:[3.6,.6,.9],run:()=>{this.persist(["chair",3.55,.95]),e().creak({x:3.6,y:.2,z:1},.5)}},{id:"aged",cat:"A",ch:4,away:["living"],unseen:[-6.9,1.8,1.6],run:()=>this.persist(["photo","frame_living","empty"])},{id:"peek_hall",cat:"B",ch:2,max:3,near:["hallway","living","kitchen","bedroom"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[0,-7.5],[.6,5.3],[0,-10.5]],{hold:.45})},{id:"yard",cat:"B",ch:2,max:2,near:["kitchen","living"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[3.2,7.6],[-4,7.8]],{hold:1.3,life:80,silent:!0})},{id:"mirror",cat:"B",ch:2,max:3,near:["bathroom","herroom"],run:()=>{t.entity.haunt(14),n("mirror","The mirror","In the mirror it stood behind me. The room behind me was empty.")}},{id:"cellar_figure",cat:"B",ch:3,max:2,near:["basement"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[-3,-17.5],[3,-13],[-3.2,-12.8]],{hold:.7})},{id:"room_figure",cat:"B",ch:3,max:3,when:()=>t.director.sightingReady(),run:()=>this.sighting([[-5.2,-5.6],[-5.8,4.8],[5.2,0],[2.2,-7],[10,-.8],[0,4.8],[0,-6.5]],{hold:.6})},{id:"window_face",cat:"B",ch:4,near:["bedroom","living"],when:()=>t.director.sightingReady(),run:()=>{this.persist(["handprint",r().z<-3?"win_bed":"win_liv"]),e().knock(r().z<-3?{x:-6,z:-6.1}:{x:-4,z:6},1),n("window","The window","One knock on the glass. A pale smear where a hand would be.")}},{id:"flash_fault",cat:"B",ch:3,max:2,when:()=>t.lighting.flashOn,run:()=>{t.lighting.flashFault=1.6,e().silence(7),t.after(1.5,()=>{let l=t.player.forward(),c=t.entity.spot([[r().x+l.x*3.4,r().z+l.z*3.4]],!0);c&&!t.player.blocked(c.x,c.z)&&t.entity.appear(c,{hold:.35,life:2})})}},{id:"flicker",cat:"B",ch:2,max:5,run:()=>t.lighting.flicker(r().z<-3?"hall2":"hall",2.5)},{id:"tv_self",cat:"B",ch:3,max:2,near:["living"],run:()=>t.story.tvFeed(16)},{id:"tv_elsewhere",cat:"B",ch:2,away:["living","backyard"],run:()=>t.story.tvFeed(40,[-1,-1.2,-17])},{id:"swing",cat:"B",ch:3,max:2,run:()=>t.story.swingFor(30)},{id:"hall_photo2",cat:"D",ch:3,unseen:[1.1,1.55,-.6],run:()=>this.persist(["photo","frame_hall2","blank"])},{id:"bed_photo",cat:"D",ch:2,unseen:[-3.6,1.65,-3.1],run:()=>this.persist(["photo","frame_bed","two"])},{id:"bed_photo_b",cat:"D",ch:4,unseen:[-3.6,1.65,-3.1],run:()=>this.persist(["photo","frame_bed","wrong"])},{id:"writing",cat:"D",ch:4,unseen:[0,1.5,5.9],away:["hallway"],run:()=>{this.persist(["writing",-1.11,1.15,4.6,Math.PI/2,"you let it ring"]),e().rustle({x:-1,z:4.6})}},{id:"writing_bath",cat:"D",ch:5,unseen:[2.8,1.8,-7.9],run:()=>this.persist(["writing",2.8,1.6,-7.91,0,"that is not how it happened"])},{id:"contradict",cat:"D",ch:3,max:1,run:()=>t.journal.add("m_contra","memories","The lake (again)","I remember the lake. I was alone. I remember being glad to be alone.")},{id:"wallphone_ring",cat:"E",ch:3,max:2,away:["kitchen"],run:()=>t.story.ringWall()},{id:"radio_on",cat:"E",ch:3,max:2,away:["living"],run:()=>{t.story.setRadio(!0)}},{id:"drawer_open",cat:"E",ch:2,max:2,away:["bedroom"],run:()=>i().setOpen("nightdrawer",!0,!0)},{id:"cabinets",cat:"E",ch:4,max:2,near:["kitchen"],unseen:[4.55,.4,5.2],run:()=>{i().setOpen("cupboard",!0),i().setOpen("fridge",!0),i().setOpen("freezer",!0)}},{id:"under_bed",cat:"E",ch:5,near:["bedroom"],run:()=>{e().breath({x:-4.9,y:.15,z:-6.6},1.4),e().creak({x:-4.9,y:.3,z:-6.6},1.5),t.ui.subtitle("[Something shifts its weight under the bed]")}}]}};var Jo=$i.director,Ko=class{constructor(t){this.game=t,this.reset()}reset(t){Object.assign(this,{time:0,next:25,visits:{},spent:{},uses:{},flashTime:0,room:"bedroom",alone:0,returned:null,beat:0},t||{})}serialize(){let{time:t,next:e,visits:i,spent:n,uses:r,flashTime:a,room:o,alone:l}=this;return{time:t,next:e,visits:i,spent:n,uses:r,flashTime:a,room:o,alone:l}}noteUse(t){this.uses[t]=(this.uses[t]||0)+1;let e=this.game;e.story.chapter>=2&&(t==="frame_hall2"&&this.uses[t]===3&&e.distortion.persist(["photo","frame_hall2","wrong"]),t==="frame_living"&&this.uses[t]===3&&e.distortion.persist(["photo","frame_living","blank"]),t==="door_bathroom"&&this.uses[t]===6&&(e.audio.knock({x:1.3,z:-6.2},1),e.ui.subtitle("[One knock, from the other side]")))}avoids(t){return this.game.story.chapter>=2&&(this.spent[t]||0)<12}sightingReady(){return this.game.entity.time-this.game.entity.lastSighting>Jo.sightingGap}onSighting(){let t=this.game.entity.sightings;this.next=Math.max(this.next,this.time+Jo.calmAfterMajor);let e=Uc[this.room]?.name.toLowerCase()||"house";this.game.journal.add("sight"+Math.min(t,4),"unexplained",["A shape","Again","The same height","It knows the house"][Math.min(t,4)-1],[`Someone tall, seen from the ${e}. Gone when I looked properly.`,"No face. A white rectangle where the face goes.","It tilts its head the way I do when I am trying to remember.","It is not chasing me. It is waiting for me to get something right."][Math.min(t,4)-1])}weight(t,e){let i=1,n=this.game.distortion.count(t.id);i/=1+n*2;let r=this.game.distortion.history.at(-1);return(r&&this.game.distortion.registry.find(o=>o.id===r.id))?.cat===t.cat&&(i*=.25),t.ch===this.game.story.chapter&&(i*=2.2),t.near?.includes(e)&&(i*=2),e==="hallway"&&(this.visits.hallway||0)>6&&["peek_hall","frame_tilt","writing","door_slow"].includes(t.id)&&(i*=2.5),t.id==="lure_basement"&&(i*=3),t.cat==="B"&&this.sightingReady()&&(i*=1.6),t.id==="flash_fault"&&this.flashTime>this.time*.4&&(i*=3),this.alone>45&&t.cat==="C"&&(i*=1.8),i}choose(){let t=this.game,e=Zi(t.player.pos.x,t.player.pos.z),i=t.distortion.registry.filter(a=>t.distortion.eligible(a,e));if(!i.length)return null;let n=i.map(a=>this.weight(a,e)),r=Math.random()*n.reduce((a,o)=>a+o,0);return i.find((a,o)=>(r-=n[o])<=0)||i.at(-1)}update(t){let e=this.game,i=e.player.pos,n=Zi(i.x,i.z);this.time+=t,e.lighting.flashOn&&(this.flashTime+=t),this.spent[n]=(this.spent[n]||0)+t,n!==this.room?(this.alone=0,(this.visits[n]||0)>=2&&e.story.chapter>=2&&Math.random()<.3&&(this.next=Math.min(this.next,this.time+3)),this.visits[n]=(this.visits[n]||0)+1,this.room=n):this.alone+=t;let r=e.story.chapter;if(e.audio.setTension(Math.min(1,(r-1)/5+(e.entity.active?.5:0))),r>=4&&this.alone>20&&(this.beat-=t,this.beat<=0&&(this.beat=1.15,e.audio.heartbeat(.3))),this.time<this.next||e.entity.active||e.extras.visit||e.story.quiet())return;let a=this.choose(),o=Jo.interval[r];this.next=this.time+(a?o*(1+(Math.random()*2-1)*Jo.jitter):8),a&&e.distortion.run(a)}};var Yg=L;function $g(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.fillStyle="#4a4248",t.fillRect(0,0,256,256);for(let i=0;i<5e3;i++){let n=20+Math.random()*90;t.fillStyle=`rgba(${n},${n*.85},${n*.9},0.35)`,t.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2+Math.random()*5)}for(let i=0;i<40;i++){t.strokeStyle=`rgba(${Math.random()<.5?"70,8,18":"12,10,20"},0.75)`,t.lineWidth=.6+Math.random()*1.6,t.beginPath();let n=Math.random()*256,r=Math.random()*256;t.moveTo(n,r);for(let a=0;a<7;a++)n+=Math.random()*24-12,r+=Math.random()*30-8,t.lineTo(n,r);t.stroke()}let e=new oi(s);return e.colorSpace=Ie,e.wrapS=e.wrapT=Bi,e}function Zg(){let s=document.createElement("canvas");s.width=256,s.height=288;let t=s.getContext("2d"),e=(r,a,o,l,c,h="rgba(0,0,0,0)")=>{t.save(),t.translate(r,a),t.scale(o,l);let u=t.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,c),u.addColorStop(.55,c),u.addColorStop(1,h),t.fillStyle=u,t.beginPath(),t.arc(0,0,1,0,7),t.fill(),t.restore()};t.beginPath();for(let r=0;r<=46;r++){let a=r/46*Math.PI*2,o=1-r%2*.07-Math.random()*.1;t[r?"lineTo":"moveTo"](128+Math.cos(a)*122*o,144+Math.sin(a)*140*o)}t.closePath(),t.clip(),t.fillStyle="#8f8678",t.fillRect(0,0,256,288);for(let r=0;r<2600;r++){let a=40+Math.random()*110;t.fillStyle=`rgba(${a},${a*.9},${a*.78},0.3)`,t.fillRect(Math.random()*256,Math.random()*288,2+Math.random()*6,1+Math.random()*4)}e(128,150,40,90,"rgba(160,150,135,0.45)");for(let[r,a,o,l]of[[80,112,40,31],[180,104,33,44]]){e(r,a,o*1.5,l*1.5,"rgba(45,12,14,0.75)"),e(r,a,o,l,"#030000","rgba(20,0,0,0.6)");for(let c=0;c<6;c++){let h=r+(Math.random()-.5)*o,u=a+l*.6;t.strokeStyle=`rgba(8,0,2,${.5+Math.random()*.4})`,t.lineWidth=1.5+Math.random()*5,t.beginPath(),t.moveTo(h,u);for(let d=0;d<6;d++)h+=Math.random()*8-4,u+=8+Math.random()*14,t.lineTo(h,u),t.lineWidth*=.85;t.stroke()}}e(121,172,6,15,"rgba(15,4,4,0.9)"),e(141,174,5,12,"rgba(15,4,4,0.9)"),e(128,268,66,52,"#040000","rgba(40,6,8,0.7)"),t.strokeStyle="rgba(30,8,8,0.8)";for(let r=0;r<26;r++){t.lineWidth=.5+Math.random()*1.6,t.beginPath();let a=Math.random()*256,o=Math.random()*288;t.moveTo(a,o);for(let l=0;l<4;l++)a+=Math.random()*50-25,o+=Math.random()*30-15,t.lineTo(a,o);t.stroke()}let i=t.createRadialGradient(128,144,60,128,144,150);i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(12,4,4,0.92)"),t.fillStyle=i,t.fillRect(0,0,256,288);let n=new oi(s);return n.colorSpace=Ie,n}function Mi(s,t,e,i,n=9){let r=new le(e,i,t,n,7,!1),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=c/t+.5,u=1+.55*Math.max(0,Math.abs(h-.5)*2-.7)/.3,d=1+Math.sin(a.getX(l)*91+c*37)*.14+Math.sin(a.getZ(l)*77-c*53)*.12;a.setX(l,a.getX(l)*u*d),a.setZ(l,a.getZ(l)*u*d)}r.computeVertexNormals(),r.translate(0,-t/2,0);let o=new xt(r,s);return o.castShadow=!0,o}var je=(s,t,e,i)=>{let n=new Jt;return n.position.set(t,e,i),s.add(n),n};function Oc(){let s=new Jt,t=new Zt({map:$g(),color:9207944,roughness:.55,metalness:.05});t.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0);
 gl_FragColor.rgb += vec3(0.10, 0.11, 0.15) * rim;`)};let e=new _e({color:327680}),i=new Zt({color:12431505,roughness:.35,emissive:2761752}),n=new Zt({color:1709072,roughness:.25}),r=new _e({color:16773848,fog:!1}),a={root:s};a.hips=je(s,0,1.12,0),a.spine=je(a.hips,0,0,0);let o=Mi(t,.42,.075,.1);o.position.y=.42,a.spine.add(o),a.chest=je(a.spine,0,.42,0);let l=Mi(t,.46,.185,.07,12);l.position.y=.44,l.scale.z=.62,a.chest.add(l);for(let v=0;v<5;v++)for(let b of[-1,1]){let _=new xt(new De(.13-v*.012,.011,5,12,2.3),t);_.position.set(b*.012,.36-v*.065,.012),_.rotation.set(Math.PI/2,0,b>0?-.9:1.75),a.chest.add(_)}for(let v=0;v<9;v++){let b=new xt(new vn(.028,.085,6),t);b.position.set(0,-.3+v*.09,-.11-Math.sin(v/8*Math.PI)*.03),b.rotation.x=-1.8,a.chest.add(b)}a.neck=je(a.chest,0,.44,.02);let c=Mi(t,.26,.04,.052);c.position.y=.25,a.neck.add(c),a.head=je(a.neck,0,.27,.02);let h=new xt(new li(.13,18,14),t);h.scale.set(.86,1.18,.95),h.position.y=.06,a.head.add(h);let u=new xt(new li(.07,12,10),e);u.scale.set(1.05,1.55,.6),u.position.set(0,-.065,.09),a.head.add(u);let d=new Zt({color:2491914,roughness:.6}),f=new xt(new De(.066,.009,5,17),d);f.scale.set(1.08,1.6,1),f.position.set(0,-.065,.112),a.head.add(f);for(let v=0;v<22;v++){let b=v/22*Math.PI*2,_=Math.cos(b)*.062,m=Math.sin(b)*.092,w=.016+v*7%5*.005,I=new xt(new vn(.0038,w,4),i);I.position.set(_*.86,-.065+m*.88,.128),I.rotation.z=b+Math.PI/2,a.head.add(I)}a.jaw=je(a.head,0,-.03,.04);let p=new xt(new De(.062,.018,6,14,Math.PI),t);p.position.set(0,-.055,.06),p.rotation.set(.35,0,Math.PI),a.jaw.add(p);let y=(v,b,_,m)=>{for(let w=0;w<9;w++){let I=(w/8-.5)*2,A=new xt(new vn(.0065,.028+w%3*.013,5),i);A.position.set(I*.052,b-I*I*.012*(m?1:-1),_-I*I*.028),A.rotation.x=m?Math.PI:0,v.add(A)}};y(a.head,-.012,.128,!0),y(a.jaw,-.092,.085,!1);let g=new Ne(.2,.225,14,10),x=g.attributes.position;for(let v=0;v<x.count;v++)x.setZ(v,-((x.getX(v)/.11)**2)*.052-(x.getY(v)/.14)**2*.022);g.computeVertexNormals();let T=Zg(),R=new xt(g,new Zt({map:T,emissive:16777215,emissiveMap:T,emissiveIntensity:.12,color:9274748,roughness:.8,alphaTest:.5}));R.position.set(.003,.08,.142),R.rotation.z=-.1,a.head.add(R);for(let[v,b,_]of[[-.036,.106,.0058],[.039,.112,.0034]]){let m=new xt(new ln(_,8),r);m.position.set(v,b,.1438),a.head.add(m)}for(let v=0;v<26;v++){let b=Mi(e,.18+Math.random()*.34,.003,.001,3),_=Math.PI*.55+v/25*Math.PI*.9+Math.PI/2;b.position.set(Math.cos(_)*.105,.14-Math.random()*.05,Math.sin(_)*.11-.01),b.rotation.z=Math.cos(_)*.16,b.castShadow=!1,a.head.add(b)}a.arms=[],a.legs=[];for(let v of[-1,1]){let b=je(a.chest,v*.2,.38,0);b.add(Mi(t,.58,.042,.027));let _=je(b,0,-.58,0);_.add(Mi(t,.62,.032,.018));let m=je(_,0,-.62,0),w=Mi(t,.11,.022,.038,7);w.scale.z=.45,m.add(w);let I=[];for(let O=0;O<4;O++){let H=je(m,(O-1.5)*.022,-.1,0);H.rotation.z=(O-1.5)*.11,H.add(Mi(t,.13,.009,.007,5));let q=je(H,0,-.13,0);q.add(Mi(t,.12,.007,.005,5));let G=je(q,0,-.12,0),K=new xt(new vn(.006,.085,5),n);K.position.y=-.04,K.rotation.x=Math.PI,G.add(K),I.push([H,q,G])}a.arms.push({s:v,sh:b,el:_,hand:m,fingers:I});let A=je(a.hips,v*.085,0,0);A.add(Mi(t,.56,.058,.032));let D=je(A,0,-.56,0);D.add(Mi(t,.54,.036,.022));let U=je(D,0,-.54,0),P=Mi(t,.24,.03,.01,6);P.rotation.x=-Math.PI/2,P.position.y=.01,U.add(P),a.legs.push({s:v,hip:A,knee:D,foot:U})}return s.userData.J=a,s.userData.head=a.head,s.userData.anim={t:Math.random()*9,walk:0,phase:0,twitch:0,twitchAt:1,snap:new Yg,lunge:0,crouch:0},Ur(s,.016,{}),s}function Ur(s,t,{speed:e=0,lunge:i=!1,stoop:n=!1}={}){let r=s.userData.J,a=s.userData.anim;a.t+=t,a.walk+=(Math.min(1,e/.6)-a.walk)*Math.min(1,t*8),a.lunge+=((i?1:0)-a.lunge)*Math.min(1,t*16),a.crouch+=((n?1:0)-a.crouch)*Math.min(1,t*2.5),a.phase+=t*(1.2+e*3.3);let o=Math.floor(a.phase*9)/9,l=a.walk,c=a.t,h=a.lunge,u=a.crouch,d=Math.min(1,Math.max(0,e-1.4)),f=Math.sin(c*1.7);a.twitchAt-=t,a.twitchAt<=0&&(a.twitchAt=.5+Math.random()*3.5,a.twitch=.09+Math.random()*.2,a.snap.set((Math.random()-.5)*.9,(Math.random()-.5)*1.3,(Math.random()<.3?1.25:.4)*(Math.random()<.5?-1:1))),a.twitch-=t;let p=a.twitch>0?a.snap:{x:0,y:0,z:0};r.hips.position.y=1.12-u*.34-d*.1+Math.abs(Math.sin(o*2))*.05*l,r.hips.rotation.z=Math.sin(o)*.09*l,r.spine.rotation.set(.16+u*.55+d*.35+h*.3+f*.012,Math.sin(o)*.14*l,0),r.chest.rotation.set(.22+u*.35+f*.035,-Math.sin(o)*.2*l,-Math.sin(o)*.07*l),r.chest.scale.setScalar(1+f*.012),r.neck.rotation.set(-.1-u*.25-d*.2-h*.25,p.y*.3,0),r.head.rotation.set(-.2-u*.45-d*.2-h*.1+p.x,p.y,.3*(1-h)+p.z+Math.sin(c*.63)*.08+(h?Math.sin(c*61)*.09*h:0)),r.jaw.position.y=-.03-h*.075-(a.twitch>0?.02:0)-Math.max(0,f)*.006,r.jaw.rotation.x=h*.55+(a.twitch>0?.2:0);for(let y of r.arms){let{s:g}=y,x=Math.sin(o+(g>0?Math.PI:0));y.sh.rotation.set(-.12-u*.55+x*.55*l-d*.5-h*1.55,0,g*(.09+u*.1-h*.02+f*.015)),y.el.rotation.set(-.18-Math.max(0,-x)*.7*l-d*.4-u*.3-h*.25,0,-g*.05),y.hand.rotation.set(-h*.4,0,g*h*.2),y.fingers.forEach(([T,R,v],b)=>{let _=.16+Math.sin(c*3.1+b*1.7+g)*.2+(a.twitch>0?.55:0)-h*.35;T.rotation.x=-_*.6,R.rotation.x=-_,v.rotation.x=-_*1.2})}for(let y of r.legs){let g=o+(y.s>0?0:Math.PI),x=Math.sin(g),T=.24+Math.max(0,Math.cos(g))*.85*l+u*.95+d*.2;y.hip.rotation.x=-x*.55*l-T*.55,y.knee.rotation.x=T,y.foot.rotation.x=-T*.45+x*.55*l}}var jo=class{constructor(t){this.game=t,this.body=Oc(),this.body.visible=!1,t.scene.add(this.body),this.ghost=Oc(),this.ghost.visible=!1,t.scene.add(this.ghost),this.mirrorUntil=0,this.time=0,this.seenFor=0,this.active=null,this.sightings=0,this.lastSighting=-999}get state(){return["observation","observation","communication","interference","interference","imitation","confrontation"][this.game.story.chapter]}visibleToPlayer(t){let e=this.game.camera,i=t.clone().sub(e.position),n=i.length();return i.normalize(),i.dot(e.getWorldDirection(new L))<.62?!1:new Bn(e.position,i,0,n-.25).intersectObjects(this.game.env.solids,!1).length===0}spot(t,e=!1){let i=this.game.player.pos;return t.map(([n,r])=>new L(n,Rn(n,r),r)).find(n=>Math.hypot(n.x-i.x,n.z-i.z)>2.2&&this.visibleToPlayer(n.clone().setY(n.y+1.5))===e)}appear(t,{hold:e=.55,life:i=45,onGone:n,stalk:r=!1,silent:a=!1}={}){this.body.position.copy(t),this.body.visible=!0,this.body.scale.setScalar(1),this.last=t.clone(),this.speed=0,this.pose={},this.active={hold:e,life:i,onGone:n,stalk:r,silent:a},this.seenFor=0,this.lastSighting=this.time}lungeAt(t,e){this.appear(new L(t.x+e.x,t.y,t.z+e.z),{life:99,hold:99,silent:!0}),this.active.scripted=!0,this.pose.lunge=!0,this.body.rotation.y=Math.atan2(-e.x,-e.z);for(let r=0;r<12;r++)Ur(this.body,.05,{lunge:!0});this.body.updateMatrixWorld(!0);let i=this.body.userData.head.getWorldPosition(new L),n=this.game.camera.position.clone().addScaledVector(e,.52);this.body.position.add(n.sub(i)),this.last.copy(this.body.position)}vanish(){let t=this.active;this.body.visible=!1,this.active=null,t?.onGone?.()}haunt(t){let e=this.game.player,i=e.forward();this.ghost.position.set(e.pos.x-i.x*.85,e.pos.y,e.pos.z-i.z*.85),this.ghost.rotation.y=Math.atan2(i.x,i.z),this.mirrorUntil=this.time+t}mirrorPass(t){this.ghost.visible=t&&this.time<this.mirrorUntil}update(t){this.time+=t;let e=this.game.player.pos;(this.time<this.mirrorUntil||this.game.story.timers?.tv>0)&&Ur(this.ghost,t,{});let i=this.active;if(!i)return;let n=this.body.position,r=Math.hypot(n.x-this.last.x,n.z-this.last.z)/Math.max(t,.001);this.speed+=(Math.min(4,r)-this.speed)*Math.min(1,t*10);let a=n.x-this.last.x,o=n.z-this.last.z;this.last.copy(n);let l=this.game.extras.hidden?this.game.camera.position:e,h=(i.free&&r>.2?Math.atan2(a,o):Math.atan2(l.x-n.x,l.z-n.z))-this.body.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),this.body.rotation.y+=i.free?h*Math.min(1,t*8):h,Ur(this.body,t,{speed:this.speed,lunge:this.pose.lunge,stoop:this.pose.stoop}),i.free)return;let u=this.visibleToPlayer(n.clone().setY(n.y+1.6)),d=Math.hypot(e.x-n.x,e.z-n.z);if(i.life-=t,!i.scripted){if(i.stalk){if(!u&&d>1.1){let f=Math.min(d-1.05,t*1.5);n.x+=(e.x-n.x)/d*f,n.z+=(e.z-n.z)/d*f,n.y=Rn(n.x,n.z),this.stepAcc=(this.stepAcc||0)+f,this.stepAcc>.75&&(this.stepAcc=0,this.game.audio.step(n,!1,1.5))}this.body.scale.y=this.game.player.crouching?.72:1,u&&d<1.3&&(this.seenFor+=t,this.seenFor>1.4&&(this.game.story.confronted(),this.vanish()));return}u&&(this.seenFor===0&&(this.sightings++,i.silent||(this.game.audio.silence(5),this.game.audio.heartbeat(),this.game.audio.stinger(.6)),this.game.director.onSighting()),this.seenFor+=t),(this.seenFor>i.hold||i.life<=0||d<2||this.seenFor>0&&!u&&this.seenFor>.12)&&this.vanish()}}};var Qo=class{constructor(){this.ctx=null,this.loops=new Map,this.ducked=0,this.listener={x:0,y:1.6,z:0}}start(t){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let i=this.ctx=new e;this.master=i.createGain();let n=i.createDynamicsCompressor();n.threshold.value=-5,n.knee.value=3,n.ratio.value=18,n.attack.value=.002,n.release.value=.25,this.master.connect(n).connect(i.destination),this.scare=i.createGain(),this.scare.connect(this.master),this.sfx=i.createGain(),this.sfx.connect(this.master),this.music=i.createGain(),this.music.connect(this.master),this.amb=i.createGain(),this.amb.connect(this.sfx);let r=i.sampleRate*3;this.noiseBuf=i.createBuffer(1,r,i.sampleRate);let a=this.noiseBuf.getChannelData(0),o=0;this.brownBuf=i.createBuffer(1,r,i.sampleRate);let l=this.brownBuf.getChannelData(0);for(let c=0;c<r;c++)a[c]=Math.random()*2-1,o=(o+.02*a[c])/1.02,l[c]=o*3.5;this.apply(t),this.startBed()}apply(t){this.ctx&&(this.master.gain.value=t.master,this.sfx.gain.value=t.effects,this.music.gain.value=t.music,this.scare.gain.value=t.scares)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}panner(t){let e=this.ctx.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=1.4,e.rolloffFactor=1.1,this.place(e,t),e}place(t,e){t.positionX?(t.positionX.value=e.x,t.positionY.value=e.y??1.4,t.positionZ.value=e.z):t.setPosition(e.x,e.y??1.4,e.z)}update(t,e){if(!this.ctx)return;let i=this.ctx.listener,n=t.position,r=t.matrixWorld.elements;this.listener=n;let a=[-r[8],-r[9],-r[10]],o=[r[4],r[5],r[6]];i.positionX?(i.positionX.value=n.x,i.positionY.value=n.y,i.positionZ.value=n.z,i.forwardX.value=a[0],i.forwardY.value=a[1],i.forwardZ.value=a[2],i.upX.value=o[0],i.upY.value=o[1],i.upZ.value=o[2]):(i.setPosition(n.x,n.y,n.z),i.setOrientation(...a,...o)),this.ducked>0&&(this.ducked-=e,this.amb.gain.setTargetAtTime(this.ducked>0?1e-4:1,this.ctx.currentTime,.3));for(let[l,c]of this.loops)c.stopNear&&Math.hypot(c.pos.x-n.x,c.pos.z-n.z)<c.stopNear&&(this.stopLoop(l),c.onStop?.())}silence(t){this.ducked=t,this.ctx&&this.amb.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.15)}noise({pos:t,type:e="lowpass",freq:i=800,q:n=1,gain:r=.3,attack:a=.005,dur:o=.2,delay:l=0,brown:c=!1,out:h,sweep:u}){if(!this.ctx)return;let d=this.ctx,f=d.currentTime+l,p=d.createBufferSource();p.buffer=c?this.brownBuf:this.noiseBuf;let y=d.createBiquadFilter();y.type=e,y.frequency.setValueAtTime(i,f),y.Q.value=n,u&&y.frequency.exponentialRampToValueAtTime(u,f+o);let g=d.createGain();g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(r,f+a),g.gain.exponentialRampToValueAtTime(1e-4,f+Math.max(o,a+.01)),p.connect(y).connect(g);let x=g;t&&(x=this.panner(t),g.connect(x)),x.connect(h||this.sfx),p.start(f,Math.random()*2),p.stop(f+o+.05)}tone({pos:t,type:e="sine",freq:i=440,to:n,gain:r=.2,attack:a=.01,dur:o=.3,delay:l=0,out:c}){if(!this.ctx)return;let h=this.ctx,u=h.currentTime+l,d=h.createOscillator();d.type=e,d.frequency.setValueAtTime(i,u),n&&d.frequency.exponentialRampToValueAtTime(n,u+o);let f=h.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(r,u+a),f.gain.exponentialRampToValueAtTime(1e-4,u+Math.max(o,a+.01)),d.connect(f);let p=f;t&&(p=this.panner(t),f.connect(p)),p.connect(c||this.sfx),d.start(u),d.stop(u+o+.05)}step(t,e,i=1,n=0){this.noise({pos:t,freq:e?900:420,gain:.22*i,dur:.09,delay:n}),this.noise({pos:t,freq:140,gain:.35*i,dur:.12,delay:n,brown:!0})}footsteps(t,e,i=5,n=.55,r=1.4){for(let a=0;a<i;a++){let o=i>1?a/(i-1):0;this.step({x:t.x+(e.x-t.x)*o,y:t.y??.2,z:t.z+(e.z-t.z)*o},!1,r,a*n)}}creak(t,e=1.1){for(let i=0;i<9;i++)this.tone({pos:t,type:"sawtooth",freq:70+Math.random()*90,to:55,gain:.05,dur:.12,delay:i/9*e*(.7+Math.random()*.5)})}knock(t,e=3,i=.45){for(let n=0;n<e;n++)this.tone({pos:t,freq:130,to:60,gain:.7,dur:.16,delay:n*i}),this.noise({pos:t,freq:500,gain:.3,dur:.06,delay:n*i})}slam(t){this.noise({pos:t,freq:240,gain:.9,dur:.6,brown:!0}),this.tone({pos:t,freq:80,to:30,gain:.6,dur:.5})}click(t){this.noise({pos:t,type:"highpass",freq:2500,gain:.18,dur:.03})}rustle(t){this.noise({pos:t,type:"bandpass",freq:2600,q:.6,gain:.12,attack:.1,dur:.5})}pipes(t){for(let e=0;e<4;e++)this.tone({pos:t,type:"triangle",freq:190+Math.random()*30,to:150,gain:.3,dur:.25,delay:e*(.3+Math.random()*.4)})}breath(t,e=1){this.noise({pos:t,type:"bandpass",freq:500,q:1.4,gain:.2*e,attack:.7,dur:1.3}),this.noise({pos:t,type:"bandpass",freq:330,q:1.6,gain:.26*e,attack:.3,dur:1.6,delay:1.5})}whisper(t,e=7){let i=0;for(let n=0;n<e;n++){let r=.09+Math.random()*.18;this.noise({pos:t,type:"bandpass",freq:1500+Math.random()*2200,q:5,gain:.3,attack:r*.4,dur:r,delay:i}),i+=r+Math.random()*.09}}murmur(t,e=12,i=150){let n=0;for(let r=0;r<e;r++){let a=.1+Math.random()*.16,o=i*(.85+Math.random()*.35);this.tone({pos:t,type:"sawtooth",freq:o,to:o*.9,gain:.035,attack:.04,dur:a,delay:n}),this.noise({pos:t,type:"bandpass",freq:420+Math.random()*500,q:4,gain:.14,attack:.04,dur:a,delay:n}),n+=a*(r%5===4?2.4:1.05)}}ring(t,e=1){this.tone({pos:t,type:"square",freq:940,gain:.05,dur:.8,out:this.scare});for(let i=0;i<e;i++)for(let n=0;n<16;n++){let r=i*2.6+n*.05;this.tone({pos:t,type:"square",freq:n%2?1180:1400,gain:.17,dur:.05,delay:r,out:this.scare})}}beep(t,e=3){for(let i=0;i<e;i++)this.tone({pos:t,type:"square",freq:3100,gain:.14,dur:.22,delay:i*.38})}heartbeat(t=1){this.tone({freq:55,to:35,gain:.5*t,dur:.18}),this.tone({freq:48,to:32,gain:.35*t,dur:.2,delay:.26})}swell(){for(let t of[41,43.6,61.7])this.tone({type:"sawtooth",freq:t,gain:.09,attack:2.2,dur:4.5,out:this.music});this.noise({type:"bandpass",freq:200,sweep:3200,q:8,gain:.08,attack:2.4,dur:3,out:this.music})}bell(t,e=110,i=1){for(let[n,r,a]of[[.5,.5,5],[1,1,4],[1.19,.7,3],[1.5,.45,2.4],[2,.55,2],[2.74,.4,1.2],[4.07,.25,.7]])this.tone({pos:t,freq:e*n,gain:.55*r*i,attack:.004,dur:a,out:this.scare});this.noise({pos:t,type:"highpass",freq:3e3,gain:.5*i,dur:.05,out:this.scare})}stinger(t=1){for(let e of[466,493,740,784,1109])this.tone({type:"sawtooth",freq:e,to:e*1.06,gain:.16*t,attack:.015,dur:1.3,out:this.scare});this.noise({type:"bandpass",freq:3200,q:2,gain:.45*t,dur:.5,out:this.scare}),this.tone({freq:70,to:28,gain:.9*t,dur:.9,out:this.scare})}scream(){for(let t of[610,655,930])this.tone({type:"sawtooth",freq:t,to:t*1.9,gain:.3,attack:.02,dur:.5,out:this.scare}),this.tone({type:"square",freq:t*1.9,to:t*.6,gain:.22,attack:.02,dur:1.1,delay:.45,out:this.scare});this.noise({type:"bandpass",freq:1800,sweep:5200,q:1,gain:.9,dur:1.3,out:this.scare}),this.bell(null,52,1)}bang(t,e=1){this.noise({pos:t,freq:420,gain:1.2*e,dur:.5,brown:!0,out:this.scare}),this.noise({pos:t,type:"bandpass",freq:1700,gain:.8*e,dur:.12,out:this.scare}),this.tone({pos:t,freq:90,to:34,gain:1.1*e,dur:.45,out:this.scare})}thunder(){this.noise({type:"highpass",freq:1200,gain:.5,dur:.25,out:this.scare}),this.noise({freq:600,sweep:60,gain:1,attack:.03,dur:2.8,brown:!0,out:this.scare})}doorbell(t){for(let e=0;e<2;e++)this.bell(t,659,.6),this.tone({pos:t,type:"square",freq:659,gain:.12,dur:.5,delay:e*1.3,out:this.scare}),this.tone({pos:t,type:"square",freq:523,gain:.12,dur:.8,delay:e*1.3+.55,out:this.scare})}piano(t,e,i=1.4){for(let[n,r]of[[1,1],[2,.4],[3,.2]])this.tone({pos:t,type:"triangle",freq:e*n,gain:.3*r,attack:.004,dur:i/n,out:this.sfx})}pulse(t){this.beatT=(this.beatT||0)-t,this.beatT<=0&&(this.beatT=.65,this.heartbeat(1.3))}loop(t,e,{kind:i="hum",gain:n=.1,stopNear:r=0,onStop:a,out:o}={}){if(!this.ctx||this.loops.has(t))return;let l=this.ctx,c=l.createGain(),h=[];if(c.gain.value=n,i==="hum")for(let[d,f]of[[60,1],[120,.5],[2400,.02]]){let p=l.createOscillator(),y=l.createGain();p.frequency.value=d,y.gain.value=f,p.connect(y).connect(c),h.push(p)}else{let d=l.createBufferSource();d.buffer=i==="rumble"?this.brownBuf:this.noiseBuf,d.loop=!0;let f=l.createBiquadFilter();if(f.type=i==="static"?"bandpass":"lowpass",f.frequency.value=i==="rain"?1400:i==="static"?2200:i==="wind"?380:160,f.Q.value=i==="wind"?3:.7,d.connect(f).connect(c),h.push(d),i==="wind"||i==="static"){let p=l.createOscillator(),y=l.createGain();p.frequency.value=i==="wind"?.11:1.7,y.gain.value=i==="wind"?180:900,p.connect(y).connect(f.frequency),h.push(p)}}let u=c;e&&(u=this.panner(e),c.connect(u)),u.connect(o||this.amb),h.forEach(d=>d.start()),this.loops.set(t,{nodes:h,g:c,pos:e,stopNear:r,onStop:a})}stopLoop(t){let e=this.loops.get(t);e&&(e.g.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.08),e.nodes.forEach(i=>i.stop(this.ctx.currentTime+.4)),this.loops.delete(t))}startBed(){this.loop("rain",{x:0,y:3,z:9},{kind:"rain",gain:.09}),this.loop("wind",{x:-7.5,y:2,z:8},{kind:"wind",gain:.35}),this.loop("fridge",{x:5.9,y:1,z:5.4},{kind:"hum",gain:.05}),this.loop("furnace",{x:-2.6,y:-2,z:-18},{kind:"rumble",gain:.5}),this.loop("lampbuzz",{x:0,y:2.6,z:-1},{kind:"hum",gain:.012})}setTension(t){if(this.ctx){if(!this.drone){let e=this.ctx,i=e.createGain();i.gain.value=0,i.connect(this.music);for(let n of[36.7,37.3,55.1]){let r=e.createOscillator();r.type="triangle",r.frequency.value=n,r.connect(i),r.start()}this.drone=i}this.drone.gain.setTargetAtTime(t*.09,this.ctx.currentTime,6)}}};var Jg=4,tl=class{constructor(t,e){this.scene=t,this.fixtures=new Map,this.hemi=new cr(10924756,5260346,1.05),t.add(this.hemi),this.pool=[];for(let i=0;i<Jg;i++){let n=new dr(16777215,0,9,1.05);n.shadow.mapSize.set(512,512),n.shadow.bias=-.004,n.shadow.normalBias=.04,n.shadow.camera.near=.08,t.add(n),this.pool.push(n)}this.flash=new ur(16773592,0,16,.46,.55,1.2),this.flash.shadow.mapSize.set(1024,1024),this.flash.shadow.bias=-8e-4,this.flash.shadow.camera.near=.15,this.flash.position.set(.18,-.16,.05),this.flash.target.position.set(0,-.05,-3),e.add(this.flash,this.flash.target),this.lights=4,this.flashOn=!1,this.flashFault=0,this.exposure=1.2,this.time=0,this.mode="normal"}add(t,{x:e,y:i,z:n,color:r=16766880,intensity:a=5,on:o=!0,mesh:l=null,dist:c=9}){this.fixtures.set(t,{id:t,pos:new L(e,i,n),color:new Ct(r),base:a,on:o,mesh:l,dist:c,flicker:0,dead:!1})}set(t,e){let i=this.fixtures.get(t);i&&(i.on=e)}isOn(t){return!!this.fixtures.get(t)?.on}flicker(t,e){let i=this.fixtures.get(t);i&&(i.flicker=e)}setMode(t){this.mode=t;let e={normal:[10924756,5260346,1.05],wrong:[9082548,3941920,.85],other:[7316652,2503734,.85],ward:[10470588,2898486,.8]}[t];this.hemi.color.setHex(e[0]),this.hemi.groundColor.setHex(e[1]),this.hemi.intensity=e[2]}setShadows(t){let e={high:3,medium:1,low:0,potato:0}[t]??1;this.lights={high:4,medium:4,low:3,potato:2}[t]??3,this.pool.forEach((i,n)=>{i.castShadow=n<e,i.visible=n<this.lights}),this.flash.castShadow=e>0}update(t,e){this.time+=t;let i=(this.sortT=(this.sortT||0)-t)>0?this.near:(this.sortT=.15,this.near=[...this.fixtures.values()].filter(l=>Math.abs(l.pos.y-e.y)<4).map(l=>[l.pos.distanceToSquared(e)+(l.on?0:1e3),l]).sort((l,c)=>l[0]-c[0]));for(let l of this.fixtures.values()){let c=l.on&&!l.dead?1:0;l.flicker>0&&(l.flicker-=t,c&&Math.sin(this.time*47)+Math.sin(this.time*31)>.3&&(c=.08)),c*=1+Math.sin(this.time*7.3+l.pos.x*3)*.025+Math.sin(this.time*2.1+l.pos.z)*.035,l.level=c,l.mesh&&(l.mesh.material.emissiveIntensity=c*.9)}this.pool.forEach((l,c)=>{let h=i[c]?.[1];if(!h){l.intensity=0;return}l.position.copy(h.pos),l.color.copy(h.color),l.distance=h.dist,this.mode==="other"&&l.color.lerp(new Ct(8374476),.6),l.intensity=h.base*h.level*(this.lights<3?.75:.6)});let n={normal:1.05,wrong:.85,other:.85,ward:.8}[this.mode];this.hemi.intensity=(e.z>6.1&&e.x<20?n*3:n)*(this.lights<3?1.3:1);let r=this.flashOn?17:0;this.flashFault>0&&(this.flashFault-=t,Math.sin(this.time*53)+Math.sin(this.time*17)>-.2&&(r=0)),this.flash.intensity=r;let a=this.flashOn?.5:0;for(let l of this.fixtures.values()){let c=l.pos.distanceToSquared(e);c<30&&(a+=l.base*(l.level||0)/(2+c*2))}let o=Math.max(.95,Math.min(2.05,2.05-a*.65));this.exposure+=(o-this.exposure)*Math.min(1,t*1.4)}};var el=["bedlamp","kitchen","bathroom","living"];var il=class{constructor(t){this.game=t,this.chapter=1,this.flags={},this.taken=[],this.lightSeq=[],this.objective="",this.timers={wall:0,wallLeft:0,bed:0,swing:0,tv:0,stalk:40},this.phoneRinging=!1}serialize(){return{chapter:this.chapter,flags:{...this.flags},taken:[...this.taken],objective:this.objective}}restore(t){this.chapter=t.chapter,this.flags={...t.flags},this.taken=[...t.taken],this.objective=t.objective}sync(){let{env:t,lighting:e,meta:i}=this.game;this.taken.forEach(n=>t.setEnabled(n,!1)),this.taken.includes("hallphoto")&&(t.props.frame_hall.group.visible=!1,t.setEnabled("frame_hall",!1));for(let n=0;n<7;n++)i.fragments.includes(n)&&t.setEnabled("frag"+n,!1);this.flags.shelf&&(t.setShelf(!0),t.props.shelf.group.position.z=-1.75),this.flags.mounted&&(t.props.detector.visible=!0),this.flags.framed&&t.setPhoto("frame_hidden","closer"),e.setMode(this.flags.other?"other":this.chapter>=4?"wrong":"normal"),this.chapter>=6&&!this.flags.answered&&(this.phoneRinging=!0),this.chapter>=3&&(t.props.hallclock.running=!1),this.game.extras.sync()}begin(){let t=this.game;this.setObjective("Read the note on the nightstand."),t.journal.add("e_wake","events","Woke up","My own bed. My own room. 11:12, and a headache.",!0),t.meta.plays>0&&(t.distortion.persist(["writing",-1.29,1.6,-6.9,-Math.PI/2,"welcome back"]),t.journal.add("e_again","unexplained","Again","I have not written anything in this journal yet. So why is there a crease where I always open it?",!0)),t.ui.chapterCard(1,Dr[1])}setObjective(t){this.objective=t,this.game.ui.objective(t)}setChapter(t){if(t<=this.chapter)return;let e=this.game;this.chapter=t,e.director.next=e.director.time+14,e.ui.chapterCard(t,Dr[t]),t===2&&(this.setObjective("The basement door is locked. Somewhere there is a key."),e.distortion.persist(["photo","frame_hall","two"]),e.journal.add("p_two","photographs","Hallway photograph","I could have sworn I was alone in that picture.",!0)),t===3&&(this.setObjective("Who is Nora? Find out when the telephone rang."),e.distortion.persist(["clock","hallclock",11,12]),e.journal.add("m_only","memories","About Nora","I do not have a sister. I am an only child. I am certain of this.",!0)),t===4&&(e.lighting.setMode("wrong"),this.setObjective("Something in the storage room was kept."),e.distortion.persist(["photo","frame_living","two"]),e.journal.add("m_sister","memories","About Nora (2)","My sister hated the radiator noise. She took three sugars. I have always known this.",!0)),t===5&&(this.setObjective("The second door in the hidden room should lead outside. It does not."),e.journal.add("m_which","memories","About February","I remember finding her. I remember being found.",!0)),t===6&&(e.lighting.setMode("wrong"),this.phoneRinging=!0,this.timers.bed=4,this.timers.stalk=50,this.setObjective("The telephone by the bed is ringing. Answer it \u2014 or decide what else you believe."),e.distortion.persist(["photo","frame_bed","blank"]),e.distortion.persist(["photo","frame_hall2","closer"]),e.distortion.persist(["chair",3.55,.95])),e.after(1,()=>e.save.autosave())}backText(){return this.chapter>=4?`you told me you were alone here

Spare key is where we keep cold things.`:Ku}quiet(){let t=this.game.player.pos;return this.chapter<2?this.game.director.time<20:t.x>20||!!this.flags.scripted}read(t,e=""){let i=Re[t],n=this.game;n.journal.add("d_"+t,i.cat,i.title,i.text),n.ui.document(i.title,i.text+e),this.flags["read_"+t]=!0}take(t,e=t){this.taken.push(t),this.game.env.setEnabled(t,!1),this.game.inventory.add(e)}say(t){this.game.ui.subtitle(t)}toggleLight(t,e){let i=this.game,n=i.lighting,r=!n.isOn(t),a=el.every(l=>!n.isOn(l));if(n.set(t,r),i.audio.click(e),t==="basement"&&r&&this.chapter>=2&&!this.flags.bulb&&(this.flags.bulb=!0,i.after(7,()=>{n.set("basement",!1),i.audio.click({x:0,y:-.5,z:-15}),i.audio.silence(8),i.after(2.5,()=>i.audio.breath({x:3,y:-1.6,z:-17},2))})),!el.includes(t)||this.flags.shelf)return;r?a?this.lightSeq=[t]:this.lightSeq.push(t):this.lightSeq=[],this.lightSeq.every((l,c)=>l===el[c])?this.flags.tape2&&this.lightSeq.length===4&&this.openShelf():this.lightSeq=[]}openShelf(){let t=this.game;this.flags.shelf=!0,t.env.setShelf(!0),t.audio.silence(6),t.audio.creak({x:4.3,y:1,z:-3},4),this.say("[In the storage room, something heavy drags across the floor]"),this.setObjective("The shelf in the storage room has moved."),t.journal.add("e_shelf","events","The lights","I turned on four lights in her order. A shelf moved by itself.")}use(t){let e=this.game,i=e.env,n=e.inventory,r=e.audio,a=this.flags;if(e.extras.use(t))return;if(t.startsWith("door_"))return this.useDoor(t);if(t.startsWith("frag"))return this.fragment(+t.slice(4));if(t.startsWith("mirror"))return this.chapter<2?this.say("Tired eyes. Your own."):(e.entity.haunt(9),r.silence(5),this.say(["Your reflection is a fraction late.","Look over its shoulder. Do not turn around yet.","It blinks while your eyes are open."][(a.looks=(a.looks||0)+1)%3]));if(["nightdrawer","closet","medcab","cupboard","fridge","freezer","stocab","glovebox"].includes(t)){i.setOpen(t,!i.props[t].target),t==="closet"&&i.props[t].target&&this.chapter>=4&&!a.closetSeen&&(a.closetSeen=!0,r.silence(5),r.breath({x:-5.7,y:1.6,z:-4.2},1.8),this.say("[Four coats. You own three. Something in the fourth exhales.]"));return}switch(t){case"bednote":{this.read("bednote",this.chapter>=3?Re.bednote.again:e.meta.plays?`

Smaller, at the edge: "You tried this already."`:""),a.note=!0,this.chapter===1&&this.setObjective("Get a glass of water. Check your mail on the computer."),this.checkFirst();break}case"glass":a.glass?this.say(this.chapter>=3?"The glass is full again. It is warm.":"Cold water. You drink a little."):(a.glass=!0,r.noise({pos:{x:2.5,y:1,z:5.5},type:"bandpass",freq:1200,gain:.3,attack:.2,dur:1.4}),this.say("You fill the glass. There is already a lip print on the rim."),this.checkFirst());break;case"computer":e.ui.computer();break;case"ktap":n.has("ice")?(n.remove("ice"),n.add("basementkey"),r.noise({pos:{x:3,y:1,z:5.6},type:"highpass",freq:1500,gain:.2,attack:.3,dur:2.5}),this.say("Hot water. The ice gives up the key. Behind the running tap, someone says your name."),r.whisper({x:1.5,y:1.6,z:0},4),this.setObjective("Open the basement door at the end of the hall.")):(r.noise({pos:{x:3,y:1,z:5.6},type:"highpass",freq:1500,gain:.15,attack:.3,dur:1.5}),this.say("The water runs warm, then very cold."));break;case"basementkey":this.take("basementkey","ice"),this.setObjective("A key, frozen solid. Warm water.");break;case"battery":case"detector":case"halfphoto":case"herhalf":this.take(t),e.journal.add("i_"+t,t.includes("photo")||t==="herhalf"?"photographs":"discoveries",Be[t].name,Be[t].desc,!0),t==="herhalf"&&this.checkLeave();break;case"tape1":this.tape1();break;case"tape2":this.take("tape2");break;case"servicenotice":case"herletter":case"drawing":this.take(t),this.read(t),t==="herletter"&&this.setChapter(5);break;case"phonebill":this.take("phonebill"),this.read("phonebill");break;case"fridgenote":this.read("fridgenote");break;case"calendar":this.read("calendar");break;case"herjournal":this.read("herjournal"),this.checkLeave();break;case"frame_hall":if(this.chapter<2){this.say("You at the lake, alone. You remember that day.");break}this.taken.push("hallphoto"),i.props.frame_hall.group.visible=!1,i.setEnabled("frame_hall",!1),n.add("hallphoto"),e.ui.inspect("hallphoto");break;case"frame_hall2":case"frame_bed":case"frame_living":{let l=i.props[t].variant,c={alone:"You. Nobody else.",two:"You, and a woman in a red coat. Her hand is on your shoulder.",closer:"There are three of you now.",blank:"Her face has been scratched down to white paper.",wrong:"You are both smiling far too wide.",empty:"The lake, with nobody at all.",hers:"She stands beside someone with no face."}[l];e.journal.add(`p_${t}_${l}`,"photographs","A photograph",c,!0),e.ui.inspectPhoto(l,c);break}case"frame_hidden":if(a.framed){this.say("It fits perfectly.");break}this.chapter>=6&&n.has("whole")?e.ui.confirm("The empty frame","Put the whole photograph in the frame, and scratch out one of the faces \u2014 yours?",()=>{n.remove("whole"),a.framed=!0,i.setPhoto("frame_hidden","hers"),e.after(1.2,()=>e.ending("other"))}):this.say(n.has("whole")?"Not yet. You do not know what you are giving up.":"A frame cut for one whole photograph.");break;case"hallclock":this.useClock();break;case"livclock":this.say(i.props.livclock.running?"It keeps ordinary time.":"Stopped at 2:47."),i.props.livclock.running||e.journal.add("x_247","unexplained","2:47","The living room clock stopped at 2:47. I never touched it.");break;case"herclock":this.say("2:47. The second hand moves, but only backwards.");break;case"tv":this.timers.tv>0?(this.timers.tv=0,this.tvOff()):this.chapter<2?(r.click(),this.say("Static. No signal."),r.noise({pos:{x:-6.6,y:1,z:1.6},type:"highpass",freq:3e3,gain:.1,dur:1})):this.tvFeed(14,this.chapter<3?[-1,-1.2,-17]:void 0);break;case"radio":this.setRadio(!this.radio);break;case"recorder":this.recorder();break;case"phone":this.bedPhone();break;case"wallphone":this.wallPhone();break;case"sink":r.noise({pos:{x:4.2,y:1,z:-5.4},type:"highpass",freq:1400,gain:.14,attack:.2,dur:1.8}),this.say("You splash your face and look up."),this.chapter>=2&&e.after(.8,()=>e.entity.haunt(6));break;case"bathtub":r.pipes({x:4.3,y:.6,z:-7.5}),this.say(this.chapter>=4?"The water in the tub is exactly body temperature.":"The tub is full. You do not remember running it.");break;case"pills":e.journal.add("d_pills","discoveries","Sleeping pills",Fc),e.ui.document("Pill bottle",Fc);break;case"books":this.say(["A photo album with every page removed.",'"Raising an Only Child." The spine is unbroken.','"Sisters: A Memoir." Your underlinings.',"A bookmark: a ticket for two."][(a.book=(a.book||0)+1)%4]),r.rustle({x:-4.4,y:1,z:-2.6});break;case"keybowl":this.say(this.chapter>=3?"Two sets of house keys. One has a red tag.":"Your keys. No car key.");break;case"plates":this.say(this.chapter>=2?"The second plate is warm.":"You set two places. Habit?");break;case"tools":this.say("A half-finished flue patch: tape, a tin of sealant, never opened.");break;case"boxes":this.say(this.chapter>=4?"KEEP. Inside: a red coat, folded, still smelling of rain.":"KEEP, in marker. Taped shut.");break;case"swing":r.creak({x:-3.9,y:1.3,z:11.2},1.4),this.say("Wet rope. The seat is warm."),this.swingFor(8);break;case"stone":this.say(this.chapter>=3?"The stone has a name scratched on it. You keep reading it as your own.":"A flat stone, stood on end."),this.chapter>=3&&e.journal.add("d_stone","discoveries","The stone","A marker in the yard. The name changes with the angle of the light.");break;case"win_bed":case"win_liv":case"win_kit":this.window(t);break;case"bed":this.chapter>=6?e.ui.confirm("Your bed","Lie down and let it be an ordinary night again?",()=>e.ending("stay")):this.say("You are not tired enough. Or too tired.");break;case"cot":this.cot();break;case"furnace":this.furnace();break;case"valve":a.alarm?a.valveOff||(a.valveOff=!0,r.creak({x:-1.8,y:-1.8,z:-18.8},1.5),r.stopLoop("furnace"),r.silence(4),this.say("The flame dies. The humming stops. The whispering does not \u2014 not yet."),this.setObjective("Get out into the air. The back door.")):this.say(a.read_servicenotice?"Not until you are sure. A detector would tell you.":"A gas valve. No reason to touch it.");break;case"detector_mount":n.has("armed")?(n.remove("armed"),a.mounted=!0,i.props.detector.visible=!0,i.setEnabled("detector_mount",!0),e.after(3,()=>{a.alarm=!0,r.beep({x:-.9,y:-1.4,z:-18.8},8),this.say("[The alarm SCREAMS]"),e.journal.add("d_alarm","discoveries","The alarm","The detector went off within seconds. How long have I been breathing this?"),this.setObjective("Shut off the gas valve.")})):this.say(a.mounted?"The green light has turned red.":n.has("detector")?"The detector fits here, but it has no battery.":"A bracket for a detector. Nothing in it.");break;case"farDoor":this.enterOther();break;case"corridorExit":this.leaveOther();break;case"shelf":this.say(a.shelf?"Cold air from behind it.":a.tape2?'It will not shift. "Dark first. Then the lights."':"Too heavy. Something behind it is humming."),r.knock({x:4.5,y:1,z:-3},a.shelf?0:1);break}}useDoor(t){let e=this.game,i=e.env.doors.get(t);if(i.locked){let n={door_basement:"basementkey",door_storage:"storagekey"}[t];e.inventory.has(n)?(i.locked=!1,e.inventory.remove(n),e.audio.click(i.pos),this.say("Unlocked."),e.env.setDoor(t,!0),e.journal.add("e_"+t,"events","Unlocked",`Opened the ${i.label}.`,!0)):(e.audio.knock(i.pos,2,.12),this.say("Locked."),t==="door_basement"&&this.chapter>=2&&!this.flags.rattle&&(this.flags.rattle=!0,e.after(1.6,()=>{e.audio.knock({x:0,y:.6,z:-8.3},2,.12),this.say("[The handle moves. From the other side.]")})));return}e.env.setDoor(t,!i.open)}fragment(t){let e=this.game,i=e.meta;i.fragments.includes(t)||i.fragments.push(t),e.save.saveMeta(),e.env.setEnabled("frag"+t,!1),e.inventory.add("fragments",!0),e.audio.rustle(),e.journal.add("f"+t,"discoveries","Paper scrap",Nr[t]),e.ui.document("Paper scrap",`${Nr[t]}

(${i.fragments.length} of 7 found)`)}checkFirst(){let t=this.flags,e=this.game;this.chapter===1&&t.note&&t.glass&&t.mail&&e.after(2,()=>{e.audio.silence(7),e.audio.footsteps({x:0,z:-7.4},{x:0,z:-1},7,.75,2.4),this.say("[Footsteps in the hallway. You live alone.]"),e.after(5.5,()=>{e.audio.slam({x:0,y:1,z:-8}),this.setChapter(2)})})}tape1(){let t=this.game;this.take("tape1"),this.setObjective("Play the cassette on the recorder in the living room."),this.flags.scripted=!0,t.after(.8,()=>{t.lighting.set("basement",!1),t.audio.click(),t.audio.silence(10),t.entity.appear(new L(0,-1.5,-10),{hold:1.1,life:40,onGone:()=>{t.audio.footsteps({x:0,y:.2,z:-8},{x:0,z:3},8,.2,2.5),this.flags.scripted=!1}}),this.say("[The light dies. Something is on the stairs.]")}),t.after(45,()=>this.flags.scripted=!1)}recorder(){let t=this.game,e=t.inventory,i=this.flags;if(this.playingTape)return this.say("The tape is still turning.");let n=e.has("tape1")&&!i.tape1?"tape1":e.has("tape2")&&!i.tape2?"tape2":null,r=!n&&[i.tape2&&"tape2",i.tape1&&"tape1"].find(Boolean),a=n||r;if(!a)return this.say("No cassette.");this.playingTape=!0;let o={x:-6.6,y:1,z:-1.3};t.audio.click(o),t.audio.loop("hiss",o,{kind:"static",gain:.03});let l=.5;for(let[c,h]of Xo[a].lines){let u=2+c.length*.045;t.after(l,()=>{this.say(c),h&&t.audio.murmur(o,Math.min(20,c.length/4),c.startsWith("NORA")?215:135)}),l+=u}t.after(l,()=>{t.audio.stopLoop("hiss"),t.audio.click(o),this.playingTape=!1,i[a]=!0,t.journal.add("t_"+a,"messages",Xo[a].title,Xo[a].lines.map(c=>c[0]).join(`
`)),!r&&a==="tape1"&&(t.audio.silence(8),t.after(3,()=>{t.audio.whisper({x:0,y:1.6,z:3},3),this.say('[From the hallway, the same voice: "Sam?"]'),this.setChapter(3)})),!r&&a==="tape2"&&(this.setObjective("Dark first. Then her order: the lights. (It is in your journal.)"),el.every((c,h)=>this.lightSeq[h]===c)&&this.openShelf())})}useClock(){let t=this.game,e=t.env;if(this.chapter<3)return this.say("11:12. It has a small door in the back that will not open.");if(this.flags.clockSolved)return this.say("The compartment is empty.");t.ui.clockPuzzle(e.props.hallclock,(i,n)=>(e.setClock("hallclock",i,n),t.audio.click({x:-1.1,y:1.7,z:-2.1}),i%12!==2||n!==47?!1:(this.flags.clockSolved=!0,t.audio.ring({x:0,y:-1.5,z:-15},2),t.inventory.add("storagekey"),t.journal.add("e_clock","events","The clock","At 2:47 the back of the clock opened. Below me, a telephone rang twice."),this.say("A click. A key drops into your hand. Far below, a telephone rings."),this.setObjective("Open the storage room."),!0)))}bedPhone(){let t=this.game,e=this.flags;if(this.chapter>=6&&this.phoneRinging){this.phoneRinging=!1,e.answered=!0;let i={x:-3.5,y:.7,z:-7.7};t.audio.silence(12),t.audio.breath(i,1.6),t.after(3.2,()=>{t.audio.murmur(i,9,190),this.say(`"Sam? I don't feel right. I'm downstairs."`),t.journal.add("t_call","messages","2:47","I answered. She said she did not feel right. She is downstairs."),this.setObjective("Go to her. The cot in the basement.")});return}if(e.answered)return this.say("The line is open. A furnace hums in it.");t.audio.click(),this.say("A dial tone. Under it, someone is waiting for you to hang up.")}ringWall(t=7){this.timers.wallLeft=t,this.timers.wall=0}wallPhone(){let t=this.game,e={x:2.2,y:1.4,z:-1.35};if(this.timers.wallLeft>0){this.timers.wallLeft=0,t.audio.silence(9),t.audio.breath(e,1.8);let i=this.chapter>=5?'"I can see you holding it."':this.chapter>=4?'"Which one of you is this?"':`"...why didn't you pick up?"`;t.after(3,()=>{t.audio.whisper(e,8),this.say(i),t.journal.add("c"+this.chapter,"messages","A call",`The kitchen phone. Caller display: HOUSE EXTENSION (BASEMENT). ${i}`)}),t.after(6,()=>{t.audio.knock({x:2.6,y:-1,z:-1},3,.3),this.say("[Click. Then knocking, directly under your feet.]")})}else t.audio.click(e),this.say("No dial tone. The cord is not plugged into anything.")}setRadio(t){let e=this.game.audio,i={x:-6.68,y:1,z:-1.8};if(this.radio=t,e.click(i),!t)return e.stopLoop("radio");e.loop("radio",i,{kind:"static",gain:.09}),this.chapter>=2&&this.game.after(5,()=>{this.radio&&(e.murmur(i,14,130),this.say(this.chapter>=4?'RADIO: "...found on the cot. The second occupant of the house..."':'RADIO: "...overnight low of minus six. Keep your windows... closed. Keep them closed."'))})}swingFor(t){this.timers.swing=t}window(t){let e=this.game;if(this.chapter<2)return this.say("Dark yard. The bare tree. The swing.");if(this.chapter>=3&&!this.flags["w"+this.chapter])return this.flags["w"+this.chapter]=!0,e.audio.silence(5),e.audio.heartbeat(),e.extras.showAtWindow(e.extras.windows.find(i=>i.id===t)),this.say("Someone very tall is standing under the tree. It is facing the window. You blink. The swing moves.");this.say("Your own reflection. It takes a moment to look up.")}tvFeed(t,e){let i=this.game,n=i.env.props.tv;this.tvTarget||(this.tvTarget=new ke(256,144),this.tvCam=new ye(68,16/9,.1,30)),this.timers.tv=t,this.tvFrom=e||null,n.material.map=this.tvTarget.texture,n.material.color.setHex(11075536),n.material.needsUpdate=!0,i.audio.loop("tvstatic",{x:-6.6,y:1,z:1.6},{kind:"static",gain:e?.02:.045})}tvOff(){let t=this.game.env.props.tv;t.material.map=null,t.material.color.setHex(328965),t.material.needsUpdate=!0,this.game.audio.stopLoop("tvstatic")}renderTV(){if(this.timers.tv<=0||(this.frame=(this.frame||0)+1)%4)return;let t=this.game,e=t.player.pos,i=this.tvCam,n=t.entity.ghost,r={pos:n.position.clone(),rot:n.rotation.y,hemi:t.lighting.hemi.intensity};if(this.tvFrom)i.position.set(...this.tvFrom),i.position.y=-.8,i.position.x=-3.4,i.position.z=-13,i.lookAt(2.5,-2.3,-17.5),n.position.set(2.1,-3,-16.8),n.rotation.y=-.9;else{i.position.set(-6.5,1.7,1.6),i.lookAt(e.x,1.1,e.z);let o=new L(e.x+6.5,0,e.z-1.6).normalize();n.position.set(e.x+o.x*.7,e.y,e.z+o.z*.7+.35),n.rotation.y=Math.atan2(-o.x,-o.z)}let a=t.env.props.tv;a.visible=!1,t.env.mirrors.forEach(o=>o.visible=!1),n.visible=!0,t.lighting.hemi.intensity=1.6,t.renderer.setRenderTarget(this.tvTarget),t.renderer.render(t.scene,i),t.renderer.setRenderTarget(null),a.visible=!0,n.visible=!1,n.position.copy(r.pos),n.rotation.y=r.rot,t.lighting.hemi.intensity=r.hemi}cot(){let t=this.game,e=this.flags;if(this.chapter>=6&&e.answered)return t.ui.confirm("The cot","Sit with her, this time?",()=>t.ending("call"));this.say(this.chapter>=3?"The blanket holds the shape of someone lying on their side.":"A cot, made up for a guest.")}furnace(){let t=this.game,e=t.inventory,i=e.has("whole")?"whole":e.has("hallphoto")?"hallphoto":null;if(this.chapter>=6&&i)return t.ui.confirm("The furnace","Burn the photograph? If she never existed, there is nothing to answer for.",()=>{e.remove(i),t.audio.noise({pos:{x:-2.6,y:-2,z:-18},freq:900,gain:.6,attack:.3,dur:3}),t.after(2.5,()=>t.ending("only"))});this.say(this.flags.valveOff?"Cold.":"The flue pipe is cracked along its seam. The flame leans toward you.")}onCombine(t){let e=this.game;t==="armed"&&e.journal.add("i_armed","discoveries","Detector","Battery fitted. It belongs on the bracket by the furnace."),t==="whole"&&e.journal.add("p_whole","photographs","Whole photograph","Two halves, kept in two places. Joined, there is a third figure in the seam. There is an empty frame somewhere.")}enterOther(){let t=this.game;if(this.chapter<5)return this.say("There is nothing behind this wall but the garden. It will not open yet.");t.ui.fade(()=>{this.flags.other=!0,t.player.teleport(40,12.6,0),t.lighting.setMode("other"),t.audio.silence(9),t.audio.creak({x:40,y:1,z:13},2),this.loops=0,this.flags.hallSeen||(this.flags.hallSeen=!0,this.say("A hall of your own front door, over and over. Every photograph is wrong."),t.journal.add("e_hall","events","The long hall","It is longer than the house."))})}leaveOther(){let t=this.game;t.ui.fade(()=>{this.flags.other=!1,t.player.teleport(6.2,-5,Math.PI),t.lighting.setMode("wrong"),t.audio.slam({x:6.2,y:1,z:-5.9})})}checkLeave(){let t=this.game;this.chapter!==5||!this.flags.read_herjournal||!this.taken.includes("herhalf")||this.flags.leaving||(this.flags.leaving=!0,t.ui.afterPanels(()=>{t.audio.silence(16);let e=1;for(let i=7;i>=0;i--,e+=.55)t.after(e,()=>{t.lighting.set("corr"+i,!1),t.audio.click({x:40,y:2.4,z:12-i*4})});t.after(e+1,()=>{t.lighting.set("herlamp",!1),t.audio.breath({x:t.player.pos.x,y:1.7,z:t.player.pos.z+.6},2.2),this.say('"Tell it again."')}),t.after(e+4.5,()=>{let i=t.player.pos,n=t.player.forward();t.lighting.flashOn=!0,t.lighting.flashFault=0,t.entity.appear(new L(i.x+n.x*.95,i.y,i.z+n.z*.95),{hold:9,life:9,silent:!0}),t.entity.body.position.y=i.y-.42,t.entity.active.hold=99,t.entity.active.near=!0,t.audio.scream(),t.audio.slam(i),t.ui.shake(1.5)}),t.after(e+5.6,()=>t.ui.fade(()=>{t.entity.vanish(),this.flags.other=!1,this.flags.leaving=!1,t.lighting.set("herlamp",!0);for(let i=0;i<8;i++)t.lighting.set("corr"+i,!0);t.player.teleport(-3.6,-5.5,-Math.PI/2),this.setChapter(6)}))}))}confronted(){let t=this.game;t.audio.scream(),t.audio.heartbeat(2),t.ui.shake(.8),t.ui.fade(()=>{t.player.pos.x>20&&t.player.pos.x<46?t.player.teleport(40,12.6,0):t.player.teleport(-3.6,-5.5,-Math.PI/2),this.say('"Not like that. Tell it again."'),t.journal.add("x_close","unexplained","Close","It put its face to mine. Under the scratches, I think, is mine.")})}onFootstep(){this.echoArmed&&(this.echoSteps=(this.echoSteps||0)+1)}update(t){let e=this.game,i=this.timers,n=e.player.pos,r=Zi(n.x,n.z);if(r==="storage"&&this.chapter===3&&(this.setChapter(4),e.after(1.5,()=>{e.env.setDoor("door_storage",!1,{quiet:!0,instant:!0}),e.audio.slam({x:1.2,y:1,z:-3}),e.audio.silence(9),e.after(3,()=>{e.audio.knock({x:1.3,y:1.4,z:-3},3,.9),this.say("[Three slow knocks on the door you came through]")})})),this.echoArmed&&this.echoSteps>4&&e.player.stillFor>.2){let a=e.player.forward();for(let o=0;o<2;o++)e.audio.step({x:n.x-a.x*(2-o*.5),y:n.y,z:n.z-a.z*(2-o*.5)},!1,1.7,o*.55);this.echoArmed=!1,this.echoSteps=0}if(n.x>20&&n.x<46&&n.z>-15){let a=e.player.forward().z<.35;n.z<-2&&a&&e.player.moved>0&&!this.flags.leaving&&(e.player.pos.z+=8,e.player.camera.position.z+=8,this.loops=(this.loops||0)+1,this.loops===2&&this.say("That was the same door."),this.loops===4&&this.say(`Her voice: "Never walk facing where you're going."`),this.loops%3===0&&e.audio.footsteps({x:40,z:n.z+7},{x:40,z:n.z+2},4,.4,2)),n.z<3&&!a&&!e.entity.active&&!this.flags.stalked&&this.chapter===5&&(this.flags.stalked=!0,e.entity.appear(new L(40,0,13),{stalk:!0,life:999}),e.audio.silence(6),e.audio.heartbeat(1.2))}if(n.x>20&&n.x<46&&n.z<=-15&&e.entity.active?.stalk&&e.entity.vanish(),e.entity.active?.stalk&&n.x<20&&n.z>20&&e.entity.vanish(),this.chapter>=6&&!e.entity.active&&n.x<20&&!this.flags.secretDone&&(i.stalk-=t,i.stalk<=0)){i.stalk=75;let a=e.entity.spot([[0,-7.5],[0,5.3],[-6,5],[5.8,0],[-3,-17.5],[-5.4,-3.6]],!1);a&&(e.entity.appear(a,{stalk:!0,life:999}),this.stalkTime=25)}if(e.entity.active?.stalk&&this.chapter>=6&&!this.flags.secretDone&&(this.stalkTime-=t)<=0&&e.entity.vanish(),this.secret(t,n),this.glimpse(t,n),this.flags.valveOff&&r==="backyard"&&n.z>7&&e.ending("air"),i.wallLeft>0&&(i.wall-=t,i.wall<=0&&(i.wall=3.4,i.wallLeft--,e.audio.ring({x:2.2,y:1.4,z:-1.35}),i.wallLeft===5&&this.say("[The kitchen telephone is ringing]"))),this.phoneRinging&&(i.bed-=t,i.bed<=0&&(i.bed=5.5,e.audio.ring({x:-3.5,y:.7,z:-7.7}))),i.swing>0){i.swing-=t;let a=e.env.props.swing;a.position.z=11.2+Math.sin(e.director.time*2.2)*.3*Math.min(1,i.swing/4)}i.tv>0&&(i.tv-=t,i.tv<=0&&this.tvOff())}glimpse(t,e){let i=this.game,n=this.chapter;if(n<2||n>5||this.flags["seen"+n]||this.flags.scripted||i.entity.active||e.x>20||(this.glimpseT=(this.glimpseT||0)+t,this.glimpseT<40))return;let r=[[0,-7.3],[0,5.3],[-6.2,5],[-2,-2.3],[5.8,4.6],[10.6,-.8],[-3.5,-17.6],[3.5,-18],[0,8.6],[-5.5,12],[-5.4,-3.6],[3.8,-6]].filter(([o,l])=>Math.hypot(o-e.x,l-e.z)>3.6),a=i.entity.spot(r,!0);!a||i.extras.visit||(i.audio.stinger(.8),this.glimpseT=0,this.flags["seen"+n]=!0,i.entity.appear(a,{hold:.8,life:3}))}secret(t,e){let i=this.game;if(!(this.chapter>=6&&i.meta.fragments.length>=7&&Math.hypot(e.x-3.2,e.z+17.2)<2&&e.y<-2.5&&!i.lighting.flashOn&&i.player.crouching&&i.player.stillFor>.5)){this.secretT=0;return}this.secretT=(this.secretT||0)+t,this.secretT>1&&!this.flags.secretDone&&(this.flags.secretDone=!0,i.entity.vanish(),i.audio.silence(20),i.audio.breath({x:2.4,y:-1.5,z:-16},2),i.entity.appear(new L(1.6,-3,-15.6),{hold:999,life:999,silent:!0}),i.entity.active.near=!0,i.after(3,()=>this.say('"You came and sat down."')),i.after(7,()=>{i.audio.murmur({x:1.6,y:-1.4,z:-15.6},16,110),this.say('"Here is everything you gave me."')}),i.after(11.5,()=>i.ending("rehearsal")))}};var ui=Math.PI;function Kg(){let s=document.createElement("canvas");s.width=384,s.height=320;let t=s.getContext("2d");t.fillStyle="#020203",t.beginPath(),t.moveTo(96,320),t.quadraticCurveTo(120,180,170,165),t.lineTo(214,165),t.quadraticCurveTo(264,180,288,320),t.fill(),t.beginPath(),t.ellipse(196,108,56,76,.22,0,7),t.fill(),t.save(),t.translate(200,112),t.rotate(.22),t.fillStyle="#d9d4c6",t.fillRect(-36,-50,72,100),t.strokeStyle="#090909";for(let e=0;e<90;e++)t.lineWidth=Math.random()*3,t.beginPath(),t.moveTo(-32+Math.random()*64,-44+Math.random()*88),t.lineTo(-32+Math.random()*64,-44+Math.random()*88),t.stroke();t.fillStyle="#000",t.beginPath(),t.ellipse(0,62,17,34,0,0,7),t.fill(),t.fillStyle="#cfc5a8";for(let e=-3;e<=3;e++)t.beginPath(),t.moveTo(e*4.6-2.5,36+Math.abs(e)),t.lineTo(e*4.6,47+e%2*5),t.lineTo(e*4.6+2.5,36+Math.abs(e)),t.fill();for(let e of[-15,17])t.fillStyle="#000",t.beginPath(),t.arc(e,-12,10,0,7),t.fill(),t.fillStyle="#fff6da",t.beginPath(),t.arc(e+1,-11,2.6,0,7),t.fill();t.restore(),t.strokeStyle="rgba(196,190,176,0.9)",t.lineCap="round";for(let[e,i]of[[62,1],[322,-1]]){t.lineWidth=26,t.beginPath(),t.moveTo(e,250),t.lineTo(e-i*14,300),t.stroke();for(let n=-2;n<=2;n++)t.lineWidth=9,t.beginPath(),t.moveTo(e+n*9,250),t.lineTo(e+n*22,160+Math.abs(n)*16),t.stroke()}return Fs(s)}var nl=class{constructor(t){this.game=t,this.enabled=!0,this.hidden=null,this.visit=null,this.breath=1,this.lastChapter=0,this.visitTimer=70,this.cutTimer=140,this.windowTimer=35,this.boltTimer=18,this.tollTimer=70,this.flash=0,this.build()}get F(){return this.game.story.flags}build(){let t=this.game,e=t.env,i=(u,d,f,p,y,g,x,T)=>e.box(u,d,f,p,y,g,x,T);for(let u of Lr)e.note("note_"+u.id,...u.at,u.label||"Read the paper",{color:u.color});let n=e.texMat(Ue.wood("#3f352b"),2,1.4);e.floor(6.5,10,9,12.5,n,.004,!1),e.wall("z",6.5,9,12.5,"#4a4136","#3b362e",[{c:10.75,w:1}]),e.wall("z",10,9,12.5,"#3b362e","#4a4136"),e.wall("x",9,6.5,10,"#4a4136","#3b362e"),e.wall("x",12.5,6.5,10,"#3b362e","#4a4136"),i(3.8,.12,3.8,2300950,8.25,2.7,10.75),e.door("door_shed","z",6.5,10.75,{label:"shed door",locked:!0,color:"#40382c"}),e.ceilingLight("shed",8.3,10.75,{intensity:4,color:16760960,on:!1,dist:5},2.6),e.switchPlate("shed",6.6,1.25,9.9,ui/2),i(.5,.05,2.6,5522222,9.65,.9,10.75),i(.5,.9,.05,5522222,9.65,0,9.5),i(.5,.9,.05,5522222,9.65,0,12),e.pickup("hook",new xt(new le(.02,.02,1.5,8),e.mat(9073744)),8,.8,12.3,"Take the hooked pole");for(let u=0;u<4;u++)i(.2,.25,.2,[7031354,5595242][u%2],9.7,.95,9.7+u*.35);i(.9,.02,.9,4864554,0,2.68,-3.9),i(.012,.6,.012,10064e3,.3,2.08,-3.9),e.simple("hatch",i(.09,.09,.09,11901528,.3,2,-3.9),"Pull cord (attic)");let r=e.texMat(Ue.wood("#4d3a28"),5,5);e.floor(56,68,-6,6,r,0,!1),e.wall("z",56,-6,6,"#4b3f33","#4b3f33"),e.wall("z",68,-6,6,"#4b3f33","#4b3f33"),e.wall("x",-6,56,68,"#4b3f33","#4b3f33"),e.wall("x",6,56,68,"#4b3f33","#4b3f33"),e.plane(12,12,e.mat(2760985,1),62,2.7,0).rotation.x=ui/2;for(let u=57;u<68;u+=2.2)i(.14,.16,12,3089434,u,2.54,0);e.lamp("attic1",59,1,.6,{intensity:4.5,color:16756832,on:!0,dist:9}),e.lamp("attic2",65.5,1,-.8,{intensity:3.5,color:16751184,on:!0,dist:8}),i(.4,.67,.4,4008991,59,0,.6,{solid:!0}),i(.4,.67,.4,4008991,65.5,0,-.8,{solid:!0});for(let[u,d,f]of[[60.5,-2.8,3],[60.5,-2.1,2],[60.5,2.4,3],[60.5,3.1,3],[63.2,-.2,2],[63.2,.5,3],[63.2,1.2,2],[65.8,-3.2,3],[65,-3.2,2],[57.4,3.8,2],[66.6,2.2,1]])for(let p=0;p<f;p++)i(.66,.5,.66,p%2?8020032:9072458,u+p%2*.05,p*.51,d,{solid:p===0,sight:p<3});e.simple("atticExit",i(.9,.06,.9,1708555,57,0,-.2),"Climb down"),e.windowPane("win_attic",67.9,1.45,2.8,-ui/2),i(1.6,.08,.14,3811866,62,1.5,-5.85);for(let u of[61.25,62.75])i(.08,1.5,.12,3811866,u,0,-5.85);this.rackBells=ji.map((u,d)=>{let f=this.bellMesh();return f.position.set(61.45+d*.28,1.36,-5.78),f.visible=!1,e.scene.add(f),f}),e.simple("rack",i(1.4,.5,.05,new _e({transparent:!0,opacity:0,depthWrite:!1}),62,1.05,-5.72,{shadow:!1}),"The bell rack");let a=new Jt;a.position.set(57.6,0,-4.4),a.rotation.y=ui/4,e.scene.add(a),i(.55,.07,.5,4861984,0,.42,0,{parent:a}),i(.55,.8,.06,4861984,0,.45,-.24,{parent:a});for(let u of[-.25,.25])i(.05,.42,.05,4008991,u,.04,.2,{parent:a}),i(.05,.42,.05,4008991,u,.04,-.2,{parent:a}),i(.06,.04,.7,4008991,u,0,0,{parent:a});this.chair=a,this.rock=0,e.simple("rocker",a,"The rocking chair"),i(.5,.55,.5,5060644,67.3,0,-5.3,{solid:!0}),e.simple("musicbox",i(.26,.16,.18,8007480,67.3,.55,-5.3),"Wind the music box"),e.simple("trunk",i(1,.5,.55,3095347,67.3,0,4.9,{solid:!0}),"Open the trunk"),ji.forEach((u,d)=>{let f=this.bellMesh(),p=new xt(new Ht(.22,.16,.22),new _e({transparent:!0,opacity:0,depthWrite:!1}));f.add(p),e.pickup("bell"+(d+1),f,...u.at,"Take the little brass bell")}),i(.08,.55,.45,6121066,6.63,1.15,-.4),e.simple("breakers",i(.03,.45,.36,10134696,6.68,1.2,-.4),"Breaker box"),i(.55,1.05,1.4,1839885,-6.6,0,3.55,{solid:!0});let o=i(.18,.04,1.3,14209728,-6.27,.75,3.55);e.simple("piano",o,"Press a piano key"),i(.5,2.1,.34,2824720,-1.55,0,-2.6,{solid:!0});let l=new xt(new ln(.17,24),e.mat(14208952));l.position.set(-1.55,1.75,-2.42),e.scene.add(l),e.simple("grandfather",i(.36,.9,.03,4860952,-1.55,.3,-2.41),"Grandfather clock"),this.spots={hide_bed:{name:"Hide under the bed",view:[-4.28,.24,-6.7,-ui/2],from:[-1.7,-5.5],to:[-3.3,-6.4],overlay:"bed"},hide_closet:{name:"Hide among the coats",view:[-5.5,1.45,-4.2,-ui/2],from:[-1.8,-5.5],to:[-4.4,-4.4],overlay:"slats"},hide_wardrobe:{name:"Hide in the wardrobe",view:[-5.5,1.45,5.6,0],from:[-2.2,1],to:[-5.3,4.4],overlay:"slats"},hide_pantry:{name:"Hide in the pantry",view:[1.55,1.45,4.6,-ui/2],from:[2.2,0],to:[2.6,4.4],overlay:"slats"},hide_locker:{name:"Hide in the old wardrobe",view:[-3.6,-1.55,-16.5,-ui/2],from:[0,-12.6],to:[-2.5,-16.4],overlay:"slats"},hide_attic:{name:"Hide in the armoire",view:[56.45,1.45,1.8,-ui/2],from:[61.8,1.8],to:[57.5,1.8],overlay:"slats"}};let c=(u,d,f,p,y=0)=>i(f,2.05,p,3482906,u,y,d,{solid:!0});e.simple("hide_wardrobe",c(-5.5,5.6,.95,.55),this.spots.hide_wardrobe.name),e.simple("hide_pantry",c(1.57,4.6,.55,.8),this.spots.hide_pantry.name),e.simple("hide_locker",c(-3.6,-16.5,.65,.95,-3),this.spots.hide_locker.name),e.simple("hide_attic",c(56.45,1.8,.65,.95),this.spots.hide_attic.name),e.simple("hide_bed",i(.05,.3,1.1,new _e({transparent:!0,opacity:0,depthWrite:!1}),-4.085,.03,-6.75,{shadow:!1}),this.spots.hide_bed.name),e.simple("hide_closet",i(.05,.9,.9,new _e({transparent:!0,opacity:0,depthWrite:!1}),-5.55,.85,-4.2,{shadow:!1}),this.spots.hide_closet.name),e.windowPane("win_bath",3.5,1.75,-7.91,0,.8,.6),e.windowPane("win_gar",11.41,1.6,3.6,-ui/2,1.1,.8);let h=Kg();this.windows=["win_bed","win_liv","win_kit","win_bath","win_gar","win_attic"].map(u=>{let d=e.props[u],f=d.glass.geometry.parameters,p=new xt(new Ne(f.width,f.height),new _e({map:h,transparent:!0,depthWrite:!1,color:10132122}));p.position.z=.012,p.visible=!1,d.group.add(p);let y=d.group.getWorldPosition(new L);return{id:u,group:d.group,glass:d.glass,ghost:p,pos:y,room:Zi(y.x,y.z),attic:y.x>50,seen:0,life:0}}),this.bolt=new cn(12571391,0),this.bolt.position.set(-4,6,10),e.scene.add(this.bolt)}bellMesh(){let t=new xt(new le(.025,.07,.1,14),new Zt({color:13215306,metalness:.7,roughness:.3,emissive:3811845})),e=new xt(new li(.022,8,6),t.material);return e.position.y=.065,t.add(e),t}sync(){this.rackBells.forEach((t,e)=>t.visible=!!this.F["rack"+(e+1)]),this.F.blackout&&this.power(!1)}use(t){let e=this.game,i=e.story,n=e.audio,r=this.F,a=e.inventory;if(this.spots[t])return this.hide(t),!0;if(t.startsWith("note_")){let o=Lr.find(l=>"note_"+l.id===t);return r["n_"+o.id]=!0,e.journal.add(t,o.cat,o.title,o.text),e.ui.document(o.title,o.text),!0}if(/^bell\d$/.test(t)){let o=+t.slice(4)-1;i.take(t,t),n.bell({x:ji[o].at[0],y:ji[o].at[1],z:ji[o].at[2]},ji[o].pitch,.7),e.journal.add("i_"+t,"discoveries",Be[t].name,Be[t].desc,!0);let l=[1,2,3,4,5].filter(c=>i.taken.includes("bell"+c)).length;return e.after(1.2,()=>i.say(`A small bell, engraved "${ji[o].word}". ${l} of 5.`)),!0}switch(t){case"door_shed":return e.env.doors.get("door_shed").locked?(this.padlock(),!0):!1;case"hook":return i.take("hook","hook"),i.say("A pole with a hook on the end. For reaching something high."),!0;case"hatch":return!a.has("hook")&&!r.hatch?(n.click(),i.say("The cord is rotten. It needs something with a hook."),!0):(r.hatch||(r.hatch=!0,n.bang({x:0,y:2.6,z:-3.9},.8),e.journal.add("e_attic","events","The hatch","I did not know this house had an attic. There is a lamp already on up there."),a.remove("hook")),e.ui.fade(()=>{e.player.teleport(58,-.2,-ui/2),n.creak({x:57,y:1,z:0},2),e.after(2.5,()=>{n.footsteps({x:67,z:3},{x:62,z:3},6,.5,2.5),i.say("[Someone else is up here]")})}),!0);case"atticExit":return e.ui.fade(()=>{e.player.teleport(0,-3.2,ui),n.bang({x:0,y:2.6,z:-3.9},1)}),!0;case"rocker":return this.rock=9,n.creak({x:57.6,y:.5,z:-4.4},3),i.say("It was already moving."),!0;case"musicbox":return this.musicBox(),!0;case"trunk":return r.trunk=!0,n.creak({x:67.3,y:.4,z:4.9},1.5),e.journal.add("d_rhyme","discoveries",Re.rhyme.title,Re.rhyme.text),e.ui.document(Re.rhyme.title,Re.rhyme.text),!0;case"rack":return this.rack(),!0;case"breakers":return this.breakers(),!0;case"piano":{let o=[220,261.6,293.7,329.6,349.2,415.3],l=o[(r.piano=(r.piano||0)+1)%o.length];return n.piano({x:-6.3,y:.8,z:3.55},l),r.piano%7===0&&e.after(1.6,()=>{n.piano({x:-6.3,y:.8,z:3.55},58,2.2),i.say("[A key you did not touch]")}),!0}case"grandfather":return n.bell({x:-1.55,y:1.7,z:-2.5},98,1),i.say("The pendulum is still. It strikes anyway."),!0}return!1}musicBox(){let t=this.game,e={x:67.3,y:.7,z:-5.3};if(this.playing)return;this.playing=!0,[659,784,880,784,659,587,523,587,659,523].forEach((n,r)=>t.after(.2+r*.42+(r>6?(r-6)*.3:0),()=>t.audio.tone({pos:e,type:"triangle",freq:n,gain:.25,dur:.7}))),t.after(6.5,()=>{this.playing=!1,t.audio.silence(5),t.story.say("The tune stops one note early. Someone behind you hums it.");let n=t.player.forward(),r=t.player.pos;t.audio.murmur({x:r.x-n.x*.6,y:1.6,z:r.z-n.z*.6},3,260)})}padlock(){let t=this.game,e=t.ui,i=[0,0,0,0],n=e.panel("clock"),r=Qi("p","hint",'Scratched into the lock: "the day of the dinner. month first."'),a=Qi("div","row");i.forEach((l,c)=>{let h=e.button(a,"0",()=>{i[c]=(i[c]+1)%10,h.textContent=i[c]},"wheel")}),n.box.append(Qi("h3","","Shed padlock"),a,r);let o=e.footer(n,"Step back");e.button(o,"Pull",()=>{if(i.join("")!=="0209"){r.textContent="It holds. From inside the shed, something pulls back.",t.audio.bang({x:6.5,y:1,z:10.75},.6);return}e.close(n);let l=t.env.doors.get("door_shed");l.locked=!1,t.env.setDoor("door_shed",!0),t.audio.click(l.pos),t.journal.add("e_shed","events","The shed","02-09. It opened on the first try, as if I had set it myself.")})}rack(){let t=this.game,e=t.ui,i=this.F,n=t.inventory;for(let h=1;h<=5;h++)n.has("bell"+h)&&(n.remove("bell"+h),i["rack"+h]=!0,t.audio.click({x:62,y:1.4,z:-5.8}));this.sync();let r=[1,2,3,4,5].filter(h=>i["rack"+h]).length;if(r<5)return t.story.say(`Five hooks. ${r} bell${r===1?"":"s"} hanging.`);let a=[],o=e.panel("clock"),l=Qi("p","hint","Five bells. Ring them in the order it happened."),c=Qi("div","row");for(let h of[2,4,0,3,1])e.button(c,ji[h].word,()=>{if(t.audio.bell({x:62,y:1.4,z:-5.7},ji[h].pitch,1),a.push(h),a.some((u,d)=>u!==d)){a=[],l.textContent="Wrong. Something downstairs answers.",t.audio.bang({x:57,y:0,z:0},1);return}l.textContent="\u25CF ".repeat(a.length),a.length===5&&(e.close(o),this.bellsRung())});o.box.append(Qi("h3","","The bell rack"),c,l),e.footer(o,"Step back")}bellsRung(){let t=this.game;t.audio.silence(10);for(let e=0;e<5;e++)t.after(1.5+e*.9,()=>t.audio.bell({x:62,y:1.6,z:0},73,1.2));t.after(7,()=>{if(t.story.chapter>=6)return t.ending("bells");this.F.rang=!0,t.journal.add("d_bells","discoveries","What the bells said",Re.bells.text),t.ui.document(Re.bells.title,Re.bells.text)})}power(t){for(let e of this.game.lighting.fixtures.values())["porch","moon","attic1","attic2"].includes(e.id)||(e.dead=!t)}blackout(){let t=this.game,e=this.F;e.blackout=!0,e.goal=Array.from({length:5},()=>Math.random()<.5?1:0);let i=[...e.goal],n=r=>{for(let a of[r-1,r,r+1])a>=0&&a<5&&(i[a]^=1)};[0,2,4].sort(()=>Math.random()-.5).slice(0,2).forEach(n),n(1),e.switches=i,this.power(!1),t.audio.bang({x:8,y:1.4,z:0},1.3),t.audio.stinger(.7),t.audio.silence(9),t.story.say("[The power is gone. The breaker box is in the garage.]"),t.journal.add("e_black"+t.story.chapter,"events","Power cut","Every light at once. The breaker box is on the garage wall."),t.after(8,()=>t.audio.footsteps({x:0,z:-7},{x:0,z:4},9,.4,3))}breakers(){let t=this.game,e=t.ui,i=this.F;if(!i.blackout)return t.story.say("Five breakers. One is labelled NORA in marker.");let n=e.panel("clock"),r=c=>c.map(h=>h?"\u25B2":"\u25BC").join("  "),a=Qi("p","hint",`Written inside the lid: ${r(i.goal)}. Each switch also moves the ones beside it.`),o=Qi("div","digits",r(i.switches)),l=Qi("div","row");for(let c=0;c<5;c++)e.button(l,`Switch ${c+1}`,()=>{let h=[...i.switches];for(let u of[c-1,c,c+1])u>=0&&u<5&&(h[u]^=1);i.switches=h,o.textContent=r(h),h.join()===i.goal.join()&&(i.blackout=!1,this.power(!0),e.close(n),t.audio.bell({x:6.7,y:1.4,z:-.4},196,.6),t.story.say("The house comes back. One light is still on that you did not leave on."),t.lighting.set("bedroom",!0))});n.box.append(Qi("h3","","Breaker box"),a,o,l),e.footer(n,"Step back")}hide(t){let e=this.game,i=this.spots[t];this.hidden={id:t,...i};let[n,r,a,o]=i.view;e.player.hidden={x:n,y:r,z:a,yaw:o},e.player.yaw=e.player.smoothYaw=o,e.player.pitch=e.player.smoothPitch=0,e.lighting.flashOn=!1,t==="hide_closet"&&(e.env.props.closet.group.visible=!1),e.audio.creak({x:n,y:r,z:a},.5),e.ui.hiding(i.overlay)}unhide(){let t=this.game;this.hidden&&(this.hidden.id==="hide_closet"&&(t.env.props.closet.group.visible=!0),this.hidden=null,t.player.hidden=null,t.ui.hiding(null),t.audio.creak(t.player.pos,.4))}startVisit(){let t=this.game,e=t.player.pos;this.visit={phase:"warn",t:e.y<-1||e.z>6||e.x>20?20:15,ch:t.story.chapter};for(let i=0;i<3;i++)t.after(i*1.7,()=>t.audio.bell({x:0,y:2.4,z:-1},87,1.4));t.ui.warn("THREE BELLS. HIDE."),t.journal.add("e_visit","events","Three bells","Three bells means it is coming. Under the bed, in the coats, in a wardrobe or the pantry. Hold my breath (Space) when it is close.")}caught(){let t=this.game;this.visit=null,this.unhide();let e=t.player.pos,i=t.player.forward();t.lighting.flashOn=!0,t.entity.lungeAt(e,i),t.audio.scream(),t.ui.shake(1.2),t.after(1.1,()=>t.ui.fade(()=>{t.entity.vanish(),t.lighting.flashOn=!1,t.player.teleport(-3.6,-5.5,-ui/2),t.story.say('You wake on the bedroom floor. "Tell it properly," it said.'),t.journal.add("x_caught","unexplained","Found","It found me. Then I was in the bedroom, and my fingernails were full of carpet.")}))}updateVisit(t){let e=this.game,i=this.visit,n=e.entity;if(i.t-=t,i.phase==="warn"){if(i.t>0)return;if(!this.hidden)return this.caught();let l=this.hidden,c=Rn(...l.from);n.appear(new L(l.from[0],c,l.from[1]),{life:99,hold:99,silent:!0}),n.active.scripted=!0,i.phase="approach",i.spot=l,i.t=0,i.step=0,e.audio.silence(20),e.audio.bang({x:l.from[0],y:1,z:l.from[1]},1),e.ui.warn("");return}if(!this.hidden)return this.caught();let r=i.spot,a=n.body.position,o=(l,c)=>{let h=l-a.x,u=c-a.z,d=Math.hypot(h,u),f=Math.min(d,t*.85);return d>.02&&(a.x+=h/d*f,a.z+=u/d*f),i.step+=f,i.step>.6&&(i.step=0,e.audio.step(a,!1,3),e.audio.creak(a,.4),e.ui.shake(.12)),d<.05};if(i.phase==="approach"&&o(...r.to))i.phase="listen",e.entity.pose.stoop=!0,i.t=5,i.air=0,e.audio.breath({x:a.x,y:a.y+1.9,z:a.z},2.5),e.ui.warn("HOLD YOUR BREATH  [Space]");else if(i.phase==="listen"){if(!e.player.keys.has("Space")||this.breath<=0?i.air+=t:i.air=0,e.audio.pulse(t),i.air>1.3)return this.caught();i.t<=0&&(i.phase="leave",e.entity.pose.stoop=!1,e.ui.warn(""),e.audio.whisper({x:a.x,y:a.y+1.9,z:a.z},6))}else i.phase==="leave"&&o(...r.from)&&(n.vanish(),this.visit=null,this.F["visit"+i.ch]=!0,e.audio.slam({x:r.from[0],y:1,z:r.from[1]}),e.story.say("It has gone. You can come out."))}showAtWindow(t){t.ghost.visible=!0,t.seen=0,t.life=22}lightning(){let t=this.game;if(this.flash=.55,t.story.chapter>=2&&Math.random()<.35){let e=Zi(t.player.pos.x,t.player.pos.z),i=this.windows.find(n=>n.room===e&&!n.ghost.visible);i&&(this.showAtWindow(i),i.life=1.6)}t.after(.3+Math.random()*1.2,()=>t.audio.thunder())}windowEvent(){let t=this.game,e=t.player.pos,i=e.x>50,n=this.windows.filter(a=>a.attic===i&&a.pos.distanceTo(e)<9&&!t.entity.visibleToPlayer(a.pos.clone()));if(!n.length)return!1;let r=n[Math.floor(Math.random()*n.length)];return this.showAtWindow(r),t.audio.knock(r.pos,2+Math.floor(Math.random()*2),.5),!0}update(t){let e=this.game,i=e.story,n=e.player.pos,r=e.audio;this.rock>0&&(this.rock-=t,this.chair.rotation.x=Math.sin(this.rock*2.6)*.12*Math.min(1,this.rock/3)),this.flash=Math.max(0,this.flash-t);let a=this.flash,o=a>0?a>.45||a>.2&&a<.32?1:.12:0,l=n.z>6.1&&n.x<20;this.bolt.intensity=o*(l?3.5:.25);for(let d of this.windows)d.glass.material.emissiveIntensity=.5+o*9;for(let d of this.windows){if(!d.ghost.visible)continue;d.life-=t,d.pos.distanceTo(n)<9&&e.entity.visibleToPlayer(d.pos.clone())&&(d.seen===0&&r.stinger(.55),d.seen+=t),(d.seen>1.1||d.life<=0||d.pos.distanceTo(n)<1.3)&&(d.ghost.visible=!1,d.seen>0&&(r.bang(d.pos,1.4),e.ui.shake(.5),e.journal.add("x_window2","unexplained","At the glass","It was at the window with its hands flat on the pane. This floor of the house has no ledge.")))}if(!this.enabled)return;if(i.chapter!==this.lastChapter&&(this.lastChapter=i.chapter,this.visitTimer=70,this.cutTimer=140),this.boltTimer-=t,this.boltTimer<=0&&(this.boltTimer=22+Math.random()*35,this.lightning()),this.visit)return this.updateVisit(t);this.breath=Math.min(1,this.breath+t*.3);let c=!e.entity.active&&!i.flags.scripted&&!i.playingTape&&!i.flags.leaving,h=n.x<20;if(this.windowTimer-=t,this.windowTimer<=0&&(this.windowTimer=i.chapter>=2&&c&&this.windowEvent()?70+Math.random()*60:8),this.tollTimer-=t,this.tollTimer<=0&&i.chapter>=2&&c){this.tollTimer=80+Math.random()*70;let d=Math.floor(Math.random()*3);if(d===0)for(let f=0;f<2;f++)e.after(f*2,()=>r.bell({x:-1.55,y:1.8,z:-2.5},98,1.1));else d===1?(r.doorbell({x:0,y:2,z:5.9}),i.say("[The doorbell. It is the middle of the night.]")):(r.bang({x:n.x+(Math.random()-.5)*6,y:1,z:n.z+(Math.random()-.5)*6},1.5),e.ui.shake(.4))}!c||!h||i.chapter<2||i.chapter===5||i.flags.tape2&&!i.flags.shelf||i.flags.blackout||(this.visitTimer-=t,this.cutTimer-=t,this.visitTimer<=0?(this.visitTimer=220+Math.random()*80,this.startVisit()):i.chapter<5&&!i.flags["cut"+i.chapter]&&this.cutTimer<=0&&(i.flags["cut"+i.chapter]=!0,this.blackout()))}tasks(){let t=this.game.story,e=this.F,i=[1,2,3,4,5].filter(r=>t.taken.includes("bell"+r)).length,n=Lr.filter(r=>e["n_"+r.id]).length;return[e.blackout&&"Restore the power: breaker box, garage wall.",`Little brass bells found: ${i} of 5.${i?" There must be somewhere to hang them.":""}`,`Loose papers read: ${n} of ${Lr.length}.`,this.game.env.doors.get("door_shed").locked?"The shed in the yard is padlocked.":"The shed is open.",e.hatch?"The attic is open (hatch in the hallway).":"There is a cord hanging from the hallway ceiling.",`Torn page scraps: ${this.game.meta.fragments.length} of 7.`].filter(Boolean)}};function Qi(s,t,e){let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i}var di=28,$n=24,Qe=2,Zn=100,Fr=2.7,pe=s=>Zn+s*Qe+1,me=s=>s*Qe+1,Os=(s,t)=>[Math.floor((s-Zn)/Qe),Math.floor(t/Qe)],kc={ward6:{name:"Ward 6",r:[1,1,6,4]},records:{name:"Records",r:[11,1,16,4]},morgue:{name:"Mortuary",r:[21,1,26,4]},nurses:{name:"Nurses' station",r:[1,9,6,13]},pharmacy:{name:"Pharmacy",r:[11,9,16,13]},theatre:{name:"Theatre",r:[21,9,26,13]},chapel:{name:"Chapel",r:[1,18,6,22]},laundry:{name:"Laundry",r:[11,18,16,22]},boiler:{name:"Boiler room",r:[21,18,26,22]}},jg=[[1,6,26,7],[1,15,26,16],[8,1,9,22],[18,1,19,22]],sl=[[4,5,"ward6"],[13,5,"records",!0],[23,5,"morgue"],[3,8,"nurses"],[3,14,"nurses2"],[13,8,"pharmacy"],[23,8,"theatre"],[23,14,"theatre2"],[3,17,"chapel"],[13,17,"laundry"],[23,17,"boiler"]],rl=[["w1",4,1,"Night log",`01:10 \u2014 Patient E. (Ward 6) asking for sister again.
01:40 \u2014 Patient E. says a tall man is in the corridor.
02:47 \u2014 All call bells rang at once.
Do not let the patient hear you running.`],["w2",2,10,"Laminated card",`IF YOU ARE FOLLOWED
Crouch. It hears running across the whole floor.
It sees your torch before it sees you.
Get into a steel cabinet and hold your breath.`],["w3",12,11,"Pharmacy slip",`Spare fuses are kept where nobody would look for them:
one with the drugs, one with the sheets, one under the surgeon's light.`],["w4",22,11,"Operation note",`Procedure: removal of one memory.
Patient consented. Patient does not remember consenting.`],["w5",3,20,"Prayer card",`For those who were not answered.
On the back, in your writing: 'Ring it once. Then run.'`],["w6",14,20,"Laundry tag",`One red coat. Belongs to: VISITOR.
Returned unclaimed. Returned unclaimed. Returned unclaimed.`],["w7",24,20,"Porter's note","Boiler panel takes three fuses. Lights and drawers run off it. So do the front doors."],["w8",13,2,"Psychiatrist's file","Sam describes the night from both sides with equal conviction. I no longer ask which is true. I ask which one Sam can live in."],["w9",23,2,"Toe tag",`NAME: ______
DATE: Feb 10
Someone has written both names, then torn the tag between them.`],["w10",2,2,"Note under the pillow","You've been here before. The cabinets are safe. It isn't angry. It only wants you to keep still long enough to be sure which one you are."]],al=class{constructor(t){this.game=t,this.chapter=3,this.flags={},this.objective="",this.timers={tv:0},this.lightSeq=[],this.hunter=null,this.extras={hidden:null,visit:null,windows:[],breath:1,enabled:!0,use:()=>!1,update(){},sync(){},unhide:()=>this.unhide(),tasks:()=>this.tasks()}}build(t){this.env=t;let e=this.game;this.grid=Array.from({length:$n},()=>Array(di).fill("#")),this.blockedCells=new Set;let i=([b,_,m,w])=>{for(let I=_;I<=w;I++)for(let A=b;A<=m;A++)this.grid[I][A]="."};Object.values(kc).forEach(b=>i(b.r)),jg.forEach(i);for(let[b,_]of sl)this.grid[_][b]="D";let n=t.texMat(Ue.tile("#6f8078","#9aa89e"),28,24,.4);t.floor(Zn,Zn+di*Qe,0,$n*Qe,n,0,!1);let r=new xt(new Ne(di*Qe,$n*Qe),t.mat(9278348,1));r.rotation.x=Math.PI/2,r.position.set(Zn+di,Fr,$n),t.scene.add(r);let a=(b,_)=>b>=0&&_>=0&&b<di&&_<$n&&this.grid[_][b]!=="#",o=(b,_)=>this.grid[_][b]==="#"&&[-1,0,1].some(m=>[-1,0,1].some(w=>a(b+m,_+w))),l=t.wallMat("#8a9a8e");for(let b=0;b<$n;b++)for(let _=0;_<di;_++){if(!o(_,b))continue;let m=1;for(;_+m<di&&m<7&&o(_+m,b);)m++;let w=m*Qe,I=new Ht(w,Fr,Qe),A=I.attributes.uv;for(let U=0;U<A.count;U++)A.setXY(U,A.getX(U)*w/2.4,A.getY(U));let D=new xt(I,l);D.position.set(Zn+_*Qe+w/2,Fr/2,me(b)),D.castShadow=!0,D.receiveShadow=!0,t.scene.add(D),t.solids.push(D),t.colliders.push({x0:D.position.x-w/2,x1:D.position.x+w/2,z0:b*Qe,z1:b*Qe+Qe,y0:0,y1:Fr}),t.box(w,.09,Qe+.04,4151888,D.position.x,.92,me(b),{shadow:!1}),_+=m-1}for(let[b,_,m,w]of sl)t.door("door_"+m,"x",me(_),pe(b),{w:1.96,locked:!!w,label:`${kc[m.replace("2","")].name} door`,color:"#56655e"}),t.box(2,Fr-2.14,.3,6714988,pe(b),2.14,me(_),{shadow:!1});let c=(b,_,m,w,I=13625564,A=4)=>t.ceilingLight(b,pe(_),me(m),{intensity:A,color:I,on:w,dist:11}),h=0;for(let[b,_]of[[3,6],[8,3],[8,11],[8,19],[13,6],[13,15],[18,3],[18,11],[18,19],[23,6],[23,15],[3,15]])c("hall"+h++,b,_,!0,h%4===0?13916234:12574932,3.4);for(let[b,_]of Object.entries(kc))c(b,_.r[0]+_.r[2]>>1,_.r[1]+_.r[3]>>1,["ward6","nurses","chapel"].includes(b),b==="chapel"?16756832:b==="boiler"?16744528:14216408);let u=(b,_,m,w,I,A,D,U={},P=0,O=0)=>t.box(b,_,m,w,pe(I)+P,A,me(D)+O,U),d=(...b)=>b.forEach(([_,m])=>this.blockedCells.add(_+","+m)),f=(b,_,m=12567741)=>{u(1,.45,1.9,6778988,b,.08,_,{solid:!0}),u(.96,.14,1.85,m,b,.52,_),u(.7,.1,.36,14276300,b,.66,_,{},0,-.68),u(1,.5,.06,5660764,b,.5,_,{},0,-.95),d([b,_])},p=(b,_)=>{u(1.8,2,.5,5923418,b,0,_,{solid:!0,sight:!0});for(let m=0;m<4;m++)for(let w=0;w<6;w++)u(.2,.22+(w+m)%3*.05,.56,[9075284,6965824,5268074][(w*2+m)%3],b,.18+m*.46,_,{shadow:!1},-.72+w*.29,0);d([b,_])},y=(b,_,m=1.6)=>{u(m,.07,.8,7168594,b,.75,_,{solid:!0});for(let w of[-1,1])u(.07,.75,.7,5063994,b,0,_,{},w*(m/2-.08),0);d([b,_])};for(let b of[1,6])f(b,1),f(b,4);f(3,1),t.simple("startbed",u(.3,.12,.3,4872806,3,.66,1,{},0,.55),"Your bed"),f(5,1,9058864),t.simple("visitbed",u(.4,.14,.4,9058864,5,.66,1,{},0,.55),"The other bed");for(let b of[2,4])u(.04,1.9,1.7,7309956,b,.3,1,{});y(2,10),y(4,10),t.pickup("keycard",new xt(new Ht(.14,.01,.09),t.mat(14209594,.4)),pe(4),.83,me(10),"Take keycard");for(let[b,_]of[[12,2],[12,3],[15,2],[15,3]])p(b,_);t.simple("chart",u(.7,1.35,.55,8029308,16,0,1,{solid:!0}),"Search the patient files"),d([16,1]);for(let b=21;b<=26;b++)for(let _=0;_<3;_++)u(1.86,.62,.3,10134692,b,.12+_*.66,1,{},0,-.85),u(.3,.05,.06,3357244,b,.42+_*.66,1,{shadow:!1},0,-.67);t.simple("drawers",u(3.6,2,.06,new _e({transparent:!0,opacity:0,depthWrite:!1}),23,.1,1,{shadow:!1},0,-.66),"Mortuary drawers");for(let[b,_]of[[23,3],[25,3]])u(.7,.08,1.9,11186864,b,.8,_,{solid:!0}),u(.62,.22,1.7,13158592,b,.88,_),u(.06,.8,1.6,6712944,b,0,_),d([b,_]);for(let b of[12,13,15])p(b,11);t.pickup("fuse1",this.fuse(t),pe(16),.07,me(9),"Take fuse"),y(23,11,.8);let g=new xt(new le(.45,.3,.16,20),t.mat(11187380,.3));g.position.set(pe(23),2.15,me(11)),t.scene.add(g),t.pickup("fuse2",this.fuse(t),pe(26),.07,me(13),"Take fuse");for(let b of[2,3,5,6])for(let _ of[19,20])u(1.5,.45,.4,4008476,b,0,_,{solid:!0}),u(1.5,.5,.07,4008476,b,.45,_,{},0,-.18),d([b,_]);u(1.6,.95,.6,4860454,4,0,22,{solid:!0}),d([4,22]),u(.09,1.1,.05,11901528,4,1.2,22,{},0,.6),u(.6,.09,.05,11901528,4,1.9,22,{},0,.6);let x=new xt(new le(.07,.17,.24,16),t.mat(13215306,.3));x.position.set(pe(4),1.07,me(22)),t.scene.add(x),t.simple("altarbell",x,"Ring the bell");for(let b of[11,12,13,15,16])u(.9,1,.8,12371140,b,0,22,{solid:!0}),u(.5,.5,.05,1713192,b,.3,22,{},0,-.42),d([b,22]);t.pickup("fuse3",this.fuse(t),pe(16),.07,me(18),"Take fuse");for(let b of[22,25])u(1.4,2.2,1.2,6249044,b,0,20,{solid:!0,sight:!0}),u(.4,2.7,.4,4998719,b,0,20,{},.3,0),d([b,20]);t.simple("fusepanel",u(.8,.9,.14,7173240,26,.9,22,{},0,.86),"Fuse panel");let T=u(2.8,2.4,.12,3033668,8,0,22,{sight:!0},1,.94);for(let b of[-.6,.6])u(.7,.9,.04,725536,8,1.2,22,{},1+b,.86);t.simple("frontdoors",T,"Front doors");for(let[b,_]of[[11,6],[21,16],[8,12]])u(.65,.07,1.6,11186864,b,.75,_,{solid:!0},0,0),u(.05,.75,1.4,6712944,b,0,_);let R=new Jt,v=(b,_,m,w,I,A)=>t.box(b,_,m,3687498,w,I,A,{parent:R});v(.5,.08,.5,0,.45,0),v(.5,.55,.06,0,.53,-.25);for(let b of[-.3,.3]){let _=new xt(new De(.28,.025,6,20),t.mat(1382426,.6));_.position.set(b,.3,-.05),_.rotation.y=Math.PI/2,R.add(_)}R.position.set(pe(24),0,me(7)),R.rotation.y=-Math.PI/2,t.scene.add(R),this.chair=R;for(let[b,_,m,w]of rl){let I=!this.blockedCells.has(_+","+m),D={w2:.83,w10:.67,w3:.02}[b]??(I?.02:.83);t.note("wn_"+b,pe(_)+(b==="w10"?1.2:0),b==="w10"?.02:D,me(m)+(b==="w3"?.9:0),`Read: ${w.toLowerCase()}`)}this.lockers=[[1,6,1,0],[15,7,0,-1],[26,6,-1,0],[1,15,1,0],[15,16,0,-1],[26,15,-1,0],[8,1,0,1],[19,10,-1,0],[9,19,-1,0],[18,22,0,-1],[1,13,1,0],[11,1,1,0],[26,4,-1,0],[11,13,1,0],[21,9,1,0],[1,22,1,0],[11,18,1,0],[21,18,1,0]],this.lockers.forEach(([b,_,m,w],I)=>{let A=pe(b)-m*.66,D=me(_)-w*.66,U=t.box(m?.62:.85,2.05,w?.62:.85,4150104,A,0,D,{solid:!0});for(let P=0;P<3;P++)t.box(m?.02:.5,.03,w?.02:.5,1054746,A+m*.32,1.45+P*.1,D+w*.32,{shadow:!1});t.simple("locker"+I,U,"Hide in the cabinet")}),t.windowPane("win_w1",Zn+2.01,1.6,me(2),Math.PI/2,1.2,.9)}fuse(t){let e=new xt(new le(.045,.045,.16,12),t.mat(14206090,.3));return e.rotation.z=Math.PI/2,e}begin(){let t=this.game;t.player.teleport(pe(3),me(2)+.6,Math.PI),t.lighting.flashOn=!1,this.setObjective("Ward 6. Find the night nurse's keycard."),t.journal.add("e_ward","events","St. Brigid's","I woke in a hospital bed. The wristband on the other bed is blank.",!0),t.ui.chapterCard("","ST. BRIGID'S"),t.after(4,()=>t.ui.subtitle("[Somewhere down the corridor, a cabinet door closes]")),this.spawnAt=45}setObjective(t){this.objective=t,this.game.ui.objective(t)}say(t){this.game.ui.subtitle(t)}quiet(){return!0}onFootstep(){}checkFirst(){}checkLeave(){}renderTV(){}backText(){return""}toggleLight(t,e){let i=this.game.lighting;i.set(t,!i.isOn(t)),this.game.audio.click(e)}confronted(){}serialize(){return{flags:{...this.flags},objective:this.objective}}restore(t){this.flags={...t.flags},this.objective=t.objective;let e=this.game;for(let i of["keycard","fuse1","fuse2","fuse3"])this.flags["got_"+i]&&this.env.setEnabled(i,!1);this.game.ui.objective(this.objective),this.spawnAt=this.flags.got_keycard?12:45,e.lighting.flashOn=!1}hint(){let t=this.flags;return t.got_keycard?t.power?t.wristband?t.bell?"The front doors are at the far south of the west corridor. Or go back to Ward 6.":"The chapel. Ring the bell, then be somewhere else.":"Your file in Records names a drawer. The drawers are in the mortuary.":"Three fuses: pharmacy, theatre, laundry. They go in the panel in the boiler room.":"The nurses' station is south of your ward. The card is on a desk."}tasks(){let t=this.flags;return[`Fuses found: ${[1,2,3].filter(i=>t["got_fuse"+i]).length} of 3.`,`Papers read: ${rl.filter(i=>t["n_"+i[0]]).length} of ${rl.length}.`,"Steel cabinets are safe if you hold your breath."]}use(t){let e=this.game,i=this.flags,n=e.audio,r=e.inventory;if(t.startsWith("door_"))return this.useDoor(t);if(!t.startsWith("mirror")){if(t.startsWith("locker"))return this.hide(+t.slice(6));if(t.startsWith("wn_")){let[a,,,o,l]=rl.find(c=>"wn_"+c[0]===t);return i["n_"+a]=!0,e.journal.add("wn_"+a,"messages",o,l),e.ui.document(o,l)}if(t==="keycard"||t.startsWith("fuse")&&t!=="fusepanel")return i["got_"+t]=!0,this.env.setEnabled(t,!1),r.add(t),t==="keycard"?(this.setObjective("Restore the power. Three fuses, then the boiler room."),this.spawnAt=Math.min(this.spawnAt,6),e.journal.add("d_card","discoveries","Keycard","It opens Records. The photo on it has been scratched out.")):(n.bang({x:e.player.pos.x+8,y:1,z:e.player.pos.z},.8),this.hearAt(e.player.pos)),e.save.autosave();switch(t){case"startbed":return this.say("The sheets are still warm. The pillow has two dents.");case"visitbed":return i.bell&&i.wristband?e.ui.confirm("The other bed","Lie down beside her, and stay until visiting hours are over?",()=>e.ending("visiting")):this.say(i.wristband?"Not yet. She cannot hear you.":"A red blanket. Nobody in it.");case"chart":{i.drawer||=1+Math.floor(Math.random()*9);let a=`PATIENT: ELLIS, S.

Sister's effects were not collected. They are held in the mortuary, drawer ${i.drawer}.

Drawers are electrically locked. No power, no access.`;return e.journal.add("d_chart","discoveries","Your chart",a),e.ui.document("Your chart",a)}case"fusepanel":{let a=[1,2,3].filter(l=>r.has("fuse"+l));for(let l of a)r.remove("fuse"+l),i["in"+l]=!0,n.click(e.player.pos);let o=[1,2,3].filter(l=>i["in"+l]).length;if(i.power)return this.say("All three seated. It hums.");if(o<3)return this.say(`Three empty sockets. ${o} filled.`);this.power();return}case"drawers":return this.openDrawers();case"altarbell":if(n.bell(e.player.pos,130,1.5),e.ui.shake(.6),!i.wristband)return this.say("It rings. Something answers from a long way off.");if(i.bell)this.hearAt(e.player.pos);else{i.bell=!0,this.setObjective("It is coming. The front doors are open. So is Ward 6.");for(let a=1;a<4;a++)e.after(a*1.4,()=>n.bell(e.player.pos,87,1.3));e.after(1.5,()=>{this.spawn(!0),this.hunter&&(this.hunter.state="investigate",this.hunter.goal=Os(e.player.pos.x,e.player.pos.z),this.hunter.path=null,this.hunter.boost=1.35,n.scream())}),e.save.autosave()}return;case"frontdoors":return i.bell?e.ui.confirm("Front doors","Walk out, and leave her things behind?",()=>e.ending("discharged")):(n.bang(e.player.pos,.7),this.hearAt(e.player.pos),this.say(i.power?"Unpowered no longer. Still shut. Something has to be rung first.":"Electric doors. Dead."));case"win_w1":return this.say("Your house, across the car park. The attic light is on.")}}}useDoor(t){let e=this.game,i=this.env.doors.get(t);if(i.locked){if(this.game.inventory.has("keycard")){i.locked=!1,e.audio.beep(i.pos,2),this.env.setDoor(t,!0);return}return e.audio.beep(i.pos,1),this.say("A card reader. Red light.")}this.env.setDoor(t,!i.open),this.hearAt(e.player.pos,9)}power(){let t=this.game,e=this.flags;e.power=!0;for(let i of t.lighting.fixtures.values())(!i.id.startsWith("hall")||Math.random()<.8)&&(i.on=!0);t.audio.bang(t.player.pos,1.2),t.ui.shake(.6),t.audio.stinger(.7),this.say("Every light on the floor at once. Including the ones over something standing."),this.setObjective("Find your file in Records. Then the mortuary."),this.hearAt(t.player.pos,80),t.save.autosave()}openDrawers(){let t=this.game,e=this.flags,i=t.ui;if(!e.power)return this.say("Electric locks. No power.");if(e.wristband)return this.say("Your drawer is empty. Another one is breathing.");let n=i.panel("clock"),r=document.createElement("div");r.className="row";let a=document.createElement("p");a.className="hint",a.textContent=e.drawer?"Nine drawers.":"Nine drawers. You do not know which is hers. Your file would.";for(let l=1;l<=9;l++)i.button(r,`Drawer ${l}`,()=>{if(e.drawer||=1+Math.floor(Math.random()*9),l!==e.drawer){a.textContent="Not this one. It was occupied.",t.audio.bang(t.player.pos,1.1),t.ui.shake(.4),this.hearAt(t.player.pos,60);return}i.close(n),e.wristband=!0,t.inventory.add("wristband"),t.journal.add("p_band","discoveries","Wristband","ELLIS, N. Admitted 07:58. Discharged: ______"),this.setObjective("The chapel. Ring the bell."),t.save.autosave()});let o=document.createElement("h3");o.textContent="Mortuary drawers",n.box.append(o,r,a),i.footer(n,"Step back")}hide(t){let e=this.game,[i,n,r,a]=this.lockers[t],o=pe(i)-r*.62,l=me(n)-a*.62,c=Math.atan2(-r,-a),h=this.hunter;this.extras.hidden={k:t,i,j:n,seenEntering:!!h&&h.state==="chase"&&h.lost<.6},e.player.hidden={x:o,y:1.48,z:l,yaw:c},e.player.yaw=e.player.smoothYaw=c,e.player.pitch=e.player.smoothPitch=0,e.lighting.flashOn=!1,this.env.interactables.get("locker"+t).mesh.visible=!1,e.ui.hiding("slats"),e.audio.bang({x:o,y:1,z:l},.35)}unhide(){let t=this.game,e=this.extras.hidden;e&&(this.env.interactables.get("locker"+e.k).mesh.visible=!0,this.extras.hidden=null,t.player.hidden=null,t.ui.hiding(null),t.audio.creak(t.player.pos,.4))}passable(t,e){return t>=0&&e>=0&&t<di&&e<$n&&this.grid[e][t]!=="#"&&!this.blockedCells.has(t+","+e)}path(t,e){let i=(c,h)=>h*di+c,n=i(...e),r=i(...t),a=[[0,r]],o=new Map([[r,0]]),l=new Map;for(;a.length;){let c=0;for(let f=1;f<a.length;f++)a[f][0]<a[c][0]&&(c=f);let[,h]=a.splice(c,1)[0];if(h===n){let f=[];for(let p=h;p!==r;p=l.get(p))f.unshift([p%di,Math.floor(p/di)]);return f}let u=h%di,d=Math.floor(h/di);for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=u+f,g=d+p,x=i(y,g);if(!this.passable(y,g)&&x!==n)continue;let T=o.get(h)+1;T<(o.get(x)??1e9)&&(o.set(x,T),l.set(x,h),a.push([T+Math.abs(y-e[0])+Math.abs(g-e[1]),x]))}}return[]}sight(t,e){let i=Math.hypot(e.x-t.x,e.z-t.z);for(let n=.5;n<i;n+=.45){let[r,a]=Os(t.x+(e.x-t.x)*(n/i),t.z+(e.z-t.z)*(n/i)),o=this.grid[a]?.[r];if(o==="#"||o===void 0)return!1;if(o==="D"){let l=sl.find(c=>c[0]===r&&c[1]===a);if(!this.env.doors.get("door_"+l[2]).open)return!1}}return!0}farCell(){let t=this.game.player.pos,e=[[2,6],[13,7],[25,6],[2,16],[13,16],[25,15],[8,2],[8,21],[19,2],[19,21],[19,11],[9,11]],i=e.filter(([n,r])=>Math.hypot(pe(n)-t.x,me(r)-t.z)>18);return i[Math.floor(Math.random()*i.length)]||e[0]}spawn(t){let e=this.game;if(this.hunter&&!t||this.hunter)return;let[i,n]=this.farCell();e.entity.appear(new L(pe(i),0,me(n)),{life:1e9,hold:1e9,silent:!0}),e.entity.active.free=!0,this.hunter={state:"patrol",goal:this.farCell(),path:null,repath:0,aware:0,lost:0,wait:0,stride:0,listen:0,air:0,boost:1},e.audio.bell({x:pe(i),y:2,z:me(n)},65,1.2),this.say("[Something has started walking]")}hearAt(t,e=16){let i=this.hunter,n=this.game.entity.body.position;!i||i.state==="chase"||i.state==="check"||Math.hypot(t.x-n.x,t.z-n.z)>e||(i.state="investigate",i.goal=Os(t.x,t.z),i.path=null,i.wait=0)}caught(){let t=this.game,e=t.player.pos,i=t.player.forward();this.unhide(),this.hunter=null,t.lighting.flashOn=!0,t.entity.lungeAt(e,i),t.audio.scream(),t.ui.shake(1.2),this.spawnAt=1e9,t.after(1.1,()=>t.ui.fade(()=>{t.entity.vanish(),t.lighting.flashOn=!1,t.player.teleport(pe(3),me(2)+.6,Math.PI),this.say("Ward 6 again. Someone has tucked you in very tightly."),t.journal.add("x_ward","unexplained","Caught","It put me back to bed. It was gentle about it, afterwards."),this.spawnAt=18}))}update(t){let e=this.game,i=e.player,n=i.pos,r=e.audio;if(i.stamina===null&&(i.stamina=1),this.extras.breath=Math.min(1,this.extras.breath+(this.extras.hidden&&i.keys.has("Space")?0:t*.3)),this.roll=(this.roll??20)-t,this.roll<0?(this.roll>-5?(this.chair.position.x-=t*1.1,this.chair.position.x<pe(20)&&(this.roll=-5)):(this.roll=40+Math.random()*30,this.chair.position.x<pe(22)&&(this.chair.position.x=pe(24))),this.squeak||(this.squeak=!0,r.creak(this.chair.position,2.5))):this.squeak=!1,!this.hunter){this.extras.enabled&&this.spawnAt<1e8&&(this.spawnAt-=t)<=0&&this.spawn(),r.setTension(.2);return}let a=this.hunter,o=e.entity,l=o.body.position,c=this.extras.hidden,h=Math.hypot(n.x-l.x,n.z-l.z),u=!1;if(!c&&h<(e.lighting.flashOn?17:i.crouching?7:11)&&this.sight(l,n)){let g=o.body.rotation.y,x=(Math.sin(g)*(n.x-l.x)+Math.cos(g)*(n.z-l.z))/(h||1);u=h<2.6||x>.45}u?a.aware=Math.min(1.2,a.aware+t*(h<6?2:.9)):a.aware=Math.max(0,a.aware-t*.4),!c&&i.moved>.001&&(i.sprinting&&h<16?this.hearAt(n,16):!i.crouching&&h<4.5&&this.hearAt(n,4.5)),a.state!=="chase"&&a.aware>=1&&(a.state="chase",a.lost=0,a.path=null,r.stinger(1),e.ui.shake(.4),this.say("[IT HAS SEEN YOU]"));let d=1.15;a.state==="chase"?(d=2.75,u?(a.lost=0,a.goal=Os(n.x,n.z)):a.lost+=t,c?c.seenEntering?(a.state="check",a.goal=[c.i,c.j],a.path=null,a.listen=0,a.air=0):a.state="investigate":a.lost>4&&(a.state="investigate")):(a.state==="investigate"||a.state==="check")&&(d=1.8),d*=a.boost,a.repath-=t,(!a.path||a.state==="chase"&&a.repath<=0)&&(a.path=this.path(Os(l.x,l.z),a.goal),a.repath=.4);let f=null,p=null;if(a.path.length&&(f=pe(a.path[0][0]),p=me(a.path[0][1])),a.state==="chase"&&h<3&&this.sight(l,n)&&(f=n.x,p=n.z),a.wait>0)a.wait-=t;else if(f!==null){let g=a.path[0];if(g&&this.grid[g[1]][g[0]]==="D"){let x="door_"+sl.find(R=>R[0]===g[0]&&R[1]===g[1])[2],T=this.env.doors.get(x);!T.open&&Math.hypot(f-l.x,p-l.z)<2&&(this.env.setDoor(x,!0,{quiet:!0}),r.bang(T.pos,1),a.wait=.7)}if(a.wait<=0){let x=f-l.x,T=p-l.z,R=Math.hypot(x,T),v=Math.min(R,d*t);R>.001&&(l.x+=x/R*v,l.z+=T/R*v),a.stride+=v,a.stride>.8&&(a.stride=0,r.step(l,!0,2.6),a.state==="chase"&&r.creak(l,.3),h<7&&e.ui.shake(.15)),R<.15&&a.path.length&&a.path.shift()}}let y=a.path&&!a.path.length;if(o.pose.stoop=!1,y&&a.state==="investigate")a.listen+=t,o.pose.stoop=!0,a.listen>3&&(a.state="patrol",a.goal=this.farCell(),a.path=null,a.listen=0,a.boost=1);else if(y&&a.state==="patrol")a.goal=Math.random()<.45?Os(n.x,n.z):this.farCell(),a.path=null,a.wait=1.5;else if(a.state==="check"&&y){if(o.pose.stoop=!0,a.listen+=t,o.body.rotation.y=Math.atan2(n.x-l.x,n.z-l.z),a.listen<.1&&(r.breath({x:l.x,y:1.9,z:l.z},2.5),e.ui.warn("HOLD YOUR BREATH  [Space]")),r.pulse(t),!c||!i.keys.has("Space")||this.extras.breath<=0?a.air+=t:a.air=0,a.air>1.4)return e.ui.warn(""),this.caught();a.listen>4.5&&(e.ui.warn(""),a.state="patrol",a.goal=this.farCell(),a.path=null,a.listen=0,a.wait=.5,c&&(c.seenEntering=!1))}if(!c&&h<.95&&this.sight(l,n))return this.caught();h<9&&r.pulse(t*(a.state==="chase"?1.4:.8)),r.setTension(a.state==="chase"?1:h<12?.6:.3)}};function Qg(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(.3,"rgba(255,255,255,0.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new oi(s)}function tx(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#35486c",t.fillRect(0,0,128,128);for(let i=0;i<90;i++){let n=Math.random()*128,r=Math.random()*128,a=6+Math.random()*22;t.strokeStyle=`rgba(190,210,255,${.15+Math.random()*.5})`,t.lineWidth=1,t.beginPath(),t.moveTo(n,r),t.lineTo(n-2,r+a),t.stroke()}let e=new oi(s);return e.wrapS=e.wrapT=Bi,e}var ol=class{constructor(t){this.game=t;let e=t.scene;this.fancy=new Jt,e.add(this.fancy),this.t=0;let i=Qg();this.halos=[...t.lighting.fixtures.values()].filter(o=>o.mesh).map(o=>{let l=new ir(new ws({map:i,color:o.color,blending:mr,depthWrite:!1}));return l.position.copy(o.mesh.position),l.scale.setScalar(.9),this.fancy.add(l),{s:l,f:o}});let n=220,r=new Float32Array(n*3);for(let o=0;o<n*3;o++)r[o]=(Math.random()-.5)*6;let a=new Se;a.setAttribute("position",new Pe(r,3)),this.dust=new nr(a,new Es({color:12564648,size:.016,map:i,transparent:!0,opacity:.5,depthWrite:!1})),this.dust.frustumCulled=!1,this.fancy.add(this.dust),this.rainTex=tx(),this.curtains=[],this.spinners=[]}dressHouse(){let t=this.game.env,e=this.game.scene;for(let l of["win_bed","win_liv","win_kit","win_bath","win_gar","win_attic"]){let c=t.props[l];if(!c||(c.glass.material.emissive.setHex(16777215),c.glass.material.emissiveMap=this.rainTex,c.glass.material.emissiveIntensity=.35,c.glass.material.color.setHex(395794),l==="win_kit"||l==="win_attic"))continue;let h=c.glass.geometry.parameters;for(let u of[-1,1]){let d=new Ne(.34,h.height+.45,8,6),f=d.attributes.position;for(let y=0;y<f.count;y++)f.setZ(y,Math.sin(f.getX(y)*55)*.025);d.computeVertexNormals(),d.translate(0,-(h.height+.45)/2,0);let p=new xt(d,new Zt({color:5910324,roughness:1,side:ti}));p.position.set(u*(h.width/2+.1),h.height/2+.22,.07),c.group.add(p),this.curtains.push({c:p,k:Math.random()*6})}}let i=new Jt;i.position.set(-4.2,2.52,1.2);let n=new Zt({color:3811868,roughness:.6});for(let l=0;l<4;l++){let c=new Jt;c.rotation.y=l*Math.PI/2;let h=new xt(new Ht(.55,.012,.13),n);h.position.x=.5,h.rotation.x=.18,c.add(h),i.add(c)}e.add(i),this.spinners.push({o:i,speed:.7});let r=new Jt;r.position.set(-1.55,1.25,-2.385);let a=new xt(new Ht(.012,.6,.006),n);a.position.y=-.3,r.add(a);let o=new xt(new ln(.06,16),new Zt({color:13215306,metalness:.7,roughness:.3,emissive:2760453}));o.position.set(0,-.62,.006),r.add(o),e.add(r),this.pendulum=r}update(t,e){this.t+=t;let i=this.t;this.rainTex.offset.y=(this.rainTex.offset.y+t*.9)%1,this.pendulum&&(this.pendulum.rotation.z=Math.sin(i*Math.PI)*.16);for(let o of this.spinners)o.o.rotation.y+=t*o.speed;for(let{c:o,k:l}of this.curtains)o.rotation.x=-.02-Math.max(0,Math.sin(i*.7+l))*.05,o.scale.x=1+Math.sin(i*.9+l)*.06;if(!this.fancy.visible)return;for(let{s:o,f:l}of this.halos){let c=l.level||0;o.visible=c>.05,o.material.opacity=Math.min(1,c)*.55}let n=this.dust.geometry.attributes.position,r=n.array,a=(o,l)=>l+((o-l+3)%6+6)%6-3;for(let o=0;o<r.length;o+=3)r[o]=a(r[o]+Math.sin(i*.4+o)*t*.03,e.x),r[o+1]=a(r[o+1]-t*.025,e.y),r[o+2]=a(r[o+2]+Math.cos(i*.3+o)*t*.03,e.z);n.needsUpdate=!0}};function rd(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=sd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function sd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ii:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Pe(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var ex=new Float64Array(1),lb=new Int32Array(ex.buffer);var ad=14;function od(s,t=new Set){s.updateMatrixWorld(!0);let e=new Map,i=new Map,n=[];for(let r of[...s.children]){if(!r.isMesh||r.userData.interact||r.userData.dynamic||r.children.length||t.has(r)||!r.visible||r.isReflector)continue;let a=[].concat(r.material);if(a.some(c=>!c.isMeshStandardMaterial||c.transparent||c.emissive.getHex()))continue;let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();o.applyMatrix4(r.matrixWorld);let l=Array.isArray(r.material)?o.groups:[{start:0,count:o.attributes.position.count,materialIndex:0}];for(let c of l){let h=a[c.materialIndex]||a[0],u=new Se;for(let f of["position","normal","uv"]){let p=o.attributes[f];u.setAttribute(f,new Pe(p.array.slice(c.start*p.itemSize,(c.start+c.count)*p.itemSize),p.itemSize))}if(!h.map){let f=new Float32Array(c.count*3);for(let y=0;y<c.count;y++)h.color.toArray(f,y*3);u.setAttribute("color",new Pe(f,3));let p=h.roughness<.5?.35:.85;i.has(p)||i.set(p,new Zt({vertexColors:!0,roughness:p})),h=i.get(p)}let d=`${h.uuid}|${Math.floor(r.position.x/ad)}|${Math.floor(r.position.z/ad)}|${r.position.y<-.4?0:1}|${r.castShadow?1:0}`;e.has(d)||e.set(d,{mat:h,cast:r.castShadow,parts:[]}),e.get(d).parts.push(u)}o.dispose(),n.push(r)}for(let r of n)s.remove(r);for(let{mat:r,cast:a,parts:o}of e.values()){let l=rd(o,!1);o.forEach(h=>h.dispose());let c=new xt(l,r);c.castShadow=a,c.receiveShadow=!0,c.matrixAutoUpdate=!1,s.add(c)}return{before:n.length,after:e.size}}function Bc(s,t){let e=new Map,i=r=>{if(!r.isMeshStandardMaterial)return r;if(!e.has(r)){let a=new or({color:r.color,map:r.map,emissive:r.emissive,emissiveIntensity:r.emissiveIntensity,emissiveMap:r.emissiveMap,transparent:r.transparent,opacity:r.opacity,side:r.side,depthWrite:r.depthWrite,vertexColors:r.vertexColors});a.userData.full=r,e.set(r,a)}return e.get(r)},n=r=>r.userData.full||r;s.traverse(r=>{if(!r.isMesh||r.isReflector)return;let a=t?i:n;r.material=Array.isArray(r.material)?r.material.map(a):a(r.material)})}var Si={ward:"ttyr.ward.v1",run:"ttyr.run.v1",meta:"ttyr.meta.v1",settings:"ttyr.settings.v1"},ks=s=>{try{return JSON.parse(localStorage.getItem(s))}catch{return null}},ll=(s,t)=>{try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return!1}},cl=class{constructor(t){this.game=t}loadSettings(){return{...$i.defaults,...ks(Si.settings)||{}}}saveSettings(){ll(Si.settings,this.game.settings)}loadMeta(){return{ward:[],plays:0,endings:[],fragments:[],snapshots:{},...ks(Si.meta)||{}}}saveMeta(){ll(Si.meta,this.game.meta)}hasRun(){let t=ks(Si.run);return!!(t&&t.v===1&&t.story)}loadRun(){return ks(Si.run)}clearRun(){try{localStorage.removeItem(Si.run)}catch{}}hasWard(){return!!ks(Si.ward)?.story}loadWard(){return ks(Si.ward)}clearWard(){try{localStorage.removeItem(Si.ward)}catch{}}snapshot(){let t=this.game,e={},i={};for(let n of t.env.doors.values())e[n.id]=[n.open,n.locked];for(let n of t.lighting.fixtures.values())i[n.id]=n.on;return{v:1,story:t.story.serialize(),player:{x:t.player.pos.x,z:t.player.pos.z,yaw:t.player.yaw,flash:t.lighting.flashOn},items:[...t.inventory.items],journal:t.journal.entries.map(n=>({...n})),director:JSON.parse(JSON.stringify(t.director.serialize())),history:[...t.distortion.history],moved:[...t.distortion.moved],doors:e,lights:i,layout:[...t.layout]}}autosave(){let t=this.game;if(!t.playing||t.ended)return;if(t.map==="ward"){t.ui.saved(ll(Si.ward,this.snapshot()));return}let e=this.snapshot(),i=ll(Si.run,e);e.story.chapter>1&&!t.meta.snapshots[e.story.chapter]&&(t.meta.snapshots[e.story.chapter]=e),this.saveMeta(),t.ui.saved(i)}apply(t){let e=this.game;if(e.map==="ward"){e.story.restore(t.story),e.inventory.items=[...t.items],e.journal.entries=t.journal.map(n=>({...n}));for(let[n,[r,a]]of Object.entries(t.doors)){let o=e.env.doors.get(n);o.locked=a,e.env.setDoor(n,r,{quiet:!0,instant:!0})}for(let[n,r]of Object.entries(t.lights))e.lighting.set(n,r);e.player.teleport(t.player.x,t.player.z,t.player.yaw);return}e.story.restore(t.story),e.inventory.items=[...t.items],e.journal.entries=t.journal.map(n=>({...n})),e.director.reset(t.director),e.director.next=e.director.time+20,e.distortion.restore([...t.history],t.moved);for(let[n,[r,a]]of Object.entries(t.doors)){let o=e.env.doors.get(n);o.locked=a,e.env.setDoor(n,r,{quiet:!0,instant:!0})}for(let[n,r]of Object.entries(t.lights))e.lighting.set(n,r);e.lighting.flashOn=!!t.player.flash,e.player.teleport(t.player.x,t.player.z,t.player.yaw);let i=e.story.flags;delete i.scripted,delete i.leaving,delete i.secretDone,delete i.stalked,i.mounted&&(i.alarm=!0),e.story.sync(),i.other&&t.player.z<=-16&&e.player.teleport(40,-17,0),e.ui.objective(e.story.objective),e.story.checkFirst(),e.story.checkLeave()}};var nt=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},hl=class{constructor(t,e){this.game=t,this.root=e,this.hud=nt("div","hud"),this.cross=nt("div","cross"),this.promptEl=nt("div","prompt"),this.subEl=nt("div","subs"),this.toastEl=nt("div","toast"),this.objEl=nt("div","objective"),this.saveEl=nt("div","saveicon","\u25CF saved"),this.lockEl=nt("div","lockhint","Click to look around"),this.card=nt("div","card"),this.fader=nt("div","fader"),this.hideEl=nt("div","hiding"),this.warnEl=nt("div","warn"),this.breathEl=nt("div","breath"),this.breathFill=nt("i"),this.breathEl.append(this.breathFill),this.hud.append(this.hideEl,this.warnEl,this.breathEl,this.cross,this.promptEl,this.subEl,this.toastEl,this.objEl,this.saveEl,this.lockEl),this.layer=nt("div","layer"),e.append(this.hud,this.card,this.fader,this.layer),this.stack=[],this.queued=[]}showHud(t){this.hud.style.display=t?"block":"none"}prompt(t){let e=t?t==="ANSWER"?"[E]  Answer":`[E]  ${t}`:"";this.promptEl.textContent!==e&&(this.promptEl.textContent=e),this.cross.classList.toggle("hot",!!t)}flash(t,e){t.classList.add("show"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("show"),e)}subtitle(t){this.game.settings.subtitles&&(this.subEl.textContent=t,this.flash(this.subEl,2500+t.length*45))}toast(t){this.toastEl.textContent=t,this.flash(this.toastEl,2400)}objective(t){this.objEl.textContent=t,t&&this.flash(this.objEl,7e3)}saved(t){this.saveEl.textContent=t?"\u25CF saved":"Could not save (browser storage is blocked)",this.flash(this.saveEl,t?1800:5e3)}chapterCard(t,e){this.card.innerHTML="",this.card.append(nt("small","",t?`CHAPTER ${t}`:"MAP TWO"),nt("h2","",e)),this.flash(this.card,3800)}fade(t){this.fader.classList.add("on"),this.game.after(.6,()=>{t(),this.game.after(.4,()=>this.fader.classList.remove("on"))})}hiding(t){this.hideEl.className="hiding "+(t||"")}warn(t){this.warnEl.textContent=t}breath(t){this.breathEl.style.display=t===null?"none":"block",t!==null&&(this.breathFill.style.width=`${Math.round(t*100)}%`)}shake(t){if(!this.game.settings.motion)return;let e=this.game.canvas;e.classList.remove("shake"),e.offsetWidth,e.style.animationDuration=`${Math.max(.2,t)}s`,e.classList.add("shake")}get blocking(){return this.stack.length>0}panel(t,{closable:e=!0,onClose:i}={}){let n=nt("div","panel "+t),r=nt("div","box");n.append(r),this.layer.append(n);let a={wrap:n,box:r,closable:e,onClose:i};return this.stack.push(a),this.game.playing&&this.game.releaseLock(),a}button(t,e,i,n=""){let r=nt("button",n,e);return r.onclick=()=>{this.game.audio.click(),i()},t.append(r),r}close(t=this.stack.at(-1)){if(t&&(this.stack=this.stack.filter(e=>e!==t),t.wrap.remove(),t.onClose?.(),!this.stack.length)){this.game.playing&&this.game.requestLock();let e=this.queued;this.queued=[],e.forEach(i=>i())}}closeAll(){for(this.queued=[];this.stack.length;){let t=this.stack.pop();t.wrap.remove(),t.onClose?.()}}afterPanels(t){this.stack.length?this.queued.push(t):t()}footer(t,e="Close  [E]"){let i=nt("div","row");return this.button(i,e,()=>this.close(t)),t.box.append(i),i}document(t,e){let i=this.panel("doc");i.box.append(nt("h3","",t),nt("div","paper",e)),this.footer(i)}confirm(t,e,i){let n=this.panel("confirm");n.box.append(nt("h3","",t),nt("p","",e));let r=nt("div","row");this.button(r,"Do it",()=>{this.close(n),i()},"danger"),this.button(r,"Not yet",()=>this.close(n)),n.box.append(r)}inspect(t){let e=this.game,i=Be[t],n=this.panel("inspect",{onClose:()=>e.inspector.close()});n.box.append(nt("h3","",i.name),nt("p","hint",i.desc||"Drag to rotate. Scroll to zoom.")),e.inspector.open(e.inventory.model(t),()=>{t==="hallphoto"&&(e.journal.add("p_back","photographs","Behind the photograph",e.story.backText()),e.story.chapter===2&&e.story.setObjective('"Where we keep cold things."'))});let r=this.footer(n);i.doc&&this.button(r,"Read",()=>this.document(Re[i.doc].title,Re[i.doc].text))}inspectPhoto(t,e){let i=this.game,n=this.panel("inspect",{onClose:()=>i.inspector.close()});n.box.append(nt("h3","","Photograph"),nt("p","hint",e));let r=new Zt({color:2102799}),a=t==="closer"||t==="wrong"?"do not count us":"Lake. August.";i.inspector.open(new xt(new Ht(.68,.51,.02),[r,r,r,r,new Zt({map:Ji(t)}),new Zt({map:Ke(a,{size:46,w:512,h:384})})])),this.footer(n)}computer(){let t=this.game,e=t.story.flags,i=this.panel("computer"),n=nt("div","row"),r=nt("div","screen");i.box.append(nt("h3","","SAM-PC"),n,r);let a=()=>{e.mail=!0,r.innerHTML="";let l=[...ju];t.story.chapter>=3&&l.unshift(["House extension","(no subject)","you left it ringing"]),t.meta.plays>0&&l.unshift(["(you)","from last time",`You ended it with "${qo[t.meta.endings.at(-1)]?.title}". It did not stay ended.`]);for(let[c,h,u]of l){let d=nt("details");d.append(nt("summary","",`${c} \u2014 ${h}`),nt("p","",u)),r.append(d)}t.story.checkFirst()},o=()=>{if(r.innerHTML="",!e.unlocked){let c=nt("input");c.placeholder="password",c.autocomplete="off";let h=nt("p","hint","Records folder is locked."),u=nt("div","row"),d=()=>{c.value.trim().toLowerCase()==="nora"?(e.unlocked=!0,t.journal.add("d_records","discoveries","Three records","Three family records. In one I have no sister. In one I have. In one, I am the one who died."),o()):h.textContent="Incorrect. Hint: you know it. You would rather you did not."};c.onkeydown=f=>{f.key==="Enter"&&d()},u.append(c),this.button(u,"Unlock",d),r.append(h,u);return}let l=nt("pre");for(let[c,h]of Object.entries(Qu))this.button(r,c,()=>{l.textContent=h,c==="discharge_summary.pdf"&&t.journal.add("d_medrecord","discoveries",Re.medrecord.title,h)});r.append(l)};this.button(n,"Mail",a),this.button(n,"Records",o),a(),this.footer(i,"Log off")}clockPuzzle(t,e){let i=(t.h+11)%12+1,n=t.m,r=this.panel("clock"),a=nt("div","digits"),o=nt("p","hint","The hands can be moved. Something behind the face is waiting for a particular minute."),l=()=>a.textContent=`${i}:${String(n).padStart(2,"0")}`,c=nt("div","row"),h=(d,f)=>{i=(i-1+d+12)%12+1,n=(n+f+60)%60,l()};this.button(c,"Hour \u2212",()=>h(-1,0)),this.button(c,"Hour +",()=>h(1,0)),this.button(c,"Min \u221210",()=>h(0,-10)),this.button(c,"Min \u22121",()=>h(0,-1)),this.button(c,"Min +1",()=>h(0,1)),this.button(c,"Min +10",()=>h(0,10)),r.box.append(nt("h3","","Hallway clock"),a,c,o);let u=this.footer(r,"Step back");this.button(u,"Close the glass",()=>{e(i,n)?this.close(r):o.textContent="Nothing. Somewhere, somebody sighs."}),l()}notebook(t="inventory"){let e=this.game,i=this.panel("notebook"),n=nt("div","row"),r=nt("div","body");i.box.append(n,r);let a=null,o=()=>{r.innerHTML="",e.inventory.items.length||r.append(nt("p","hint","You are not carrying anything."));let c={};for(let h of e.inventory.items)(c[Be[h].cat]||=[]).push(h);for(let[h,u]of Object.entries(c)){r.append(nt("h4","",h));let d=nt("div","row");for(let f of u){let p=f==="fragments"?`${Be[f].name} (${e.meta.fragments.length}/7)`:Be[f].name;this.button(d,p,()=>{a=a===f?null:f,o()},a===f?"sel":"")}r.append(d)}if(a&&e.inventory.has(a)){let h=nt("div","row actions");this.button(h,"Examine",()=>this.inspect(a));for(let u of e.inventory.items.filter(d=>d!==a))this.button(h,`Combine with ${Be[u].name}`,()=>{let d=e.inventory.combine(a,u);d?(a=d,o()):this.toast("Those do not go together.")});r.append(h)}},l=()=>{r.innerHTML="",r.append(nt("p","objline","Now: "+e.story.objective)),r.append(nt("h4","","Things left undone"));for(let h of e.extras.tasks())r.append(nt("p","hint","\xB7 "+h));let c=nt("details");c.append(nt("summary","","I am stuck"),nt("p","",e.story.hint?e.story.hint():ed[e.story.chapter])),r.append(c);for(let[h,u]of Object.entries(nd)){let d=e.journal.entries.filter(f=>f.cat===h);if(d.length){r.append(nt("h4","",u));for(let f of d){let p=nt("details");p.append(nt("summary","",f.title),nt("p","",f.text)),r.append(p)}}}};this.button(n,"Belongings",o),this.button(n,"Journal",l),(t==="journal"?l:o)(),this.footer(i,"Close  [Tab]")}mainMenu(){let t=this.game;this.closeAll(),this.showHud(!1),this.fader.classList.remove("on"),this.card.classList.remove("show");let e=this.panel("menu",{closable:!1});e.box.append(nt("h1","","The Things You Remember"),nt("p","hint","Headphones. Lights off. This game gets suddenly LOUD: set your volume first."));let i=nt("div","col");this.button(i,"New Game",()=>{t.save.hasRun()?this.confirm("New game","This replaces your current run. Unlocked chapters and found secrets are kept.",()=>t.newGame()):t.newGame()}),this.button(i,"Continue",()=>t.continueGame()).disabled=!t.save.hasRun(),Object.keys(t.meta.snapshots).length&&this.button(i,"Chapter Select",()=>this.chapters()),t.wardUnlocked?(this.button(i,"Map 2: St. Brigid's",()=>t.save.hasWard()?this.confirm("St. Brigid's","Start the hospital over?",()=>t.newWard()):t.newWard(),"map2"),t.save.hasWard()&&this.button(i,"Continue: St. Brigid's",()=>t.continueWard())):this.button(i,"Map 2: locked (finish the house)",()=>{}).disabled=!0,this.button(i,t.settings.quality==="potato"?"Potato PC mode: ON":"Potato PC mode: off",()=>{t.potato(t.settings.quality!=="potato"),this.mainMenu()}),this.button(i,"Settings",()=>this.settings()),this.button(i,"Credits",()=>this.credits()),this.button(i,"Exit",()=>this.exit()),e.box.append(i),t.wardUnlocked&&e.box.append(nt("p","hint",t.meta.ward.length?`St. Brigid's endings: ${t.meta.ward.length} of 2`:"A second map is open: St. Brigid's.")),t.meta.endings.length&&e.box.append(nt("p","hint",`Endings remembered: ${t.meta.endings.length} of 7 \u2014 ${t.meta.endings.map(n=>qo[n]?.title).filter(Boolean).join(", ")}`))}chapters(){let t=this.game,e=this.panel("menu");e.box.append(nt("h3","","Chapter Select"));let i=nt("div","col");for(let n of Object.keys(t.meta.snapshots).sort())this.button(i,`${n}. ${Dr[n]}`,()=>t.loadChapter(n));e.box.append(i),this.footer(e,"Back")}credits(){let t=this.panel("menu");t.box.append(nt("div","paper dark",id)),this.footer(t,"Back")}exit(){window.opener&&window.close();let t=this.panel("menu gone",{closable:!1});t.box.append(nt("p","","You may close this tab now."),nt("p","hint","The house will keep your place.")),this.footer(t,"Go back inside")}settings(){let t=this.game,e=t.settings,i=this.panel("settings",{onClose:()=>t.save.saveSettings()});i.box.append(nt("h3","","Settings"));let n=(h,u)=>{let d=nt("label");d.append(nt("span","",h),u),i.box.append(d)},r=()=>{t.applySettings(),t.save.saveSettings()},a=(h,u,d,f)=>{let p=nt("input");p.type="range",p.min=d,p.max=f,p.step=.05,p.value=e[u],p.oninput=()=>{e[u]=+p.value,r()},n(h,p)},o=(h,u,d)=>{let f=nt("select");for(let[p,y]of d){let g=nt("option","",y);g.value=p,f.append(g)}f.value=String(e[u]),f.onchange=()=>{e[u]=u==="resolution"||u==="fpsCap"?+f.value:f.value,r()},n(h,f)},l=(h,u)=>{let d=nt("input");d.type="checkbox",d.checked=e[u],d.onchange=()=>{e[u]=d.checked,r()},n(h,d)};a("Mouse sensitivity","sensitivity",.2,3),a("Master volume","master",0,1),a("Music volume","music",0,1),a("Effects volume","effects",0,1),a("Jumpscare loudness","scares",0,1.5),a("Brightness","brightness",.5,2),o("Graphics quality","quality",[["potato","Potato (very old PCs)"],["low","Low"],["medium","Medium"],["high","High"]]),o("Resolution","resolution",[["0.5","50%"],["0.75","75%"],["1","100%"]]),o("Frame rate limit","fpsCap",[["0","None"],["30","30"],["60","60"]]),l("Motion effects","motion"),l("Subtitles","subtitles");let c=nt("div","row");this.button(c,"Toggle fullscreen",()=>t.toggleFullscreen()),i.box.append(c),this.footer(i,"Back")}pause(){let t=this.game,e=this.panel("menu pause");e.box.append(nt("h3","","Paused"),nt("p","hint",t.story.objective));let i=nt("div","col");this.button(i,"Resume",()=>this.close(e)),this.button(i,"Save",()=>t.save.autosave()),this.button(i,"Load last save",()=>t.continueGame()).disabled=!t.save.hasRun(),this.button(i,"Inventory & Journal",()=>this.notebook()),this.button(i,t.settings.quality==="potato"?"Potato PC mode: ON":"Potato PC mode: off",()=>{t.potato(t.settings.quality!=="potato"),this.close(e)}),this.button(i,"Settings",()=>this.settings()),this.button(i,"Quit to menu",()=>{t.save.autosave(),t.toMenu()}),e.box.append(i,nt("p","hint","WASD move \xB7 Shift run (limited at St. Brigid's) \xB7 Ctrl or C crouch \xB7 Space jump \xB7 E use \xB7 F flashlight \xB7 Tab belongings \xB7 J journal"))}ending(t){let e=this.game,i=qo[t];this.closeAll(),this.showHud(!1),this.fader.classList.remove("on"),this.card.classList.remove("show");let n=this.panel("ending",{closable:!1});n.box.append(nt("small","",e.map==="ward"?`ST. BRIGID'S \u2014 ENDING ${e.meta.ward.length} of 2`:`ENDING ${e.meta.endings.length} of 7 found`),nt("h2","",i.title),nt("div","endtext",i.text)),e.map==="house"&&e.meta.ward.length===0&&n.box.append(nt("p","hint","A second map is now open from the main menu: St. Brigid's.")),e.map==="house"&&n.box.append(nt("p","hint",e.meta.fragments.length<7?`${7-e.meta.fragments.length} scraps of a page are still somewhere in the house.`:"You have every scrap. Read the last one again.")),this.footer(n,"Return"),n.onClose=()=>e.toMenu()}};var zc=class{constructor(){this.save=new cl(this),this.settings=this.save.loadSettings(),this.meta=this.save.loadMeta(),this.renderer=new ko({antialias:this.settings.quality!=="potato"&&this.settings.quality!=="low",powerPreference:"high-performance"}),this.renderer.toneMapping=gr,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zn,this.renderer.shadowMap.autoUpdate=!1,this.canvas=this.renderer.domElement,document.body.prepend(this.canvas),this.audio=new Qo,this.inspector=new Wo(this.renderer),this.ui=new hl(this,document.getElementById("ui")),this.grain=document.getElementById("grain"),this.timers=[],this.playing=!1,this.ended=!1,this.layout=[0,0,0,0,0,0,0],this.bind(),this.toMenu();let t=performance.now();this.renderer.setAnimationLoop(e=>{let i=this.settings.fpsCap;if(i&&e-t<1e3/i-2)return;let n=Math.min(.1,Math.max(0,e-t)/1e3);t=e,this.watchSpeed(n),this.frame(n)})}build(t,e="house"){this.map=e,this.ui.closeAll(),this.ui.hiding(null),this.ui.warn(""),this.disposeScene();for(let i of[...this.audio.loops.keys()])["wind","rain","fridge","furnace","lampbuzz"].includes(i)||this.audio.stopLoop(i);this.audio.ctx&&(e==="house"?(this.audio.stopLoop("wardhum"),this.audio.stopLoop("wardair"),this.audio.startBed()):this.startWardAudio()),this.audio.ducked=.01,this.timers=[],this.ended=!1,this.scene=new On,this.scene.background=new Ct(329483),this.scene.fog=new tr(460811,.035),this.camera=new ye(72,1,.05,80),this.scene.add(this.camera),this.layout=t||Array.from({length:7},()=>Math.floor(Math.random()*2)),this.lighting=new tl(this.scene,this.camera),this.inventory=new Yo(this),this.journal=new $o(this),this.entity=new jo(this),e==="ward"?(this.story=new al(this),this.extras=this.story.extras,this.env=new Pr(this,this.story),this.lighting.setMode("ward")):(this.story=new il(this),this.env=new Pr(this),this.env.placeFragments(this.layout),this.extras=new nl(this)),this.player=new Go(this,this.camera),this.interaction=new Vo(this),e==="ward"?(this.distortion={history:[],moved:[],restore(){}},this.director={next:0,time:0,noteUse(){},update(){},onSighting(){},reset(){},serialize:()=>({})}):(this.distortion=new Zo(this),this.director=new Ko(this)),this.ambience=new ol(this),e==="house"&&this.ambience.dressHouse(),this.optimise(),this.applySettings(),this.resize()}optimise(){let t=new Set(Object.values(this.env.props).filter(e=>e?.isMesh));this.extras.rackBells?.forEach(e=>t.add(e));for(let e of this.lighting.fixtures.values())e.mesh&&t.add(e.mesh);this.merged=od(this.scene,t)}startWardAudio(){for(let t of["wind","rain","fridge","furnace","lampbuzz"])this.audio.stopLoop(t);this.audio.loop("wardhum",null,{kind:"hum",gain:.012}),this.audio.loop("wardair",null,{kind:"rumble",gain:.22})}get wardUnlocked(){return this.meta.plays>0||this.meta.endings.some(t=>t!=="discharged"&&t!=="visiting")}newWard(){this.build(void 0,"ward"),this.save.clearWard(),this.startPlaying(),this.startWardAudio(),this.story.begin(),this.save.autosave()}continueWard(){let t=this.save.loadWard();if(!t)return this.newWard();this.build(void 0,"ward"),this.startPlaying(),this.startWardAudio(),this.save.apply(t)}watchSpeed(t){!this.playing||this.ui.blocking||this.warnedSlow||this.settings.quality==="potato"||(this.slowFrames=(this.slowFrames||0)+1,this.slowTime=(this.slowTime||0)+t,!(this.slowTime<8)&&(this.slowFrames/this.slowTime<26&&(this.warnedSlow=!0,this.ui.toast("Running slowly? Press Esc and choose Potato PC mode.")),this.slowFrames=this.slowTime=0))}potato(t){this.settings.quality=t?"potato":"high",this.settings.resolution=t?.75:1,this.applySettings(),this.save.saveSettings()}disposeScene(){this.scene&&(this.story.tvTarget?.dispose(),this.env.mirrors.forEach(t=>t.dispose()),Bc(this.scene,!1),this.scene.traverse(t=>{t.geometry?.dispose(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose(),e.dispose()}),t.shadow?.map?.dispose()}))}toMenu(){this.playing=!1,this.releaseLock(),this.build(),this.ui.mainMenu(),this.menuTime=0}startPlaying(){this.audio.start(this.settings),this.playing=!0,this.ui.closeAll(),this.ui.showHud(!0),this.requestLock()}newGame(){this.build(),this.save.clearRun(),this.startPlaying();for(let t of this.meta.fragments)this.env.setEnabled("frag"+t,!1),this.inventory.add("fragments",!0),this.journal.add("f"+t,"discoveries","Paper scrap",Nr[t],!0);this.story.begin(),this.save.autosave()}restoreFrom(t){this.build(t.layout),this.startPlaying(),this.save.apply(t),this.meta.fragments.length&&this.inventory.add("fragments",!0)}continueGame(){if(this.map==="ward"&&this.playing)return this.continueWard();let t=this.save.loadRun();t&&this.restoreFrom(t)}loadChapter(t){let e=this.meta.snapshots[t];e&&(this.restoreFrom(e),this.save.autosave())}after(t,e){this.timers.push({t,fn:e})}ending(t){if(this.ended)return;this.ended=!0,this.playing=!1,this.timers=[];let e=this.map==="ward"?this.meta.ward:this.meta.endings;e.includes(t)&&e.splice(e.indexOf(t),1),e.push(t),this.map==="ward"?this.save.clearWard():(this.meta.plays++,this.save.clearRun()),this.save.saveMeta(),this.releaseLock(),this.audio.stopLoop("radio"),this.audio.stopLoop("hiss"),this.audio.stopLoop("tvstatic"),this.audio.silence(6),this.ui.ending(t)}applySettings(){let t=this.settings;this.audio.apply(t),this.renderer.toneMappingExposure=1.2*t.brightness;let e=t.quality==="potato";this.lighting?.setShadows(t.quality),this.pixelRatio=(e?.66:Math.min(window.devicePixelRatio,t.quality==="high"?1.5:1))*t.resolution,this.grain.style.display=t.motion&&!e?"block":"none",document.body.classList.toggle("potato",e),this.scene&&Bc(this.scene,e),this.ambience&&(this.ambience.fancy.visible=t.quality==="high"||t.quality==="medium"),this.renderer.shadowMap.needsUpdate=!0,this.resize()}resize(){if(!this.camera)return;let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.pixelRatio||1),this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen(),await navigator.keyboard?.lock?.(["ControlLeft","ControlRight","KeyW","KeyA","KeyS","KeyD"]))}catch{this.ui.toast("Fullscreen is not available here.")}}requestLock(){if(this.playing)try{this.canvas.requestPointerLock({unadjustedMovement:!0})?.catch?.(t=>{t?.name==="NotSupportedError"&&this.playing&&!this.ui.blocking&&this.canvas.requestPointerLock()?.catch?.(()=>{})})}catch{try{this.canvas.requestPointerLock()}catch{}}}releaseLock(){document.pointerLockElement&&(this.expectUnlock=!0,document.exitPointerLock())}bind(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("beforeunload",e=>{this.playing&&(e.preventDefault(),e.returnValue="")}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement){(!this.playing||this.ui.blocking)&&this.releaseLock();return}if(this.expectUnlock){this.expectUnlock=!1;return}this.playing&&!this.ui.blocking&&this.ui.pause()}),this.canvas.addEventListener("click",()=>{this.playing&&!this.ui.blocking&&this.requestLock()});let t=!1;window.addEventListener("mousedown",e=>t=e.target.tagName!=="BUTTON"),window.addEventListener("mouseup",()=>t=!1),window.addEventListener("mousemove",e=>{if(this.inspector.obj&&t)return this.inspector.rotate(e.movementX,e.movementY);!this.playing||this.ui.blocking||(document.pointerLockElement||t)&&this.player.look(e.movementX,e.movementY)}),window.addEventListener("wheel",e=>this.inspector.wheel(e.deltaY),{passive:!0}),window.addEventListener("keyup",e=>this.player?.keys.delete(e.code)),window.addEventListener("blur",()=>this.player?.keys.clear()),window.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"&&e.target.type!=="range"&&e.code!=="Escape"||(this.playing&&(e.code==="Tab"||e.code==="Space"||e.ctrlKey&&e.code!=="F5")&&e.preventDefault(),e.repeat))return;let i=this.ui.stack.at(-1);if(i){i.closable&&(e.code==="Escape"||e.code==="KeyE"||e.code==="Tab"&&i.wrap.classList.contains("notebook"))&&(e.preventDefault(),this.ui.close(i));return}this.playing&&(this.player.keys.add(e.code),e.code==="KeyE"&&this.interaction.use(),e.code==="KeyF"&&(this.lighting.flashOn=!this.lighting.flashOn,this.audio.click()),(e.code==="Tab"||e.code==="KeyI")&&this.ui.notebook("inventory"),e.code==="KeyJ"&&this.ui.notebook("journal"),(e.code==="Escape"||e.code==="KeyP")&&this.ui.pause())})}update(t){for(let n of[...this.timers])this.timers.includes(n)&&(n.t-=t,n.t<=0&&(this.timers.splice(this.timers.indexOf(n),1),n.fn()));if(this.player.update(t),this.env.update(t),this.extras.update(t),this.ended||(this.story.update(t),this.ended))return;this.director.update(t),this.entity.update(t),this.camera.updateMatrixWorld(),this.audio.update(this.camera,t),(this.tick=(this.tick||0)+1)%2===0&&this.interaction.update(this.camera);let e=this.extras;e.hidden&&this.player.keys.has("Space")&&e.breath>0&&(e.breath=Math.max(0,e.breath-t/8)),this.ui.breath(e.hidden?e.breath:null),this.saveClock=(this.saveClock||0)+t,this.saveClock>45&&(this.map==="ward"||!this.entity.active)&&!this.story.flags.scripted&&!this.extras.visit&&(this.saveClock=0,this.save.autosave())}frame(t){this.playing?(this.ui.blocking?this.player.keys.clear():this.update(t),this.ui.lockEl.style.display=!document.pointerLockElement&&!this.ui.blocking?"block":"none"):this.ended||(this.menuTime=(this.menuTime||0)+t,this.camera.position.set(Math.sin(this.menuTime*.13)*.3,1.6,4.6),this.camera.rotation.set(-.04,Math.sin(this.menuTime*.09)*.13,0,"YXZ")),this.lighting.update(t,this.camera.position),this.renderer.toneMappingExposure=this.lighting.exposure*this.settings.brightness;let e=this.settings.quality,i=e==="potato";for(let r of this.env.mirrors)r.visible=!i&&r.position.distanceTo(this.camera.position)<(e==="low"?3.5:6.5);this.playing&&!i&&this.story.renderTV(),this.ambience.update(t,this.camera.position),this.shadowTick=(this.shadowTick||0)+1,(this.shadowTick%(e==="high"?3:6)===0||this.shadowTick<4)&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera),this.inspector.render(window.innerWidth/window.innerHeight);let n=this.settings.motion&&!i&&this.playing&&this.entity.active&&this.entity.seenFor>0;n!==this.warped&&(this.warped=n,this.canvas.style.filter=n?"saturate(0.35) contrast(1.25) blur(0.6px)":"")}};window.__game=new zc;window.__ITEMS=Be;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
