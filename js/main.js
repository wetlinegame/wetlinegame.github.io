var tx=Object.defineProperty;var nx=(i,e)=>{for(var t in e)tx(i,t,{get:e[t],enumerable:!0})};var lm=0,rf=1,cm=2;var Ga=1,hm=2,Oi=3,xi=0,xn=1,en=2,ds=0,Ys=1,lr=2,of=3,af=4,_c=5,Ts=100,um=101,fm=102,dm=103,pm=104,mm=200,Mc=201,gm=202,xm=203,Zl=204,eo=205,vm=206,ym=207,_m=208,Mm=209,bm=210,wm=211,Sm=212,Em=213,Tm=214,bc=0,wc=1,Sc=2,$s=3,Ec=4,Tc=5,Ac=6,Rc=7,lf=0,Am=1,Rm=2,bi=0,Cm=1,Im=2,Pm=3,Lm=4,Dm=5,Nm=6,Um=7,Gu="attached",Fm="detached",cf=300,cr=301,hr=302,go=303,Cc=304,Wa=306,ai=1e3,ri=1001,to=1002,jt=1003,Ic=1004;var ur=1005;var Ot=1006,xo=1007;var wn=1008;var Kn=1009,hf=1010,uf=1011,vo=1012,Pc=1013,Rs=1014,Sn=1015,jn=1016,Lc=1017,Dc=1018,yo=1020,ff=35902,df=35899,pf=1021,mf=1022,Ln=1023,no=1026,_o=1027,Nc=1028,Uc=1029,gf=1030,Fc=1031;var zc=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,Oc=35840,Bc=35841,kc=35842,Hc=35843,Vc=36196,Gc=37492,Wc=37496,Xc=37808,qc=37809,Yc=37810,$c=37811,Zc=37812,Kc=37813,jc=37814,Jc=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,ah=36495,lh=36283,ch=36284,hh=36285,uh=36286;var Zs=2300,Ks=2301,$l=2302,Wu=2400,Xu=2401,qu=2402,zm=2500;var xf=0,Za=1,Mo=2,Om=3200,Bm=3201;var vf=0,km=1,ps="",zt="srgb",rn="srgb-linear",ca="linear",St="srgb";var Xs=7680;var Yu=519,Hm=512,Vm=513,Gm=514,yf=515,Wm=516,Xm=517,qm=518,Ym=519,Kl=35044,fr=35048;var _f="300 es",gi=2e3,ha=2001;var as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,ra=Math.PI/180,js=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Mf(i,e){return(i%e+e)%e}function ix(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sx(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function rx(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function ox(i,e=1){return e-Math.abs(Mf(i,e*2)-e)}function ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hx(i,e){return i+Math.random()*(e-i)}function ux(i){return i*(.5-Math.random())}function fx(i){i!==void 0&&(_p=i);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dx(i){return i*ra}function px(i){return i*js}function mx(i){return(i&i-1)===0&&i!==0}function gx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bf={DEG2RAD:ra,RAD2DEG:js,generateUUID:oi,clamp:ot,euclideanModulo:Mf,mapLinear:ix,inverseLerp:sx,lerp:oa,damp:rx,pingpong:ox,smoothstep:ax,smootherstep:lx,randInt:cx,randFloat:hx,randFloatSpread:ux,seededRandom:fx,degToRad:dx,radToDeg:px,isPowerOfTwo:mx,ceilPowerOfTwo:gx,floorPowerOfTwo:xx,setQuaternionFromProperEuler:vx,normalize:wt,denormalize:mi},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let E=Math.sqrt(M),T=Math.atan2(E,m*w);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}let v=a*w;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new L,Mp=new bn,tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],w=s[1],M=s[4],v=s[7],E=s[2],T=s[5],A=s[8];return r[0]=o*x+a*w+l*E,r[3]=o*g+a*M+l*T,r[6]=o*m+a*v+l*A,r[1]=c*x+h*w+u*E,r[4]=c*g+h*M+u*T,r[7]=c*m+h*v+u*A,r[2]=f*x+d*w+p*E,r[5]=f*g+d*M+p*T,r[8]=f*m+d*v+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(du.makeScale(e,t)),this}rotate(e){return this.premultiply(du.makeRotation(-e)),this}translate(e,t){return this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new tt;function wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $m(){let i=io("canvas");return i.style.display="block",i}var bp={};function so(i){i in bp||(bp[i]=!0,console.warn(i))}function Zm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var pt=yx();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=io("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_x=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pu(s[o].image)):r.push(pu(s[o]))}else r=pu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,mu=new L,on=class i extends as{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=Ot,o=wn,a=Ln,l=Kn,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=oi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=cf;on.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(m+1)/2,T=(h+f)/4,A=(u+x)/4,S=(p+g)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=A/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=S/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ua=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),yl.subVectors(this.max,Yo),Fr.subVectors(e.a,Yo),zr.subVectors(e.b,Yo),Or.subVectors(e.c,Yo),_s.subVectors(zr,Fr),Ms.subVectors(Or,zr),Hs.subVectors(Fr,Or);let t=[0,-_s.z,_s.y,0,-Ms.z,Ms.y,0,-Hs.z,Hs.y,_s.z,0,-_s.x,Ms.z,0,-Ms.x,Hs.z,0,-Hs.x,-_s.y,_s.x,0,-Ms.y,Ms.x,0,-Hs.y,Hs.x,0];return!gu(t,Fr,zr,Or,yl)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,Fr,zr,Or,yl))?!1:(_l.crossVectors(_s,Ms),t=[_l.x,_l.y,_l.z],gu(t,Fr,zr,Or,yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,vl=new $n,Fr=new L,zr=new L,Or=new L,_s=new L,Ms=new L,Hs=new L,Yo=new L,yl=new L,_l=new L,Vs=new L;function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bx=new $n,$o=new L,xu=new L,Nn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(xu)),this.expandByPoint($o.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qi=new L,vu=new L,Ml=new L,bs=new L,yu=new L,bl=new L,_u=new L,Js=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ml),a=bs.dot(this.direction),l=-bs.dot(Ml),c=bs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(Ml,f),d}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){yu.subVectors(t,e),bl.subVectors(n,e),_u.crossVectors(yu,bl);let o=this.direction.dot(_u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let l=a*this.direction.dot(bl.crossVectors(bs,bl));if(l<0)return null;let c=a*this.direction.dot(yu.cross(bs));if(c<0||l+c>o)return null;let h=-a*bs.dot(_u);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wx,e,Sx)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ws.crossVectors(n,qn),ws.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ws.crossVectors(n,qn)),ws.normalize(),wl.crossVectors(qn,ws),s[0]=ws.x,s[4]=wl.x,s[8]=qn.x,s[1]=ws.y,s[5]=wl.y,s[9]=qn.y,s[2]=ws.z,s[6]=wl.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],w=n[3],M=n[7],v=n[11],E=n[15],T=s[0],A=s[4],S=s[8],_=s[12],y=s[1],P=s[5],N=s[9],B=s[13],O=s[2],j=s[6],Y=s[10],ce=s[14],Q=s[3],Me=s[7],Se=s[11],Ie=s[15];return r[0]=o*T+a*y+l*O+c*Q,r[4]=o*A+a*P+l*j+c*Me,r[8]=o*S+a*N+l*Y+c*Se,r[12]=o*_+a*B+l*ce+c*Ie,r[1]=h*T+u*y+f*O+d*Q,r[5]=h*A+u*P+f*j+d*Me,r[9]=h*S+u*N+f*Y+d*Se,r[13]=h*_+u*B+f*ce+d*Ie,r[2]=p*T+x*y+g*O+m*Q,r[6]=p*A+x*P+g*j+m*Me,r[10]=p*S+x*N+g*Y+m*Se,r[14]=p*_+x*B+g*ce+m*Ie,r[3]=w*T+M*y+v*O+E*Q,r[7]=w*A+M*P+v*j+E*Me,r[11]=w*S+M*N+v*Y+E*Se,r[15]=w*_+M*B+v*ce+E*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],w=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,M=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,E=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,T=t*w+n*M+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=w*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=M*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(h*x*s-p*u*s+p*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(p*a*s-o*x*s-p*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,w=l*c,M=l*h,v=l*u,E=n.x,T=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+v)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+m))*T,s[6]=(g+w)*T,s[7]=0,s[8]=(p+M)*A,s[9]=(g-w)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],di.copy(this);let c=1/r,h=1/o,u=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===gi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===gi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ha)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new L,di=new Ye,wx=new L(0,0,0),Sx=new L(1,1,1),ws=new L,wl=new L,qn=new L,Ep=new Ye,Tp=new bn,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ex=0,Ap=new L,kr=new bn,es=new Ye,Sl=new L,Zo=new L,Tx=new L,Ax=new bn,Rp=new L(1,0,0),Cp=new L(0,1,0),Ip=new L(0,0,1),Pp={type:"added"},Rx={type:"removed"},Hr={type:"childadded",child:null},Mu={type:"childremoved",child:null},At=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Un,n=new bn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new tt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Cp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Ap.copy(e).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Cp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sl.copy(e):Sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Zo,Sl,this.up):es.lookAt(Sl,Zo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(es),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rx),Mu.child=e,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new L,ts=new L,bu=new L,ns=new L,Vr=new L,Gr=new L,Lp=new L,wu=new L,Su=new L,Eu=new L,Tu=new lt,Au=new lt,Ru=new lt,ss=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),ts.subVectors(n,t),bu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(ts),l=pi.dot(bu),c=ts.dot(ts),h=ts.dot(bu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Tu.setScalar(0),Au.setScalar(0),Ru.setScalar(0),Tu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tu,r.x),o.addScaledVector(Au,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),ts.subVectors(e,t),pi.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),pi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,n),Gr.subVectors(r,n),wu.subVectors(e,n);let l=Vr.dot(wu),c=Gr.dot(wu);if(l<=0&&c<=0)return t.copy(n);Su.subVectors(e,s);let h=Vr.dot(Su),u=Gr.dot(Su);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Vr,o);Eu.subVectors(e,r);let d=Vr.dot(Eu),p=Gr.dot(Eu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Gr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Lp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Lp,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},El={h:0,s:0,l:0};function Cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Mf(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cu(o,r,e+1/3),this.g=Cu(o,r,e),this.b=Cu(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return pt.workingToColorSpace(Mn.copy(this),e),Math.round(ot(Mn.r*255,0,255))*65536+Math.round(ot(Mn.g*255,0,255))*256+Math.round(ot(Mn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=zt){pt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(El);let n=oa(Ss.h,El.h,t),s=oa(Ss.s,El.s,t),r=oa(Ss.l,El.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new We;We.NAMES=Km;var Cx=0,Pn=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=eo,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=Ix();function Ix(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Px(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),rs.floatView[0]=i;let e=rs.uint32View[0],t=e>>23&511;return rs.baseTable[t]+((e&8388607)>>rs.shiftTable[t])}function Lx(i){let e=i>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[e]+(i&1023)]+rs.exponentTable[e],rs.floatView[0]}var Pi=class{static toHalfFloat(e){return Px(e)}static fromHalfFloat(e){return Lx(e)}},Kt=new L,Tl=new ge,Dx=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}};var da=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nx=0,ii=new Ye,Iu=new At,Wr=new L,Yn=new $n,Ko=new $n,fn=new L,mt=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?pa:da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Yn.min,Ko.min),Yn.expandByPoint(fn),fn.addVectors(Yn.max,Ko.max),Yn.expandByPoint(fn)):(Yn.expandByPoint(Ko.min),Yn.expandByPoint(Ko.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),fn.add(Wr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new L,l[S]=new L;let c=new L,h=new L,u=new L,f=new ge,d=new ge,p=new ge,x=new L,g=new L;function m(S,_,y){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[S].add(x),a[_].add(x),a[y].add(x),l[S].add(g),l[_].add(g),l[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let S=0,_=w.length;S<_;++S){let y=w[S],P=y.start,N=y.count;for(let B=P,O=P+N;B<O;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new L,v=new L,E=new L,T=new L;function A(S){E.fromBufferAttribute(s,S),T.copy(E);let _=a[S];M.copy(_),M.sub(E.multiplyScalar(E.dot(_))).normalize(),v.crossVectors(T,_);let P=v.dot(l[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,P)}for(let S=0,_=w.length;S<_;++S){let y=w[S],P=y.start,N=y.count;for(let B=P,O=P+N;B<O;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dp=new Ye,Gs=new Js,Al=new Nn,Np=new L,Rl=new L,Cl=new L,Il=new L,Pu=new L,Pl=new L,Up=new L,Ll=new L,gt=class extends At{constructor(e=new mt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Pu.fromBufferAttribute(u,e),o?Pl.addScaledVector(Pu,h):Pl.addScaledVector(Pu.sub(t),h))}t.add(Pl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Al.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Al,Np)===null||Gs.origin.distanceToSquared(Np)>(e.far-e.near)**2))&&(Dp.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Dp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,E=M;v<E;v+=3){let T=a.getX(v),A=a.getX(v+1),S=a.getX(v+2);s=Dl(this,m,e,n,c,h,u,T,A,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let w=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Dl(this,o,e,n,c,h,u,w,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,E=M;v<E;v+=3){let T=v,A=v+1,S=v+2;s=Dl(this,m,e,n,c,h,u,T,A,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let w=g,M=g+1,v=g+2;s=Dl(this,o,e,n,c,h,u,w,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ux(i,e,t,n,s,r,o,a){let l;if(e.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Ll.copy(a),Ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:i}}function Dl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Rl),i.getVertexPosition(l,Cl),i.getVertexPosition(c,Il);let h=Ux(i,e,t,n,Rl,Cl,Il,Up);if(h){let u=new L;ss.getBarycoord(Up,Rl,Cl,Il,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ss.getNormal(Rl,Cl,Il,f.normal),h.face=f,h.barycoord=u}return h}var Mt=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(x,g,m,w,M,v,E,T,A,S,_){let y=v/A,P=E/S,N=v/2,B=E/2,O=T/2,j=A+1,Y=S+1,ce=0,Q=0,Me=new L;for(let Se=0;Se<Y;Se++){let Ie=Se*P-B;for(let Xe=0;Xe<j;Xe++){let me=Xe*y-N;Me[x]=me*w,Me[g]=Ie*M,Me[m]=O,c.push(Me.x,Me.y,Me.z),Me[x]=0,Me[g]=0,Me[m]=T>0?1:-1,h.push(Me.x,Me.y,Me.z),u.push(Xe/A),u.push(1-Se/S),ce+=1}}for(let Se=0;Se<S;Se++)for(let Ie=0;Ie<A;Ie++){let Xe=f+Ie+j*Se,me=f+Ie+j*(Se+1),Oe=f+(Ie+1)+j*(Se+1),He=f+(Ie+1)+j*Se;l.push(Xe,me,He),l.push(me,Oe,He),Q+=6}a.addGroup(d,Q,_),d+=Q,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Fx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var jm={clone:dr,merge:En},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new L,Fp=new ge,zp=new ge,Yt=class extends ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,zp),t.subVectors(zp,Fp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,qr=1,ec=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Xr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Xr,qr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Xr,qr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Xr,qr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Xr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ga=class extends on{constructor(e=[],t=cr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ds});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=Ot),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xa=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new L,As=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ao=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yr,jo=new L,$r=new L,Zr=new L,Kr=new ge,Jo=new ge,Jm=new Ye,Nl=new L,Qo=new L,Ul=new L,Op=new ge,Lu=new ge,Bp=new ge,va=class extends At{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qs(t,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new As(n,3,0,!1)),Yr.setAttribute("uv",new As(n,2,3,!1))}this.geometry=Yr,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Jm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Fl(Nl.set(-.5,-.5,0),Zr,o,$r,s,r),Fl(Qo.set(.5,-.5,0),Zr,o,$r,s,r),Fl(Ul.set(.5,.5,0),Zr,o,$r,s,r),Op.set(0,0),Lu.set(1,0),Bp.set(1,1);let a=e.ray.intersectTriangle(Nl,Qo,Ul,!1,jo);if(a===null&&(Fl(Qo.set(-.5,.5,0),Zr,o,$r,s,r),Lu.set(0,1),a=e.ray.intersectTriangle(Nl,Ul,Qo,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:ss.getInterpolation(jo,Nl,Qo,Ul,Op,Lu,Bp,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fl(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jo.x=r*Kr.x-s*Kr.y,Jo.y=s*Kr.x+r*Kr.y):Jo.copy(Kr),i.copy(e),i.x+=Jo.x,i.y+=Jo.y,i.applyMatrix4(Jm)}var kp=new L,Hp=new lt,Vp=new lt,kx=new L,Gp=new Ye,zl=new L,Du=new Nn,Wp=new Ye,Nu=new Js,ya=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zl),this.boundingBox.expandByPoint(zl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zl),this.boundingSphere.expandByPoint(zl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Du.copy(this.boundingSphere),Du.applyMatrix4(s),e.ray.intersectsSphere(Du)!==!1&&(Wp.copy(s).invert(),Nu.copy(e.ray).applyMatrix4(Wp),!(this.boundingBox!==null&&Nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hp.fromBufferAttribute(s.attributes.skinIndex,e),Vp.fromBufferAttribute(s.attributes.skinWeight,e),kp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Vp.getComponent(r);if(o!==0){let a=Hp.getComponent(r);Gp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kx.copy(kp).applyMatrix4(Gp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Li=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,h=jt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xp=new Ye,Hx=new Ye,_a=class i{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Hx;Xp.multiplyMatrices(a,t[r]),Xp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Li(t,e,e,Ln,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new lo),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Fn=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Ye,qp=new Ye,Ol=[],Yp=new $n,Vx=new Ye,ea=new gt,ta=new Nn,Di=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),Yp.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),ta.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),qp.multiplyMatrices(n,jr),ea.matrixWorld=qp,ea.raycast(e,Ol);for(let o=0,a=Ol.length;o<a;o++){let l=Ol[o];l.instanceId=r,l.object=this,t.push(l)}Ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Nc,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uu=new L,Gx=new L,Wx=new tt,si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uu.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wx.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Nn,Xx=new ge(.5,.5),Bl=new L,co=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],w=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,m-p,E-w).normalize(),s[1].setComponents(c+o,d+h,m+p,E+w).normalize(),s[2].setComponents(c+a,d+u,m+x,E+M).normalize(),s[3].setComponents(c-a,d-u,m-x,E-M).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,E-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,E-v).normalize(),t===gi)s[5].setComponents(c+l,d+f,m+g,E+v).normalize();else if(t===ha)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Xx.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Bl.x=s.normal.x>0?e.max.x:e.min.x,Bl.y=s.normal.y>0?e.max.y:e.min.y,Bl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ho=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new L,ic=new L,$p=new Ye,na=new Js,kl=new Nn,Fu=new L,Zp=new L,er=class extends At{constructor(e=new mt,t=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nc.fromBufferAttribute(t,s-1),ic.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;$p.copy(s).invert(),na.copy(e.ray).applyMatrix4($p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),w=h.getX(x+1),M=Hl(this,e,na,l,m,w,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Hl(this,e,na,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Hl(this,e,na,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Hl(this,e,na,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,s),ic.fromBufferAttribute(a,r),t.distanceSqToSegment(nc,ic,Fu,Zp)>n)return;Fu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fu);if(!(c<e.near||c>e.far))return{distance:c,point:Zp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Kp=new L,jp=new L,Ma=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kp.fromBufferAttribute(t,s),jp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kp.distanceTo(jp);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},uo=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jp=new Ye,$u=new Js,Vl=new Nn,Gl=new L,wa=class extends At{constructor(e=new mt,t=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;Jp.copy(s).invert(),$u.copy(e.ray).applyMatrix4(Jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);Gl.fromBufferAttribute(u,g),Qp(Gl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Gl.fromBufferAttribute(u,p),Qp(Gl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qp(i,e,t,n,s,r,o){let a=$u.distanceSqToPoint(i);if(a<t){let l=new L;$u.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vi=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends on{constructor(e,t,n=Rs,s,r,o,a=jt,l=jt,c,h=no,u=1){if(h!==no&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class i extends mt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,g=new L,m=new L;for(let w=0;w<=p;w++){let M=0,v=0,E=0,T=0;if(w<=n){let _=w/n,y=_*Math.PI/2;v=-h-e*Math.cos(y),E=e*Math.sin(y),T=-e*Math.cos(y),M=_*u}else if(w<=n+r){let _=(w-n)/r;v=-h+_*t,E=e,T=0,M=u+_*f}else{let _=(w-n-r)/n,y=_*Math.PI/2;v=h+e*Math.sin(y),E=e*Math.cos(y),T=e*Math.sin(y),M=u+f+_*u}let A=Math.max(0,Math.min(1,M/d)),S=0;w===0?S=.5/s:w===p&&(S=-.5/s);for(let _=0;_<=s;_++){let y=_/s,P=y*Math.PI*2,N=Math.sin(P),B=Math.cos(P);m.x=-E*B,m.y=v,m.z=E*N,a.push(m.x,m.y,m.z),g.set(-E*B,T,E*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(y+S,A)}if(w>0){let _=(w-1)*x;for(let y=0;y<s;y++){let P=_+y,N=_+y+1,B=w*x+y,O=w*x+y+1;o.push(P,N,B),o.push(N,O,B)}}}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},nr=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function w(){let v=new L,E=new L,T=0,A=(t-e)/n;for(let S=0;S<=r;S++){let _=[],y=S/r,P=y*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,O=B*l+a,j=Math.sin(O),Y=Math.cos(O);E.x=P*j,E.y=-y*n+g,E.z=P*Y,u.push(E.x,E.y,E.z),v.set(j,A,Y).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),_.push(p++)}x.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){let y=x[_][S],P=x[_+1][S],N=x[_+1][S+1],B=x[_][S+1];(e>0||_!==0)&&(h.push(y,P,B),T+=3),(t>0||_!==r-1)&&(h.push(P,N,B),T+=3)}c.addGroup(m,T,0),m+=T}function M(v){let E=p,T=new ge,A=new L,S=0,_=v===!0?e:t,y=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let O=N/s*l+a,j=Math.cos(O),Y=Math.sin(O);A.x=_*Y,A.y=g*y,A.z=_*j,u.push(A.x,A.y,A.z),f.push(0,y,0),T.x=j*.5+.5,T.y=Y*.5*y+.5,d.push(T.x,T.y),p++}for(let N=0;N<s;N++){let B=E+N,O=P+N;v===!0?h.push(O,O+1,B):h.push(O+1,O,B),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class i extends Jt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sc=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let M=new L,v=new L,E=new L;for(let T=0;T<t.length;T+=3)d(t[T+0],M),d(t[T+1],v),d(t[T+2],E),l(M,v,E,w)}function l(w,M,v,E){let T=E+1,A=[];for(let S=0;S<=T;S++){A[S]=[];let _=w.clone().lerp(v,S/T),y=M.clone().lerp(v,S/T),P=T-S;for(let N=0;N<=P;N++)N===0&&S===T?A[S][N]=_:A[S][N]=_.clone().lerp(y,N/P)}for(let S=0;S<T;S++)for(let _=0;_<2*(T-S)-1;_++){let y=Math.floor(_/2);_%2===0?(f(A[S][y+1]),f(A[S+1][y]),f(A[S][y])):(f(A[S][y+1]),f(A[S+1][y+1]),f(A[S+1][y]))}}function c(w){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(w),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let w=new L;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let v=g(w)/2/Math.PI+.5,E=m(w)/Math.PI+.5;o.push(v,1-E)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){let M=o[w+0],v=o[w+2],E=o[w+4],T=Math.max(M,v,E),A=Math.min(M,v,E);T>.9&&A<.1&&(M<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,M){let v=w*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let w=new L,M=new L,v=new L,E=new L,T=new ge,A=new ge,S=new ge;for(let _=0,y=0;_<r.length;_+=9,y+=6){w.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),E.copy(w).add(M).add(v).divideScalar(3);let P=g(E);x(T,y+0,w,P),x(A,y+2,M,P),x(S,y+4,v,P)}}function x(w,M,v,E){E<0&&w.x===1&&(o[M]=w.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ye;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Wl=new L,zu=new Ef,Ou=new Ef,Bu=new Ef,oc=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wl.subVectors(s[0],s[1]).add(s[0]),c=Wl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),zu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Ou.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Bu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ou.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(zu.calc(l),Ou.calc(l),Bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function qx(i,e){let t=1-i;return t*t*e}function Yx(i,e){return 2*(1-i)*i*e}function $x(i,e){return i*i*e}function aa(i,e,t,n){return qx(i,e)+Yx(i,t)+$x(i,n)}function Zx(i,e){let t=1-i;return t*t*t*e}function Kx(i,e){let t=1-i;return 3*t*t*i*e}function jx(i,e){return 3*(1-i)*i*i*e}function Jx(i,e){return i*i*i*e}function la(i,e,t,n,s){return Zx(i,e)+Kx(i,t)+jx(i,n)+Jx(i,s)}var Ta=class extends Zn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,s.x,r.x,o.x,a.x),la(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Zn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,s.x,r.x,o.x,a.x),la(e,s.y,r.y,o.y,a.y),la(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends Zn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Zn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Zn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(aa(e,s.x,r.x,o.x),aa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Zn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(aa(e,s.x,r.x,o.x),aa(e,s.y,r.y,o.y),aa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(em(a,l.x,c.x,h.x,u.x),em(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:Ta,CubicBezierCurve3:ac,EllipseCurve:fo,LineCurve:Aa,LineCurve3:lc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:cc,SplineCurve:Ca}),hc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zu[s.type]().fromJSON(s))}return this}},Ia=class extends hc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ra(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ta(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new fo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yi=class extends Ia{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ia().fromJSON(s))}return this}};function Qx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sv(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Pa(r,o,t,a,l,c,0),o}function Qm(i,e,t,n,s){let r;if(s===mv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=tm(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=tm(o/n|0,i[o],i[o+1],r);return r&&po(r,r.next)&&(Da(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(po(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&cv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tv(i,n,s,r):ev(i)){e.push(l.i,i.i,c.i),Da(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=nv(ir(i),e),Pa(i,e,t,n,s,r,2)):o===2&&iv(i,e,t,n,s,r):Pa(ir(i),e,t,n,s,r,1);break}}}function ev(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&sa(s,a,r,l,o,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=Ku(d,p,e,t,n),w=Ku(x,g,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=w;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&sa(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&sa(a,h,l,u,c,f,v.x,v.y)&&Xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&sa(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&sa(a,h,l,u,c,f,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!po(n,s)&&tg(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Da(t),Da(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function iv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fv(o,a)){let l=ng(o,a);o=ir(o,o.next),l=ir(l,l.next),Pa(o,e,t,n,s,r,0),Pa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sv(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Qm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(uv(c))}s.sort(rv);for(let r=0;r<s.length;r++)t=ov(s[r],t);return t}function rv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ov(i,e){let t=av(i,e);if(!t)return e;let n=ng(t,i);return ir(n,n.next),ir(t,t.next)}function av(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(po(i,t))return t;do{if(po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&eg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function lv(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function cv(i,e,t,n){let s=i;do s.z===0&&(s.z=Ku(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hv(s)}function hv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ku(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function uv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&eg(i,e,t,n,s,r,o,a)}function fv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dv(i,e)&&(La(i,e)&&La(e,i)&&pv(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||po(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function po(i,e){return i.x===e.x&&i.y===e.y}function tg(i,e,t,n){let s=ql(Xt(i,e,t)),r=ql(Xt(i,e,n)),o=ql(Xt(t,n,i)),a=ql(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xl(i,t,e)||r===0&&Xl(i,n,e)||o===0&&Xl(t,i,n)||a===0&&Xl(t,e,n))}function Xl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ql(i){return i>0?1:i<0?-1:0}function dv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function pv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ng(i,e){let t=ju(i.i,i.x,i.y),n=ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tm(i,e,t,n){let s=ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ju(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ju=class{static triangulate(e,t,n=2){return Qx(e,t,n)}},qs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nm(e),im(n,e);let o=e.length;t.forEach(nm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,im(n,t[l]);let a=Ju.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function im(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ni=class i extends mt{constructor(e=new yi([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:gv,M,v=!1,E,T,A,S;m&&(M=m.getSpacedPoints(h),v=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new L,A=new L,S=new L),f||(g=0,d=0,p=0,x=0);let _=a.extractPoints(c),y=_.shape,P=_.holes;if(!qs.isClockWise(y)){y=y.reverse();for(let X=0,V=P.length;X<V;X++){let D=P[X];qs.isClockWise(D)&&(P[X]=D.reverse())}}function B(X){let D=10000000000000001e-36,F=X[0];for(let J=1;J<=X.length;J++){let G=J%X.length,W=X[G],oe=W.x-F.x,he=W.y-F.y,C=oe*oe+he*he,b=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(F.x),Math.abs(F.y)),z=D*b*b;if(C<=z){X.splice(G,1),J--;continue}F=W}}B(y),P.forEach(B);let O=P.length,j=y;for(let X=0;X<O;X++){let V=P[X];y=y.concat(V)}function Y(X,V,D){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(V,D)}let ce=y.length;function Q(X,V,D){let F,J,G,W=X.x-V.x,oe=X.y-V.y,he=D.x-X.x,C=D.y-X.y,b=W*W+oe*oe,z=W*C-oe*he;if(Math.abs(z)>Number.EPSILON){let Z=Math.sqrt(b),ue=Math.sqrt(he*he+C*C),ie=V.x-oe/Z,Fe=V.y+W/Z,be=D.x-C/ue,le=D.y+he/ue,xe=((be-ie)*C-(le-Fe)*he)/(W*C-oe*he);F=ie+W*xe-X.x,J=Fe+oe*xe-X.y;let ae=F*F+J*J;if(ae<=2)return new ge(F,J);G=Math.sqrt(ae/2)}else{let Z=!1;W>Number.EPSILON?he>Number.EPSILON&&(Z=!0):W<-Number.EPSILON?he<-Number.EPSILON&&(Z=!0):Math.sign(oe)===Math.sign(C)&&(Z=!0),Z?(F=-oe,J=W,G=Math.sqrt(b)):(F=W,J=oe,G=Math.sqrt(b/2))}return new ge(F/G,J/G)}let Me=[];for(let X=0,V=j.length,D=V-1,F=X+1;X<V;X++,D++,F++)D===V&&(D=0),F===V&&(F=0),Me[X]=Q(j[X],j[D],j[F]);let Se=[],Ie,Xe=Me.concat();for(let X=0,V=O;X<V;X++){let D=P[X];Ie=[];for(let F=0,J=D.length,G=J-1,W=F+1;F<J;F++,G++,W++)G===J&&(G=0),W===J&&(W=0),Ie[F]=Q(D[F],D[G],D[W]);Se.push(Ie),Xe=Xe.concat(Ie)}let me;if(g===0)me=qs.triangulateShape(j,P);else{let X=[],V=[];for(let D=0;D<g;D++){let F=D/g,J=d*Math.cos(F*Math.PI/2),G=p*Math.sin(F*Math.PI/2)+x;for(let W=0,oe=j.length;W<oe;W++){let he=Y(j[W],Me[W],G);Be(he.x,he.y,-J),F===0&&X.push(he)}for(let W=0,oe=O;W<oe;W++){let he=P[W];Ie=Se[W];let C=[];for(let b=0,z=he.length;b<z;b++){let Z=Y(he[b],Ie[b],G);Be(Z.x,Z.y,-J),F===0&&C.push(Z)}F===0&&V.push(C)}}me=qs.triangulateShape(X,V)}let Oe=me.length,He=p+x;for(let X=0;X<ce;X++){let V=f?Y(y[X],Xe[X],He):y[X];v?(A.copy(E.normals[0]).multiplyScalar(V.x),T.copy(E.binormals[0]).multiplyScalar(V.y),S.copy(M[0]).add(A).add(T),Be(S.x,S.y,S.z)):Be(V.x,V.y,0)}for(let X=1;X<=h;X++)for(let V=0;V<ce;V++){let D=f?Y(y[V],Xe[V],He):y[V];v?(A.copy(E.normals[X]).multiplyScalar(D.x),T.copy(E.binormals[X]).multiplyScalar(D.y),S.copy(M[X]).add(A).add(T),Be(S.x,S.y,S.z)):Be(D.x,D.y,u/h*X)}for(let X=g-1;X>=0;X--){let V=X/g,D=d*Math.cos(V*Math.PI/2),F=p*Math.sin(V*Math.PI/2)+x;for(let J=0,G=j.length;J<G;J++){let W=Y(j[J],Me[J],F);Be(W.x,W.y,u+D)}for(let J=0,G=P.length;J<G;J++){let W=P[J];Ie=Se[J];for(let oe=0,he=W.length;oe<he;oe++){let C=Y(W[oe],Ie[oe],F);v?Be(C.x,C.y+M[h-1].y,M[h-1].x+D):Be(C.x,C.y,u+D)}}}re(),fe();function re(){let X=s.length/3;if(f){let V=0,D=ce*V;for(let F=0;F<Oe;F++){let J=me[F];k(J[2]+D,J[1]+D,J[0]+D)}V=h+g*2,D=ce*V;for(let F=0;F<Oe;F++){let J=me[F];k(J[0]+D,J[1]+D,J[2]+D)}}else{for(let V=0;V<Oe;V++){let D=me[V];k(D[2],D[1],D[0])}for(let V=0;V<Oe;V++){let D=me[V];k(D[0]+ce*h,D[1]+ce*h,D[2]+ce*h)}}n.addGroup(X,s.length/3-X,0)}function fe(){let X=s.length/3,V=0;Ae(j,V),V+=j.length;for(let D=0,F=P.length;D<F;D++){let J=P[D];Ae(J,V),V+=J.length}n.addGroup(X,s.length/3-X,1)}function Ae(X,V){let D=X.length;for(;--D>=0;){let F=D,J=D-1;J<0&&(J=X.length-1);for(let G=0,W=h+g*2;G<W;G++){let oe=ce*G,he=ce*(G+1),C=V+F+oe,b=V+J+oe,z=V+J+he,Z=V+F+he;te(C,b,z,Z)}}}function Be(X,V,D){l.push(X),l.push(V),l.push(D)}function k(X,V,D){de(X),de(V),de(D);let F=s.length/3,J=w.generateTopUV(n,s,F-3,F-2,F-1);I(J[0]),I(J[1]),I(J[2])}function te(X,V,D,F){de(X),de(V),de(F),de(V),de(D),de(F);let J=s.length/3,G=w.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);I(G[0]),I(G[1]),I(G[3]),I(G[1]),I(G[2]),I(G[3])}function de(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function I(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zu[s.type]().fromJSON(s)),new i(n,e.options)}},gv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-u),new ge(f,1-p),new ge(x,1-m)]:[new ge(a,1-l),new ge(h,1-u),new ge(d,1-p),new ge(g,1-m)]}};function xv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Na=class i extends sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ua=class i extends mt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new ge,d=new L,p=new L,x=new L,g=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let w=0;w<=t;w++){let M=n+w*h*s,v=Math.sin(M),E=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*E,o.push(u.x,u.y,u.z),f.x=w/t,f.y=T/(e.length-1),a.push(f.x,f.y);let A=l[3*T+0]*v,S=l[3*T+1],_=l[3*T+0]*E;c.push(A,S,_)}}for(let w=0;w<t;w++)for(let M=0;M<e.length-1;M++){let v=M+w*e.length,E=v,T=v+e.length,A=v+e.length+1,S=v+1;r.push(E,T,S),r.push(A,S,T)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Qt=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let w=m*f-o;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-w,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let M=w+c*m,v=w+c*(m+1),E=w+1+c*(m+1),T=w+1+c*m;d.push(M,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var dn=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let w=[],M=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-M),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let M=h[m][w+1],v=h[m][w],E=h[m+1][w],T=h[m+1][w+1];(m!==0||o>0)&&d.push(M,v,T),(m!==n-1||l<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _i=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,w=(s+1)*d+p;o.push(x,g,w),o.push(g,m,w)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ct=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uc=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ig(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=e,a=2*t-n;break;case qu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=e,l=2*n-t;break;case qu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,w=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+w*o[c+E]+M*o[l+E]+v*o[u+E];return r}},pc=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},mc=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yl(t,this.TimeBufferType),this.values=Yl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yl(e.times,Array),values:Yl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case $l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ks;var cs=class extends On{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Zs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Ui=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ui.prototype.ValueTypeName="number";var gc=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends On{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Zs;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,n=[],s=zm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Mv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=yv(l);l=sm(l,1,h),c=sm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ui(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];ig(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let w=0;w!==f[p].morphTargets.length;++w){let M=f[p];g.push(M.time),m.push(M.morphTarget===x?1:0)}s.push(new Ui(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(zi,d+".position",f,"pos",s),n(Fi,d+".quaternion",f,"rot",s),n(zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _v(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Fa;case"quaternion":return Fi;case"bool":case"boolean":return cs;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_v(i.type);if(i.times===void 0){let t=[],n=[];ig(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sg=new xc,Mi=class{constructor(e){this.manager=e!==void 0?e:sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var is={},Qu=class extends Error{constructor(e,t){super(e),this.response=t}},sr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=is[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){w();function w(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let S=h[T];S.onProgress&&S.onProgress(E)}m.enqueue(v),w()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ii.add(`file:${e}`,c);let h=is[e];delete is[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=is[e];if(h===void 0)throw this.manager.itemError(e),c;delete is[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=new WeakMap,vc=class extends Mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Jr.get(o);u===void 0&&(u=[],Jr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=io("img");function l(){h(),t&&t(this);let u=Jr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Jr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ii.remove(`image:${e}`);let f=Jr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Oa=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Li,a=new sr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:ri,o.wrapT=c.wrapT!==void 0?c.wrapT:ri,o.magFilter=c.magFilter!==void 0?c.magFilter:Ot,o.minFilter=c.minFilter!==void 0?c.minFilter:Ot,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=wn),c.mipmapCount===1&&(o.minFilter=Ot),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,s),o}},Ba=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mo=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ku=new Ye,rm=new L,om=new L,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ef=class extends ka{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},rr=class extends mo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},am=new Ye,ia=new L,Hu=new L,tf=class extends ka{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ia.setFromMatrixPosition(e.matrixWorld),n.position.copy(ia),Hu.copy(n.position),Hu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hu),n.updateMatrixWorld(),s.makeTranslation(-ia.x,-ia.y,-ia.z),am.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(am,n.coordinateSystem,n.reversedDepth)}},Ha=class extends mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends ka{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ar=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vu=new WeakMap,Va=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Vu.has(o)===!0)s&&s(Vu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Vu.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Tf="\\[\\]\\.:\\/",bv=new RegExp("["+Tf+"]","g"),Af="[^"+Tf+"]",wv="[^"+Tf.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",Af),Ev=/(WCOD+)?/.source.replace("WCOD",wv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),Rv=new RegExp("^"+Sv+Ev+Tv+Av+"$"),Cv=["material","materials","bones","map"],sf=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(e){let t=Rv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=sf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bw=new Float32Array(1);function Rf(i,e,t,n){let s=Iv(n);switch(t){case pf:return i*e;case Nc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case gf:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case mf:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case zc:return i*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:case Hc:return Math.max(i,16)*Math.max(e,8)/4;case Oc:case kc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iv(i){switch(i){case Kn:case hf:return{byteLength:1,components:1};case vo:case uf:case jn:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Rs:case Pc:case Sn:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lv(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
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
#endif`,Uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv=`#ifdef USE_BATCHING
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
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Yv=`#ifdef USE_BUMPMAP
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Py=`struct PhysicalMaterial {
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,K_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Dv,alphahash_pars_fragment:Nv,alphamap_fragment:Uv,alphamap_pars_fragment:Fv,alphatest_fragment:zv,alphatest_pars_fragment:Ov,aomap_fragment:Bv,aomap_pars_fragment:kv,batching_pars_vertex:Hv,batching_vertex:Vv,begin_vertex:Gv,beginnormal_vertex:Wv,bsdfs:Xv,iridescence_fragment:qv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:jv,color_fragment:Jv,color_pars_fragment:Qv,color_pars_vertex:ey,color_vertex:ty,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ey,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:vy,fog_pars_fragment:yy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:My,lights_lambert_fragment:by,lights_lambert_pars_fragment:wy,lights_pars_begin:Sy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ay,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Py,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Ny,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Oy,map_fragment:By,map_pars_fragment:ky,map_particle_fragment:Hy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:$y,morphtarget_vertex:Zy,normal_fragment_begin:Ky,normal_fragment_maps:jy,normal_pars_fragment:Jy,normal_pars_vertex:Qy,normal_vertex:e_,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:a_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:x_,skinbase_vertex:v_,skinning_pars_vertex:y_,skinning_vertex:__,skinnormal_vertex:M_,specularmap_fragment:b_,specularmap_pars_fragment:w_,tonemapping_fragment:S_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:I_,worldpos_vertex:P_,background_vert:L_,background_frag:D_,backgroundCube_vert:N_,backgroundCube_frag:U_,cube_vert:F_,cube_frag:z_,depth_vert:O_,depth_frag:B_,distanceRGBA_vert:k_,distanceRGBA_frag:H_,equirect_vert:V_,equirect_frag:G_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:$_,meshlambert_frag:Z_,meshmatcap_vert:K_,meshmatcap_frag:j_,meshnormal_vert:J_,meshnormal_frag:Q_,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:u1},De={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Bi={basic:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:En([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:En([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:En([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:En([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:En([De.points,De.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:En([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:En([De.common,De.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:En([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:En([De.sprite,De.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:En([De.common,De.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:En([De.lights,De.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Bi.physical={uniforms:En([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var fh={r:0,b:0,g:0},pr=new Un,f1=new Ye;function d1(i,e,t,n,s,r,o){let a=new We(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,E=p(M);E===null?m(a,l):E&&E.isColor&&(m(E,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let E=p(v);E&&(E.isCubeTexture||E.mapping===Wa)?(h===void 0&&(h=new gt(new Mt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:dr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(pr)),h.material.toneMapped=pt.getTransfer(E.colorSpace)!==St,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new gt(new Qt(2,2),new gn({name:"BackgroundMaterial",uniforms:dr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pt.getTransfer(E.colorSpace)!==St,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(fh,Sf(i)),n.buffers.color.setClear(fh.r,fh.g,fh.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g,dispose:w}}function p1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,P,N,B,O){let j=!1,Y=u(B,N,P);r!==Y&&(r=Y,c(r.object)),j=d(y,B,N,O),j&&p(y,B,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,P,N,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,N){let B=N.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let j=O[P.id];j===void 0&&(j={},O[P.id]=j);let Y=j[B];return Y===void 0&&(Y=f(l()),j[B]=Y),Y}function f(y){let P=[],N=[],B=[];for(let O=0;O<t;O++)P[O]=0,N[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,P,N,B){let O=r.attributes,j=P.attributes,Y=0,ce=N.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let Se=O[Q],Ie=j[Q];if(Ie===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Ie=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Ie=y.instanceColor)),Se===void 0||Se.attribute!==Ie||Ie&&Se.data!==Ie.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function p(y,P,N,B){let O={},j=P.attributes,Y=0,ce=N.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let Se=j[Q];Se===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor));let Ie={};Ie.attribute=Se,Se&&Se.data&&(Ie.data=Se.data),O[Q]=Ie,Y++}r.attributes=O,r.attributesNum=Y,r.index=B}function x(){let y=r.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function g(y){m(y,0)}function m(y,P){let N=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;N[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),O[y]!==P&&(i.vertexAttribDivisor(y,P),O[y]=P)}function w(){let y=r.newAttributes,P=r.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==y[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(y,P,N,B,O,j,Y){Y===!0?i.vertexAttribIPointer(y,P,N,O,j):i.vertexAttribPointer(y,P,N,B,O,j)}function v(y,P,N,B){x();let O=B.attributes,j=N.getAttributes(),Y=P.defaultAttributeValues;for(let ce in j){let Q=j[ce];if(Q.location>=0){let Me=O[ce];if(Me===void 0&&(ce==="instanceMatrix"&&y.instanceMatrix&&(Me=y.instanceMatrix),ce==="instanceColor"&&y.instanceColor&&(Me=y.instanceColor)),Me!==void 0){let Se=Me.normalized,Ie=Me.itemSize,Xe=e.get(Me);if(Xe===void 0)continue;let me=Xe.buffer,Oe=Xe.type,He=Xe.bytesPerElement,re=Oe===i.INT||Oe===i.UNSIGNED_INT||Me.gpuType===Pc;if(Me.isInterleavedBufferAttribute){let fe=Me.data,Ae=fe.stride,Be=Me.offset;if(fe.isInstancedInterleavedBuffer){for(let k=0;k<Q.locationSize;k++)m(Q.location+k,fe.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let k=0;k<Q.locationSize;k++)g(Q.location+k);i.bindBuffer(i.ARRAY_BUFFER,me);for(let k=0;k<Q.locationSize;k++)M(Q.location+k,Ie/Q.locationSize,Oe,Se,Ae*He,(Be+Ie/Q.locationSize*k)*He,re)}else{if(Me.isInstancedBufferAttribute){for(let fe=0;fe<Q.locationSize;fe++)m(Q.location+fe,Me.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let fe=0;fe<Q.locationSize;fe++)g(Q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,me);for(let fe=0;fe<Q.locationSize;fe++)M(Q.location+fe,Ie/Q.locationSize,Oe,Se,Ie*He,Ie/Q.locationSize*fe*He,re)}}else if(Y!==void 0){let Se=Y[ce];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(Q.location,Se);break;case 3:i.vertexAttrib3fv(Q.location,Se);break;case 4:i.vertexAttrib4fv(Q.location,Se);break;default:i.vertexAttrib1fv(Q.location,Se)}}}}w()}function E(){S();for(let y in n){let P=n[y];for(let N in P){let B=P[N];for(let O in B)h(B[O].object),delete B[O];delete P[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let N in P){let B=P[N];for(let O in B)h(B[O].object),delete B[O];delete P[N]}delete n[y.id]}function A(y){for(let P in n){let N=n[P];if(N[y.id]===void 0)continue;let B=N[y.id];for(let O in B)h(B[O].object),delete B[O];delete N[y.id]}}function S(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function m1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!S)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function x1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,M=w*4,v=m.clippingState||null;l.value=v,v=h(p,f,M,d);for(let E=0;E!==M;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function v1(i){let e=new WeakMap;function t(o,a){return a===go?o.mapping=cr:a===Cc&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===Cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wo=4,rg=[.125,.215,.35,.446,.526,.582],xr=20,Cf=new us,og=new We,If=null,Pf=0,Lf=0,Df=!1,gr=(1+Math.sqrt(5))/2,bo=1/gr,ag=[new L(-gr,bo,0),new L(gr,bo,0),new L(-bo,0,gr),new L(bo,0,gr),new L(0,gr,-bo),new L(0,gr,bo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],y1=new L,Eo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=y1}=r;If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Pf,Lf),this._renderer.xr.enabled=Df,e.scissorTest=!1,dh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:jn,format:Ln,colorSpace:rn,depthBuffer:!1},s=lg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_1(r)),this._blurMaterial=M1(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Cf)}_sceneToCubeUV(e,t,n,s,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(og),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Nt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new gt(new Mt,x),m=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,m=!0):(x.color.copy(og),m=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;dh(s,v*E,M>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===cr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;dh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Cf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ag[(s-r-1)%ag.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):xr;g>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);let m=[],w=0;for(let A=0;A<xr;++A){let S=A/x,_=Math.exp(-S*S/2);m.push(_),A===0?w+=_:A<g&&(w+=2*_)}for(let A=0;A<m.length;A++)m[A]=m[A]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let v=this._sizeLods[s],E=3*v*(s>M-wo?s-M+wo:0),T=4*(this._cubeSize-v);dh(t,E,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Cf)}};function _1(i){let e=[],t=[],n=[],s=i,r=i-wo+1+rg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-wo?l=rg[o-i+wo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,w=new Float32Array(x*p*d),M=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,S=T>2?0:-1,_=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];w.set(_,x*p*T),M.set(f,g*p*T);let y=[T,T,T,T,T,T];v.set(y,m*p*T)}let E=new mt;E.setAttribute("position",new Et(w,x)),E.setAttribute("uv",new Et(M,g)),E.setAttribute("faceIndex",new Et(v,m)),e.push(E),s>wo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lg(i,e,t){let n=new li(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M1(i,e,t){let n=new Float32Array(xr),s=new L(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function cg(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function hg(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Gf(){return`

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
	`}function b1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===go||l===Cc,h=l===cr||l===hr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Eo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Eo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function w1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let M=0,v=w.length;M<v;M+=3){let E=w[M+0],T=w[M+1],A=w[M+2];f.push(E,T,T,A,A,E)}}else if(p!==void 0){let w=p.array;x=p.version;for(let M=0,v=w.length/3-1;M<v;M+=3){let E=M+0,T=M+1,A=M+2;f.push(E,T,T,A,A,E)}}else return;let g=new(wf(f)?pa:da)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function E1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let w=0;w<p;w++)m+=d[w]*x[w];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function T1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*u),A=new ua(T,v,E,u);A.type=Sn,A.needsUpdate=!0;let S=M*4;for(let y=0;y<u;y++){let P=g[y],N=m[y],B=w[y],O=v*E*4*y;for(let j=0;j<P.count;j++){let Y=j*S;d===!0&&(s.fromBufferAttribute(P,j),T[O+Y+0]=s.x,T[O+Y+1]=s.y,T[O+Y+2]=s.z,T[O+Y+3]=0),p===!0&&(s.fromBufferAttribute(N,j),T[O+Y+4]=s.x,T[O+Y+5]=s.y,T[O+Y+6]=s.z,T[O+Y+7]=0),x===!0&&(s.fromBufferAttribute(B,j),T[O+Y+8]=s.x,T[O+Y+9]=s.y,T[O+Y+10]=s.z,T[O+Y+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ge(v,E)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Cg=new on,ug=new tr(1,1),Ig=new ua,Pg=new Ql,Lg=new ga,fg=[],dg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fg[s];if(r===void 0&&(r=new Float32Array(s),fg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gh(i,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;gg.set(n),i.uniformMatrix2fv(this.addr,!1,gg),ln(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;mg.set(n),i.uniformMatrix3fv(this.addr,!1,mg),ln(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;pg.set(n),i.uniformMatrix4fv(this.addr,!1,pg),ln(t,n)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ug.compareFunction=yf,r=ug):r=Cg,t.setTexture2D(e||r,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pg,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lg,s)}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ig,s)}function $1(i){switch(i){case 5126:return C1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return z1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function K1(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function J1(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function Q1(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eM(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tM(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nM(i,e){i.uniform1iv(this.addr,e)}function iM(i,e){i.uniform2iv(this.addr,e)}function sM(i,e){i.uniform3iv(this.addr,e)}function rM(i,e){i.uniform4iv(this.addr,e)}function oM(i,e){i.uniform1uiv(this.addr,e)}function aM(i,e){i.uniform2uiv(this.addr,e)}function lM(i,e){i.uniform3uiv(this.addr,e)}function cM(i,e){i.uniform4uiv(this.addr,e)}function hM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cg,r[o])}function uM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pg,r[o])}function fM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lg,r[o])}function dM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ig,r[o])}function pM(i){switch(i){case 5126:return Z1;case 35664:return K1;case 35665:return j1;case 35666:return J1;case 35674:return Q1;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var Uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function xg(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){let n=i.name,s=n.length;for(Nf.lastIndex=0;;){let r=Nf.exec(n),o=Nf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xg(t,c===void 0?new Uf(a,i,e):new Ff(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zf(a),xg(t,u)),t=u}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gM=37297,xM=0;function vM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yg=new tt;function yM(i){pt._getMatrix(yg,pt.workingColorSpace,i);let e=`mat3( ${yg.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _g(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vM(i.getShaderSource(e),a)}else return r}function _M(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function MM(i,e){let t;switch(e){case Cm:t="Linear";break;case Im:t="Reinhard";break;case Pm:t="Cineon";break;case Lm:t="ACESFilmic";break;case Nm:t="AgX";break;case Um:t="Neutral";break;case Dm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new L;function bM(){pt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function SM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function EM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function Mg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(i){return i.replace(TM,RM)}var AM=new Map;function RM(i,e){let t=nt[e];if(t===void 0){let n=AM.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Of(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(i){return i.replace(CM,IM)}function IM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function PM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ga?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function LM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case hr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(e="ENVMAP_MODE_REFRACTION"),e}function NM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lf:e="ENVMAP_BLENDING_MULTIPLY";break;case Am:e="ENVMAP_BLENDING_MIX";break;case Rm:e="ENVMAP_BLENDING_ADD";break}return e}function UM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function FM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=PM(t),c=LM(t),h=DM(t),u=NM(t),f=UM(t),d=wM(t),p=SM(r),x=s.createProgram(),g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(g=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?nt.tonemapping_pars_fragment:"",t.toneMapping!==bi?MM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),bM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Of(o),o=Mg(o,t),o=bg(o,t),a=Of(a),a=Mg(a,t),a=bg(a,t),o=wg(o),a=wg(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=w+g+o,v=w+m+a,E=vg(s,s.VERTEX_SHADER,M),T=vg(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(T)||"",j=N.trim(),Y=B.trim(),ce=O.trim(),Q=!0,Me=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,T);else{let Se=_g(s,E,"vertex"),Ie=_g(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+Se+`
`+Ie)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Y===""||ce==="")&&(Me=!1);Me&&(P.diagnostics={runnable:Q,programLog:j,vertexShader:{log:Y,prefix:g},fragmentShader:{log:ce,prefix:m}})}s.deleteShader(E),s.deleteShader(T),S=new So(s,x),_=EM(s,x)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,gM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var zM=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kf(e),t.set(e,n)),n}},kf=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function OM(i,e,t,n,s,r,o){let a=new fa,l=new Bf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,P,N,B){let O=N.fog,j=B.geometry,Y=_.isMeshStandardMaterial?N.environment:null,ce=(_.isMeshStandardMaterial?t:e).get(_.envMap||Y),Q=ce&&ce.mapping===Wa?ce.image.height:null,Me=p[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ie=Se!==void 0?Se.length:0,Xe=0;j.morphAttributes.position!==void 0&&(Xe=1),j.morphAttributes.normal!==void 0&&(Xe=2),j.morphAttributes.color!==void 0&&(Xe=3);let me,Oe,He,re;if(Me){let bt=Bi[Me];me=bt.vertexShader,Oe=bt.fragmentShader}else me=_.vertexShader,Oe=_.fragmentShader,l.update(_),He=l.getVertexShaderID(_),re=l.getFragmentShaderID(_);let fe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Be=B.isInstancedMesh===!0,k=B.isBatchedMesh===!0,te=!!_.map,de=!!_.matcap,I=!!ce,X=!!_.aoMap,V=!!_.lightMap,D=!!_.bumpMap,F=!!_.normalMap,J=!!_.displacementMap,G=!!_.emissiveMap,W=!!_.metalnessMap,oe=!!_.roughnessMap,he=_.anisotropy>0,C=_.clearcoat>0,b=_.dispersion>0,z=_.iridescence>0,Z=_.sheen>0,ue=_.transmission>0,ie=he&&!!_.anisotropyMap,Fe=C&&!!_.clearcoatMap,be=C&&!!_.clearcoatNormalMap,le=C&&!!_.clearcoatRoughnessMap,xe=z&&!!_.iridescenceMap,ae=z&&!!_.iridescenceThicknessMap,we=Z&&!!_.sheenColorMap,ve=Z&&!!_.sheenRoughnessMap,Le=!!_.specularMap,Re=!!_.specularColorMap,$e=!!_.specularIntensityMap,U=ue&&!!_.transmissionMap,ye=ue&&!!_.thicknessMap,Ce=!!_.gradientMap,ze=!!_.alphaMap,_e=_.alphaTest>0,pe=!!_.alphaHash,qe=!!_.extensions,st=bi;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(st=i.toneMapping);let Dt={shaderID:Me,shaderType:_.type,shaderName:_.name,vertexShader:me,fragmentShader:Oe,defines:_.defines,customVertexShaderID:He,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:k,batchingColor:k&&B._colorsTexture!==null,instancing:Be,instancingColor:Be&&B.instanceColor!==null,instancingMorph:Be&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:rn,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:de,envMap:I,envMapMode:I&&ce.mapping,envMapCubeUVHeight:Q,aoMap:X,lightMap:V,bumpMap:D,normalMap:F,displacementMap:f&&J,emissiveMap:G,normalMapObjectSpace:F&&_.normalMapType===km,normalMapTangentSpace:F&&_.normalMapType===vf,metalnessMap:W,roughnessMap:oe,anisotropy:he,anisotropyMap:ie,clearcoat:C,clearcoatMap:Fe,clearcoatNormalMap:be,clearcoatRoughnessMap:le,dispersion:b,iridescence:z,iridescenceMap:xe,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:we,sheenRoughnessMap:ve,specularMap:Le,specularColorMap:Re,specularIntensityMap:$e,transmission:ue,transmissionMap:U,thicknessMap:ye,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:ze,alphaTest:_e,alphaHash:pe,combine:_.combine,mapUv:te&&x(_.map.channel),aoMapUv:X&&x(_.aoMap.channel),lightMapUv:V&&x(_.lightMap.channel),bumpMapUv:D&&x(_.bumpMap.channel),normalMapUv:F&&x(_.normalMap.channel),displacementMapUv:J&&x(_.displacementMap.channel),emissiveMapUv:G&&x(_.emissiveMap.channel),metalnessMapUv:W&&x(_.metalnessMap.channel),roughnessMapUv:oe&&x(_.roughnessMap.channel),anisotropyMapUv:ie&&x(_.anisotropyMap.channel),clearcoatMapUv:Fe&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(_.sheenRoughnessMap.channel),specularMapUv:Le&&x(_.specularMap.channel),specularColorMapUv:Re&&x(_.specularColorMap.channel),specularIntensityMapUv:$e&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:ye&&x(_.thicknessMap.channel),alphaMapUv:ze&&x(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(F||he),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(te||ze),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:G&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||k)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function m(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(w(y,_),M(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=p[_.type],P;if(y){let N=Bi[y];P=jm.clone(N.uniforms)}else P=_.uniforms;return P}function E(_,y){let P;for(let N=0,B=h.length;N<B;N++){let O=h[N];if(O.cacheKey===y){P=O,++P.usedTimes;break}}return P===void 0&&(P=new FM(i,y,_,r),h.push(P)),P}function T(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:S}}function BM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||kM),n.length>1&&n.sort(f||Eg),s.length>1&&s.sort(f||Eg)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function HM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tg,i.set(n,[o])):s>=r.length?(o=new Tg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new We};break;case"SpotLight":t={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function GM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var WM=0;function XM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qM(i){let e=new VM,t=GM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ye,o=new Ye;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,w=0,M=0,v=0,E=0,T=0,A=0;c.sort(XM);for(let _=0,y=c.length;_<y;_++){let P=c[_],N=P.color,B=P.intensity,O=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],B);A++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ce=P.shadow,Q=t.get(P);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=P.shadow.matrix,w++}n.directional[d]=Y,d++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(N).multiplyScalar(B),Y.distance=O,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;let ce=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,ce.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=ce.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=j,v++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(N).multiplyScalar(B),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=Y,g++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ce=P.shadow,Q=t.get(P);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,Q.shadowCameraNear=ce.camera.near,Q.shadowCameraFar=ce.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(B),Y.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[m]=Y,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==w||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==E||S.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,S.directionalLength=d,S.pointLength=p,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=w,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=E,S.numLightProbes=A,n.version=WM++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let M=c[m];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Ag(i){let e=new qM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function YM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ag(i),e.set(s,[a])):r>=o.length?(a=new Ag(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`;function KM(i,e,t){let n=new co,s=new ge,r=new ge,o=new lt,a=new uc({depthPacking:Bm}),l=new fc,c={},h=t.maxTextureSize,u={[xi]:xn,[xn]:xi,[en]:en},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:$M,fragmentShader:ZM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let m=this.type;this.render=function(T,A,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==Oi&&this.type===Oi,O=m===Oi&&this.type!==Oi;for(let j=0,Y=T.length;j<Y;j++){let ce=T[j],Q=ce.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Me=Q.getFrameExtents();if(s.multiply(Me),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Me.x),s.x=r.x*Me.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Me.y),s.y=r.y*Me.y,Q.mapSize.y=r.y)),Q.map===null||B===!0||O===!0){let Ie=this.type!==Oi?{minFilter:jt,magFilter:jt}:{};Q.map!==null&&Q.map.dispose(),Q.map=new li(s.x,s.y,Ie),Q.map.texture.name=ce.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Se=Q.getViewportCount();for(let Ie=0;Ie<Se;Ie++){let Xe=Q.getViewport(Ie);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),N.viewport(o),Q.updateMatrices(ce,Ie),n=Q.getFrustum(),v(A,S,Q.camera,ce,this.type)}Q.isPointLightShadow!==!0&&this.type===Oi&&w(Q,S),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(_,y,P)};function w(T,A){let S=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,S,d,x,null)}function M(T,A,S,_){let y=null,P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=S.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=y.uuid,B=A.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let j=O[B];j===void 0&&(j=y.clone(),O[B]=j,A.addEventListener("dispose",E)),y=j}if(y.visible=A.visible,y.wireframe=A.wireframe,_===Oi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=S}return y}function v(T,A,S,_,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let B=e.update(T),O=T.material;if(Array.isArray(O)){let j=B.groups;for(let Y=0,ce=j.length;Y<ce;Y++){let Q=j[Y],Me=O[Q.materialIndex];if(Me&&Me.visible){let Se=M(T,Me,_,y);T.onBeforeShadow(i,T,A,S,B,Se,Q),i.renderBufferDirect(S,null,B,Se,T,Q),T.onAfterShadow(i,T,A,S,B,Se,Q)}}}else if(O.visible){let j=M(T,O,_,y);T.onBeforeShadow(i,T,A,S,B,j,null),i.renderBufferDirect(S,null,B,j,T,null),T.onAfterShadow(i,T,A,S,B,j,null)}}let N=T.children;for(let B=0,O=N.length;B<O;B++)v(N[B],A,S,_,y)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let _=c[S],y=T.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var jM={[bc]:wc,[Sc]:Ac,[Ec]:Rc,[$s]:Tc,[wc]:bc,[Ac]:Sc,[Rc]:Ec,[Tc]:$s};function JM(i,e){function t(){let U=!1,ye=new lt,Ce=null,ze=new lt(0,0,0,0);return{setMask:function(_e){Ce!==_e&&!U&&(i.colorMask(_e,_e,_e,_e),Ce=_e)},setLocked:function(_e){U=_e},setClear:function(_e,pe,qe,st,Dt){Dt===!0&&(_e*=st,pe*=st,qe*=st),ye.set(_e,pe,qe,st),ze.equals(ye)===!1&&(i.clearColor(_e,pe,qe,st),ze.copy(ye))},reset:function(){U=!1,Ce=null,ze.set(-1,0,0,0)}}}function n(){let U=!1,ye=!1,Ce=null,ze=null,_e=null;return{setReversed:function(pe){if(ye!==pe){let qe=e.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ye=pe;let st=_e;_e=null,this.setClear(st)}},getReversed:function(){return ye},setTest:function(pe){pe?fe(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(pe){Ce!==pe&&!U&&(i.depthMask(pe),Ce=pe)},setFunc:function(pe){if(ye&&(pe=jM[pe]),ze!==pe){switch(pe){case bc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=pe}},setLocked:function(pe){U=pe},setClear:function(pe){_e!==pe&&(ye&&(pe=1-pe),i.clearDepth(pe),_e=pe)},reset:function(){U=!1,Ce=null,ze=null,_e=null,ye=!1}}}function s(){let U=!1,ye=null,Ce=null,ze=null,_e=null,pe=null,qe=null,st=null,Dt=null;return{setTest:function(bt){U||(bt?fe(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(bt){ye!==bt&&!U&&(i.stencilMask(bt),ye=bt)},setFunc:function(bt,ji,Ci){(Ce!==bt||ze!==ji||_e!==Ci)&&(i.stencilFunc(bt,ji,Ci),Ce=bt,ze=ji,_e=Ci)},setOp:function(bt,ji,Ci){(pe!==bt||qe!==ji||st!==Ci)&&(i.stencilOp(bt,ji,Ci),pe=bt,qe=ji,st=Ci)},setLocked:function(bt){U=bt},setClear:function(bt){Dt!==bt&&(i.clearStencil(bt),Dt=bt)},reset:function(){U=!1,ye=null,Ce=null,ze=null,_e=null,pe=null,qe=null,st=null,Dt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,w=null,M=null,v=null,E=null,T=null,A=new We(0,0,0),S=0,_=!1,y=null,P=null,N=null,B=null,O=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ce>=2);let Me=null,Se={},Ie=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),me=new lt().fromArray(Ie),Oe=new lt().fromArray(Xe);function He(U,ye,Ce,ze){let _e=new Uint8Array(4),pe=i.createTexture();i.bindTexture(U,pe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Ce;qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ye+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return pe}let re={};re[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc($s),D(!1),F(rf),fe(i.CULL_FACE),X(ds);function fe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ae(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Be(U,ye){return u[U]!==ye?(i.bindFramebuffer(U,ye),u[U]=ye,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function k(U,ye){let Ce=d,ze=!1;if(U){Ce=f.get(ye),Ce===void 0&&(Ce=[],f.set(ye,Ce));let _e=U.textures;if(Ce.length!==_e.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,qe=_e.length;pe<qe;pe++)Ce[pe]=i.COLOR_ATTACHMENT0+pe;Ce.length=_e.length,ze=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Ce)}function te(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let de={[Ts]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[fm]:i.FUNC_REVERSE_SUBTRACT};de[dm]=i.MIN,de[pm]=i.MAX;let I={[mm]:i.ZERO,[Mc]:i.ONE,[gm]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[bm]:i.SRC_ALPHA_SATURATE,[_m]:i.DST_COLOR,[vm]:i.DST_ALPHA,[xm]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[Mm]:i.ONE_MINUS_DST_COLOR,[ym]:i.ONE_MINUS_DST_ALPHA,[wm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[Em]:i.CONSTANT_ALPHA,[Tm]:i.ONE_MINUS_CONSTANT_ALPHA};function X(U,ye,Ce,ze,_e,pe,qe,st,Dt,bt){if(U===ds){x===!0&&(Ae(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),U!==_c){if(U!==g||bt!==_){if((m!==Ts||v!==Ts)&&(i.blendEquation(i.FUNC_ADD),m=Ts,v=Ts),bt)switch(U){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case of:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,M=null,E=null,T=null,A.set(0,0,0),S=0,g=U,_=bt}return}_e=_e||ye,pe=pe||Ce,qe=qe||ze,(ye!==m||_e!==v)&&(i.blendEquationSeparate(de[ye],de[_e]),m=ye,v=_e),(Ce!==w||ze!==M||pe!==E||qe!==T)&&(i.blendFuncSeparate(I[Ce],I[ze],I[pe],I[qe]),w=Ce,M=ze,E=pe,T=qe),(st.equals(A)===!1||Dt!==S)&&(i.blendColor(st.r,st.g,st.b,Dt),A.copy(st),S=Dt),g=U,_=!1}function V(U,ye){U.side===en?Ae(i.CULL_FACE):fe(i.CULL_FACE);let Ce=U.side===xn;ye&&(Ce=!Ce),D(Ce),U.blending===Ys&&U.transparent===!1?X(ds):X(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ze=U.stencilWrite;a.setTest(ze),ze&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),G(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function F(U){U!==lm?(fe(i.CULL_FACE),U!==P&&(U===rf?i.cullFace(i.BACK):U===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),P=U}function J(U){U!==N&&(Y&&i.lineWidth(U),N=U)}function G(U,ye,Ce){U?(fe(i.POLYGON_OFFSET_FILL),(B!==ye||O!==Ce)&&(i.polygonOffset(ye,Ce),B=ye,O=Ce)):Ae(i.POLYGON_OFFSET_FILL)}function W(U){U?fe(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function oe(U){U===void 0&&(U=i.TEXTURE0+j-1),Me!==U&&(i.activeTexture(U),Me=U)}function he(U,ye,Ce){Ce===void 0&&(Me===null?Ce=i.TEXTURE0+j-1:Ce=Me);let ze=Se[Ce];ze===void 0&&(ze={type:void 0,texture:void 0},Se[Ce]=ze),(ze.type!==U||ze.texture!==ye)&&(Me!==Ce&&(i.activeTexture(Ce),Me=Ce),i.bindTexture(U,ye||re[U]),ze.type=U,ze.texture=ye)}function C(){let U=Se[Me];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(U){me.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),me.copy(U))}function ve(U){Oe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Oe.copy(U))}function Le(U,ye){let Ce=c.get(ye);Ce===void 0&&(Ce=new WeakMap,c.set(ye,Ce));let ze=Ce.get(U);ze===void 0&&(ze=i.getUniformBlockIndex(ye,U.name),Ce.set(U,ze))}function Re(U,ye){let ze=c.get(ye).get(U);l.get(ye)!==ze&&(i.uniformBlockBinding(ye,ze,U.__bindingPointIndex),l.set(ye,ze))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Me=null,Se={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,w=null,M=null,v=null,E=null,T=null,A=new We(0,0,0),S=0,_=!1,y=null,P=null,N=null,B=null,O=null,me.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Ae,bindFramebuffer:Be,drawBuffers:k,useProgram:te,setBlending:X,setMaterial:V,setFlipSided:D,setCullFace:F,setLineWidth:J,setPolygonOffset:G,setScissorTest:W,activeTexture:oe,bindTexture:he,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:xe,texImage3D:ae,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:be,texStorage3D:le,texSubImage2D:Z,texSubImage3D:ue,compressedTexSubImage2D:ie,compressedTexSubImage3D:Fe,scissor:we,viewport:ve,reset:$e}}function QM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return d?new OffscreenCanvas(C,b):io("canvas")}function x(C,b,z){let Z=1,ue=he(C);if((ue.width>z||ue.height>z)&&(Z=z/Math.max(ue.width,ue.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(Z*ue.width),Fe=Math.floor(Z*ue.height);u===void 0&&(u=p(ie,Fe));let be=b?p(ie,Fe):u;return be.width=ie,be.height=Fe,be.getContext("2d").drawImage(C,0,0,ie,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ie+"x"+Fe+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,z,Z,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=b;if(b===i.RED&&(z===i.FLOAT&&(ie=i.R32F),z===i.HALF_FLOAT&&(ie=i.R16F),z===i.UNSIGNED_BYTE&&(ie=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.R8UI),z===i.UNSIGNED_SHORT&&(ie=i.R16UI),z===i.UNSIGNED_INT&&(ie=i.R32UI),z===i.BYTE&&(ie=i.R8I),z===i.SHORT&&(ie=i.R16I),z===i.INT&&(ie=i.R32I)),b===i.RG&&(z===i.FLOAT&&(ie=i.RG32F),z===i.HALF_FLOAT&&(ie=i.RG16F),z===i.UNSIGNED_BYTE&&(ie=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),z===i.UNSIGNED_INT&&(ie=i.RG32UI),z===i.BYTE&&(ie=i.RG8I),z===i.SHORT&&(ie=i.RG16I),z===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),z===i.UNSIGNED_INT&&(ie=i.RGB32UI),z===i.BYTE&&(ie=i.RGB8I),z===i.SHORT&&(ie=i.RGB16I),z===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),z===i.BYTE&&(ie=i.RGBA8I),z===i.SHORT&&(ie=i.RGBA16I),z===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){let Fe=ue?ca:pt.getTransfer(Z);z===i.FLOAT&&(ie=i.RGBA32F),z===i.HALF_FLOAT&&(ie=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ie=Fe===St?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(C,b){let z;return C?b===null||b===Rs||b===yo?z=i.DEPTH24_STENCIL8:b===Sn?z=i.DEPTH32F_STENCIL8:b===vo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rs||b===yo?z=i.DEPTH_COMPONENT24:b===Sn?z=i.DEPTH_COMPONENT32F:b===vo&&(z=i.DEPTH_COMPONENT16),z}function E(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==Ot?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),S(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),y(b)}function S(C){let b=n.get(C);if(b.__webglInit===void 0)return;let z=C.source,Z=f.get(z);if(Z){let ue=Z[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&_(C),Object.keys(Z).length===0&&f.delete(z)}n.remove(C)}function _(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let z=C.source,Z=f.get(z);delete Z[b.__cacheKey],o.memory.textures--}function y(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ue=0;ue<b.__webglFramebuffer[Z].length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[Z][ue]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=C.textures;for(let Z=0,ue=z.length;Z<ue;Z++){let ie=n.get(z[Z]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(C)}let P=0;function N(){P=0}function B(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function O(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){let z=n.get(C);if(C.isVideoTexture&&W(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function Y(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){re(z,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function ce(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){re(z,C,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function Q(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){fe(z,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let Me={[ai]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Se={[jt]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Hm]:i.NEVER,[Ym]:i.ALWAYS,[Vm]:i.LESS,[yf]:i.LEQUAL,[Gm]:i.EQUAL,[qm]:i.GEQUAL,[Wm]:i.GREATER,[Xm]:i.NOTEQUAL};function Xe(C,b){if(b.type===Sn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ot||b.magFilter===xo||b.magFilter===ur||b.magFilter===wn||b.minFilter===Ot||b.minFilter===xo||b.minFilter===ur||b.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Me[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Me[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Me[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Se[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Se[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==ur&&b.minFilter!==wn||b.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function me(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let Z=b.source,ue=f.get(Z);ue===void 0&&(ue={},f.set(Z,ue));let ie=O(b);if(ie!==C.__cacheKey){ue[ie]===void 0&&(ue[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ue[ie].usedTimes++;let Fe=ue[C.__cacheKey];Fe!==void 0&&(ue[C.__cacheKey].usedTimes--,Fe.usedTimes===0&&_(b)),C.__cacheKey=ie,C.__webglTexture=ue[ie].texture}return z}function Oe(C,b,z){return Math.floor(Math.floor(C/z)/b)}function He(C,b,z,Z){let ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,Z,b.data);else{ie.sort((ae,we)=>ae.start-we.start);let Fe=0;for(let ae=1;ae<ie.length;ae++){let we=ie[Fe],ve=ie[ae],Le=we.start+we.count,Re=Oe(ve.start,b.width,4),$e=Oe(we.start,b.width,4);ve.start<=Le+1&&Re===$e&&Oe(ve.start+ve.count-1,b.width,4)===Re?we.count=Math.max(we.count,ve.start+ve.count-we.start):(++Fe,ie[Fe]=ve)}ie.length=Fe+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),le=i.getParameter(i.UNPACK_SKIP_PIXELS),xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ae=0,we=ie.length;ae<we;ae++){let ve=ie[ae],Le=Math.floor(ve.start/4),Re=Math.ceil(ve.count/4),$e=Le%b.width,U=Math.floor(Le/b.width),ye=Re,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,$e,U,ye,Ce,z,Z,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function re(C,b,z){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);let ue=me(C,b),ie=b.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+z);let Fe=n.get(ie);if(ie.version!==Fe.__version||ue===!0){t.activeTexture(i.TEXTURE0+z);let be=pt.getPrimaries(pt.workingColorSpace),le=b.colorSpace===ps?null:pt.getPrimaries(b.colorSpace),xe=b.colorSpace===ps||be===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ae=x(b.image,!1,s.maxTextureSize);ae=oe(b,ae);let we=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Le=M(b.internalFormat,we,ve,b.colorSpace,b.isVideoTexture);Xe(Z,b);let Re,$e=b.mipmaps,U=b.isVideoTexture!==!0,ye=Fe.__version===void 0||ue===!0,Ce=ie.dataReady,ze=E(b,ae);if(b.isDepthTexture)Le=v(b.format===_o,b.type),ye&&(U?t.texStorage2D(i.TEXTURE_2D,1,Le,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Le,ae.width,ae.height,0,we,ve,null));else if(b.isDataTexture)if($e.length>0){U&&ye&&t.texStorage2D(i.TEXTURE_2D,ze,Le,$e[0].width,$e[0].height);for(let _e=0,pe=$e.length;_e<pe;_e++)Re=$e[_e],U?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re.width,Re.height,we,ve,Re.data):t.texImage2D(i.TEXTURE_2D,_e,Le,Re.width,Re.height,0,we,ve,Re.data);b.generateMipmaps=!1}else U?(ye&&t.texStorage2D(i.TEXTURE_2D,ze,Le,ae.width,ae.height),Ce&&He(b,ae,we,ve)):t.texImage2D(i.TEXTURE_2D,0,Le,ae.width,ae.height,0,we,ve,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Le,$e[0].width,$e[0].height,ae.depth);for(let _e=0,pe=$e.length;_e<pe;_e++)if(Re=$e[_e],b.format!==Ln)if(we!==null)if(U){if(Ce)if(b.layerUpdates.size>0){let qe=Rf(Re.width,Re.height,b.format,b.type);for(let st of b.layerUpdates){let Dt=Re.data.subarray(st*qe/Re.data.BYTES_PER_ELEMENT,(st+1)*qe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,st,Re.width,Re.height,1,we,Dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Re.width,Re.height,ae.depth,we,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Le,Re.width,Re.height,ae.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Re.width,Re.height,ae.depth,we,ve,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Le,Re.width,Re.height,ae.depth,0,we,ve,Re.data)}else{U&&ye&&t.texStorage2D(i.TEXTURE_2D,ze,Le,$e[0].width,$e[0].height);for(let _e=0,pe=$e.length;_e<pe;_e++)Re=$e[_e],b.format!==Ln?we!==null?U?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Re.width,Re.height,we,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Le,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re.width,Re.height,we,ve,Re.data):t.texImage2D(i.TEXTURE_2D,_e,Le,Re.width,Re.height,0,we,ve,Re.data)}else if(b.isDataArrayTexture)if(U){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Le,ae.width,ae.height,ae.depth),Ce)if(b.layerUpdates.size>0){let _e=Rf(ae.width,ae.height,b.format,b.type);for(let pe of b.layerUpdates){let qe=ae.data.subarray(pe*_e/ae.data.BYTES_PER_ELEMENT,(pe+1)*_e/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,ae.width,ae.height,1,we,ve,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,ve,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,we,ve,ae.data);else if(b.isData3DTexture)U?(ye&&t.texStorage3D(i.TEXTURE_3D,ze,Le,ae.width,ae.height,ae.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,ve,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,we,ve,ae.data);else if(b.isFramebufferTexture){if(ye)if(U)t.texStorage2D(i.TEXTURE_2D,ze,Le,ae.width,ae.height);else{let _e=ae.width,pe=ae.height;for(let qe=0;qe<ze;qe++)t.texImage2D(i.TEXTURE_2D,qe,Le,_e,pe,0,we,ve,null),_e>>=1,pe>>=1}}else if($e.length>0){if(U&&ye){let _e=he($e[0]);t.texStorage2D(i.TEXTURE_2D,ze,Le,_e.width,_e.height)}for(let _e=0,pe=$e.length;_e<pe;_e++)Re=$e[_e],U?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,we,ve,Re):t.texImage2D(i.TEXTURE_2D,_e,Le,we,ve,Re);b.generateMipmaps=!1}else if(U){if(ye){let _e=he(ae);t.texStorage2D(i.TEXTURE_2D,ze,Le,_e.width,_e.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ve,ae)}else t.texImage2D(i.TEXTURE_2D,0,Le,we,ve,ae);g(b)&&m(Z),Fe.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function fe(C,b,z){if(b.image.length!==6)return;let Z=me(C,b),ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let ie=n.get(ue);if(ue.version!==ie.__version||Z===!0){t.activeTexture(i.TEXTURE0+z);let Fe=pt.getPrimaries(pt.workingColorSpace),be=b.colorSpace===ps?null:pt.getPrimaries(b.colorSpace),le=b.colorSpace===ps||Fe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,we=[];for(let pe=0;pe<6;pe++)!xe&&!ae?we[pe]=x(b.image[pe],!0,s.maxCubemapSize):we[pe]=ae?b.image[pe].image:b.image[pe],we[pe]=oe(b,we[pe]);let ve=we[0],Le=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),$e=M(b.internalFormat,Le,Re,b.colorSpace),U=b.isVideoTexture!==!0,ye=ie.__version===void 0||Z===!0,Ce=ue.dataReady,ze=E(b,ve);Xe(i.TEXTURE_CUBE_MAP,b);let _e;if(xe){U&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$e,ve.width,ve.height);for(let pe=0;pe<6;pe++){_e=we[pe].mipmaps;for(let qe=0;qe<_e.length;qe++){let st=_e[qe];b.format!==Ln?Le!==null?U?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,st.width,st.height,Le,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,$e,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,st.width,st.height,Le,Re,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,$e,st.width,st.height,0,Le,Re,st.data)}}}else{if(_e=b.mipmaps,U&&ye){_e.length>0&&ze++;let pe=he(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$e,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ae){U?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,we[pe].width,we[pe].height,Le,Re,we[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$e,we[pe].width,we[pe].height,0,Le,Re,we[pe].data);for(let qe=0;qe<_e.length;qe++){let Dt=_e[qe].image[pe].image;U?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,Dt.width,Dt.height,Le,Re,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,$e,Dt.width,Dt.height,0,Le,Re,Dt.data)}}else{U?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Le,Re,we[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$e,Le,Re,we[pe]);for(let qe=0;qe<_e.length;qe++){let st=_e[qe];U?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,Le,Re,st.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,$e,Le,Re,st.image[pe])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),ie.__version=ue.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ae(C,b,z,Z,ue,ie){let Fe=r.convert(z.format,z.colorSpace),be=r.convert(z.type),le=M(z.internalFormat,Fe,be,z.colorSpace),xe=n.get(b),ae=n.get(z);if(ae.__renderTarget=b,!xe.__hasExternalTextures){let we=Math.max(1,b.width>>ie),ve=Math.max(1,b.height>>ie);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ie,le,we,ve,b.depth,0,Fe,be,null):t.texImage2D(ue,ie,le,we,ve,0,Fe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ue,ae.__webglTexture,0,J(b)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ue,ae.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(C,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let Z=b.depthTexture,ue=Z&&Z.isDepthTexture?Z.type:null,ie=v(b.stencilBuffer,ue),Fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=J(b);G(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ie,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,C)}else{let Z=b.textures;for(let ue=0;ue<Z.length;ue++){let ie=Z[ue],Fe=r.convert(ie.format,ie.colorSpace),be=r.convert(ie.type),le=M(ie.internalFormat,Fe,be,ie.colorSpace),xe=J(b);z&&G(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,le,b.width,b.height):G(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);let ue=Z.__webglTexture,ie=J(b);if(b.depthTexture.format===no)G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(b.depthTexture.format===_o)G(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function te(C){let b=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",ue)};Z.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=Z}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?k(b.__webglFramebuffer[0],C):k(b.__webglFramebuffer,C)}else if(z){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),Be(b.__webglDepthbuffer[Z],C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Be(b.__webglDepthbuffer,C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,b,z){let Z=n.get(C);b!==void 0&&Ae(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&te(C)}function I(C){let b=C.texture,z=n.get(C),Z=n.get(b);C.addEventListener("dispose",A);let ue=C.textures,ie=C.isWebGLCubeRenderTarget===!0,Fe=ue.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),ie){z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[be]=[];for(let le=0;le<b.mipmaps.length;le++)z.__webglFramebuffer[be][le]=i.createFramebuffer()}else z.__webglFramebuffer[be]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)z.__webglFramebuffer[be]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let be=0,le=ue.length;be<le;be++){let xe=n.get(ue[be]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&G(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){let le=ue[be];z.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[be]);let xe=r.convert(le.format,le.colorSpace),ae=r.convert(le.type),we=M(le.internalFormat,xe,ae,le.colorSpace,C.isXRRenderTarget===!0),ve=J(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,we,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,z.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)Ae(z.__webglFramebuffer[be][le],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,le);else Ae(z.__webglFramebuffer[be],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let be=0,le=ue.length;be<le;be++){let xe=ue[be],ae=n.get(xe),we=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ae.__webglTexture),Xe(we,xe),Ae(z.__webglFramebuffer,C,xe,i.COLOR_ATTACHMENT0+be,we,0),g(xe)&&m(we)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Z.__webglTexture),Xe(be,b),b.mipmaps&&b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)Ae(z.__webglFramebuffer[le],C,b,i.COLOR_ATTACHMENT0,be,le);else Ae(z.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,be,0);g(b)&&m(be),t.unbindTexture()}C.depthBuffer&&te(C)}function X(C){let b=C.textures;for(let z=0,Z=b.length;z<Z;z++){let ue=b[z];if(g(ue)){let ie=w(C),Fe=n.get(ue).__webglTexture;t.bindTexture(ie,Fe),m(ie),t.unbindTexture()}}}let V=[],D=[];function F(C){if(C.samples>0){if(G(C)===!1){let b=C.textures,z=C.width,Z=C.height,ue=i.COLOR_BUFFER_BIT,ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(C),be=b.length>1;if(be)for(let xe=0;xe<b.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let le=C.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[xe]);let ae=n.get(b[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,ue,i.NEAREST),l===!0&&(V.length=0,D.length=0,V.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(V.push(ie),D.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let xe=0;xe<b.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[xe]);let ae=n.get(b[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function J(C){return Math.min(s.maxSamples,C.samples)}function G(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function oe(C,b){let z=C.colorSpace,Z=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==rn&&z!==ps&&(pt.getTransfer(z)===St?(Z!==Ln||ue!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=Q,this.rebindTextures=de,this.setupRenderTarget=I,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=G}function eb(i,e){function t(n,s=ps){let r,o=pt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hf)return i.BYTE;if(n===uf)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Rs)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===pf)return i.ALPHA;if(n===mf)return i.RGB;if(n===Ln)return i.RGBA;if(n===no)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===gf)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===kc||n===Hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Kc||n===jc||n===Jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===hh||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:tb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends as{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Hf,m={},w=t.getContextAttributes(),M=null,v=null,E=[],T=[],A=new ge,S=null,_=new Yt;_.viewport=new lt;let y=new Yt;y.viewport=new lt;let P=[_,y],N=new yc,B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let fe=E[re];return fe===void 0&&(fe=new oo,E[re]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(re){let fe=E[re];return fe===void 0&&(fe=new oo,E[re]=fe),fe.getGripSpace()},this.getHand=function(re){let fe=E[re];return fe===void 0&&(fe=new oo,E[re]=fe),fe.getHandSpace()};function j(re){let fe=T.indexOf(re.inputSource);if(fe===-1)return;let Ae=E[fe];Ae!==void 0&&(Ae.update(re.inputSource,re.frame,c||o),Ae.dispatchEvent({type:re.type,data:re.inputSource}))}function Y(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ce);for(let re=0;re<E.length;re++){let fe=T[re];fe!==null&&(T[re]=null,E[re].disconnect(fe))}B=null,O=null,g.reset();for(let re in m)delete m[re];e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ce),w.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Be=null,k=null;w.depth&&(k=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=w.stencil?_o:no,Be=w.stencil?yo:Rs);let te={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new li(f.textureWidth,f.textureHeight,{format:Ln,type:Kn,depthTexture:new tr(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new li(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(re){for(let fe=0;fe<re.removed.length;fe++){let Ae=re.removed[fe],Be=T.indexOf(Ae);Be>=0&&(T[Be]=null,E[Be].disconnect(Ae))}for(let fe=0;fe<re.added.length;fe++){let Ae=re.added[fe],Be=T.indexOf(Ae);if(Be===-1){for(let te=0;te<E.length;te++)if(te>=T.length){T.push(Ae),Be=te;break}else if(T[te]===null){T[te]=Ae,Be=te;break}if(Be===-1)break}let k=E[Be];k&&k.connect(Ae)}}let Q=new L,Me=new L;function Se(re,fe,Ae){Q.setFromMatrixPosition(fe.matrixWorld),Me.setFromMatrixPosition(Ae.matrixWorld);let Be=Q.distanceTo(Me),k=fe.projectionMatrix.elements,te=Ae.projectionMatrix.elements,de=k[14]/(k[10]-1),I=k[14]/(k[10]+1),X=(k[9]+1)/k[5],V=(k[9]-1)/k[5],D=(k[8]-1)/k[0],F=(te[8]+1)/te[0],J=de*D,G=de*F,W=Be/(-D+F),oe=W*-D;if(fe.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(oe),re.translateZ(W),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),k[10]===-1)re.projectionMatrix.copy(fe.projectionMatrix),re.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let he=de+W,C=I+W,b=J-oe,z=G+(Be-oe),Z=X*I/C*he,ue=V*I/C*he;re.projectionMatrix.makePerspective(b,z,Z,ue,he,C),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Ie(re,fe){fe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(fe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let fe=re.near,Ae=re.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),N.near=y.near=_.near=fe,N.far=y.far=_.far=Ae,(B!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,O=N.far),N.layers.mask=re.layers.mask|6,_.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let Be=re.parent,k=N.cameras;Ie(N,Be);for(let te=0;te<k.length;te++)Ie(k[te],Be);k.length===2?Se(N,_,y):N.projectionMatrix.copy(_.projectionMatrix),Xe(re,N,Be)};function Xe(re,fe,Ae){Ae===null?re.matrix.copy(fe.matrixWorld):(re.matrix.copy(Ae.matrixWorld),re.matrix.invert(),re.matrix.multiply(fe.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(fe.projectionMatrix),re.projectionMatrixInverse.copy(fe.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=js*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(re){l=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(re){return m[re]};let me=null;function Oe(re,fe){if(h=fe.getViewerPose(c||o),p=fe,h!==null){let Ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Be=!1;Ae.length!==N.cameras.length&&(N.cameras.length=0,Be=!0);for(let I=0;I<Ae.length;I++){let X=Ae[I],V=null;if(d!==null)V=d.getViewport(X);else{let F=u.getViewSubImage(f,X);V=F.viewport,I===0&&(e.setRenderTargetTextures(v,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(v))}let D=P[I];D===void 0&&(D=new Yt,D.layers.enable(I),D.viewport=new lt,P[I]=D),D.matrix.fromArray(X.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(X.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(V.x,V.y,V.width,V.height),I===0&&(N.matrix.copy(D.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Be===!0&&N.cameras.push(D)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(Ae[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(k&&k.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Ae.length;I++){let X=Ae[I].camera;if(X){let V=m[X];V||(V=new Sa,m[X]=V);let D=u.getCameraImage(X);V.sourceTexture=D}}}}for(let Ae=0;Ae<E.length;Ae++){let Be=T[Ae],k=E[Ae];Be!==null&&k!==void 0&&k.update(Be,fe,c||o)}me&&me(re,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let He=new Rg;He.setAnimationLoop(Oe),this.setAnimationLoop=function(re){me=re},this.dispose=function(){}}},mr=new Un,ib=new Ye;function sb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=e.get(m),M=w.envMap,v=w.envMapRotation;M&&(g.envMap.value=M,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),g.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(mr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let v=M.program;n.uniformBlockBinding(w,v)}function c(w,M){let v=s[w.id];v===void 0&&(p(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",g));let E=M.program;n.updateUBOMapping(w,E);let T=e.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){let M=u();w.__bindingPointIndex=M;let v=i.createBuffer(),E=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=s[w.id],v=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,y=S.length;_<y;_++){let P=S[_];if(d(P,T,_,E)===!0){let N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],O=0;for(let j=0;j<B.length;j++){let Y=B[j],ce=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,N+O,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,O),O+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,M,v,E){let T=w.value,A=M+"_"+v;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{let S=E[A];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return E[A]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function p(w){let M=w.uniforms,v=0,E=16;for(let A=0,S=M.length;A<S;A++){let _=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,P=_.length;y<P;y++){let N=_[y],B=Array.isArray(N.value)?N.value:[N.value];for(let O=0,j=B.length;O<j;O++){let Y=B[O],ce=x(Y),Q=v%E,Me=Q%ce.boundary,Se=Q+Me;v+=Me,Se!==0&&E-Se<ce.storage&&(v+=E-Se),N.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=ce.storage}}}let T=v%E;return T>0&&(v+=E-T),w.__size=v,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function g(w){let M=w.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var mh=class{constructor(e={}){let{canvas:t=$m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=zt;let T=0,A=0,S=null,_=-1,y=null,P=new lt,N=new lt,B=null,O=new We(0),j=0,Y=t.width,ce=t.height,Q=1,Me=null,Se=null,Ie=new lt(0,0,Y,ce),Xe=new lt(0,0,Y,ce),me=!1,Oe=new co,He=!1,re=!1,fe=new Ye,Ae=new L,Be=new lt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function de(){return S===null?Q:1}let I=n;function X(R,$){return t.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){let $="webgl2";if(I=X($,R),I===null)throw X($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let V,D,F,J,G,W,oe,he,C,b,z,Z,ue,ie,Fe,be,le,xe,ae,we,ve,Le,Re,$e;function U(){V=new w1(I),V.init(),Le=new eb(I,V),D=new g1(I,V,e,Le),F=new JM(I,V),D.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),J=new T1(I),G=new BM,W=new QM(I,V,F,G,D,Le,J),oe=new v1(v),he=new b1(v),C=new Lv(I),Re=new p1(I,C),b=new S1(I,C,J,Re),z=new R1(I,b,C,J),ae=new A1(I,D,W),be=new x1(G),Z=new OM(v,oe,he,V,D,Re,be),ue=new sb(v,G),ie=new HM,Fe=new YM(V),xe=new d1(v,oe,he,F,z,d,l),le=new KM(v,z,D),$e=new rb(I,J,D,F),we=new m1(I,V,J),ve=new E1(I,V,J),J.programs=Z.programs,v.capabilities=D,v.extensions=V,v.properties=G,v.renderLists=ie,v.shadowMap=le,v.state=F,v.info=J}U();let ye=new Vf(v,I);this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=V.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=V.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(Y,ce,!1))},this.getSize=function(R){return R.set(Y,ce)},this.setSize=function(R,$,ee=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,ce=$,t.width=Math.floor(R*Q),t.height=Math.floor($*Q),ee===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Y*Q,ce*Q).floor()},this.setDrawingBufferSize=function(R,$,ee){Y=R,ce=$,Q=ee,t.width=Math.floor(R*ee),t.height=Math.floor($*ee),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Ie)},this.setViewport=function(R,$,ee,ne){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,$,ee,ne),F.viewport(P.copy(Ie).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(Xe)},this.setScissor=function(R,$,ee,ne){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,$,ee,ne),F.scissor(N.copy(Xe).multiplyScalar(Q).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){F.setScissorTest(me=R)},this.setOpaqueSort=function(R){Me=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ee=!0){let ne=0;if(R){let K=!1;if(S!==null){let Ee=S.texture.format;K=Ee===zc||Ee===Fc||Ee===Uc}if(K){let Ee=S.texture.type,Ue=Ee===Kn||Ee===Rs||Ee===vo||Ee===yo||Ee===Lc||Ee===Dc,Ge=xe.getClearColor(),ke=xe.getClearAlpha(),Qe=Ge.r,et=Ge.g,Ke=Ge.b;Ue?(p[0]=Qe,p[1]=et,p[2]=Ke,p[3]=ke,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=Qe,x[1]=et,x[2]=Ke,x[3]=ke,I.clearBufferiv(I.COLOR,0,x))}else ne|=I.COLOR_BUFFER_BIT}$&&(ne|=I.DEPTH_BUFFER_BIT),ee&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),xe.dispose(),ie.dispose(),Fe.dispose(),G.dispose(),oe.dispose(),he.dispose(),z.dispose(),Re.dispose(),$e.dispose(),Z.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ci),ye.removeEventListener("sessionend",pp),Bs.stop()};function Ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=J.autoReset,$=le.enabled,ee=le.autoUpdate,ne=le.needsUpdate,K=le.type;U(),J.autoReset=R,le.enabled=$,le.autoUpdate=ee,le.needsUpdate=ne,le.type=K}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let $=R.target;$.removeEventListener("dispose",pe),qe($)}function qe(R){st(R),G.remove(R)}function st(R){let $=G.get(R).programs;$!==void 0&&($.forEach(function(ee){Z.releaseProgram(ee)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ee,ne,K,Ee){$===null&&($=k);let Ue=K.isMesh&&K.matrixWorld.determinant()<0,Ge=Z0(R,$,ee,ne,K);F.setMaterial(ne,Ue);let ke=ee.index,Qe=1;if(ne.wireframe===!0){if(ke=b.getWireframeAttribute(ee),ke===void 0)return;Qe=2}let et=ee.drawRange,Ke=ee.attributes.position,dt=et.start*Qe,Tt=(et.start+et.count)*Qe;Ee!==null&&(dt=Math.max(dt,Ee.start*Qe),Tt=Math.min(Tt,(Ee.start+Ee.count)*Qe)),ke!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,ke.count)):Ke!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ke.count));let qt=Tt-dt;if(qt<0||qt===1/0)return;Re.setup(K,ne,Ge,ee,ke);let Ft,It=we;if(ke!==null&&(Ft=C.get(ke),It=ve,It.setIndex(Ft)),K.isMesh)ne.wireframe===!0?(F.setLineWidth(ne.wireframeLinewidth*de()),It.setMode(I.LINES)):It.setMode(I.TRIANGLES);else if(K.isLine){let Je=ne.linewidth;Je===void 0&&(Je=1),F.setLineWidth(Je*de()),K.isLineSegments?It.setMode(I.LINES):K.isLineLoop?It.setMode(I.LINE_LOOP):It.setMode(I.LINE_STRIP)}else K.isPoints?It.setMode(I.POINTS):K.isSprite&&It.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))It.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Je=K._multiDrawStarts,Gt=K._multiDrawCounts,yt=K._multiDrawCount,Wn=ke?C.get(ke).bytesPerElement:1,Nr=G.get(ne).currentProgram.getUniforms();for(let Xn=0;Xn<yt;Xn++)Nr.setValue(I,"_gl_DrawID",Xn),It.render(Je[Xn]/Wn,Gt[Xn])}else if(K.isInstancedMesh)It.renderInstances(dt,qt,K.count);else if(ee.isInstancedBufferGeometry){let Je=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Gt=Math.min(ee.instanceCount,Je);It.renderInstances(dt,qt,Gt)}else It.render(dt,qt)};function Dt(R,$,ee){R.transparent===!0&&R.side===en&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,xl(R,$,ee),R.side=xi,R.needsUpdate=!0,xl(R,$,ee),R.side=en):xl(R,$,ee)}this.compile=function(R,$,ee=null){ee===null&&(ee=R),m=Fe.get(ee),m.init($),M.push(m),ee.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),R!==ee&&R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let ne=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Ge=Ee[Ue];Dt(Ge,ee,K),ne.add(Ge)}else Dt(Ee,ee,K),ne.add(Ee)}),m=M.pop(),ne},this.compileAsync=function(R,$,ee=null){let ne=this.compile(R,$,ee);return new Promise(K=>{function Ee(){if(ne.forEach(function(Ue){G.get(Ue).currentProgram.isReady()&&ne.delete(Ue)}),ne.size===0){K(R);return}setTimeout(Ee,10)}V.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let bt=null;function ji(R){bt&&bt(R)}function Ci(){Bs.stop()}function pp(){Bs.start()}let Bs=new Rg;Bs.setAnimationLoop(ji),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(R){bt=R,ye.setAnimationLoop(R),R===null?Bs.stop():Bs.start()},ye.addEventListener("sessionstart",Ci),ye.addEventListener("sessionend",pp),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera($),$=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,$,S),m=Fe.get(R,M.length),m.init($),M.push(m),fe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Oe.setFromProjectionMatrix(fe,gi,$.reversedDepth),re=this.localClippingEnabled,He=be.init(this.clippingPlanes,re),g=ie.get(R,w.length),g.init(),w.push(g),ye.enabled===!0&&ye.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&hu(Ee,$,-1/0,v.sortObjects)}hu(R,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Me,Se),te=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,te&&xe.addToRenderList(g,R),this.info.render.frame++,He===!0&&be.beginShadows();let ee=m.state.shadowsArray;le.render(ee,R,$),He===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,K=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Ee=$.cameras;if(K.length>0)for(let Ue=0,Ge=Ee.length;Ue<Ge;Ue++){let ke=Ee[Ue];gp(ne,K,R,ke)}te&&xe.render(R);for(let Ue=0,Ge=Ee.length;Ue<Ge;Ue++){let ke=Ee[Ue];mp(g,R,ke,ke.viewport)}}else K.length>0&&gp(ne,K,R,$),te&&xe.render(R),mp(g,R,$);S!==null&&A===0&&(W.updateMultisampleRenderTarget(S),W.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(v,R,$),Re.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],He===!0&&be.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function hu(R,$,ee,ne){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Oe.intersectsSprite(R)){ne&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(fe);let Ue=z.update(R),Ge=R.material;Ge.visible&&g.push(R,Ue,Ge,ee,Be.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Oe.intersectsObject(R))){let Ue=z.update(R),Ge=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Be.copy(Ue.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(fe)),Array.isArray(Ge)){let ke=Ue.groups;for(let Qe=0,et=ke.length;Qe<et;Qe++){let Ke=ke[Qe],dt=Ge[Ke.materialIndex];dt&&dt.visible&&g.push(R,Ue,dt,ee,Be.z,Ke)}}else Ge.visible&&g.push(R,Ue,Ge,ee,Be.z,null)}}let Ee=R.children;for(let Ue=0,Ge=Ee.length;Ue<Ge;Ue++)hu(Ee[Ue],$,ee,ne)}function mp(R,$,ee,ne){let K=R.opaque,Ee=R.transmissive,Ue=R.transparent;m.setupLightsView(ee),He===!0&&be.setGlobalState(v.clippingPlanes,ee),ne&&F.viewport(P.copy(ne)),K.length>0&&gl(K,$,ee),Ee.length>0&&gl(Ee,$,ee),Ue.length>0&&gl(Ue,$,ee),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function gp(R,$,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new li(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?jn:Kn,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Ee=m.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||P;Ee.setSize(Ue.z*v.transmissionResolutionScale,Ue.w*v.transmissionResolutionScale);let Ge=v.getRenderTarget(),ke=v.getActiveCubeFace(),Qe=v.getActiveMipmapLevel();v.setRenderTarget(Ee),v.getClearColor(O),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),te&&xe.render(ee);let et=v.toneMapping;v.toneMapping=bi;let Ke=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),He===!0&&be.setGlobalState(v.clippingPlanes,ne),gl(R,ee,ne),W.updateMultisampleRenderTarget(Ee),W.updateRenderTargetMipmap(Ee),V.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Tt=0,qt=$.length;Tt<qt;Tt++){let Ft=$[Tt],It=Ft.object,Je=Ft.geometry,Gt=Ft.material,yt=Ft.group;if(Gt.side===en&&It.layers.test(ne.layers)){let Wn=Gt.side;Gt.side=xn,Gt.needsUpdate=!0,xp(It,ee,ne,Je,Gt,yt),Gt.side=Wn,Gt.needsUpdate=!0,dt=!0}}dt===!0&&(W.updateMultisampleRenderTarget(Ee),W.updateRenderTargetMipmap(Ee))}v.setRenderTarget(Ge,ke,Qe),v.setClearColor(O,j),Ke!==void 0&&(ne.viewport=Ke),v.toneMapping=et}function gl(R,$,ee){let ne=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ee=R.length;K<Ee;K++){let Ue=R[K],Ge=Ue.object,ke=Ue.geometry,Qe=Ue.group,et=Ue.material;et.allowOverride===!0&&ne!==null&&(et=ne),Ge.layers.test(ee.layers)&&xp(Ge,$,ee,ke,et,Qe)}}function xp(R,$,ee,ne,K,Ee){R.onBeforeRender(v,$,ee,ne,K,Ee),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(v,$,ee,ne,R,Ee),K.transparent===!0&&K.side===en&&K.forceSinglePass===!1?(K.side=xn,K.needsUpdate=!0,v.renderBufferDirect(ee,$,ne,K,R,Ee),K.side=xi,K.needsUpdate=!0,v.renderBufferDirect(ee,$,ne,K,R,Ee),K.side=en):v.renderBufferDirect(ee,$,ne,K,R,Ee),R.onAfterRender(v,$,ee,ne,K,Ee)}function xl(R,$,ee){$.isScene!==!0&&($=k);let ne=G.get(R),K=m.state.lights,Ee=m.state.shadowsArray,Ue=K.state.version,Ge=Z.getParameters(R,K.state,Ee,$,ee),ke=Z.getProgramCacheKey(Ge),Qe=ne.programs;ne.environment=R.isMeshStandardMaterial?$.environment:null,ne.fog=$.fog,ne.envMap=(R.isMeshStandardMaterial?he:oe).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",pe),Qe=new Map,ne.programs=Qe);let et=Qe.get(ke);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===Ue)return yp(R,Ge),et}else Ge.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ge,v),et=Z.acquireProgram(Ge,ke),Qe.set(ke,et),ne.uniforms=Ge.uniforms;let Ke=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=be.uniform),yp(R,Ge),ne.needsLights=j0(R),ne.lightsStateVersion=Ue,ne.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),ne.currentProgram=et,ne.uniformsList=null,et}function vp(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=So.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function yp(R,$){let ee=G.get(R);ee.outputColorSpace=$.outputColorSpace,ee.batching=$.batching,ee.batchingColor=$.batchingColor,ee.instancing=$.instancing,ee.instancingColor=$.instancingColor,ee.instancingMorph=$.instancingMorph,ee.skinning=$.skinning,ee.morphTargets=$.morphTargets,ee.morphNormals=$.morphNormals,ee.morphColors=$.morphColors,ee.morphTargetsCount=$.morphTargetsCount,ee.numClippingPlanes=$.numClippingPlanes,ee.numIntersection=$.numClipIntersection,ee.vertexAlphas=$.vertexAlphas,ee.vertexTangents=$.vertexTangents,ee.toneMapping=$.toneMapping}function Z0(R,$,ee,ne,K){$.isScene!==!0&&($=k),W.resetTextureUnits();let Ee=$.fog,Ue=ne.isMeshStandardMaterial?$.environment:null,Ge=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:rn,ke=(ne.isMeshStandardMaterial?he:oe).get(ne.envMap||Ue),Qe=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,et=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ke=!!ee.morphAttributes.position,dt=!!ee.morphAttributes.normal,Tt=!!ee.morphAttributes.color,qt=bi;ne.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(qt=v.toneMapping);let Ft=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,It=Ft!==void 0?Ft.length:0,Je=G.get(ne),Gt=m.state.lights;if(He===!0&&(re===!0||R!==y)){let Cn=R===y&&ne.id===_;be.setState(ne,R,Cn)}let yt=!1;ne.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Gt.state.version||Je.outputColorSpace!==Ge||K.isBatchedMesh&&Je.batching===!1||!K.isBatchedMesh&&Je.batching===!0||K.isBatchedMesh&&Je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Je.instancing===!1||!K.isInstancedMesh&&Je.instancing===!0||K.isSkinnedMesh&&Je.skinning===!1||!K.isSkinnedMesh&&Je.skinning===!0||K.isInstancedMesh&&Je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Je.instancingMorph===!1&&K.morphTexture!==null||Je.envMap!==ke||ne.fog===!0&&Je.fog!==Ee||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==et||Je.morphTargets!==Ke||Je.morphNormals!==dt||Je.morphColors!==Tt||Je.toneMapping!==qt||Je.morphTargetsCount!==It)&&(yt=!0):(yt=!0,Je.__version=ne.version);let Wn=Je.currentProgram;yt===!0&&(Wn=xl(ne,$,K));let Nr=!1,Xn=!1,qo=!1,Wt=Wn.getUniforms(),ti=Je.uniforms;if(F.useProgram(Wn.program)&&(Nr=!0,Xn=!0,qo=!0),ne.id!==_&&(_=ne.id,Xn=!0),Nr||y!==R){F.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Wt.setValue(I,"projectionMatrix",R.projectionMatrix),Wt.setValue(I,"viewMatrix",R.matrixWorldInverse);let Dn=Wt.map.cameraPosition;Dn!==void 0&&Dn.setValue(I,Ae.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&Wt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Wt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Xn=!0,qo=!0)}if(K.isSkinnedMesh){Wt.setOptional(I,K,"bindMatrix"),Wt.setOptional(I,K,"bindMatrixInverse");let Cn=K.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Wt.setValue(I,"boneTexture",Cn.boneTexture,W))}K.isBatchedMesh&&(Wt.setOptional(I,K,"batchingTexture"),Wt.setValue(I,"batchingTexture",K._matricesTexture,W),Wt.setOptional(I,K,"batchingIdTexture"),Wt.setValue(I,"batchingIdTexture",K._indirectTexture,W),Wt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Wt.setValue(I,"batchingColorTexture",K._colorsTexture,W));let ni=ee.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ae.update(K,ee,Wn),(Xn||Je.receiveShadow!==K.receiveShadow)&&(Je.receiveShadow=K.receiveShadow,Wt.setValue(I,"receiveShadow",K.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(ti.envMap.value=ke,ti.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&$.environment!==null&&(ti.envMapIntensity.value=$.environmentIntensity),Xn&&(Wt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&K0(ti,qo),Ee&&ne.fog===!0&&ue.refreshFogUniforms(ti,Ee),ue.refreshMaterialUniforms(ti,ne,Q,ce,m.state.transmissionRenderTarget[R.id]),So.upload(I,vp(Je),ti,W)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(So.upload(I,vp(Je),ti,W),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Wt.setValue(I,"center",K.center),Wt.setValue(I,"modelViewMatrix",K.modelViewMatrix),Wt.setValue(I,"normalMatrix",K.normalMatrix),Wt.setValue(I,"modelMatrix",K.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Cn=ne.uniformsGroups;for(let Dn=0,uu=Cn.length;Dn<uu;Dn++){let ks=Cn[Dn];$e.update(ks,Wn),$e.bind(ks,Wn)}}return Wn}function K0(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function j0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,$,ee){let ne=G.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),G.get(R.texture).__webglTexture=$,G.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ee=G.get(R);ee.__webglFramebuffer=$,ee.__useDefaultFramebuffer=$===void 0};let J0=I.createFramebuffer();this.setRenderTarget=function(R,$=0,ee=0){S=R,T=$,A=ee;let ne=!0,K=null,Ee=!1,Ue=!1;if(R){let ke=G.get(R);if(ke.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(ke.__webglFramebuffer===void 0)W.setupRenderTarget(R);else if(ke.__hasExternalTextures)W.rebindTextures(R,G.get(R.texture).__webglTexture,G.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ke=R.depthTexture;if(ke.__boundDepthTexture!==Ke){if(Ke!==null&&G.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(R)}}let Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);let et=G.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[$])?K=et[$][ee]:K=et[$],Ee=!0):R.samples>0&&W.useMultisampledRTT(R)===!1?K=G.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?K=et[ee]:K=et,P.copy(R.viewport),N.copy(R.scissor),B=R.scissorTest}else P.copy(Ie).multiplyScalar(Q).floor(),N.copy(Xe).multiplyScalar(Q).floor(),B=me;if(ee!==0&&(K=J0),F.bindFramebuffer(I.FRAMEBUFFER,K)&&ne&&F.drawBuffers(R,K),F.viewport(P),F.scissor(N),F.setScissorTest(B),Ee){let ke=G.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,ke.__webglTexture,ee)}else if(Ue){let ke=$;for(let Qe=0;Qe<R.textures.length;Qe++){let et=G.get(R.textures[Qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qe,et.__webglTexture,ee,ke)}}else if(R!==null&&ee!==0){let ke=G.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,ee)}_=-1},this.readRenderTargetPixels=function(R,$,ee,ne,K,Ee,Ue,Ge=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=G.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(ke=ke[Ue]),ke){F.bindFramebuffer(I.FRAMEBUFFER,ke);try{let Qe=R.textures[Ge],et=Qe.format,Ke=Qe.type;if(!D.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ne&&ee>=0&&ee<=R.height-K&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ge),I.readPixels($,ee,ne,K,Le.convert(et),Le.convert(Ke),Ee))}finally{let Qe=S!==null?G.get(S).__webglFramebuffer:null;F.bindFramebuffer(I.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,$,ee,ne,K,Ee,Ue,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=G.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(ke=ke[Ue]),ke)if($>=0&&$<=R.width-ne&&ee>=0&&ee<=R.height-K){F.bindFramebuffer(I.FRAMEBUFFER,ke);let Qe=R.textures[Ge],et=Qe.format,Ke=Qe.type;if(!D.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.bufferData(I.PIXEL_PACK_BUFFER,Ee.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ge),I.readPixels($,ee,ne,K,Le.convert(et),Le.convert(Ke),0);let Tt=S!==null?G.get(S).__webglFramebuffer:null;F.bindFramebuffer(I.FRAMEBUFFER,Tt);let qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zm(I,qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ee),I.deleteBuffer(dt),I.deleteSync(qt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ee=0){let ne=Math.pow(2,-ee),K=Math.floor(R.image.width*ne),Ee=Math.floor(R.image.height*ne),Ue=$!==null?$.x:0,Ge=$!==null?$.y:0;W.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ue,Ge,K,Ee),F.unbindTexture()};let Q0=I.createFramebuffer(),ex=I.createFramebuffer();this.copyTextureToTexture=function(R,$,ee=null,ne=null,K=0,Ee=null){Ee===null&&(K!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=K,K=0):Ee=0);let Ue,Ge,ke,Qe,et,Ke,dt,Tt,qt,Ft=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(ee!==null)Ue=ee.max.x-ee.min.x,Ge=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,Qe=ee.min.x,et=ee.min.y,Ke=ee.isBox3?ee.min.z:0;else{let ni=Math.pow(2,-K);Ue=Math.floor(Ft.width*ni),Ge=Math.floor(Ft.height*ni),R.isDataArrayTexture?ke=Ft.depth:R.isData3DTexture?ke=Math.floor(Ft.depth*ni):ke=1,Qe=0,et=0,Ke=0}ne!==null?(dt=ne.x,Tt=ne.y,qt=ne.z):(dt=0,Tt=0,qt=0);let It=Le.convert($.format),Je=Le.convert($.type),Gt;$.isData3DTexture?(W.setTexture3D($,0),Gt=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(W.setTexture2DArray($,0),Gt=I.TEXTURE_2D_ARRAY):(W.setTexture2D($,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let yt=I.getParameter(I.UNPACK_ROW_LENGTH),Wn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Nr=I.getParameter(I.UNPACK_SKIP_PIXELS),Xn=I.getParameter(I.UNPACK_SKIP_ROWS),qo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,et),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ke);let Wt=R.isDataArrayTexture||R.isData3DTexture,ti=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let ni=G.get(R),Cn=G.get($),Dn=G.get(ni.__renderTarget),uu=G.get(Cn.__renderTarget);F.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),F.bindFramebuffer(I.DRAW_FRAMEBUFFER,uu.__webglFramebuffer);for(let ks=0;ks<ke;ks++)Wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get(R).__webglTexture,K,Ke+ks),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get($).__webglTexture,Ee,qt+ks)),I.blitFramebuffer(Qe,et,Ue,Ge,dt,Tt,Ue,Ge,I.DEPTH_BUFFER_BIT,I.NEAREST);F.bindFramebuffer(I.READ_FRAMEBUFFER,null),F.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||G.has(R)){let ni=G.get(R),Cn=G.get($);F.bindFramebuffer(I.READ_FRAMEBUFFER,Q0),F.bindFramebuffer(I.DRAW_FRAMEBUFFER,ex);for(let Dn=0;Dn<ke;Dn++)Wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,K,Ke+Dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,K),ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,Ee,qt+Dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,Ee),K!==0?I.blitFramebuffer(Qe,et,Ue,Ge,dt,Tt,Ue,Ge,I.COLOR_BUFFER_BIT,I.NEAREST):ti?I.copyTexSubImage3D(Gt,Ee,dt,Tt,qt+Dn,Qe,et,Ue,Ge):I.copyTexSubImage2D(Gt,Ee,dt,Tt,Qe,et,Ue,Ge);F.bindFramebuffer(I.READ_FRAMEBUFFER,null),F.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ti?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Gt,Ee,dt,Tt,qt,Ue,Ge,ke,It,Je,Ft.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,Ee,dt,Tt,qt,Ue,Ge,ke,It,Ft.data):I.texSubImage3D(Gt,Ee,dt,Tt,qt,Ue,Ge,ke,It,Je,Ft):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ee,dt,Tt,Ue,Ge,It,Je,Ft.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ee,dt,Tt,Ft.width,Ft.height,It,Ft.data):I.texSubImage2D(I.TEXTURE_2D,Ee,dt,Tt,Ue,Ge,It,Je,Ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qo),Ee===0&&$.generateMipmaps&&I.generateMipmap(Gt),F.unbindTexture()},this.initRenderTarget=function(R){G.get(R).__webglFramebuffer===void 0&&W.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?W.setTextureCube(R,0):R.isData3DTexture?W.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?W.setTexture2DArray(R,0):W.setTexture2D(R,0),F.unbindTexture()},this.resetState=function(){T=0,A=0,S=null,F.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function Tn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new mt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Dg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Dg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Wf(i,e){if(e===xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Za){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ao(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,l=new L;function c(x){let g=~~(x.x*n),m=~~(x.y*n),w=~~(x.z*n);return`${g},${m},${w}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let x=0,g=u.count/3;x<g;x++){let m=3*x,w=s[0].fromBufferAttribute(u,m+0),M=s[1].fromBufferAttribute(u,m+1),v=s[2].fromBufferAttribute(u,m+2);r.subVectors(v,M),o.subVectors(w,M);let E=new L().crossVectors(r,o).normalize();for(let T=0;T<3;T++){let A=s[T],S=c(A);S in f||(f[S]=[]),f[S].push(E)}}let d=new Float32Array(u.count*3),p=new Et(d,3,!1);for(let x=0,g=u.count/3;x<g;x++){let m=3*x,w=s[0].fromBufferAttribute(u,m+0),M=s[1].fromBufferAttribute(u,m+1),v=s[2].fromBufferAttribute(u,m+2);r.subVectors(v,M),o.subVectors(w,M),a.crossVectors(r,o).normalize();for(let E=0;E<3;E++){let T=s[E],A=c(T),S=f[A];l.set(0,0,0);for(let _=0,y=S.length;_<y;_++){let P=S[_];a.dot(P)>t&&l.add(P)}l.normalize(),p.setXYZ(m+E,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}var xh=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);o=fs.resolveURL(c,this.path)}else o=fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new sr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Og){try{o[ft.KHR_BINARY_GLTF]=new fd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new Zf;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new dd(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new pd;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new md;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ob(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$f=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new We(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new or(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ha(h),c.distance=u;break;case"spot":c=new rr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zf=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ld=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hd=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ud=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Ye,g=new L,m=new bn,w=new L(1,1,1),M=new Di(p.geometry,p.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(g,m,w));for(let v in l)if(v==="_COLOR_0"){let E=l[v];M.instanceColor=new Fn(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);At.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Og="glTF",ja=12,Ng={JSON:1313821514,BIN:5130562},fd=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ja,r=new DataView(e,ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ng.JSON){let c=new Uint8Array(e,ja+o,a);this.content=n.decode(c)}else if(l===Ng.BIN){let c=ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=xd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=xd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ro[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,rn,f)})})}},pd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},md=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},vh=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,w=1-g,M=m-f+u;for(let v=0;v!==a;v++){let E=o[x+v+a],T=o[x+v+l]*h,A=o[p+v+a],S=o[p+v]*h;r[v]=w*E+M*T+g*A+m*S}return r}},ab=new bn,gd=class extends vh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ab.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ug={9728:jt,9729:Ot,9984:Ic,9985:xo,9986:ur,9987:wn},Fg={33071:ri,33648:to,10497:ai},Xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lb={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Zs},qf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ub(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fb(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yf(t.attributes):e=i.indices+":"+Yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yf(i.targets[n]);return e}function Yf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function db(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pb=new Ye,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ob,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ba(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return yr(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(fs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xf[s.type],a=Ro[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Et(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xf[s.type],c=Ro[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(w);M||(x=new c(a,m*d,s.count*d/h),M=new Qs(x,d/h),t.cache.add(w,M)),g=new As(M,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Et(x,l,p);if(s.sparse!==void 0){let m=Xf.SCALAR,w=Ro[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new w(o[1],M,s.sparse.count*m),T=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new Et(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,S=E.length;A<S;A++){let _=E[A];if(g.setX(_,T[A*l]),l>=2&&g.setY(_,T[A*l+1]),l>=3&&g.setZ(_,T[A*l+2]),l>=4&&g.setW(_,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ug[f.magFilter]||Ot,h.minFilter=Ug[f.minFilter]||wn,h.wrapS=Fg[f.wrapS]||ai,h.wrapT=Fg[f.wrapT]||ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==Ot,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new on(x);g.needsUpdate=!0,f(g)}),t.load(fs.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ki(u,o),u.userData.mimeType=o.mimeType||db(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new uo,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ho,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ct}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=en);let h=r.alphaMode||qf.OPAQUE;if(h===qf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&o!==Nt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return zg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=fb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=zg(new mt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?cb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,w=c[d];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new ya(x,w):new gt(x,w),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===ci.TRIANGLE_STRIP?m.geometry=Wf(m.geometry,Za):g.mode===ci.TRIANGLE_FAN&&(m.geometry=Wf(m.geometry,Mo));else if(g.mode===ci.LINES)m=new Ma(x,w);else if(g.mode===ci.LINE_STRIP)m=new er(x,w);else if(g.mode===ci.LINE_LOOP)m=new ba(x,w);else if(g.mode===ci.POINTS)m=new wa(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ub(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ki(m,r),g.extensions&&yr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new Lt;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(bf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _a(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,w=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",w)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let M=0,v=f.length;M<v;M++){let E=f[M],T=d[M],A=p[M],S=x[M],_=g[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let y=n._createAnimationTracks(E,T,A,S,_);if(y)for(let P=0;P<y.length;P++)m.push(y[P])}let w=new za(r,void 0,m);return ki(w,s),w})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,pb)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new lo:c.length>1?h=new Lt:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ki(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&yr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Pn||f instanceof on)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Cs[r.path]===Cs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Cs[r.path]){case Cs.weights:c=Ui;break;case Cs.rotation:c=Fi;break;case Cs.translation:case Cs.scale:c=zi;break;default:n.itemSize===1?c=Ui:c=zi;break}let h=s.interpolation!==void 0?lb[s.interpolation]:Ks,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Cs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?gd:vh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mb(i,e,t){let n=e.attributes,s=new $n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=vd(Ro[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=vd(Ro[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function zg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),ki(i,e),mb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hb(i,e.targets,t):i})}var yh=class extends Oa{constructor(e){super(e),this.type=jn}parse(e){let o=function(S,_){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},u=function(S,_,y){_=_||1024;let N=S.pos,B=-1,O=0,j="",Y=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));for(;0>(B=Y.indexOf(`
`))&&O<_&&N<S.byteLength;)j+=Y,O+=Y.length,N+=128,Y+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));return-1<B?(y!==!1&&(S.pos+=O+B+1),j+Y.slice(0,B)):!1},f=function(S){let _=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},j,Y;for((S.pos>=S.byteLength||!(j=u(S)))&&o(1,"no header found"),(Y=j.match(_))||o(3,"bad initial token"),O.valid|=1,O.programtype=Y[1],O.string+=j+`
`;j=u(S),j!==!1;){if(O.string+=j+`
`,j.charAt(0)==="#"){O.comments+=j+`
`;continue}if((Y=j.match(y))&&(O.gamma=parseFloat(Y[1])),(Y=j.match(P))&&(O.exposure=parseFloat(Y[1])),(Y=j.match(N))&&(O.valid|=2,O.format=Y[1]),(Y=j.match(B))&&(O.valid|=4,O.height=parseInt(Y[1],10),O.width=parseInt(Y[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||o(3,"missing format specifier"),O.valid&4||o(3,"missing image size specifier"),O},d=function(S,_,y){let P=_;if(P<8||P>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);P!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*_*y);N.length||o(4,"unable to allocate buffer space");let B=0,O=0,j=4*P,Y=new Uint8Array(4),ce=new Uint8Array(j),Q=y;for(;Q>0&&O<S.byteLength;){O+4>S.byteLength&&o(1),Y[0]=S[O++],Y[1]=S[O++],Y[2]=S[O++],Y[3]=S[O++],(Y[0]!=2||Y[1]!=2||(Y[2]<<8|Y[3])!=P)&&o(3,"bad rgbe scanline format");let Me=0,Se;for(;Me<j&&O<S.byteLength;){Se=S[O++];let Xe=Se>128;if(Xe&&(Se-=128),(Se===0||Me+Se>j)&&o(3,"bad scanline data"),Xe){let me=S[O++];for(let Oe=0;Oe<Se;Oe++)ce[Me++]=me}else ce.set(S.subarray(O,O+Se),Me),Me+=Se,O+=Se}let Ie=P;for(let Xe=0;Xe<Ie;Xe++){let me=0;N[B]=ce[Xe+me],me+=P,N[B+1]=ce[Xe+me],me+=P,N[B+2]=ce[Xe+me],me+=P,N[B+3]=ce[Xe+me],B+=4}Q--}return N},p=function(S,_,y,P){let N=S[_+3],B=Math.pow(2,N-128)/255;y[P+0]=S[_+0]*B,y[P+1]=S[_+1]*B,y[P+2]=S[_+2]*B,y[P+3]=1},x=function(S,_,y,P){let N=S[_+3],B=Math.pow(2,N-128)/255;y[P+0]=Pi.toHalfFloat(Math.min(S[_+0]*B,65504)),y[P+1]=Pi.toHalfFloat(Math.min(S[_+1]*B,65504)),y[P+2]=Pi.toHalfFloat(Math.min(S[_+2]*B,65504)),y[P+3]=Pi.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let m=f(g),w=m.width,M=m.height,v=d(g.subarray(g.pos),w,M),E,T,A;switch(this.type){case Sn:A=v.length/4;let S=new Float32Array(A*4);for(let y=0;y<A;y++)p(v,y*4,S,y*4);E=S,T=Sn;break;case jn:A=v.length/4;let _=new Uint16Array(A*4);for(let y=0;y<A;y++)x(v,y*4,_,y*4);E=_,T=jn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:w,height:M,data:E,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case Sn:case jn:o.colorSpace=rn,o.minFilter=Ot,o.magFilter=Ot,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var wh={};nx(wh,{BLOCK:()=>Vi,CRASH:()=>kg,GHOST_TIME:()=>Ja,HALF:()=>wi,LAPS:()=>Is,MAPS:()=>Jn,PITCH:()=>it,RAIL:()=>rt,STREETS:()=>at,WRECK_TIME:()=>Vg,clamp:()=>je,collide:()=>wd,leaveCar:()=>Sd,lerp:()=>cn,makeMap:()=>_h,makePlayer:()=>Mh,makeRival:()=>bh,makeTrack:()=>Hg,shunt:()=>el,stepPlayer:()=>_d,stepRival:()=>bd,stepWalker:()=>Ed,stepWreck:()=>Qa,wrapAngle:()=>hn,wreckCar:()=>Hi});var wi=10.8,rt=12.8,Is=3,je=(i,e,t)=>Math.min(t,Math.max(e,i)),cn=(i,e,t)=>i+(e-i)*t,hn=i=>Math.atan2(Math.sin(i),Math.cos(i)),Jn={"Alpine lake":{theme:"alpine",skies:["Golden hour","Cloudy dawn"],points:[[-150,-250],[60,-255],[250,-245],[385,-195],[425,-70],[345,40],[335,160],[405,280],[330,395],[170,385],[80,265],[-40,195],[-155,255],[-215,385],[-360,405],[-455,285],[-435,110],[-455,-60],[-400,-205],[-290,-248]]},"Frozen lake":{theme:"snow",skies:["Winter morning","Golden hour"],points:[[150,-250],[-40,-262],[-235,-250],[-375,-205],[-440,-90],[-385,20],[-300,105],[-330,215],[-420,320],[-370,425],[-225,430],[-110,340],[-20,235],[90,205],[180,290],[270,400],[405,385],[470,260],[425,125],[475,-20],[440,-170],[310,-242]]},"Red canyon":{theme:"canyon",skies:["Golden hour","Cloudy dawn"],points:[[-300,-310],[-80,-325],[160,-305],[360,-320],[500,-220],[480,-50],[350,60],[360,210],[480,330],[390,470],[190,450],[60,310],[-90,245],[-230,330],[-400,380],[-515,250],[-440,90],[-515,-70],[-450,-240]]},"City night":{theme:"city",skies:["City night","Cloudy dawn"],points:[[-200,-260],[0,-262],[200,-260],[335,-230],[390,-110],[375,30],[285,120],[170,170],[130,280],[50,385],[-90,410],[-225,350],[-275,220],[-365,110],[-410,-30],[-395,-165],[-315,-245]]},"Open city":{theme:"city",free:!0,skies:["City night","Cloudy dawn"],points:[[0,-120],[60,-120],[120,-120],[120,0],[120,120],[0,120],[-120,120],[-120,0],[-120,-120],[-60,-120]]}},_h=i=>{let e=Hg(i.points);return i.free&&(e.free=gb()),e},kg=20,it=120,at=4,Vi=it-2*12.8;function gb(){let i=23,e=()=>(i=i*16807%2147483647)/2147483647,t=at*it,n=[],s=[],r=[],o=[],a=[],l=[],c=new Set(["-2,0","1,1","2,-3","-4,2","-3,-3","-1,-3","3,-1"]),h=new Set(["0,-1","-1,2","3,3","-4,-2","1,-4"]),u=(v,E,T,A,S)=>n.push({x:v,z:E,w:T,d:A,h:S});for(let v=-at-1;v<=at;v++)for(let E=-at-1;E<=at;E++){let T=(v+.5)*it,A=(E+.5)*it,S=v+","+E,_=c.has(S);if(_||h.has(S)){_&&o.push({x:T,z:A});for(let y=0;y<(_?26:12);y++){let P=y/12*6.283,N=T+(_?(e()-.5)*78:Math.cos(P)*38),B=A+(_?(e()-.5)*78:Math.sin(P)*38),O={x:N,y:0,z:B,s:7+e()*6,r:e()*6.3,k:e(),rad:.45};s.every(j=>Math.hypot(j.x-N,j.z-B)>7)&&(s.push(O),a.push(O))}continue}for(let y of[-1,0,1])for(let P of[-1,0,1]){let N=Math.min(v,E)<-at||Math.max(v,E)===at,B=N?28.6:23+e()*5,O=N?28.6:23+e()*5,j=T+y*(43-B/2),Y=A+P*(43-O/2),ce=e(),Q=e();!y&&!P||Math.max(Math.abs(j),Math.abs(Y))>t+45||u(j,Y,B,O,12+Q**2*34+Math.max(0,1-Math.hypot(j,Y)/380)*ce*100)}}for(let v=-at;v<=at;v++)for(let E of[-1,1])u(v*it,E*(t+29),34,24,18+e()*26),u(E*(t+29),v*it,24,34,18+e()*26);for(let v=-at;v<=at;v++)for(let E=-at;E<at;E++)for(let T of[0,Math.PI/2]){let A=(E+.5)*it,S=T?A:v*it,_=T?v*it:A;l.push({x:S,z:_,yaw:T,i:v,j:E,at:(y,P)=>T?{x:S+y,z:_+P}:{x:S-P,z:_+y}})}for(let v of l)for(let E of[-1,0,1])for(let T of[-1,1]){let A=v.at(E*Vi/3,T*13.5),S=v.at(E*Vi/3,T*(12.8-2.6));r.push({...A,hx:S.x,hz:S.z,r:v.yaw+(T>0?0:Math.PI)}),a.push({...A,rad:.15})}let f=[];for(let v=-at;v<=at;v++)for(let E=-at;E<=at;E++)for(let[T,A]of[[0,1],[1,0],[0,-1],[-1,0]]){if(Math.abs(v-T)>at||Math.abs(E-A)>at)continue;let S=12.8+.6,_=v*it+T*(S+1.2)-A*S,y=E*it+A*(S+1.2)+T*S;f.push({x:_,z:y,r:Math.atan2(A,-T),alongZ:A!==0}),a.push({x:_,z:y,rad:.12})}let d=[[0,-3,0,1],[3,1,0,-1],[-3,0,0,1],[-1,2,1,-1],[2,-2,1,1],[-4,-3,1,1],[4,-1,0,1],[1,2,1,1],[-2,-4,0,1],[0,1,1,-1]].map(([v,E,T,A])=>{let S=l.find(y=>y.i===v&&y.j===E&&!!y.yaw==!!T);return{...S.at(-A*10,A*7),yaw:S.yaw+(A>0?0:Math.PI),w:6,l:14,h:3.2}}),p=(v,E)=>{let T=0;for(let A of d){let S=v-A.x,_=E-A.z,y=S*Math.sin(A.yaw)+_*Math.cos(A.yaw),P=S*Math.cos(A.yaw)-_*Math.sin(A.yaw);Math.abs(y)<A.l/2&&Math.abs(P)<A.w/2&&(T=Math.max(T,(y/A.l+.5)*A.h))}return T},x=new Map,g=40,m=(v,E,T)=>{for(let A=Math.floor((v.x-E)/g);A<=Math.floor((v.x+E)/g);A++)for(let S=Math.floor((v.z-T)/g);S<=Math.floor((v.z+T)/g);S++){let _=A*1e3+S;(x.get(_)??x.set(_,[]).get(_)).push(v)}};for(let v of n)m(v,v.w/2+3,v.d/2+3);for(let v of a)m(v,4,4);return{end:t,boxes:n,trees:s,lamps:r,signals:f,parks:o,segs:l,ramps:d,height:p,hit:(v,E,T)=>{let A=null;for(let S of x.get(Math.floor(v/g)*1e3+Math.floor(E/g))??[]){let _=v-S.x,y=E-S.z,P;if(S.rad){let N=Math.hypot(_,y)||.01,B=S.rad+T-N;B>0&&(P={nx:_/N,nz:y/N,depth:B})}else{let N=S.w/2+T-Math.abs(_),B=S.d/2+T-Math.abs(y);N>0&&B>0&&(P=N<B?{nx:Math.sign(_)||1,nz:0,depth:N,wall:!0}:{nx:0,nz:Math.sign(y)||1,depth:B,wall:!0})}P&&(!A||P.depth>A.depth)&&(A=P)}return A},road:(v,E,T)=>{let A=je(Math.round(v/it),-at,at)*it,S=je(Math.round(E/it),-at,at)*it;return Math.abs(v-A)<Math.abs(E-S)?{x:A,z:je(E,-t,t),yaw:Math.cos(T)<0?Math.PI:0}:{x:je(v,-t,t),z:S,yaw:Math.sin(T)<0?-Math.PI/2:Math.PI/2}}}}function Hg(i){let e=[],t=i.length;for(let d=0;d<t;d++){let[p,x,g,m]=[-1,0,1,2].map(w=>i[(d+w+t)%t]);for(let w=0;w<60;w++){let M=w/60,v=E=>.5*(2*x[E]+(g[E]-p[E])*M+(2*p[E]-5*x[E]+4*g[E]-m[E])*M*M+(3*x[E]-p[E]-3*g[E]+m[E])*M**3);e.push([v(0),v(1)])}}let n=[0];for(let d=0;d<e.length;d++){let p=e[(d+1)%e.length];n.push(n[d]+Math.hypot(p[0]-e[d][0],p[1]-e[d][1]))}let s=n.at(-1),r=Math.round(s/2),o=s/r,a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Float32Array(r),u=new Float32Array(r);for(let d=0,p=0;d<r;d++){let x=d*o;for(;n[p+1]<x;)p++;let g=(x-n[p])/(n[p+1]-n[p]),m=e[p],w=e[(p+1)%e.length];a[d]=cn(m[0],w[0],g),l[d]=cn(m[1],w[1],g)}for(let d=0;d<r;d++){let p=(d+r-2)%r,x=(d+2)%r,g=Math.hypot(a[x]-a[p],l[x]-l[p]);c[d]=(a[x]-a[p])/g,h[d]=(l[x]-l[p])/g}for(let d=0;d<r;d++){let p=(d+r-7)%r,x=(d+7)%r;u[d]=Math.asin(je(c[p]*h[x]-h[p]*c[x],-1,1))/(14*o)}let f={N:r,step:o,length:s,x:a,z:l,tx:c,tz:h,k:u};return f.idx=d=>(Math.round(d/o)%r+r)%r,f.at=(d,p=0)=>{let x=(d/o%r+r)%r,g=Math.floor(x)%r,m=(g+1)%r,w=x-Math.floor(x),M=cn(c[g],c[m],w),v=cn(h[g],h[m],w);return{x:cn(a[g],a[m],w)-v*p,z:cn(l[g],l[m],w)+M*p,tx:M,tz:v,yaw:Math.atan2(M,v),k:cn(u[g],u[m],w)}},f.locate=(d,p,x)=>{let g=1e9,m=0,w=x===void 0?0:x-30,M=x===void 0?r:x+31;for(let T=w;T<M;T++){let A=(T+r)%r,S=(a[A]-d)**2+(l[A]-p)**2;S<g&&(g=S,m=A)}let v=d-a[m],E=p-l[m];return{i:m,s:m*o+v*c[m]+E*h[m],lat:-v*h[m]+E*c[m],dist:Math.sqrt(g)}},f}function Mh(i,e,t){let n=i.at(e,t),s=i.locate(n.x,n.z);return{x:n.x,z:n.z,yaw:n.yaw,vx:0,vz:0,w:0,steer:0,vf:0,vr:0,nitro:.5,boosting:!1,drifting:!1,driftDir:0,counter:0,i:s.i,s:s.s,lat:s.lat,prog:e,hit:0,braking:!1,acc:0,driftTime:0,wreck:null,ghost:0,y:i.free?i.free.height(n.x,n.z):0,vy:0,air:!1,gx:0,gz:0,land:0,jumped:0,jx:0,jz:0}}function _d(i,e,t,n){i.hit=i.land=0;let s=t.free,r=i.x,o=i.z;if(i.wreck){Qa(i,t,n)?xb(i,t):(i.vx=i.wreck.vx,i.vz=i.wreck.vz,i.vf=i.v,i.vr=0);return}if(i.ghost=Math.max(0,i.ghost-n),i.air){i.yaw+=i.w*n,i.w*=Math.exp(-n),i.drifting=i.boosting=i.braking=!1,i.acc=0,i.x+=i.vx*n,i.z+=i.vz*n,Bg(i,t,n,r,o);return}i.steer+=je(e.steer-i.steer,-n*5.5,n*5.5);let a=Math.sin(i.yaw),l=Math.cos(i.yaw),c=-l,h=a,u=i.vx*a+i.vz*l,f=i.vx*c+i.vz*h;i.boosting=e.nitro&&i.nitro>0&&u>3&&e.brake<.1,i.nitro=je(i.nitro+n*(i.boosting?-.28:i.drifting?.17:.035),0,1);let d=i.perf??1,p=(i.boosting?95:79)*d*(i.top??1),x=e.throttle*15*d*(i.pull??1)*Math.max(0,1-(Math.max(u,0)/p)**1.8)+(i.boosting?13*Math.max(0,1-u/p):0);u>p&&(x-=(u-p)*1.5),i.braking=e.brake>.05&&u>1,e.brake>.05&&(x-=u>1?27*e.brake:u>-9?8*e.brake:0),x-=u*.025+Math.sign(u)*Math.min(Math.abs(u)/n,e.throttle||e.brake?.2:2.5),s&&(x-=9.8*(i.gx*a+i.gz*l)),u+=x*n,i.acc=x;let g=Math.abs(u),m=i.drifting,w=Math.abs(Math.atan2(f,u));if(!i.drifting&&e.drift&&u>14&&Math.abs(i.steer)>.12&&(i.drifting=!0,i.driftDir=Math.sign(i.steer),i.counter=0),i.drifting&&(u<9||!e.drift&&w<.07)&&(i.drifting=!1),i.drifting){i.driftTime+=n;let E=i.steer*i.driftDir;i.counter=E<-.7?i.counter+n:0,(s?i.counter>.3:i.counter>.15&&t.at(i.s+25).k*-i.driftDir>.002)&&(i.driftDir*=-1,i.counter=0);let T=i.driftDir,A=.5+.5*i.steer*T,S=t.at(i.s),_=-i.lat*T/12.8,y=Math.hypot(u,f),P=Math.atan2(a*u+c*f,l*u+h*f),N=hn(S.yaw-P)*-T,B=(e.drift?.06+A:E*.65)*Math.min(46/Math.max(y,16),1.7)*(i.slide??1);s||(B+=je(_-.35,0,.6)*Math.max(0,N+.12)*9,B*=1-je(-_-.3,0,.5)*2*je(-N*5+.5,0,1)),P-=T*B*n,y-=y*.02*n,i.yaw+=hn(P-(e.drift?T*(.26+.5*A):0)-i.yaw)*(1-Math.exp(-n*(e.drift?5.5:9))),i.w=-T*B,i.vx=Math.sin(P)*y,i.vz=Math.cos(P)*y}else{m&&i.driftTime>.8&&(u+=Math.min(4.5,i.driftTime*2)),i.driftTime=0;let E=-i.steer*Math.min(g/5,1)*Math.min(29/Math.max(g,13),1.9)*(i.grip??1)*Math.sign(u||1);!s&&Math.abs(e.steer)<.05&&u>10&&(E+=je(hn(t.at(i.s).yaw-i.yaw),-.5,.5)*1.1),i.w=cn(i.w,E,1-Math.exp(-n*10));let T=Math.exp(-n*7),A=Math.abs(f)*(1-T);f*=T,u+=A*.3*Math.sign(u),i.vx=a*u+c*f,i.vz=l*u+h*f,i.yaw+=i.w*n}if(i.x+=i.vx*n,i.z+=i.vz*n,s){Bg(i,t,n,r,o);return}let M=t.locate(i.x,i.z,i.i),v=12.8-1.15;if(Math.abs(M.lat)>v){let E=Math.sign(M.lat),T=-t.tz[M.i]*E,A=t.tx[M.i]*E,S=i.vx*T+i.vz*A;if(i.x-=T*(Math.abs(M.lat)-v),i.z-=A*(Math.abs(M.lat)-v),S>0){i.hit=S;let _=1-je(S*.012,.002,.25);i.vx=(i.vx-T*S*1.3)*_,i.vz=(i.vz-A*S*1.3)*_;let y=i.vx*t.tx[M.i]+i.vz*t.tz[M.i]>=0?0:Math.PI;if(i.yaw+=hn(Math.atan2(t.tx[M.i],t.tz[M.i])+y-i.yaw)*Math.min(1,S*.05),S>7&&(i.drifting=!1),S>kg&&!i.ghost){Hi(i,t,-E,Math.hypot(i.vx,i.vz)*.7);return}}M=t.locate(i.x,i.z,i.i)}Md(i,t,M)}function Md(i,e,t){let n=t.s-i.s;n>e.length/2&&(n-=e.length),n<-e.length/2&&(n+=e.length),i.prog+=n,i.s=t.s,i.i=t.i,i.lat=t.lat;let s=Math.sin(i.yaw),r=Math.cos(i.yaw);i.vf=i.vx*s+i.vz*r,i.vr=-i.vx*r+i.vz*s}function Bg(i,e,t,n,s){let r=e.free,o=r.height(n,s),a=r.height(i.x,i.z);a-i.y>.9&&(i.hit=Math.hypot(i.vx,i.vz),i.hx=-i.vx/(i.hit||1),i.hz=-i.vz/(i.hit||1),i.x=n,i.z=s,i.vx*=-.3,i.vz*=-.3,a=o);for(let h of[1.25,-1.25]){let u=r.hit(i.x+Math.sin(i.yaw)*h,i.z+Math.cos(i.yaw)*h,1.05);if(!u)continue;i.x+=u.nx*u.depth,i.z+=u.nz*u.depth;let f=-(i.vx*u.nx+i.vz*u.nz);f<=0||(f>i.hit&&(i.hit=f,i.hx=u.nx,i.hz=u.nz),i.vx+=u.nx*f*1.3,i.vz+=u.nz*f*1.3,u.wall&&Math.hypot(i.vx,i.vz)>6&&(i.yaw+=hn(Math.atan2(i.vx,i.vz)+(i.vf<0?Math.PI:0)-i.yaw)*Math.min(1,f*.05)))}i.hit>7&&(i.drifting=!1);let l=1.2;i.gx=je((r.height(i.x+l,i.z)-r.height(i.x-l,i.z))/(2*l),-.6,.6),i.gz=je((r.height(i.x,i.z+l)-r.height(i.x,i.z-l))/(2*l),-.6,.6);let c=i.air;if(i.vy-=17*t,i.y+=i.vy*t,i.y<=a){let h=i.hit?0:Math.min((a-o)/t,Math.hypot(i.vx,i.vz)*.3);c&&(i.land=Math.max(0,h-i.vy),i.jumped=Math.hypot(i.x-i.jx,i.z-i.jz)),i.vy=h,i.y=a}i.air=i.y>a&&(c||i.y-a>.35),i.air&&!c&&(i.jx=i.x,i.jz=i.z),Md(i,e,e.locate(i.x,i.z))}function xb(i,e){if(i.wreck=null,i.ghost=Ja,e.free)i.y=e.free.height(i.x,i.z);else{let n=je(i.lat,-6,6),s=e.at(i.s,n);i.x=s.x,i.z=s.z,i.yaw=s.yaw}let t=e.free?8:24;Object.assign(i,{vx:Math.sin(i.yaw)*t,vz:Math.cos(i.yaw)*t,vy:0,w:0,vr:0,vf:t,steer:0,drifting:!1,boosting:!1,air:!1,driftTime:0}),Md(i,e,e.locate(i.x,i.z))}function bh(i,e,t,n){return{s:e,prog:e,lat:t,home:t,v:0,skill:n,k:0,braking:!1,x:0,z:0,yaw:0,bump:0,y:0,dl:0,wreck:null,ghost:0,attack:0,mood:14+Math.random()*25,...i.at(e,t)}}var Vg=2.3,Ja=2,Gg=(i,e)=>e.free?{tx:Math.sin(i.yaw),tz:Math.cos(i.yaw)}:e.at(i.s);function Hi(i,e,t,n){let s=Gg(i,e),r=n*1.14,o=t*(5+Math.random()*3);i.wreck={t:0,x:i.x,y:.6+(i.y??0),z:i.z,vx:s.tx*r-s.tz*o,vz:s.tz*r+s.tx*o,vy:5.5+Math.random()*2.5,yaw:i.yaw,roll:0,pitch:0,wyaw:(Math.random()-.5)*5,wroll:t*(6+Math.random()*3),wpitch:t?0:5+Math.random()*2,ground:!1},i.braking=i.drifting=i.boosting=!1,i.attack=0}function Qa(i,e,t){let n=i.wreck;n.t+=t,n.vy-=16*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.roll+=n.wroll*t,n.pitch+=n.wpitch*t,n.yaw+=n.wyaw*t;let s=e.free,r=(s?s.height(n.x,n.z):0)+Math.max(.6*Math.abs(Math.cos(n.roll))+1.15*Math.abs(Math.sin(n.roll)),2.1*Math.abs(Math.sin(n.pitch)));if(n.ground=n.y<=r,n.ground){n.y=r,n.vy=n.vy<-2?n.vy*-.35:0;let h=Math.exp(-t*.75),u=Math.exp(-t*1.7);n.vx*=h,n.vz*=h,n.wroll*=u,n.wpitch*=u,n.wyaw*=u}let o=s?.hit(n.x,n.z,1.4);if(o){n.x+=o.nx*o.depth,n.z+=o.nz*o.depth;let h=-(n.vx*o.nx+n.vz*o.nz);h>0&&(n.vx+=o.nx*h*1.4,n.vz+=o.nz*h*1.4)}let a=e.locate(n.x,n.z,s?void 0:e.idx(i.s)),l=12.8-1.6;if(!s&&Math.abs(a.lat)>l){let h=Math.sign(a.lat),u=-e.tz[a.i]*h,f=e.tx[a.i]*h,d=n.vx*u+n.vz*f;n.x-=u*(Math.abs(a.lat)-l),n.z-=f*(Math.abs(a.lat)-l),d>0&&(n.vx-=u*d*1.4,n.vz-=f*d*1.4)}let c=a.s-(i.s%e.length+e.length)%e.length;return c>e.length/2&&(c-=e.length),c<-e.length/2&&(c+=e.length),i.s+=c,i.prog+=c,i.lat=s?a.lat:je(a.lat,-l,l),i.i=a.i,i.y=Math.max(0,n.y-.6),i.x=n.x,i.z=n.z,i.v=Math.hypot(n.vx,n.vz),n.t>Vg}function bd(i,e,t,n,s){if(i.wreck){Qa(i,n,s)&&Object.assign(i,{wreck:null,ghost:Ja,v:30,lat:i.home,bump:0,y:0});return}i.ghost=Math.max(0,i.ghost-s);let r=76*i.skill;for(let u=0;u<110;u+=10){let f=Math.abs(n.k[n.idx(i.s+u)]),d=Math.sqrt(33*i.skill/Math.max(f,8e-4));r=Math.min(r,Math.sqrt(d*d+30*u))}r*=je(1-(i.prog-t.prog)*.0011,.95,1.1);let o=i.home+je(n.at(i.s+25).k*420,-5,5);for(let u of[...e,t]){if(u===i||u.wreck||u.ghost>0)continue;let f=u.prog-i.prog;f>-1&&f<14&&Math.abs(u.lat-i.lat)<2.6&&(o=u.lat+(i.lat>=u.lat?3.2:-3.2),Math.abs(o)>12.8-3&&(o=u.lat-Math.sign(o)*3.2),f<7&&f>0&&(r=Math.min(r,(u.v??u.vf)*.97)))}let a=t.lat-i.lat;i.mood-=s,i.attack=Math.max(0,i.attack-s),i.mood<0&&!t.wreck&&!t.ghost&&t.vf>25&&Math.abs(t.prog-i.prog)<4&&Math.abs(a)>2.4&&Math.abs(a)<7&&(i.attack=1.2,i.mood=25+Math.random()*25),i.attack&&(o=t.lat,r=Math.max(r,t.vf)),i.braking=r<i.v-1.5,i.v+=je(r-i.v,-24*s,13.5*Math.max(.1,1-(i.v/88)**2)*s),i.bump*=Math.exp(-s*3);let l=i.attack?7:4,c=i.dl=je((je(o,3-12.8,12.8-3)-i.lat)*(i.attack?4:1.3),-l,l)*Math.min(1,i.v/12)+i.bump;i.lat=je(i.lat+c*s,1.4-12.8,12.8-1.4),i.s+=i.v*s,i.prog+=i.v*s;let h=n.at(i.s,i.lat);i.x=h.x,i.z=h.z,i.k=h.k,i.yaw=h.yaw-je(c/Math.max(i.v,8),-.25,.25)}function wd(i,e,t){if(e.wreck||e.ghost>0||i.wreck||i.ghost>0||Math.abs((i.y??0)-(e.y??0))>1.5)return 0;let n=i.x-e.x,s=i.z-e.z;if(n*n+s*s>30)return 0;let r=Gg(e,t),o=n*r.tx+s*r.tz,a=-n*r.tz+s*r.tx,l=4.35-Math.abs(o),c=2.15-Math.abs(a);if(l<=0||c<=0)return 0;let h=i.vx*r.tx+i.vz*r.tz,u=i.boosting||i.drifting;if(c<l){let p=Math.sign(a)||1,x=(i.vx*r.tz-i.vz*r.tx)*p;if(x>(u?1.5:3.5))return Hi(e,t,-p,Math.max(h,e.v)),6+x;if(e.attack&&e.dl*p>3)return e.attack=0,Hi(i,t,p,i.vf),10;let g=c*.6;i.x+=-r.tz*p*g,i.z+=r.tx*p*g,e.lat-=p*c*.4,e.bump=-p*2.5;let m=1.2;return i.vx+=-r.tz*p*m,i.vz+=r.tx*p*m,1.5}let f=Math.sign(o),d=h-e.v;return f>0&&h<-8&&e.v>10&&d<-30?(Hi(e,t,0,e.v*.5),Hi(i,t,0,12),20):f<0&&d>(u?2.5:8)?(Hi(e,t,0,h),i.vx*=.92,i.vz*=.92,6+d):(i.x+=r.tx*f*l,i.z+=r.tz*f*l,d*f<0&&(i.vx-=r.tx*d*.55,i.vz-=r.tz*d*.55,e.v+=d*.5),Math.abs(d))}function el(i,e){if(i.ghost>0||e.ghost>0||Math.abs(i.y-e.y)>1.4||Math.abs(i.x-e.x)>5||Math.abs(i.z-e.z)>5)return null;let t=Math.sin(i.yaw),n=Math.cos(i.yaw),s=Math.sin(e.yaw),r=Math.cos(e.yaw),o=null,a=0;for(let g of[1.3,0,-1.3])for(let m of[1.3,0,-1.3]){let w=i.x+t*g-e.x-s*m,M=i.z+n*g-e.z-r*m,v=Math.hypot(w,M)||.01;2.04-v>a&&(a=2.04-v,o={nx:w/v,nz:M/v,x:i.x+t*g-w/2,z:i.z+n*g-M/2})}if(!o)return null;let{nx:l,nz:c,x:h,z:u}=o,f=e.net?e.net.vx:s*e.v+e.kx,d=e.net?e.net.vz:r*e.v+e.kz,p=-((i.vx-f)*l+(i.vz-d)*c);if(i.x+=l*a*.5,i.z+=c*a*.5,e.net||(e.x-=l*a*.5,e.z-=c*a*.5),o.v=Math.max(0,p),p<=0)return o;let x=p*.6;return i.vx+=l*x,i.vz+=c*x,i.yaw+=je(((u-i.z)*l-(h-i.x)*c)*x*.006,-.12,.12),p>8&&(i.drifting=!1),e.net||(e.kx-=l*x,e.kz-=c*x,e.kw=je(e.kw-((u-e.z)*l-(h-e.x)*c)*x*.11,-4,4),e.daze=Math.max(e.daze,Math.min(2.2,p*.1))),o}function Sd(i,e){let t={x:i.x,z:i.z,y:0,yaw:i.yaw,v:0,vy:0,air:!1},n=Math.sin(i.yaw),s=Math.cos(i.yaw);for(let[r,o]of[[1.7,0],[-1.7,0],[0,-3],[0,3]]){let a=i.x+s*r+n*o,l=i.z-n*r+s*o;if(!e.free.hit(a,l,.4))return Object.assign(t,{x:a,z:l,y:e.free.height(a,l)})}return null}function Ed(i,e,t,n,s){let r=t.free,o=i.x,a=i.z;i.yaw-=e.turn*2.7*n;let l=e.walk>0?e.walk*(e.run?6.4:2.3):e.walk*1.5;i.v+=je(l-i.v,-16*n,12*n),i.x+=Math.sin(i.yaw)*i.v*n,i.z+=Math.cos(i.yaw)*i.v*n;for(let h of s){let u=i.x-h.x,f=i.z-h.z,d=Math.sin(h.yaw),p=Math.cos(h.yaw),x=u*d+f*p,g=u*p-f*d,m=2.6-Math.abs(x),w=1.35-Math.abs(g);if(!(m<=0||w<=0||i.y>1.3||h.wreck))if(w<m){let M=Math.sign(g)||1;i.x+=p*M*w,i.z-=d*M*w}else{let M=Math.sign(x)||1;i.x+=d*M*m,i.z+=p*M*m}}for(let h=0;h<2;h++){let u=r.hit(i.x,i.z,.35);u&&(i.x+=u.nx*u.depth,i.z+=u.nz*u.depth)}let c=r.height(i.x,i.z);c-i.y>.6&&(i.x=o,i.z=a,i.v=0,c=r.height(o,a)),e.jump&&!i.air&&(i.vy=5,i.air=!0),(i.air||i.y>c+.3)&&(i.vy-=14*n,i.y+=i.vy*n,i.air=i.y>c),i.air||(i.y=c,i.vy=0)}var Bn=new L(Math.cos(.62832)*.945,.326,Math.sin(.62832)*.945).normalize(),kn=1,Sh=7,ht=()=>(Sh=Sh*16807%2147483647,Sh/2147483647),Si=(i,e,t)=>{let n=je((i-e)/(t-e),0,1);return n*n*(3-2*n)};function vb(i,e,t=ht){let n=Array.from({length:e*e},t),s=new Float32Array(i*i),r=o=>o*o*(3-2*o);for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=a/i*e,c=o/i*e,h=l|0,u=c|0,f=r(l-h),d=r(c-u),p=(h+1)%e,x=(u+1)%e;s[o*i+a]=cn(cn(n[u*e+h],n[u*e+p],f),cn(n[x*e+h],n[x*e+p],f),d)}return s}function Ps(i,e){let t=new Float32Array(i*i);for(let[n,s]of e){let r=vb(i,n);for(let o=0;o<t.length;o++)t[o]+=r[o]*s}return t}function Id(i,e){let t=new Uint8Array(i*i*4);for(let s=0;s<i*i;s++){let r=e(s%i,s/i|0,s);for(let o=0;o<4;o++)t[s*4+o]=je(r[o],0,1)*255}let n=new Li(t,i,i);return n.wrapS=n.wrapT=ai,n.magFilter=Ot,n.minFilter=wn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function yb(){let e=Ps(512,[[170,.55],[96,.3],[12,.25]]),t=Ps(512,[[128,.6],[40,.4]]),n=(s,r)=>e[(r+512)%512*512+(s+512)%512];return Id(512,(s,r,o)=>[.5+(n(s+1,r)-n(s-1,r))*1.1,.5+(n(s,r+1)-n(s,r-1))*1.1,e[o],t[o]])}function _b(){let e=Ps(512,[[7,.5],[19,.24],[48,.1],[130,.1],[256,.06]]),t=Ps(512,[[7,.5],[19,.24]]),n=(s,r)=>e[(r+512)%512*512+(s+512)%512];return Id(512,(s,r,o)=>[.5+(n(s+1,r)-n(s-1,r))*2.2,.5+(n(s,r+1)-n(s,r-1))*2.2,e[o],.72+(e[o]-t[o])*2+(t[o]-.37)*.6])}function Mb(){let e=Ps(256,[[4,.5],[8,.25],[16,.15],[32,.1]]),t=Ps(256,[[16,.4],[32,.3],[64,.2],[128,.1]]),n=Ps(256,[[6,.55],[13,.3],[40,.15]]),s=Ps(256,[[128,.6],[64,.4]]);return Id(256,(r,o,a)=>[e[a],t[a],n[a],s[a]])}var Co=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new vi(n);return s.colorSpace=zt,s.anisotropy=8,s},tn={tNoise:{value:null},tAsphalt:{value:null},tSnow:{value:null},tRefl:{value:null},uReflMat:{value:new Ye},uReflOn:{value:1},uTime:{value:0},uGallery:{value:new ge},uWet:{value:1},uLamp:{value:new lt(30,0,12.8-2.6,8.4)}},Td=`
uniform sampler2D tRefl; uniform mat4 uReflMat; uniform float uReflOn;
vec3 planar(vec3 wp, vec2 slope, float rough){
  vec4 q = uReflMat * vec4(wp, 1.); vec2 uv = q.xy / q.w + slope * .09;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), l = rough * 7.; vec3 c = vec3(0.);
  // rough wet surfaces smear reflections vertically, so take taps along the screen's y axis
  for (int i = 0; i < 6; i++) { float t = (float(i) + j) / 6.; c += min(textureLod(tRefl, uv + vec2(0., (t - .35) * rough * .22), l * .72).rgb, vec3(24.)); }
  return c / 6.;
}
`,Ad=`
uniform sampler2D tSnow;
vec4 snowTex(vec2 p){ vec4 a = texture2D(tSnow, p * .11), b = texture2D(tSnow, p.yx * .43 + .3); return a * .6 + b * .4; }
vec3 snowLight(vec3 alb, vec3 n, vec3 v, vec3 l, vec3 lit, vec3 sun, vec3 p, float dist){
  float nl = dot(n, l), wrap = saturate((nl + .55) / 1.55) - saturate(nl), thru = pow(saturate(dot(v, -l)), 5.) * saturate(.6 - nl);
  vec3 s = alb * RECIPROCAL_PI * mix(sun * .3, lit, .7) * (wrap * vec3(.3, .55, .95) + thru * vec3(.5, .62, .8));
  vec2 g = p.xz * 38., i = floor(g); float r = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), k = pow(saturate(1. - abs(fract(r * 7. + dot(v, vec3(3.1, 5.7, 2.3))) - .5) * 14.), 2.) * step(.93, r) * smoothstep(.45, .1, length(fract(g) - .5));
  return s + lit * k * .5 * smoothstep(22., 4., dist);
}
`,Rd=(i,e)=>`reflectedLight.directDiffuse += ${e} * snowLight(${i}, geometryNormal, geometryViewDir, directionalLights[0].direction, directLight.color, directionalLights[0].color, vW, length(vViewPosition));`;function Gi(i,{vert:e="",vertMain:t="",frag:n="",albedo:s="",rough:r="",normal:o="",light:a=""}){return i.onBeforeCompile=l=>{Object.assign(l.uniforms,tn),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;${e}`).replace("#include <fog_vertex>",`#include <fog_vertex>
vec4 wp4 = vec4(transformed, 1.);
#ifdef USE_INSTANCING
wp4 = instanceMatrix * wp4;
#endif
vW = (modelMatrix * wp4).xyz;${t}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D tNoise, tAsphalt; uniform float uTime; uniform vec2 uGallery; uniform float uWet; uniform vec4 uLamp;${n}`).replace("#include <map_fragment>",`#include <map_fragment>
${s}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${o}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${a}`)},i.customProgramCacheKey=()=>s+r+o+a+n,i}function Wg(i,{detail:e,theme:t,title:n}){Sh=7;let s=t==="snow",r=s||t==="alpine",o=s?60:-60,a=t==="canyon",l=t==="city",c=i.free;tn.uWet.value=a?.3:s?.75:1;let h=12.8+5;tn.tNoise.value??=Mb(),tn.tAsphalt.value??=yb(),s&&(tn.tSnow.value??=_b());let u=new Lt,f=new At,d=(k,te,de={})=>{let I=new gt(k,te);return Object.assign(I,de),u.add(I),I};function p(k,te=0,de=i.N,I=1){let X=[],V=[],D=[],F=k.length;for(let G=0;G<=de;G++){let W=(te+G+i.N)%i.N;for(let[oe,he]of k)X.push(i.x[W]-i.tz[W]*oe*I,he,i.z[W]+i.tx[W]*oe*I),V.push(oe*I,(te+G)*i.step,i.k[W])}for(let G=0;G<de;G++)for(let W=0;W<F-1;W++){let oe=G*F+W,he=oe+F;I>0?D.push(oe,oe+1,he,oe+1,he+1,he):D.push(oe,he,oe+1,oe+1,he,he+1)}let J=new mt;return J.setAttribute("position",new Ze(X,3)),J.setAttribute("aRoad",new Ze(V,3)),J.setIndex(D),J.computeVertexNormals(),J}let x=76,g=0;{let k=1e9;for(let te=0;te<i.N;te++){let de=0;for(let V=0;V<x;V++)de=Math.max(de,Math.abs(i.k[(te+V)%i.N]));let I=-i.tz[te]*Bn.x+i.tx[te]*Bn.z,X=te*i.step;X>300&&X<i.length-300&&I>.45&&de-I*.004<k&&(k=de-I*.004,g=te)}}tn.uGallery.value.set(...r?[g*i.step,(g+x)*i.step]:[-9999,-9998]);let m=Gi(new ct({color:16777215,roughness:1,metalness:0}),{vert:"attribute vec3 aRoad; varying vec3 vRoad;",vertMain:"vRoad = aRoad;",frag:"varying vec3 vRoad;"+Td+(s?Ad:"")+`
      float line(float x, float c, float w){ float f = fwidth(x); return smoothstep(w + f, w - f, abs(x - c)); }`,albedo:`
      vec4 as = texture2D(tAsphalt, vW.xz * .42), mac = texture2D(tNoise, vW.xz * .006), fine = texture2D(tNoise, vW.xz * .05);
      float lat = vRoad.x, al = abs(lat);
      float lane = smoothstep(1.1, .2, abs(mod(al, 7.2) - 3.6)) * .12;                       // polished wheel tracks
      float puddle = smoothstep(.53, .64, texture2D(tNoise, vW.xz * .021).b + (mac.r - .5) * .55 + lane * .5 + smoothstep(8.5, 11., al) * .06 - (1. - uWet) * .11);
      float wet = clamp((.45 + mac.g * .3 + lane) * uWet + puddle, 0., 1.);
      vec3 alb = mix(vec3(.052, .054, .058), vec3(.12, .117, .112), as.w * .6 + as.z * .3) * (.8 + fine.g * .4);
      float paint = 0.;
      paint += line(al, ${(10.8-.45).toFixed(2)}, .09);
      ${c?`float run = mod(vRoad.y, ${Vi.toFixed(2)}), ends = min(run, ${Vi.toFixed(2)} - run); // zebra crossing and stop line where the street meets a junction
      paint = max(paint * step(6.5, ends), step(1.2, ends) * step(ends, 4.4) * step(.5, fract(lat / 1.3)) * step(al, 10.4)); paint = max(paint, step(5.6, ends) * step(ends, 6.1) * step(al, 10.4));`:""}
      paint += line(al, 3.6, .07) * step(fract(vRoad.y / 12.), .4)${c?" * step(6.5, ends)":""};
      paint *= smoothstep(.2, .5, fine.g + as.z * .35);
      alb = mix(alb, vec3(.62), paint * .85);
      float bend = smoothstep(.0045, .0065, abs(vRoad.z)), kerb = bend * smoothstep(${(10.8-.02).toFixed(2)}, ${(10.8+.02).toFixed(2)}, al) * step(al, ${(10.8+1.1).toFixed(2)});
      alb = mix(alb, mix(vec3(.6), vec3(.5, .012, .015), step(.5, fract(vRoad.y / 3.))), kerb * .92);
      float sl = step(abs(vRoad.y - 1.), 1.) * step(al, ${10.8.toFixed(2)});       // start line
      alb = mix(alb, vec3(mod(floor(vRoad.y) + floor(lat / 1.), 2.) * .7 + .02), sl * .9);
${s?`
      vec4 sw = snowTex(vW.xz); float ns = mac.g * .5 + fine.r * .5; // ploughed: packed snow on the shoulders and between the wheel tracks, ice where water froze
      float inS = step(uGallery.x, vRoad.y) * step(vRoad.y, uGallery.y), pack = smoothstep(.0, .22, (al - 11.3) * .5 + (ns - .5) * 1.5 + sw.z * .5 - .18);
      pack = max(pack, smoothstep(.56, .68, fine.b * .55 + sw.z * .45 + (ns - .5) * .5 - lane * .9) * .62 * step(al, 10.1)); pack *= (1. - inS) * (1. - sl); puddle *= 1. - pack;
      `:""}diffuseColor.rgb = alb * mix(1., .55, wet * (1. - paint * .6));${s?" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.6, .72, .8) * .32, puddle * .45); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .66, .72) * (.6 + sw.w * .45), pack);":""}`,rough:`roughnessFactor = mix(mix(.68, .3, wet), .035, puddle); roughnessFactor = mix(roughnessFactor, .34, max(paint, kerb) * (1. - puddle));${s?" roughnessFactor = mix(roughnessFactor, .07 + sw.z * .1, puddle); roughnessFactor = mix(roughnessFactor, .8, pack);":""}`,normal:`
      vec2 slope = (as.xy - .5) * mix(.75, .025, puddle) * smoothstep(90., 8., length(vViewPosition));
      ${s?"slope += (sw.xy - .5) * mix(puddle * .12, 1.1, pack) * smoothstep(120., 10., length(vViewPosition));":""}float rip = uTime * 1.6; vec2 rq = vW.xz * 1.3;
      slope += ${s?"0. * ":""} puddle * .006 * vec2(sin(rq.x * 5. + rip * 3.) + sin(rq.y * 7. - rip * 4.), cos(rq.y * 6. + rip * 3.5) + cos(rq.x * 8. + rip * 2.));
      normal = normalize((viewMatrix * vec4(-slope.x, 1., -slope.y, 0.)).xyz);`,light:`
      float inG = smoothstep(uGallery.x, uGallery.x + 12., vRoad.y) * smoothstep(uGallery.y, uGallery.y - 12., vRoad.y);
      reflectedLight.indirectDiffuse *= 1. - .5 * inG;
      float nv = saturate(dot(geometryNormal, geometryViewDir));
      float fr = .025 + .975 * pow(1. - nv, 5.); fr *= mix(.34 * mix(.25, 1., wet), 1., smoothstep(.45, .04, roughnessFactor));
      vec2 lq = vec2(al - uLamp.z, (fract(vRoad.y / uLamp.x) - .5) * uLamp.x); float lh = uLamp.w * uLamp.w; // street-light pools
      reflectedLight.directDiffuse += diffuseColor.rgb * uLamp.y * pow(lh / (lh + dot(lq, lq)), 2.) * vec3(1., .74, .48);
      vec3 mir = planar(vW, slope, roughnessFactor) * fr;${s?" mir = min(mir, vec3(1.6)) * (1. - pack * .8);":""}
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular * (1. - .5 * inG), mir, uReflOn);${s?Rd("diffuseColor.rgb","pack"):""}`});d(c?M():p([[-12.8-.3,-.02],[-10.8-1.1,0],[-10.8,0],[0,0],[10.8,0],[10.8+1.1,0],[12.8+.3,-.02]]),m,{receiveShadow:!0,frustumCulled:!1}).layers.set(kn);function M(){let k=[],te=[],de=[],I=12.8+.3,X=Vi,V=(F,J)=>{let G=k.length/3;F.forEach(([W,oe],he)=>{k.push(W,0,oe),te.push(...J[he],0)}),de.push(G,G+1,G+2,G,G+2,G+3)};for(let F of c.segs){let J=[[-X/2,-I],[X/2,-I],[X/2,I],[-X/2,I]];V(J.map(([G,W])=>{let oe=F.at(G,W);return[oe.x,oe.z]}),J.map(([G,W])=>[W,X*20.5+G]))}for(let F=-at;F<=at;F++)for(let J=-at;J<=at;J++){let G=F*it,W=J*it;V([[G-12.8,W-12.8],[G+12.8,W-12.8],[G+12.8,W+12.8],[G-12.8,W+12.8]],[[.4,X*20.5],[.6,X*20.5],[.6,X*20.5+.1],[.4,X*20.5+.1]])}for(let F=0;F<de.length;F+=3){let[J,G,W]=[de[F],de[F+1],de[F+2]].map(oe=>oe*3);(k[G]-k[J])*(k[W+2]-k[J+2])-(k[G+2]-k[J+2])*(k[W]-k[J])>0&&([de[F+1],de[F+2]]=[de[F+2],de[F+1]])}let D=new mt;return D.setAttribute("position",new Ze(k,3)),D.setAttribute("aRoad",new Ze(te,3)),D.setIndex(de),D.computeVertexNormals(),D}let v=0;for(let k=0;k<i.N;k++){let te=(k+1)%i.N;v+=i.x[k]*i.z[te]-i.x[te]*i.z[k]}let E=tn.tNoise.value.image.data,T=(k,te,de)=>{let I=(k%256+256)%256,X=(te%256+256)%256,V=I|0,D=X|0,F=I-V,J=X-D,G=(W,oe)=>E[((oe&255)*256+(W&255))*4+de]/255;return cn(cn(G(V,D),G(V+1,D),F),cn(G(V,D+1),G(V+1,D+1),F),J)},A=(k,te)=>{let de=1e9,I=0;for(let V=0;V<i.N;V+=6){let D=(i.x[V]-k)**2+(i.z[V]-te)**2;D<de&&(de=D,I=V)}let X=-(k-i.x[I])*i.tz[I]+(te-i.z[I])*i.tx[I];return[Math.sqrt(de),X*v>0]},S=(k,te)=>{let[de,I]=A(k,te),X=Math.hypot((k-o)/215,(te+45)/125),V=Math.hypot(k,te)||1,D=(k*Bn.x+te*Bn.z)/V/Math.hypot(Bn.x,Bn.z),F=cn(1,s?.42:.16,Si(D,.72,.95)),J=1-Math.abs(T(k*.075+31,te*.075+7,0)*2-1)*1.6,G=T(k*.35,te*.35,1)-.5;if(l)return-.07;if(a){let oe=T(k*.11+90,te*.11+40,0)*.75+T(k*.45,te*.45,1)*.25,he=Si(de,26,80),C=Si(oe,.47,.51),b=Si(oe,.56,.6),z=Si(oe,.65,.69);return Si(de,h,45)*T(k*.4,te*.4,1)*4+he*(C*26+b*34+z*38)*(I?.8:1.15)*cn(F,1,.25)+Si(de,330,700)*120*F-.07}let W=Si(de,h,65)*(T(k*.3,te*.3,0)-.28)*9;return W+=Si(de,40,520)**1.25*(120+J*170+G*60)*F*(I?.22:1),W=cn(W,-9,Si(X,1.18,.8)*Si(de,h-1,44)),W-.07},_=2800,y=c?60:(a?1.3:1)*(e>.6?300:200)|0,P=new Qt(_,_,y,y).rotateX(-Math.PI/2),N=P.attributes.position;for(let k=0;k<N.count;k++){let te=X=>{let V=X/(_/2);return(V*.55+V**3*.45)*_/2},de=te(N.getX(k)),I=te(N.getZ(k));N.setXYZ(k,de,S(de,I),I)}P.computeVertexNormals(),P.computeBoundingSphere();let B=Gi(new ct({roughness:.95,metalness:0}),{vert:"varying vec3 vN;",vertMain:"vN = normal;",frag:"varying vec3 vN;"+(s?Ad:""),albedo:`
      vec4 n1 = texture2D(tNoise, vW.xz * .012), n2 = texture2D(tNoise, vW.xz * .11), n3 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 1.7) * .021), n4 = texture2D(tNoise, vW.xz * .7);
      float up = normalize(vN).y, rk = smoothstep(.86, .7, up + (n1.g - .5) * .25), sn = 0.; vec3 alb;`+(s?`
      vec4 sw = snowTex(vW.xz); vec3 rock = mix(vec3(.06, .062, .07), vec3(.2, .2, .205), n3.g * .7 + n2.g * .3) * (.7 + n3.r * .6);
      sn = smoothstep(.5, .72, up + (n2.g - .5) * .45 + (n1.g - .5) * .3); // snow lies wherever it is not too steep
      alb = mix(rock, vec3(.66, .7, .76) * (.62 + sw.w * .45), sn);`:r?`
      vec3 grass = mix(vec3(.055, .075, .02), vec3(.17, .135, .042), smoothstep(.35, .65, n1.r)) * (.55 + n2.g * .55 + n4.g * .5);
      vec3 rock = mix(vec3(.085, .082, .085), vec3(.23, .215, .2), n3.g * .7 + n2.g * .3) * (.7 + n3.r * .6);
      vec3 soil = vec3(.09, .068, .046) * (.6 + n2.g * .8);
      sn = smoothstep(95., 150., vW.y + (n1.r - .5) * 120.) * smoothstep(.55, .78, up + (n2.g - .5) * .3);
      alb = mix(grass, rock, rk); alb = mix(alb, soil, smoothstep(1.1, -.4, vW.y + (n2.r - .5) * 1.6) * smoothstep(-.02, -.3, vW.y) * .9 + smoothstep(.62, .75, n2.g) * .35 * (1. - rk));
      alb = mix(alb, vec3(.72, .76, .82), sn);`:a?`
      vec3 sand = mix(vec3(.33, .155, .07), vec3(.47, .27, .14), n1.r) * (.65 + n2.g * .4 + n4.g * .25);
      float y = vW.y + (n1.g - .5) * 7. + (n2.r - .5) * 1.5, band = texture2D(tNoise, vec2(.37, y * .021)).g, thin = texture2D(tNoise, vec2(.71, y * .075)).g;
      vec3 strata = mix(vec3(.22, .062, .028), vec3(.52, .23, .1), smoothstep(.35, .65, band)); strata = mix(strata, vec3(.62, .4, .24), smoothstep(.6, .7, thin) * .7) * (.55 + n3.g * .75);
      alb = mix(sand, strata, rk);`:`
      alb = vec3(.06, .061, .065) * (.7 + n2.g * .6); vec2 tile = abs(fract(vW.xz / 2.4) - .5); alb *= 1. - .4 * smoothstep(.475, .49, max(tile.x, tile.y));`)+" diffuseColor.rgb = alb;",rough:l?"roughnessFactor = .32;":s?"roughnessFactor = mix(.9, .62 + sw.z * .3, sn);":"roughnessFactor = mix(.95, .55, sn);",normal:`{ vec2 e = (vec2(texture2D(tNoise, vW.xz * .11 + vec2(.004, 0.)).g, texture2D(tNoise, vW.xz * .11 + vec2(0., .004)).g) - n2.g) * mix(${l?".35":s?"1.":"3."}, 7., rk) * smoothstep(400., 20., length(vViewPosition));${s?" e -= (sw.xy - .5) * 1.3 * sn * smoothstep(160., 10., length(vViewPosition));":""}
      vec3 wn = normalize(normalize(vN) + vec3(-e.x, 0., -e.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz); }`,light:s?Rd("diffuseColor.rgb","sn"):""});if(d(P,B,{receiveShadow:!0}),r){let k=s?Gi(new ct({roughness:.1,metalness:0}),{frag:Td+Ad,albedo:`vec4 sw = snowTex(vW.xz), a = texture2D(tNoise, vW.xz * .009), b = texture2D(tNoise, vW.xz * .031 + a.rg * .12), k = texture2D(tNoise, vW.zx * .083 + b.rg * .1);
      float fw = length(vViewPosition) * .00006, sn = smoothstep(.5, .6, a.r * .6 + b.g * .3 + sw.z * .25 - .06);
      float crack = max(smoothstep(.007 + fw, .001, abs(a.g - .5)), max(smoothstep(.011 + fw, .002, abs(b.r - .52)) * .75, smoothstep(.014 + fw, .002, abs(k.g - .5)) * .4));
      diffuseColor.rgb = mix(vec3(.012, .05, .062), vec3(.05, .13, .15), b.b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .56, .6), crack * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .7, .76) * (.62 + sw.w * .45), sn);`,rough:"roughnessFactor = mix(.06 + k.r * .12 + crack * .3, .8, sn);",normal:"vec2 slope = (sw.xy - .5) * mix(.05, 1.1, sn) * smoothstep(300., 20., length(vViewPosition)); normal = normalize((viewMatrix * vec4(-slope.x, 1., -slope.y, 0.)).xyz);",light:`float fr = .03 + .97 * pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.); reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, planar(vW, slope, roughnessFactor) * fr * (1. - sn), uReflOn); ${Rd("diffuseColor.rgb","sn")}`}):Gi(new ct({color:333338,roughness:.06,metalness:0}),{frag:Td,normal:`vec2 slope = (texture2D(tNoise, vW.xz * .03 + uTime * .006).rg + texture2D(tNoise, vW.zx * .047 - uTime * .008).gr - 1.) * .11 * smoothstep(700., 60., length(vViewPosition));
      normal = normalize((viewMatrix * vec4(-slope.x, 1., -slope.y, 0.)).xyz);`,light:`float fr = .02 + .98 * pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, planar(vW, slope * .8, .1) * fr, uReflOn);`}),te=d(new Qt(620,420).rotateX(-Math.PI/2),k);te.position.set(o,-1.1,-45),te.layers.set(kn)}function O(k,te,de,I,X={}){let V=new Map;for(let D of de){let F=Math.floor(D.x/I)+","+Math.floor(D.z/I);(V.get(F)??V.set(F,[]).get(F)).push(D)}for(let D of V.values()){let F=new Di(k,te,D.length);D.forEach((J,G)=>{f.position.set(J.x,J.y,J.z),f.rotation.set(J.tilt??0,J.r??0,0),f.scale.set(J.s??1,J.h??J.s??1,J.s??1),f.updateMatrix(),F.setMatrixAt(G,f.matrix),J.c&&F.setColorAt(G,J.c)}),F.computeBoundingSphere(),F.castShadow=X.cast??!0,F.receiveShadow=!0,X.layer&&F.layers.set(X.layer),u.add(F)}}let j=Co(512,512,(k,te,de)=>{k.lineCap="round";let I=(X,V,D,F,J,G)=>{let W=X+Math.cos(D)*F,oe=V+Math.sin(D)*F;k.strokeStyle="#33271a",k.lineWidth=J,k.beginPath(),k.moveTo(X,V),k.lineTo(W,oe),k.stroke();for(let he=.04;he<1;he+=3.4/F)for(let C of[-1,1]){let b=D+C*(.55+Math.random()*.35),z=G*(.75+Math.random()*.5)*(1.15-he*.5),Z=62+Math.random()*62;k.strokeStyle=`rgb(${Z*.62|0},${Z|0},${Z*.58|0})`,k.lineWidth=2.6,k.beginPath(),k.moveTo(X+(W-X)*he,V+(oe-V)*he),k.lineTo(X+(W-X)*he+Math.cos(b)*z,V+(oe-V)*he+Math.sin(b)*z),k.stroke()}};I(te/2,4,Math.PI/2,de-34,7,26);for(let X=0;X<11;X++)for(let V of[-1,1]){let D=(1-X/12)*165+34,F=Math.PI/2-V*(.82-X*.02),J=16+X*40;I(te/2,J,F,D,4,22),D>90&&I(te/2+Math.cos(F)*D*.5,J+Math.sin(F)*D*.5,F-V*.5,D*.4,3,18)}}),Y=(()=>{let k=[],te=[],de=[],I=[],X=[],V=(J,G,W,oe)=>{let he=k.length/3;J.forEach((C,b)=>{k.push(...C),te.push(...G[b]),de.push(...W[b]),I.push(...oe[b])}),X.push(he,he+1,he+2,he,he+2,he+3)};for(let J=0;J<11;J++){let G=.13+J/11*.8,W=(1-J/11)**.85*.27+.035,oe=J>8?5:8;for(let he=0;he<oe;he++){let C=(he+J*.37+ht()*.3)/oe*Math.PI*2,b=W*(.8+ht()*.4),z=b*.5,Z=Math.cos(C),ue=Math.sin(C),ie=G+.055,Fe=G-b*(.28+ht()*.2),be=[Z*.35,.75,ue*.35],le=[Z*.85,.4,ue*.85],xe=.35+J*.03;V([[-ue*z,ie,Z*z],[ue*z,ie,-Z*z],[Z*b+ue*z,Fe,ue*b-Z*z],[Z*b-ue*z,Fe,ue*b+Z*z]],[be,be,le,le],[[0,1],[1,1],[1,0],[0,0]],[[xe,xe,xe],[xe,xe,xe],[1,1,1],[1,1,1]])}}for(let J=0;J<5;J++){let G=J/5*6.283,W=(J+1)/5*6.283,oe=(b,z,Z)=>[Math.cos(b)*Z,z,Math.sin(b)*Z],he=[[.497,.6],[.503,.6],[.503,.62],[.497,.62]],C=[.6,.5,.4];V([oe(W,-.03,.017),oe(G,-.03,.017),oe(G,.9,.002),oe(W,.9,.002)],[oe(W,0,1),oe(G,0,1),oe(G,0,1),oe(W,0,1)],he,[C,C,C,C])}let F=new mt;return F.setAttribute("position",new Ze(k,3)),F.setAttribute("normal",new Ze(te,3)),F.setAttribute("uv",new Ze(de,2)),F.setAttribute("color",new Ze(I,3)),F.setIndex(X),F})(),ce=new ct({map:j,vertexColors:!0,alphaTest:.33,side:en,roughness:.9});if(ce.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",nt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},s){let k=ce.onBeforeCompile;Gi(ce,{albedo:"vec4 fl = texture2D(tNoise, vW.xz * .19 + vW.y * .11), fs = texture2D(tNoise, vW.xz * .9 + vW.y * .5); float load = smoothstep(.34, .6, fl.g * .5 + fs.g * .5 + (vColor.r - .7) * .3) * (gl_FrontFacing ? 1. : .55); diffuseColor.rgb = mix(diffuseColor.rgb * .75, vec3(.7, .76, .84), load * .85);"});let te=ce.onBeforeCompile;ce.onBeforeCompile=de=>{te(de),k(de)}}let Q=[],Me=k=>{let te=(k-g+i.N)%i.N;return r&&(te<x+4||te>i.N-4)};if(r)for(let k=0;Q.length<2600*e&&k<4e4;k++){let te=ht()*i.N|0,de=ht()<.5?1:-1,I=h+ht()**2*170,X=i.x[te]-i.tz[te]*de*I,V=i.z[te]+i.tx[te]*de*I,D=A(X,V)[0];if(D<h-1||D<h+8&&Me(te)||T(X*.55,V*.55,0)<.47+(D<30?.05:0))continue;let F=S(X,V);if(F<-.35||F>130)continue;let J=8+ht()*9,G=.75+ht()*.5;Q.push({x:X,y:F,z:V,s:J,h:J*(1+ht()*.35),r:ht()*6.3,c:new We(G*(1+ht()*.25),G,G*.85)})}if(c)for(let k of c.trees){let te=.75+k.k*.5;Q.push({...k,y:-.1,h:k.s*(1+k.k*.35),c:new We(te*1.1,te,te*.85)})}if(O(Y,ce,Q,130),e>.5&&!l){let k=Co(128,64,(D,F,J)=>{for(let G=0;G<95;G++){let W=Math.random()*F,oe=J*(.35+Math.random()*.6),he=80+Math.random()*90;D.strokeStyle=`rgb(${he*1.02|0},${he*.88|0},${he*.38|0})`,D.lineWidth=1+Math.random()*1.4,D.beginPath(),D.moveTo(W,J),D.quadraticCurveTo(W,J-oe*.6,W+(Math.random()-.5)*26,J-oe),D.stroke()}}),te=new Qt(1.3,.6).translate(0,.28,0),de=te.clone().rotateY(Math.PI/2),I=new mt;I.setAttribute("position",new Ze([...te.attributes.position.array,...de.attributes.position.array],3)),I.setAttribute("uv",new Ze([...te.attributes.uv.array,...de.attributes.uv.array],2)),I.setAttribute("normal",new Ze(Array(8).fill([0,1,0]).flat(),3)),I.setIndex([...te.index.array,...[...de.index.array].map(D=>D+4)]);let X=new ct({map:k,alphaTest:.35,side:en,roughness:.95});X.onBeforeCompile=ce.onBeforeCompile;let V=[];for(let D=0;D<(a?4500:s?2600:15e3)*e;D++){let F=ht()*i.N|0,J=ht()<.5?1:-1,G=12.8+.5+ht()**1.7*16,W=i.x[F]-i.tz[F]*J*G,oe=i.z[F]+i.tx[F]*J*G;if(Me(F)||A(W,oe)[0]<12.8)continue;let he=S(W,oe);if(he<-.8)continue;let C=.6+ht()*.7;V.push({x:W,y:he,z:oe,s:.7+ht()*.9,r:ht()*3.1,c:new We(C,C,C)})}O(I,X,V,110,{cast:!1,layer:kn})}if(!c){let k=new ct({color:11120048,metalness:.9,roughness:.42,side:en}),te=[[12.8,.42],[12.8+.05,.46],[12.8+.05,.52],[12.8-.03,.57],[12.8-.03,.6],[12.8+.05,.65],[12.8+.05,.71],[12.8,.75]];for(let D of[1,-1])for(let F=0;F<i.N;F+=60)d(p(te,F,Math.min(60,i.N-F),D),k,{castShadow:!0,receiveShadow:!0});let de=[];for(let D=0;D<i.N;D+=2)for(let F of[1,-1])de.push({x:i.x[D]-i.tz[D]*F*(12.8+.12),y:.33,z:i.z[D]+i.tx[D]*F*(12.8+.12),r:Math.atan2(i.tx[D],i.tz[D])});O(new Mt(.12,.8,.16),k,de,150);let I=Co(256,128,(D,F,J)=>{D.fillStyle="#d5121e",D.fillRect(0,0,F,J),D.fillStyle="#f4f2ee";for(let G=0;G<2;G++){let W=34+G*105;D.beginPath(),D.moveTo(W,12),D.lineTo(W+40,12),D.lineTo(W+88,64),D.lineTo(W+40,116),D.lineTo(W,116),D.lineTo(W+48,64),D.fill()}}),X=new ct({map:I,roughness:.5}),V=new ct({color:3816510,roughness:.6,metalness:.5});for(let D=0;D<i.N;D+=8){let F=i.k[D];if(Math.abs(F)<.0075||Me(D))continue;let J=-Math.sign(F),G=d(new Mt(2.2,1.1,.06),[V,V,V,V,X,V],{castShadow:!0}),W=J*(12.8+.9);G.position.set(i.x[D]-i.tz[D]*W,1.45,i.z[D]+i.tx[D]*W),G.rotation.y=Math.atan2(i.tz[D]*J-i.tx[D]*.8,-i.tx[D]*J-i.tz[D]*.8),F<0&&(G.rotation.z=Math.PI)}}if(r){let k=Gi(new ct({color:10130828,roughness:.85,side:en,envMapIntensity:.55}),{albedo:"vec4 cn = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * .4) * .05), cf = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .3); diffuseColor.rgb *= .45 + cn.g * .55 + (cf.g - .5) * .35; diffuseColor.rgb *= mix(.55, 1., smoothstep(0., 1.4, vW.y + cn.r));"+(s?" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.7, .74, .8), smoothstep(6.3, 6.45, vW.y));":"")}),te=12.8+1.1,de=5.6;d(p([[-te,-.1],[-te,de],[te,de]],g,x),k,{castShadow:!0,receiveShadow:!0}),d(p([[-te-1.4,de-.4],[-te-1.4,de+.9],[te+.9,de+.9],[te+.9,de-.1],[te,de-.1]],g,x),k,{castShadow:!0,receiveShadow:!0});let I=[];for(let V=0;V<=x;V+=4){let D=(g+V)%i.N;I.push({x:i.x[D]-i.tz[D]*(te+.1),y:de/2,z:i.z[D]+i.tx[D]*(te+.1),r:Math.atan2(i.tx[D],i.tz[D])})}O(new Mt(.9,de,.9),k,I,999);let X=[];for(let V=2;V<x;V+=5){let D=(g+V)%i.N;X.push({x:i.x[D]+i.tz[D]*4,y:de-.12,z:i.z[D]-i.tx[D]*4,r:Math.atan2(i.tx[D],i.tz[D])})}O(new Mt(.35,.1,3),new Nt({color:new We(9,6.4,3.6)}),X,999,{cast:!1})}let Se=null;s&&fe(),a&&Ae(),l&&Be();let Ie=new Lt,Xe=i.at(0),me=new ct({color:1776927,roughness:.45,metalness:.6}),Oe=Co(2048,192,(k,te,de)=>{k.fillStyle="#d5121e",k.fillRect(0,0,te,de),k.fillStyle="#f4f2ee";for(let I=0;I<16;I++)for(let X=0;X<4;X++)(I+X)%2&&(k.fillRect(I*24,X*48,24,48),k.fillRect(te-384+I*24,X*48,24,48));k.font='italic 900 150px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif',k.textAlign="center",k.textBaseline="middle",k.fillText("WETLINE  "+n.toUpperCase(),te/2,de/2+8)}),He=new ct({map:Oe,roughness:.55}),re=new gt(new Mt(12.8*2+3.4,1.9,.7),[me,me,me,me,He,He]);re.position.y=7,Ie.add(re);for(let k of[-1,1]){let te=new gt(new Mt(.8,8,.8),me);te.position.set(k*(12.8+1.3),3.9,0),Ie.add(te)}for(let k=-2;k<=2;k++){let te=new gt(new Jt(.27,.27,.1,20).rotateX(Math.PI/2),new Nt({color:2229252}));te.position.set(k*.8,5.6,-.4),te.name="lamp",Ie.add(te)}{let k=new gt(new Mt(4.2,.8,.5),me);k.position.y=5.6,Ie.add(k)}return Ie.traverse(k=>{k.castShadow=!0,k.receiveShadow=!0}),Ie.position.set(Xe.x,0,Xe.z),Ie.rotation.y=Xe.yaw,Ie.visible=!c,u.add(Ie),u.userData={lamps:Ie.children.filter(k=>k.name==="lamp"),gallery:tn.uGallery.value.toArray(),lamp:tn.uLamp.value.toArray(),fall:Se},u;function fe(){let k=[[12.8+.25,-.1],[12.8+.55,.34],[12.8+1.1,.62],[12.8+1.9,.72],[12.8+2.9,.5],[12.8+4.6,-.1]];for(let G of[1,-1])for(let W=0;W<i.N;W+=60)for(let oe=W,he=Math.min(W+60,i.N);oe<he;){for(;oe<he&&Me(oe);)oe++;let C=oe;for(;C<he&&!Me(C);)C++;if(C>oe){let b=p(k,oe,C-oe,G),z=b.attributes.position;for(let Z=0;Z<z.count;Z++)z.getY(Z)>0&&z.setY(Z,z.getY(Z)*(.35+T(z.getX(Z)*.9,z.getZ(Z)*.9,0)*1.5));b.computeVertexNormals(),d(b,B,{castShadow:!0,receiveShadow:!0})}oe=C}let te=7e3*e|0,de=[56,28,56],I=new Qt(1,1),X=new ar,V=new Float32Array(te*4);X.index=I.index,X.setAttribute("position",I.attributes.position),X.setAttribute("uv",I.attributes.uv);for(let G=0;G<te;G++)V.set([ht()*de[0],ht()*de[1],ht()*de[2],ht()],G*4);X.setAttribute("aP",new Fn(V,4)),X.instanceCount=te;let D={uTime:tn.uTime,uV:{value:new L},uAsp:{value:1},uCol:{value:new We(.9,.95,1.05)}},F=new L(NaN),J=d(X,new gn({uniforms:D,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP; uniform float uTime, uAsp; uniform vec3 uV; varying vec3 vF;
      void main(){ const vec3 B = vec3(${de.map(G=>G.toFixed(1)).join()}); float k = aP.w; vec3 w = vec3(1.3, -1.7 - k * 1.1, .7), p = aP.xyz + w * uTime + vec3(sin(uTime * (.8 + k) + k * 40.), 0., cos(uTime * (.7 + k) + k * 70.)) * .45; p = mod(p - cameraPosition, B) - B * .5; float edge = smoothstep(.5, .36, max(abs(p.x) / B.x, max(abs(p.y) / B.y, abs(p.z) / B.z))); p += cameraPosition;
        vec3 h = (uV - w) * .5 / 80.; vec4 a = projectionMatrix * viewMatrix * vec4(p - h, 1.), b = projectionMatrix * viewMatrix * vec4(p + h, 1.); if (min(a.w, b.w) < .9 || p.y < .02) { gl_Position = vec4(2., 2., 2., 1.); vF = vec3(0.); return; }
        vec2 A = a.xy / a.w, D = b.xy / b.w - A; D.x *= uAsp; float len = length(D), sz = (.035 + .045 * k) / a.w * projectionMatrix[1][1]; vec2 d = len > 1e-5 ? D / len : vec2(1., 0.), o = d * position.x * (len + sz) + vec2(-d.y, d.x) * position.y * sz; o.x /= uAsp;
        vec4 c = (a + b) * .5; gl_Position = vec4((c.xy / c.w + o) * c.w, c.z, c.w); vF = vec3(uv, edge * min(1., sz / (len + sz) * 1.6 + .12)); }`,fragmentShader:"uniform vec3 uCol; varying vec3 vF; void main(){ vec2 d = vF.xy * 2. - 1.; gl_FragColor = vec4(uCol, vF.z * .85 * smoothstep(1., .25, dot(d, d))); }"}),{frustumCulled:!1});J.layers.set(kn),J.renderOrder=20,Se=(G,W,oe)=>{J.visible=oe,D.uAsp.value=G.aspect;let he=!(G.position.distanceTo(F)<6);W>0&&!he?D.uV.value.subVectors(G.position,F).divideScalar(W):he&&D.uV.value.set(0,0,0),(W>0||he)&&F.copy(G.position)}}function Ae(){let k=Gi(new ct({roughness:.92}),{vert:"varying vec3 vN;",vertMain:"vN = normal;",frag:"varying vec3 vN;",albedo:"vec4 q = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 1.7) * .05), e = texture2D(tNoise, vec2(.37, vW.y * .06 + q.r * .1)); diffuseColor.rgb = mix(vec3(.24, .075, .035), vec3(.52, .25, .115), smoothstep(.35, .65, e.g)) * (.5 + q.g * .85);",normal:"vec4 b1 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .12); normal = normalize(normal + (b1.rgb - .5) * .7);"}),te=(W,oe,he)=>{let C=W.attributes.position,b=new L;for(let z=0;z<C.count;z++){b.fromBufferAttribute(C,z);let Z=T(b.x*he+b.y*he*1.7+50,b.z*he+b.y*he+50,1)-.5;b.multiplyScalar(1+Z*oe),C.setXYZ(z,b.x,b.y,b.z)}return W.computeVertexNormals(),W},de=[],I=[],X=(W,oe)=>{let he=ht()*i.N|0,C=ht()<.5?1:-1,b=W+ht()**1.8*oe,z=i.x[he]-i.tz[he]*C*b,Z=i.z[he]+i.tx[he]*C*b;return A(z,Z)[0]<W-1?null:{x:z,z:Z,y:S(z,Z),r:ht()*6.3}};for(let W=0;W<900*e;W++){let oe=X(h+1,90);oe&&oe.y<4.5&&(oe.s=.5+ht()**3*3.6,oe.h=oe.s*(.6+ht()*.4),oe.y+=oe.h*.15,de.push(oe))}O(te(new Na(1,3),1.1,9),k,de,140);let V=(W,oe,he,C)=>new zn(C,he,5,12).translate(W,oe+he/2,0),D=[V(0,0,5,.33),V(.95,2.7,1.5,.2),V(-.85,2,1.9,.21),new zn(.2,.75,4,10).rotateZ(Math.PI/2).translate(.5,2.65,0),new zn(.2,.65,4,10).rotateZ(Math.PI/2).translate(-.45,1.95,0)],F=Tn(D),J=Gi(new ct({color:5073717,roughness:.8}),{vert:"varying float vA;",vertMain:"vA = atan(normal.z, normal.x);",frag:"varying float vA;",albedo:"diffuseColor.rgb *= .55 + .45 * abs(sin(vA * 6.));"});for(let W=0;W<420*e;W++){let oe=X(h+1,110);oe&&oe.y<6&&(oe.s=.7+ht()*.8,I.push(oe))}O(F,J,I,140);let G=[];for(let W=60;W<i.N-60&&G.length<3;W+=10)Math.abs(i.k[W])<.0035&&(!G.length||W-G.at(-1)>i.N/4)&&G.push(W);for(let W of G){let oe=new _i(12.8+9,5.2,18,60,Math.PI),he=oe.attributes.position;for(let b=0;b<he.count;b++){let z=he.getX(b),Z=he.getY(b),ue=he.getZ(b),ie=T(z*2.2+60+W,Z*2.2+ue*2.6+60,1)-.5,Fe=Math.hypot(z,Z),be=1+ie*.22;he.setXYZ(b,z*be,Z*.72*be-1,ue*(1.15+ie*1.3)*(1+(1-Z/Fe)*.5))}oe.computeVertexNormals();let C=d(oe,k,{castShadow:!0,receiveShadow:!0});C.position.set(i.x[W],0,i.z[W]),C.rotation.y=Math.atan2(i.tx[W],i.tz[W])}}function Be(){let k=tn.uLamp.value,te=Gi(new ct({color:16777215,roughness:.7}),{vert:"varying vec3 vL, vN; flat varying float vS;",vertMain:"vec3 is = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = (position + vec3(0., .5, 0.)) * is; vN = normal; vS = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5);",frag:"varying vec3 vL, vN; flat varying float vS; float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)) + vS * 91.7) * 9871.3); }",albedo:`float roof = step(.5, abs(vN.y)); vec2 fu = vec2(abs(vN.x) > .5 ? vL.z : vL.x, vL.y) / vec2(mix(2.6, 4.4, vS), 3.7), id = floor(fu), cel = fract(fu), aw = fwidth(fu);
        vec2 ed = smoothstep(vec2(.1, .16) - aw, vec2(.1, .16) + aw, cel) * smoothstep(vec2(.9, .84) + aw, vec2(.9, .84) - aw, cel); float win = ed.x * ed.y * (1. - roof), far = smoothstep(.35, 1.1, max(aw.x, aw.y)); win = mix(win, .55 * (1. - roof), far);
        float on = step(.6 + .22 * sin(vS * 40.), h21(id + step(.5, abs(vN.x)) * 17.) * .75 + h21(vec2(id.y, 3.)) * .35), flr = step(id.y, 0.) * (1. - roof); on = mix(on, .28, far);
        diffuseColor.rgb = mix(mix(vec3(.13, .12, .115), vec3(.24, .17, .13), step(.6, vS)) * (.7 + .5 * vS), vec3(.012, .016, .022), win);
        vec3 tone = mix(vec3(1., .62, .3), vec3(.72, .86, 1.), step(.72, h21(id.yy + 5.))); totalEmissiveRadiance += win * on * tone * (.35 + h21(id + 9.) * .9) * uLamp.y * .14;
        vec3 shop = .5 + .5 * cos(6.28 * (h21(vec2(floor(fu.x / 3.), 1.)) + vec3(0., .33, .67))); totalEmissiveRadiance += flr * win * mix(vec3(1., .75, .5), shop, .7) * uLamp.y * .34;`,rough:"roughnessFactor = mix(.75, .12, win);"}),de=[],I=(le,xe,ae)=>A(le,xe)[0]>h+3+ae&&de.every(we=>Math.hypot(we.x-le,we.z-xe)>(we.r0+ae)*.82),X=(le,xe,ae,we,ve,Le)=>{let Re=xe*(h+4+ae+ve/2),$e=i.x[le]-i.tz[le]*Re,U=i.z[le]+i.tx[le]*Re,ye=Math.max(we,ve)*.5;I($e,U,ye)&&de.push({x:$e,z:U,y:Le/2-.1,r0:ye,w:we,dp:ve,h:Le,r:Math.atan2(i.tx[le],i.tz[le])})};if(c)for(let le of c.boxes)de.push({x:le.x,z:le.z,y:le.h/2-.1,w:le.d,dp:le.w,h:le.h,r:0});else{for(let le=0;le<i.N;le+=4)for(let xe of[1,-1])X(le,xe,0,14+ht()*10,14+ht()*8,12+ht()**2*46);for(let le=0;le<2600&&de.length<520;le++)X(ht()*i.N|0,ht()<.5?1:-1,22+ht()*230,16+ht()*16,16+ht()*16,24+ht()**2*125)}let V=new Mt(1,1,1),D=new Map;for(let le of de){let xe=Math.floor(le.x/160)+","+Math.floor(le.z/160);(D.get(xe)??D.set(xe,[]).get(xe)).push(le)}for(let le of D.values()){let xe=new Di(V,te,le.length);le.forEach((ae,we)=>{f.position.set(ae.x,ae.y,ae.z),f.rotation.set(0,ae.r,0),f.scale.set(ae.dp,ae.h,ae.w),f.updateMatrix(),xe.setMatrixAt(we,f.matrix)}),xe.computeBoundingSphere(),xe.castShadow=xe.receiveShadow=!0,u.add(xe)}let F=Gi(new ct({roughness:.95}),{albedo:"vec4 q = texture2D(tNoise, vW.xz * .11), e = texture2D(tNoise, vW.xz * .7); diffuseColor.rgb = mix(vec3(.03, .06, .015), vec3(.08, .11, .03), q.g) * (.6 + e.g * .7);"}),J=["HOTEL","RAMEN","CINEMA","ARCADE","BAR","JAZZ","TYRES","NOODLES"],G=["#ff3355","#37d6ff","#ffb02e","#ff5ad1","#6dff9c"],oe=J.map((le,xe)=>Co(96,512,(ae,we,ve)=>{ae.fillStyle="#07080a",ae.fillRect(0,0,we,ve),ae.strokeStyle=ae.fillStyle=G[xe%5],ae.lineWidth=6,ae.strokeRect(8,8,we-16,ve-16),ae.font='900 66px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif',ae.textAlign="center",ae.textBaseline="middle",[...le].forEach((Le,Re)=>ae.fillText(Le,we/2,ve/2+(Re-(le.length-1)/2)*60))})).map(le=>new Nt({map:le,color:new We(4.5,4.5,4.5)})),he=new Mt(1.7,9,.3);if(c){let le=0;for(let ve of c.boxes)for(let[Le,Re]of[[1,0],[-1,0],[0,1],[0,-1]]){let $e=ve.x+Le*(ve.w/2+1),U=ve.z+Re*(ve.d/2+1),ye=_e=>Math.abs(_e-Math.round(_e/it)*it),Ce=ye(Le?$e:U);if(Ce<12.8||Ce>12.8+4||Math.max(Math.abs($e),Math.abs(U))>c.end+20||ve.h<14||ht()>.3)continue;let ze=d(he,oe[le++%8]);ze.position.set($e,8.6,U),ze.rotation.y=Le?0:Math.PI/2}for(let ve of c.parks)d(new Qt(Vi-7,Vi-7).rotateX(-Math.PI/2),F,{receiveShadow:!0}).position.set(ve.x,-.03,ve.z);let xe=Co(256,512,(ve,Le,Re)=>{ve.fillStyle="#d5121e",ve.fillRect(0,0,Le,Re),ve.fillStyle="#f4f2ee";for(let $e=0;$e<4;$e++){let U=$e*128+22;ve.beginPath(),ve.moveTo(28,U),ve.lineTo(Le/2,U+62),ve.lineTo(Le-28,U),ve.lineTo(Le-28,U+34),ve.lineTo(Le/2,U+96),ve.lineTo(28,U+34),ve.fill()}}),ae=new ct({map:xe,emissiveMap:xe,emissive:16777215,emissiveIntensity:.25,roughness:.55}),we=new ct({color:2764080,roughness:.6,metalness:.4});for(let ve of c.ramps){let Le=new Ni(new yi([[-ve.l/2,-.3],[ve.l/2,-.3],[ve.l/2,ve.h],[-ve.l/2,0]].map($e=>new ge(...$e))),{depth:ve.w,bevelEnabled:!1}).translate(0,0,-ve.w/2).rotateY(-Math.PI/2),Re=new Qt(ve.w,Math.hypot(ve.l,ve.h)).rotateX(-Math.PI/2-Math.atan(ve.h/ve.l)).translate(0,ve.h/2+.03,0);for(let[$e,U]of[[Le,we],[Re,ae]]){let ye=d($e,U,{castShadow:!0,receiveShadow:!0});ye.position.set(ve.x,0,ve.z),ye.rotation.y=ve.yaw}}}else de.filter(le=>A(le.x,le.z)[0]<h+20&&le.h>14).forEach((le,xe)=>{if(xe%2)return;let ae=i.locate(le.x,le.z),we=Math.sign(ae.lat),ve=we*(Math.abs(ae.lat)-le.dp/2-1.1),Le=d(he,oe[xe/2%8]);Le.position.set(i.x[ae.i]-i.tz[ae.i]*ve,8.6,i.z[ae.i]+i.tx[ae.i]*ve),Le.rotation.y=Math.atan2(i.tx[ae.i],i.tz[ae.i])+Math.PI});let C=Math.round(i.length/32),b=c?Vi/3:i.length/C,z=[],Z=[];if(k.x=b,c)for(let le of c.lamps)z.push({x:le.x,y:0,z:le.z,r:le.r}),Z.push({x:le.hx,y:8.4,z:le.hz,r:le.r});else for(let le=0;le<C;le++)for(let xe of[1,-1]){let ae=i.at((le+.5)*b,xe*(12.8+.7)),we=i.at((le+.5)*b,xe*(12.8-2.6)),ve=ae.yaw+(xe>0?0:Math.PI);z.push({x:ae.x,y:0,z:ae.z,r:ve}),Z.push({x:we.x,y:8.4,z:we.z,r:ve})}let ue=Tn([new Jt(.08,.13,8.6,8).translate(0,4.3,0),new Mt(3.4,.12,.14).translate(1.6,8.56,0)]);O(ue,new ct({color:2369322,roughness:.5,metalness:.7}),z,160),Cd.value=new Nt,O(new Mt(1.3,.1,.42),Cd.value,Z,160,{cast:!1});let ie=new Ea(4.6,8.4,20,1,!0).translate(0,-4.2,0),Fe=ie.attributes.position,be=[];for(let le=0;le<Fe.count;le++){let xe=(1+Fe.getY(le)/8.4)**2;be.push(xe,xe*.68,xe*.38)}ie.setAttribute("color",new Ze(be,3)),tl.value=new Nt({vertexColors:!0,blending:lr,transparent:!0,depthWrite:!1,side:en}),O(ie,tl.value,Z,160,{cast:!1,layer:kn})}}var Cd={},tl={};function Xg(i){tn.uLamp.value.y=i*6,Cd.value?.color.setRGB(.3+13*i,.3+8.6*i,.3+4.6*i),tl.value?.color.setScalar(.1*i),tl.value&&(tl.value.visible=i>0)}function qg(){let i=new gt(new dn(1,48,24),new gn({uniforms:{t:{value:null},uGain:{value:1},uLow:{value:0}},side:xn,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:"uniform sampler2D t; uniform float uGain, uLow; varying vec3 d; void main(){ vec3 n = normalize(d); n.y = abs(n.y); if (uLow > 0.) { float l = uLow * (1. + .42 * smoothstep(.93, .7, dot(normalize(n.xz + 1e-5), vec2(.809, .588)))); n.y = l + .03 * log(1. + exp(min((n.y - l) / .03, 60.))); } gl_FragColor = vec4(texture2D(t, vec2(atan(n.z, n.x) * .15915494 + .5, asin(clamp(n.y, -1., 1.)) * .31830989 + .5)).rgb * uGain, 1.); }"}));return i.frustumCulled=!1,i.renderOrder=10,i}var bb=new us(-1,1,1,-1,0,1),Pd=class extends mt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},wb=new Pd,Eh=class{constructor(e){this._mesh=new gt(wb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};{let i=nt.shadowmap_pars_fragment,e=i.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=i.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )");if(e<0||t<0)throw new Error("three.js shadow chunk changed; PCSS patch needs updating");nt.shadowmap_pars_fragment=i.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
    if (shadowRadius < .5) { shadow = texture2DCompare(shadowMap, shadowCoord.xy, shadowCoord.z); }
    else {
      const float WORLD = 150., DEPTH = 500.; // shadow camera width and depth range in metres
      float phi = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), sum = 0., cnt = 0.;
      for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.), t = float(i) * 2.3999632 + phi; float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + vec2(cos(t), sin(t)) * r * 1.3 / WORLD)); if (d < shadowCoord.z - .0012) { sum += d; cnt += 1.; } }
      if (cnt > 0.) {
        float pen = clamp((shadowCoord.z - sum / cnt) * DEPTH * .035, .05, 1.3) * shadowRadius / WORLD; shadow = 0.;
        for (int i = 0; i < 16; i++) { float r = sqrt((float(i) + .5) / 16.), t = float(i) * 2.3999632 + phi; shadow += texture2DCompare(shadowMap, shadowCoord.xy + vec2(cos(t), sin(t)) * r * pen, shadowCoord.z); }
        shadow /= 16.;
      }
    }
  `+i.slice(t)}var Io=8,Mr=150,Ld=500,Sb="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 1., 1.); }",_r=(i,e)=>new Eh(new gn({uniforms:Object.fromEntries(Object.entries(i).map(([t,n])=>[t,{value:n}])),vertexShader:Sb,fragmentShader:`varying vec2 u;
`+e,depthTest:!1,depthWrite:!1})),Ls=(i={})=>new li(4,4,{type:jn,depthBuffer:!1,...i}),nl={Golden:{lift:[.012,.004,.012],gamma:[1.02,1,.97],gain:[1.08,1,.9],sat:1.12,con:1.1,exp:1},"Teal and orange":{lift:[-.004,.012,.022],gamma:[.97,1.01,1.04],gain:[1.14,.99,.84],sat:1.2,con:1.18,exp:1},Frost:{lift:[0,.004,.012],gamma:[.99,1,1.03],gain:[.97,1,1.05],sat:1.05,con:1.1,exp:1},Clean:{lift:[0,0,0],gamma:[1,1,1],gain:[1,1,1],sat:1.02,con:1.03,exp:1.02},Noir:{lift:[.004,.004,.008],gamma:[1,1,1],gain:[1.03,1,.97],sat:.08,con:1.32,exp:1.05}},Th=class{constructor(e,t,n,s){Object.assign(this,{r:e,scene:t,camera:n,light:s}),this.fx={shadows:!0,reflections:!0,fog:!0,particles:!0,bloom:!0,grade:!0,motion:!0,ao:!0},this.prev=new Ye,this.prevPos=new L,this.move={dt:0,cars:[]},this.q={samples:4,refl:.5,steps:22},this.refCam=new Yt,this.reflRT=Ls({depthBuffer:!0,generateMipmaps:!0,minFilter:wn}),tn.tRefl.value=this.reflRT.texture,this.fogRT=Ls(),this.aoRT=Ls({type:Kn}),this.velRT=Ls({minFilter:jt,magFilter:jt}),this.compRT=Ls(),this.bloomRT=[0,1,2,3,4].map(()=>[Ls(),Ls()]),this.fog=_r({tDepth:null,tShadow:null,tNoise:tn.tNoise.value,uInv:new Ye,uSM:null,uCam:new L,uSun:Bn,uSunCol:new L,uAmb:new L,uDen:1,uTime:0,uHasS:0,uFrame:0},`
      #include <packing>
      uniform sampler2D tDepth, tShadow, tNoise; uniform mat4 uInv, uSM; uniform vec3 uCam, uSun, uSunCol, uAmb; uniform float uDen, uTime, uHasS, uFrame;
      float density(vec3 p){
        float h = max(p.y, 0.), n = texture2D(tNoise, p.xz * .0045 + vec2(uTime * .004, h * .004)).r * .65 + texture2D(tNoise, p.xz * .019 - vec2(uTime * .007, h * .012)).g * .35;
        return uDen * (.00075 * exp(-h / 90.) + .0042 * exp(-h / 11.) * smoothstep(.36, .72, n) + .0016 * exp(-h / 9.));
      }
      float lit(vec3 p){ if (uHasS < .5) return 1.; vec3 s = (uSM * vec4(p, 1.)).xyz; if (min(s.x, s.y) < 0. || max(s.x, s.y) > 1. || s.z > 1.) return 1.; return step(s.z - .0015, unpackRGBAToDepth(texture2D(tShadow, s.xy))); }
      float hg(float c, float g){ return (1. - g * g) / pow(1. + g * g - 2. * g * c, 1.5) * .0796; }
      void main(){
        float z = texture2D(tDepth, u).r; vec4 w = uInv * vec4(vec3(u, z) * 2. - 1., 1.); vec3 ray = w.xyz / w.w - uCam; float far = z >= 1. ? 2600. : length(ray); ray = normalize(ray);
        float c = dot(ray, uSun), ph = hg(c, .72) * .8 + hg(c, .2) * .5, T = 1., tm = min(far, 170.), j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame, vec2(.06711056, .00583715)))), pt = 0.; vec3 S = vec3(0.);
        for (int i = 0; i < STEPS; i++) {
          float e = (float(i) + 1.) / float(STEPS), t1 = tm * pow(e, 1.6), t = mix(pt, t1, j); vec3 p = uCam + ray * t; float d = density(p) * (t1 - pt), a = 1. - exp(-d);
          S += T * a * (uSunCol * ph * lit(p) + uAmb); T *= 1. - a; pt = t1;
        }
        if (far > tm) { // beyond the shadowed range: closed-form height fog
          float y0 = uCam.y + ray.y * tm, L = far - tm, od = 0.; vec3 H = vec3(90., 11., 9.), D = vec3(.00075, .0014, .0016) * uDen;
          for (int i = 0; i < 3; i++) { float k = ray.y / H[i], x = k * L; od += D[i] * exp(-max(y0, 0.) / H[i]) * (abs(x) < .001 ? L : (1. - exp(-clamp(x, -30., 60.))) / k); }
          float a = 1. - exp(-max(od, 0.)); a *= z >= 1. ? .55 : 1.; S += T * a * (uSunCol * ph + uAmb); T *= 1. - a;
        }
        gl_FragColor = vec4(S, T);
      }`),this.fog.material.defines={STEPS:22},this.ao=_r({tDepth:null,uInv:new Ye,uPx:new ge,uScale:1},`
      uniform sampler2D tDepth; uniform mat4 uInv; uniform vec2 uPx; uniform float uScale; // positions are relative to the camera, or they lose precision close up
      vec3 at(vec2 q){ vec2 sz = vec2(textureSize(tDepth, 0)); q = (clamp(floor(q * sz + .25), vec2(0.), sz - 1.) + .5) / sz; // half-res centres fall between two depth pixels: always take the same one
        vec4 w = uInv * vec4(vec3(q, texture2D(tDepth, q).r) * 2. - 1., 1.); return w.xyz / w.w; }
      void main(){
        vec3 p = at(u); float d = length(p); if (d > 130. || d < .01) { gl_FragColor = vec4(1.); return; }
        vec3 l = p - at(u - vec2(uPx.x, 0.)), r = at(u + vec2(uPx.x, 0.)) - p, b = p - at(u - vec2(0., uPx.y)), t = at(u + vec2(0., uPx.y)) - p;
        vec3 n = normalize(cross(dot(l, l) < dot(r, r) ? l : r, dot(b, b) < dot(t, t) ? b : t)); float o = 0., R = min(.14, uScale / d), a0 = 6.2831853 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
        for (int i = 0; i < TAPS; i++) { float f = (float(i) + .5) / float(TAPS), a = a0 + float(i) * 2.3999632; vec3 v = at(u + vec2(cos(a) * uPx.x / uPx.y, sin(a)) * R * f) - p; float q = dot(v, v); o += max(dot(v, n) - .012 - d * .0025, 0.) / (q + .02) * smoothstep(1.7, .3, q); }
        gl_FragColor = vec4(mix(clamp(1. - o * 2.6 / float(TAPS), 0., 1.), 1., smoothstep(70., 130., d)));
      }`),this.ao.material.defines={TAPS:8},this.vel=_r({tDepth:null,uInv:new Ye,uPrev:new Ye,uCam:new L,uK:0,uN:0,uCar:Array.from({length:Io},()=>new lt),uGo:Array.from({length:Io},()=>new L)},`
      uniform sampler2D tDepth; uniform mat4 uInv, uPrev; uniform vec3 uCam; uniform float uK, uN; uniform vec4 uCar[${Io}]; uniform vec3 uGo[${Io}];
      void main(){
        float z = min(texture2D(tDepth, u).r, .99999), m = 0.; vec4 w = uInv * vec4(vec3(u, z) * 2. - 1., 1.); vec3 p = w.xyz / w.w, was = p;
        for (int i = 0; i < ${Io}; i++) { if (float(i) >= uN) break; vec3 d = p - uCar[i].xyz; float s = sin(uCar[i].w), c = cos(uCar[i].w); vec2 l = vec2(d.x * c - d.z * s, d.x * s + d.z * c); if (abs(l.x) < 1.25 && abs(l.y) < 2.75 && d.y > .04 && d.y < 1.9) { was = p - uGo[i]; m = 1.; break; } }
        vec4 q = uPrev * vec4(was, 1.); vec2 v = q.w > .1 ? (u - (q.xy / q.w * .5 + .5)) * uK : vec2(0.); float l = length(v); gl_FragColor = vec4(v * min(1., .045 / max(l, 1e-5)), m, 1.);
      }`),this.comp=_r({tScene:null,tFog:null,tAO:this.aoRT.texture,uAO:1,uPx:new ge,uFog:1},`uniform sampler2D tScene, tFog, tAO; uniform vec2 uPx; uniform float uFog, uAO;
      void main(){ vec3 c = min(texture2D(tScene, u).rgb, vec3(80.)); if (uAO > .5) { float a = 0.; for (int i = 0; i < 4; i++) a += texture2D(tAO, u + uPx * vec2(i < 2 ? -1. : 1., i % 2 == 0 ? -1. : 1.)).r; a *= .25; c *= mix(vec3(a) + (1. - a) * vec3(.05, .07, .1), vec3(1.), smoothstep(.8, 4., max(c.r, c.g)) * .75); } if (uFog > .5) { vec4 f = vec4(0.); for (int i = 0; i < 4; i++) f += texture2D(tFog, u + uPx * vec2(i < 2 ? -1. : 1., i % 2 == 0 ? -1. : 1.)); f *= .25; c = c * f.a + f.rgb; } gl_FragColor = vec4(c, 1.); }`),this.down=_r({t:null,uPx:new ge,uFirst:0},`uniform sampler2D t; uniform vec2 uPx; uniform float uFirst;
      vec3 s(float x, float y){ vec3 c = texture2D(t, u + uPx * vec2(x, y)).rgb; if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - .95, 0.) / max(l, 1e-4); c /= 1. + l * .12; } return c; }
      void main(){ gl_FragColor = vec4(s(0., 0.) * .25 + (s(-1., -1.) + s(1., -1.) + s(-1., 1.) + s(1., 1.)) * .125 + (s(-2., 0.) + s(2., 0.) + s(0., -2.) + s(0., 2.)) * .0625, 1.); }`),this.up=_r({t:null,tHi:null,uPx:new ge},`uniform sampler2D t, tHi; uniform vec2 uPx;
      void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, u + uPx * vec2(x, y)).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(texture2D(tHi, u).rgb + c / 16. * .85, 1.); }`),this.final=_r({t:null,tBloom:null,tVel:this.velRT.texture,uMove:0,uBloom:.16,uExp:1,uSat:1,uCon:1,uLift:new L,uGamma:new L(1,1,1),uGain:new L(1,1,1),uGrade:1,uSpeed:0,uTime:0,uFade:0},`
      uniform sampler2D t, tBloom, tVel; uniform float uBloom, uExp, uSat, uCon, uGrade, uSpeed, uTime, uFade, uMove; uniform vec3 uLift, uGamma, uGain;
      vec3 aces(vec3 c){ c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c; c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081); return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c, 0., 1.); }
      void main(){
        vec2 d = u - vec2(.5, .46); float r2 = dot(d, d), n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + mod(uTime * 60., 64.), vec2(.06711056, .00583715)))); vec3 c = vec3(0.);
        vec3 mv = uMove > .5 ? texture2D(tVel, u).xyz : vec3(0.); float amt = uSpeed * smoothstep(.03, .45, r2) * .16 * (1. - mv.z), sum = .001; c = texture2D(t, u).rgb * sum;                       // radial speed blur at the edges
        for (int i = 0; i < 8; i++) { float f = (float(i) + n) / 8., k = 1. - amt * f, w = 1.; vec2 q = .5 - vec2(0., .04) + d * k + mv.xy * (f - .5), ca = d * r2 * (.006 + uSpeed * .02);
          if (uMove > .5 && mv.z < .5) w = 1. - texture2D(tVel, q).z; c += vec3(texture2D(t, q + ca).r, texture2D(t, q).g, texture2D(t, q - ca).b) * w; sum += w; }
        c /= sum; c += texture2D(tBloom, u).rgb * uBloom; c *= uExp;
        c = aces(c * 1.35); c = pow(c, vec3(1. / 2.2));
        if (uGrade > .5) {                                                         // lift, gamma, gain, contrast, saturation
          c = pow(max(c * uGain + uLift * (1. - c), 0.), 1. / uGamma); c = mix(c, c * c * (3. - 2. * c), clamp((uCon - 1.) * 2., 0., 1.));
          float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); c *= 1. - r2 * .75; c += (n - .5) * .018;
        }
        gl_FragColor = vec4(clamp(c, 0., 1.) * (1. - uFade), 1.);
      }`),this.setGrade("Golden")}setGrade(e){let t=nl[e]??nl.Golden,n=this.final.material.uniforms;n.uLift.value.fromArray(t.lift),n.uGamma.value.fromArray(t.gamma),n.uGain.value.fromArray(t.gain),n.uSat.value=t.sat,n.uCon.value=t.con,this.gradeExp=t.exp}setQuality(e){Object.assign(this.q,e),this.fog.material.defines.STEPS=this.q.steps,this.fog.material.needsUpdate=!0,this.ao.material.defines.TAPS=this.q.ao??8,this.ao.material.needsUpdate=!0,this.sceneRT?.dispose(),this.sceneRT?.depthTexture.dispose(),this.sceneRT=null,this.w&&this.resize(this.w,this.h)}resize(e,t){e=Math.max(2,Math.round(e)),t=Math.max(2,Math.round(t)),this.w=e,this.h=t,this.prevPos.set(1e9,0,0),this.sceneRT||(this.sceneRT=Ls({depthBuffer:!0,samples:this.q.samples}),this.sceneRT.depthTexture=new tr(e,t)),this.sceneRT.setSize(e,t),this.compRT.setSize(e,t),this.reflRT.setSize(Math.ceil(e*this.q.refl),Math.ceil(t*this.q.refl)),this.fogRT.setSize(e>>1,t>>1),this.velRT.setSize(e>>1,t>>1),this.aoRT.setSize(e>>1,t>>1),this.ao.material.uniforms.uPx.value.set(2/e,2/t),this.bloomRT.forEach((n,s)=>n.forEach(r=>r.setSize(Math.max(2,e>>s+1),Math.max(2,t>>s+1))))}reflect(){let e=this.camera,t=this.refCam,n=new L(0,1,0).applyQuaternion(e.quaternion),s=new L(0,0,-1).applyQuaternion(e.quaternion);t.position.set(e.position.x,-e.position.y,e.position.z),t.up.set(n.x,-n.y,n.z),t.lookAt(t.position.x+s.x,t.position.y-s.y,t.position.z+s.z),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),tn.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse);let r=new si(new L(0,1,0),0).applyMatrix4(t.matrixWorldInverse),o=new lt(r.normal.x,r.normal.y,r.normal.z,r.constant+.01),a=t.projectionMatrix.elements,l=new lt((Math.sign(o.x)+a[8])/a[0],(Math.sign(o.y)+a[9])/a[5],-1,(1+a[10])/a[14]);o.multiplyScalar(2/o.dot(l)),a[2]=o.x,a[6]=o.y,a[10]=o.z+1,a[14]=o.w,this.r.setRenderTarget(this.reflRT),this.r.clear(),this.r.render(this.scene,t)}render(e,t){let{r:n,fx:s}=this,r=this.fog.material.uniforms,o=this.light.shadow,a=this.final.material.uniforms;this.camera.updateMatrixWorld(),o.radius=s.shadows?1:0,tn.uReflOn.value=+s.reflections,tn.uTime.value=e,n.shadowMap.needsUpdate=!0,s.reflections&&this.reflect(),n.setRenderTarget(this.sceneRT),n.clear(),n.render(this.scene,this.camera),s.fog&&(r.tDepth.value=this.sceneRT.depthTexture,r.tShadow.value=o.map?.texture??null,r.uHasS.value=o.map?1:0,r.uSM.value=o.matrix,r.tNoise.value=tn.tNoise.value,r.uInv.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),r.uCam.value.setFromMatrixPosition(this.camera.matrixWorld),r.uTime.value=e,n.setRenderTarget(this.fogRT),this.fog.render(n));let l=this.move,c=this.camera,h=s.motion&&l.dt>0&&c.position.distanceTo(this.prevPos)<6;if(a.uMove.value=+h,h){let f=this.vel.material.uniforms;f.tDepth.value=this.sceneRT.depthTexture,f.uInv.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),f.uPrev.value.copy(this.prev),f.uK.value=Math.min(1.5,.0125/l.dt);let d=l.cars.map(p=>[p.pos.distanceToSquared(c.position),p]).sort((p,x)=>p[0]-x[0]).slice(0,Io);f.uN.value=d.length,d.forEach(([,p],x)=>{f.uCar.value[x].set(p.pos.x,p.pos.y,p.pos.z,p.yaw),f.uGo.value[x].copy(p.go)}),n.setRenderTarget(this.velRT),this.vel.render(n)}if(this.prev.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.prevPos.copy(c.position),l.dt=0,s.ao){let f=this.ao.material.uniforms;f.tDepth.value=this.sceneRT.depthTexture,f.uInv.value.copy(c.projectionMatrixInverse),f.uScale.value=.6*c.projectionMatrix.elements[5],n.setRenderTarget(this.aoRT),this.ao.render(n)}let u=this.comp.material.uniforms;if(u.uAO.value=+s.ao,u.tScene.value=this.sceneRT.texture,u.tFog.value=this.fogRT.texture,u.uFog.value=+s.fog,u.uPx.value.set(1/this.fogRT.width,1/this.fogRT.height),n.setRenderTarget(this.compRT),this.comp.render(n),s.bloom){let f=this.down.material.uniforms,d=this.up.material.uniforms,p=this.bloomRT,x=this.compRT;p.forEach(([g],m)=>{f.t.value=x.texture,f.uPx.value.set(1/x.width,1/x.height),f.uFirst.value=m?0:1,n.setRenderTarget(g),this.down.render(n),x=g});for(let g=p.length-2;g>=0;g--)d.t.value=x.texture,d.tHi.value=p[g][0].texture,d.uPx.value.set(1/x.width,1/x.height),n.setRenderTarget(p[g][1]),this.up.render(n),x=p[g][1];a.tBloom.value=x.texture}a.t.value=this.compRT.texture,a.uBloom.value=s.bloom?.16:0,a.uGrade.value=+s.grade,a.uExp.value=this.exposure*(s.grade?this.gradeExp:1),a.uSpeed.value=s.motion?t*.55:0,a.uTime.value=e,n.setRenderTarget(null),this.final.render(n)}},Ah=class{constructor(e){this.max=e,this.p=[],this.next=0;for(let r=0;r<e;r++)this.p.push({life:0});let t=new Qt(1,1),n=new ar;n.index=t.index,n.setAttribute("position",t.attributes.position);let s=r=>{let o=new Fn(new Float32Array(e*4),4);return o.setUsage(fr),n.setAttribute(r,o),o};this.a=s("aPos"),this.b=s("aCol"),this.c=s("aDir"),this.g=n,this.mat=new gn({transparent:!0,depthWrite:!1,blending:_c,blendSrc:Mc,blendDst:eo,uniforms:{tNoise:tn.tNoise},vertexShader:`attribute vec4 aPos, aCol, aDir; varying vec2 q; varying vec4 c; varying float add, wy, sd; void main(){ q = position.xy; c = aCol; add = step(0., -aDir.w); sd = aPos.x * .37 + aPos.w;
        vec4 m = viewMatrix * vec4(aPos.xyz, 1.); vec3 d = mat3(viewMatrix) * aDir.xyz; vec2 o = position.xy * aPos.w;
        if (add > .5) { vec2 ax = normalize(d.xy + vec2(1e-5)); float l = length(d.xy) * .022; o = ax * position.x * (aPos.w + l) + vec2(-ax.y, ax.x) * position.y * aPos.w; } else { float s = sin(aDir.w), k = cos(aDir.w); o = mat2(k, s, -s, k) * o; }
        m.xy += o; wy = (inverse(viewMatrix) * m).y; gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform sampler2D tNoise; varying vec2 q; varying vec4 c; varying float add, wy, sd; void main(){ float r = length(q) * 2., a = smoothstep(1., 0., r); if (add > .5) { gl_FragColor = vec4(c.rgb * a * a * c.a, 0.); return; }
        a *= smoothstep(.25, .75, texture2D(tNoise, q * .22 + sd).r + .25 * (1. - r)) * smoothstep(-.05, .45, wy); a *= c.a; gl_FragColor = vec4(c.rgb * a, a); }`}),this.mesh=new gt(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,n.instanceCount=0}emit(e){let t=this.p[this.next];this.next=(this.next+1)%this.max,Object.assign(t,{x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,grow:0,g:0,drag:0,r:1,gr:1,b:1,a:1,glow:!1,rot:.01+Math.random()*6.2,max:e.life},e)}update(e){let t=0,n=this.a.array,s=this.b.array,r=this.c.array;for(let o of this.p){if(o.life<=0||(o.life-=e,o.life<=0))continue;let a=Math.exp(-o.drag*e);o.vx*=a,o.vz*=a,o.vy=o.vy*a-o.g*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.size+=o.grow*e,o.y<.03&&o.g>0&&(o.y=.03,o.vy*=-.4);let l=o.life/o.max,c=o.a*Math.min(1,(1-l)*8)*l,h=t*4;n[h]=o.x,n[h+1]=o.y,n[h+2]=o.z,n[h+3]=o.size,s[h]=o.r,s[h+1]=o.gr,s[h+2]=o.b,s[h+3]=c,r[h]=o.vx,r[h+1]=o.vy,r[h+2]=o.vz,r[h+3]=o.glow?-1:o.rot,t++}this.g.instanceCount=t,this.count=t;for(let o of[this.a,this.b,this.c])o.clearUpdateRanges(),o.addUpdateRange(0,t*4),o.needsUpdate=!0}},Rh=class{constructor(e=700){this.n=e,this.i=0,this.last=null;let t=this.g=new mt,n=[];this.p=new Et(new Float32Array(e*24),3),t.setAttribute("position",this.p);for(let s=0;s<e*2;s++)n.push(s*4,s*4+1,s*4+2,s*4+1,s*4+3,s*4+2);t.setIndex(n),this.mesh=new gt(t,new Nt({color:263173,transparent:!0,opacity:.5,depthWrite:!1,side:en,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.mesh.frustumCulled=!1,this.mesh.layers.set(kn),this.mesh.renderOrder=1}cut(){this.last=null}lay(e){if(!e.drifting){this.last=null;return}let t=Math.sin(e.yaw),n=Math.cos(e.yaw),s=Math.hypot(e.vx,e.vz)||1,r=-e.vz/s*.15,o=e.vx/s*.15,a=[-1,1].flatMap(c=>{let h=e.x-n*c*.98-t*1.31,u=e.z+t*c*.98-n*1.31;return[h-r,.012,u-o,h+r,.012,u+o]}),l=this.last;if(!(l&&Math.hypot(a[0]-l[0],a[2]-l[2])<.5)){if(l){let c=this.i*24;for(let h of[0,6])this.p.array.set(l.slice(h,h+6),c+h*2),this.p.array.set(a.slice(h,h+6),c+h*2+6);this.p.clearUpdateRanges(),this.p.addUpdateRange(c,24),this.p.needsUpdate=!0,this.i=(this.i+1)%this.n}this.last=a}}};var Ch=class{constructor(){this.muted=!1}start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=this.out=t.createGain(),s=t.createDynamicsCompressor();n.gain.value=this.muted||this.forced?0:.55,n.connect(s).connect(t.destination);let r=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=Math.random()*2-1;this.noise=r;let a=(h,u,f)=>{let d=t.createBufferSource(),p=t.createBiquadFilter(),x=t.createGain();return d.buffer=r,d.loop=!0,p.type=h,p.frequency.value=u,p.Q.value=f,x.gain.value=0,d.connect(p).connect(x).connect(n),d.start(),{b:p,g:x}};this.skid=a("bandpass",950,5),this.wind=a("lowpass",500,.3),this.boost=a("bandpass",1700,.7),this.road=a("highpass",2600,.3);let l=t.createWaveShaper(),c=new Float32Array(257);for(let h=0;h<257;h++)c[h]=Math.tanh((h/128-1)*2.6);l.curve=c,this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.eg=t.createGain(),this.eg.gain.value=0,this.osc=[[.5,"sawtooth",.5],[1,"sawtooth",.42],[1.503,"square",.14],[2.01,"sawtooth",.16]].map(([h,u,f])=>{let d=t.createOscillator(),p=t.createGain();return d.type=u,p.gain.value=f,d.connect(p).connect(l),d.start(),[d,h]}),l.connect(this.lp).connect(this.eg).connect(n)}async music(e,t){if(this.vol=e,!this.ctx)return;if(this.song)return this.set(this.song.gain,e,.25);if(!e||this.loading)return;this.loading=!0;let n=this.ctx;try{let s=window.OfflineAudioContext??window.webkitOfflineAudioContext,r=await t(),o=await new Promise((c,h)=>new s(2,1,32e3).decodeAudioData(r,c,h)?.catch(h)),a=n.createBufferSource(),l=n.createGain();a.buffer=o,a.loop=!0,a.loopStart=.5,a.loopEnd=.5+256*60/132,l.gain.value=0,a.connect(l).connect(this.out),a.start(0,.5),this.song=l,this.set(l.gain,this.vol,.6)}catch(s){console.info("music",s?.message)}}set(e,t,n=.05){e.setTargetAtTime(t,this.ctx.currentTime,n)}update(e,t,n,s,r){if(!this.ctx)return;let o=48+e*165;for(let[a,l]of this.osc)this.set(a.frequency,o*l,.03);this.set(this.lp.frequency,380+e*1500+t*1900),this.set(this.eg.gain,.1+t*.13+e*.05),this.set(this.skid.g.gain,s*.3),this.set(this.skid.b.frequency,780+s*380),this.set(this.wind.g.gain,Math.min(n/90,1)**2*.06),this.set(this.road.g.gain,Math.min(n/60,1)*.035),this.set(this.boost.g.gain,r?.24:0,.08)}siren(e){if(this.ctx){if(!this.wail){if(!e)return;let t=this.ctx,n=t.createOscillator(),s=t.createOscillator(),r=t.createGain(),o=t.createBiquadFilter(),a=this.wail=t.createGain();n.type="square",n.frequency.value=880,s.frequency.value=.42,r.gain.value=260,s.connect(r).connect(n.frequency),o.type="lowpass",o.frequency.value=1500,a.gain.value=0,n.connect(o).connect(a).connect(this.out),n.start(),s.start()}this.set(this.wail.gain,e*.07,.15)}}horn(e){if(!this.ctx)return;let t=this.ctx,n=t.createGain(),s=t.currentTime;n.gain.setValueAtTime(.09*e,s),n.gain.setValueAtTime(.09*e,s+.32),n.gain.linearRampToValueAtTime(0,s+.38),n.connect(this.out);for(let r of[392,494]){let o=t.createOscillator();o.type="sawtooth",o.frequency.value=r,o.connect(n),o.start(),o.stop(s+.4)}}hush(){if(this.siren(0),this.ctx)for(let e of[this.eg,this.skid.g,this.wind.g,this.road.g,this.boost.g])this.set(e.gain,0,.1)}crash(){if(!this.ctx)return;let e=this.ctx,t=e.createBufferSource(),n=e.createBiquadFilter(),s=e.createGain(),r=e.currentTime;t.buffer=this.noise,n.type="bandpass",n.frequency.setValueAtTime(3400,r),n.frequency.exponentialRampToValueAtTime(700,r+.8),n.Q.value=.8,s.gain.setValueAtTime(.5,r),s.gain.exponentialRampToValueAtTime(.001,r+.9),t.connect(n).connect(s).connect(this.out),t.start(0,Math.random()),t.stop(r+.95)}thud(e){if(!this.ctx)return;let t=this.ctx,n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,s.type="lowpass",s.frequency.value=420+e*60,r.gain.setValueAtTime(Math.min(.7,e*.07),t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.32),n.connect(s).connect(r).connect(this.out),n.start(0,Math.random()),n.stop(t.currentTime+.35)}beep(e,t=.14){if(!this.ctx)return;let n=this.ctx,s=n.createOscillator(),r=n.createGain();s.frequency.value=e,s.type="triangle",r.gain.setValueAtTime(.35,n.currentTime),r.gain.exponentialRampToValueAtTime(.001,n.currentTime+t),s.connect(r).connect(this.out),s.start(),s.stop(n.currentTime+t)}mute(e){this.muted=e,this.ctx&&this.set(this.out.gain,e||this.forced?0:.55)}force(e){this.forced=e,this.mute(this.muted)}};var Eb=/\b(?:f+u+c+k\w*|s+h+i+t\w*|b+i+t+c+h\w*|c+u+n+t\w*|n+i+g+(?:g+)?(?:e+r+|a+)\w*|f+a+g+(?:g+o+t+)?s?|r+a+p+(?:e+|i+s+t+)\w*|w+h+o+r+e\w*|s+l+u+t\w*|p+o+r+n\w*|(?:kill|kys) ?(?:yourself|urself)?(?=\b)(?<=self|kys))\b/giu,Yg=i=>i.replace(Eb,e=>"*".repeat(e.length)),Ds=i=>Yg(String(i??"").normalize("NFKC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()).replaceAll("*","").trim().slice(0,16).trim(),Dd=i=>Yg(String(i??"").normalize("NFKC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu," ").replace(/\b(?:https?:\/\/|www\.)\S+|\b[\w-]+\.(?:com|net|org|gg|io|ru|xyz|link|me)\b\S*/giu,"[link]").replace(/\s+/g," ").trim()).slice(0,120),Ih=i=>!i||/^Driver \d+$/.test(i),il=class{constructor(e,t){Object.assign(this,{n:e,ms:t,t:[]})}ok(e=Date.now()){return this.t=this.t.filter(t=>e-t<this.ms),this.t.length>=this.n?!1:(this.t.push(e),!0)}};var $g="wetline-v5-",Zg="ABCDEFGHJKMNPQRSTUVWXYZ",Kg=6,jg=12e3,Jg=new Set(["list","map","start"]),sl=i=>Object.assign(new Error(i),{why:i}),Qg,Tb=()=>Qg??=new Promise((i,e)=>{let t=document.createElement("script");t.src=new URL("./vendor/peerjs.min.js",import.meta.url),t.onload=()=>i(window.Peer),t.onerror=()=>{Qg=null,e(sl("service"))},document.head.append(t)}),Nd=(i,e)=>String(i??"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,e),Ph=class{constructor(e){this.on=e,this.reset()}reset(){this.peer=null,this.code=null,this.host=!1,this.id=0,this.players=[],this.conns=new Map,clearInterval(this.beat)}get active(){return!!this.code}get private(){return this.active&&!this.code.startsWith("PUBLIC")}unique(e,t){let n=Ds(e)||"Driver",s=new Set(this.players.filter(o=>o.id!==t).map(o=>o.name.toLowerCase())),r=n;for(let o=2;s.has(r.toLowerCase());o++)r=`${n.slice(0,13)} ${o}`;return r}change(e,t){let n=this.players.find(s=>s.id===e);!n||!t||(t.name!==void 0&&(n.name=this.unique(t.name,e)),t.voice!==void 0&&(n.voice=!!t.voice&&this.private),this.share())}update(e){Object.assign(this.me??{},e),this.host?this.change(0,e):this.send("me",e,0)}async open(e){let t=await Tb(),n=new t(e,{debug:0,...window.WETLINE_PEER});return new Promise((s,r)=>{let o=setTimeout(()=>{n.destroy(),r(sl("service"))},jg);n.on("open",()=>{clearTimeout(o),s(n)}),n.on("error",a=>{clearTimeout(o),n!==this.peer&&n.destroy(),r(sl(a.type==="unavailable-id"?"taken":"service"))})})}start(e,t,n){this.peer=e,this.code=t,this.me=n,e.on("call",s=>this.on.call(s)),e.on("disconnected",()=>{this.peer===e&&!e.destroyed&&setTimeout(()=>{this.peer===e&&e.disconnected&&e.reconnect()},2e3)}),this.beat=setInterval(()=>{this.send("ping");let s=Date.now();for(let r of[...this.conns.values()])s-r.seen>2e4&&r.close()},3e3)}async create(e,t=Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>Zg[n%Zg.length]).join("")){this.leave();let n=await this.open($g+t);this.start(n,t,e),this.host=!0,this.players=[{id:0,name:Ds(e.name)||"Driver",paint:e.paint,pid:n.id,voice:!1}];let s=1;return n.on("connection",r=>{let o=0;r.seen=Date.now(),r.on("data",l=>{if(r.seen=Date.now(),!Array.isArray(l)||typeof l[0]!="string")return;let[c,,h,u]=l;if(!o){if(c!=="hello")return;if(this.players.length>=Kg){r.send(["full"]),setTimeout(()=>r.close(),800);return}o=s++,this.conns.set(o,r),this.players.push({id:o,name:this.unique(h?.name,o),paint:Nd(h?.paint,20),pid:r.peer,voice:!1}),r.send(["welcome",0,{id:o}]),this.share(),r.send(["map",0,this.on.room()]);return}if(!(Jg.has(c)||c==="ping")){if(c==="me"){typeof h=="object"&&this.change(o,h);return}if(u!=null&&u!==0){this.conns.get(u)?.send([c,o,h]);return}for(let[f,d]of this.conns)f!==o&&u!==0&&this.push(d,[c,o,h]);this.on.msg(o,c,h)}});let a=()=>{!o||!this.conns.delete(o)||(this.players=this.players.filter(l=>l.id!==o),this.share())};r.on("close",a),r.on("error",a)}),this.on.list(this.players),t}share(){this.send("list",this.players),this.on.list(this.players)}async join(e,t){this.leave(),t=Nd(t,24).toUpperCase();let n=await this.open();return new Promise((s,r)=>{let o=n.connect($g+t,{serialization:"json",reliable:!0}),a=!1,l=h=>{a||(a=!0,clearTimeout(c),n.destroy(),r(sl(h)))},c=setTimeout(()=>l("nobody"),jg);n.on("error",h=>l(h.type==="peer-unavailable"?"nobody":"service")),o.on("open",()=>o.send(["hello",0,e])),o.on("error",()=>l("nobody")),o.on("data",h=>{if(!Array.isArray(h))return;let[u,f,d]=h;if(o.seen=Date.now(),u==="full")return l("full");if(u==="welcome"&&!a){a=!0,clearTimeout(c),this.start(n,t,e),this.id=d.id,this.conns.set(0,o),s(t);return}!a||Jg.has(u)&&f!==0||(u==="list"?Array.isArray(d)&&this.on.list(this.players=d.slice(0,Kg).map(p=>({id:+p.id,name:Ds(p.name)||"Driver",paint:Nd(p.paint,20),pid:/^[\w-]{1,64}$/.test(p.pid)?p.pid:null,voice:!!p.voice}))):u!=="ping"&&this.on.msg(f,u,d))}),o.on("close",()=>{this.conns.get(0)===o?(this.leave(),this.on.end("host")):l("nobody")})})}async quick(e){for(let t=1,n=0;t<9&&n<14;n++){let s="PUBLIC"+t;try{return await this.join(e,s)}catch(r){if(r.why==="service")throw r;if(r.why==="full"){t++;continue}}try{return await this.create(e,s)}catch(r){if(r.why!=="taken")throw r;n%2&&t++}}throw sl("nobody")}push(e,t){e.open&&(t[0]!=="s"||(e.dataChannel?.bufferedAmount??0)<2e4)&&e.send(t)}send(e,t,n){let s=[e,this.id,t];if(this.host)for(let[r,o]of this.conns)(n===void 0||r===n)&&this.push(o,s);else{let r=this.conns.get(0);r&&this.push(r,[...s,n])}}leave(){let e=this.peer;this.reset(),e?.destroy()}};var Po=()=>window.CrazyGames?.SDK,hi=i=>{try{return i(Po())}catch(e){console.warn("portal",e)}},Hn=!1,Zt={was:!1,get on(){return Hn},async init(){if(Po()){try{await Po().init(),Hn=Po().environment!=="disabled"}catch(i){console.warn("portal",i)}Hn&&hi(i=>i.game.loadingStart())}},loaded(){Hn&&hi(i=>i.game.loadingStop())},playing(i){Hn&&i!==this.was&&(this.was=i,hi(e=>i?e.game.gameplayStart():e.game.gameplayStop()))},happy(){Hn&&hi(i=>i.game.happytime())},async name(){try{return Hn&&Po().user.isUserAccountAvailable?(await Po().user.getUser())?.username:null}catch{return null}},onMute(i){if(!Hn)return;let e=()=>i(!!hi(t=>t.game.settings?.muteAudio));e(),hi(t=>t.game.addSettingsChangeListener(e))},chatOff(){return Hn&&!!hi(i=>i.game.settings?.disableChat)},room(i,e){Hn&&hi(t=>i?t.game.updateRoom({roomId:i,isJoinable:e,inviteParams:{room:i}}):t.game.leftRoom())},invited(){return Hn?hi(i=>i.game.inviteParams?.room??i.game.getInviteParam("room")):null},instant(){return Hn&&!!hi(i=>i.game.isInstantMultiplayer)},onJoin(i){Hn&&hi(e=>e.game.addJoinRoomListener(t=>t?.room&&i(t.room)))},link(i){return Hn?hi(e=>e.game.inviteLink({room:i})):null}};var rl=class{constructor(e){let t=new ct({color:e,roughness:.7}),n=new ct({color:1382170,roughness:.6}),s=new $t({color:e,roughness:.25,clearcoat:1}),r=new ct({color:2369324,roughness:.75}),o=new ct({color:15328991,roughness:.5}),a=new $t({color:461067,roughness:.05,clearcoat:1});this.mats=[t,n,s,a,r,o],this.geos=[],this.root=new Lt,this.phase=0,this.k=0;let l=(d,p,x,g=0,m=0,w=0)=>{let M=new gt(d,p);return this.geos.push(d),M.position.set(g,m,w),M.castShadow=M.receiveShadow=!0,x.add(M),M},c=(d,p,x)=>{let g=new Lt;return g.position.set(p,x,0),d.add(g),g},h=(d,p)=>new zn(d,p,5,14),u=this.body=c(this.root,0,.92);l(h(.155,.1).rotateZ(Math.PI/2),r,u,0,.02),l(new Jt(.186,.184,.07,20).scale(1.13,1,.8),o,u,0,.36),l(h(.175,.26).scale(1.12,1,.78),t,u,0,.32),l(h(.1,.27).rotateZ(Math.PI/2),t,u,0,.49),l(new Mt(.24,.055,.012),o,u,0,.49,-.1),l(new Jt(.178,.172,.06,18).scale(1.1,1,.85),n,u,0,.12),l(h(.06,.06),n,u,0,.6),l(new dn(.155,24,18).scale(.94,1.06,1.08),s,u,0,.76),l(new dn(.15,24,10,0,Math.PI,1.15,.75).scale(.97,1.06,1.14),a,u,0,.77,.004),l(new _i(.157,.012,8,32,Math.PI).rotateY(Math.PI/2).scale(2.2,1.06,1.06),o,u,0,.765);let f=(d,p,x,g,m,w,M)=>{let v=c(d,p,x);l(h(g,m),w,v,0,-m/2-.02);let E=c(v,0,-m-.05);return l(h(g*.84,m),w,E,0,-m/2-.02),M(E,-m-.06),[v,E]};this.legs=[-1,1].map(d=>f(this.root,d*.1,.9,.088,.34,r,(p,x)=>l(new zn(.052,.16,4,12).rotateX(Math.PI/2),n,p,0,x-.01,.05))),this.arms=[-1,1].map(d=>f(u,d*.235,.49,.066,.22,t,(p,x)=>l(new dn(.058,12,10),n,p,0,x-.02)))}pose(e,t){Ud(this,e,t)}dispose(){this.root.removeFromParent();for(let e of[...this.mats,...this.geos])e.dispose()}};function Ud(i,e,t){i.root.position.set(e.x,e.y,e.z),i.root.rotation.set(0,e.yaw,0);let n=Math.abs(e.v),s=Math.min(1,Math.max(0,(n-2.2)/4));i.phase+=e.v*t*(2.9-s*1.2),i.k+=(Math.min(1,n/1.5)-i.k)*(1-Math.exp(-t*9));let r=i.k;if(e.down){let o=e.air?Math.min(1,e.t*3):1;i.root.rotation.set(0,e.yaw,0),i.root.rotateX(-Math.PI/2*o*e.spin),i.root.position.y+=.17*o,i.body.rotation.x=i.body.position.z=0,i.body.position.y=.92,i.legs.forEach(([a,l],c)=>{a.rotation.x=(c?-.35:.1)*e.spin,l.rotation.x=c?.6:.15}),i.arms.forEach(([a,l],c)=>{a.rotation.set(c?-.5:.2,0,(c?1:-1)*1.1),l.rotation.x=-.4});return}if(i.legs.forEach(([o,a],l)=>{let c=Math.sin(i.phase+l*Math.PI),h=Math.cos(i.phase+l*Math.PI);o.rotation.x=e.air?l?-.7:.2:-c*(.42+s*.4)*r,a.rotation.x=e.air?.9:(.08+Math.max(0,h)*(.65+s*.75))*r}),i.arms.forEach(([o,a],l)=>{o.rotation.x=Math.sin(i.phase+l*Math.PI)*(.35+s*.5)*r,o.rotation.z=(l?1:-1)*.1,a.rotation.x=-.15-(.2+s*1.1)*r}),e.punch>0){let o=Math.sin(Math.min(1,e.punch)*Math.PI),[a,l]=i.arms[0];a.rotation.x=-1.5*o,l.rotation.x=-1.5*(1-o),i.arms[1][0].rotation.x=-.6*o,i.arms[1][1].rotation.x=-1.6*o}i.body.rotation.x=.04+s*.16,i.body.position.y=.92+Math.abs(Math.cos(i.phase))*.035*r-.015}var Lo={super:{perf:1},sedan:{perf:.72,name:"car"},taxi:{perf:.74,name:"taxi"},suv:{perf:.68,name:"SUV"},van:{perf:.58,name:"van"},police:{perf:.9,name:"police car"}},Ab=[12106944,1776928,7999510,1851251,15263456,3951167,7171955,9067036,2119006],Rb=[2832981,8201264,14209732,3099192,1908515,12159535,5595258,9194090],Cb=[14724230,13011550,9263674,6044198,15779236],Ib=[1380623,3022098,5913118,11109708,7828334],Wi=[[0,1],[1,0],[0,-1],[-1,0]],Lh=7.2,Ns=i=>i[Math.random()*i.length|0],Vn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Xi=i=>Math.floor(i/2)*it+(i&1?15:-15),br=-2*at,wr=2*at+1,Pb=32,ol=(i,e)=>(e%=Pb,i?e<14:e>=16&&e<30),Dh=class{constructor(e,{cars:t=30,people:n=36,body:s=()=>null}={}){this.T=e,this.F=e.free,this.want=t,this.crowd=n,this.body=s,this.t=0,this.clear()}clear(){this.cars=[],this.people=[],this.events=[],this.heat=0,this.unseen=0,this.arrest=0,this.call=0,this.last=null}get stars(){return Math.floor(this.heat)}crime(e,t=0){this.heat=Math.min(5,Math.max(this.heat+e,t)),this.unseen=0}reset(e){this.clear();for(let t=0;t<this.want;t++)this.cars.push(this.newCar(e,22));for(let t=0;t<this.crowd;t++)this.people.push(this.newPerson(e,8))}hidden(e,t,n){let s=Vn(e,t);return s>n&&s<185&&(n<60||s>150||Math.abs(e.x-t.x)>24&&Math.abs(e.z-t.z)>24)}newCar(e,t=75,n){let s;for(let a=0;a<60;a++){let l=Math.random()*4|0,[c,h]=Wi[l],u=at,f=je(Math.round(e.x/it+(Math.random()-.5)*3.4),c>0?1-u:-u,c<0?u-1:u),d=je(Math.round(e.z/it+(Math.random()-.5)*3.4),h>0?1-u:-u,h<0?u-1:u),p=28+Math.random()*70;if(s={x:f*it-c*p-h*Lh,z:d*it-h*p+c*Lh,d:l,i:f,j:d},this.hidden(s,e,t)&&this.cars.every(x=>Vn(x,s)>11)&&this.F.height(s.x,s.z)===0)break}n??=Ns(["sedan","sedan","sedan","taxi","taxi","suv","suv","van"]);let r=n==="taxi"?14721040:n==="police"?15330286:Ns(Ab),o=10+Math.random()*4;return this.carState({...s,kind:n,color:r,cruise:o,v:o*.7,yaw:Math.atan2(...Wi[s.d]),driver:!0,chase:n==="police"})}carState(e){return{y:0,off:Lh,kx:0,kz:0,kw:0,daze:0,hurt:0,ghost:0,stuck:0,pass:0,honk:0,steer:0,braking:!1,acc:0,age:0,body:this.body(e.kind,e.color),...e}}newPerson(e,t=45){let n;for(let s=0;s<60;s++){let r=je(Math.round(e.x/60+(Math.random()-.5)*5),br,wr),o=je(Math.round(e.z/60+(Math.random()-.5)*5),br,wr),a=Math.random(),l=Math.random()<.5,c=r&1?r+1:r-1,h=o&1?o+1:o-1;if(!(l?c<br||c>wr:h<br||h>wr)&&(n={x:Xi(r)+(l?(Xi(c)-Xi(r))*a:0),z:Xi(o)+(l?0:(Xi(h)-Xi(o))*a),a:l?c:r,b:l?o:h},this.hidden(n,e,t)&&!this.F.hit(n.x,n.z,.4)))break}return this.look({...n})}look(e){return{y:0,yaw:Math.random()*6,v:0,pace:1.2+Math.random()*.5,ox:(Math.random()-.5)*1.8,oz:(Math.random()-.5)*1.8,hp:2,mode:"walk",t:0,phase:Math.random()*6,k:0,size:.93+Math.random()*.12,long:Math.random()<.45,shirt:Ns(Rb),legs:Ns([1843760,2763308,4866098,3359324]),skin:Ns(Cb),hair:Ns(Ib),from:-1,...e}}step(e,t,n=[],s=!0){this.t+=e,this.who=t;let r=this.F;for(let a of this.cars)this.stepCar(a,e,t,n);for(let a=0;a<this.cars.length;a++)for(let l=a+1;l<this.cars.length;l++){let c=this.cars[a],h=this.cars[l],u=c.x-h.x,f=c.z-h.z,d=Math.hypot(u,f);if(d>2.7||d<.01)continue;let p=(2.7-d)/d*.5;c.x+=u*p,c.z+=f*p,h.x-=u*p,h.z-=f*p;let x=((h.kx-c.kx)*u+(h.kz-c.kz)*f)/d;if(x>2){let g=x*.55/d;c.kx+=u*g,c.kz+=f*g,h.kx-=u*g,h.kz-=f*g,c.daze=Math.max(c.daze,.8),this.events.push({type:"crash",a:c,b:h,x:(c.x+h.x)/2,z:(c.z+h.z)/2,v:x})}}for(let a of this.people)this.stepPerson(a,e,t);s&&this.police(e,t),this.cars=this.cars.filter(a=>a.keep||!(Vn(a,t)>200||!a.driver&&Vn(a,t)>150||a.driver&&a.stuck>25&&Vn(a,t)>60)),this.people=this.people.filter(a=>!(Vn(a,t)>170||a.mode==="down"&&a.t>12&&Vn(a,t)>35||a.t>40)),this.cars.filter(a=>a.driver&&!a.chase).length<this.want&&this.cars.push(this.newCar(t)),this.people.length<this.crowd&&this.people.push(this.newPerson(t))}stepCar(e,t,n,s){let r=this.F;e.age+=t,e.ghost=Math.max(0,e.ghost-t);let o=Math.sin(e.yaw),a=Math.cos(e.yaw),l=0,c=e.yaw;e.daze>0?(e.daze-=t,e.daze<=0&&e.driver&&this.rejoin(e)):e.driver&&({want:l,aim:c}=e.chase&&this.hunt(e,n)||this.lane(e,t,n,s));let h=e.v;e.v+=je(l-e.v,-(e.chase?20:11)*t,(e.chase?11:4.5)*t),e.acc=(e.v-h)/t,e.braking=e.acc<-1.5||e.driver&&e.v<.3;let u=je(hn(c-e.yaw)*2.6,-1,1)*Math.min(Math.abs(e.v)/4.6,e.chase?2:1.5);e.yaw+=u*t,e.steer=je(-u*5/Math.max(e.v,4),-1,1),e.x+=(o*e.v+e.kx)*t,e.z+=(a*e.v+e.kz)*t,e.yaw+=e.kw*t;let f=Math.exp(-t*1.9);e.kx*=f,e.kz*=f,e.kw*=Math.exp(-t*2.6);for(let d of[1.25,-1.25]){let p=r.hit(e.x+Math.sin(e.yaw)*d,e.z+Math.cos(e.yaw)*d,1);if(p){e.x+=p.nx*p.depth,e.z+=p.nz*p.depth;let x=e.kx*p.nx+e.kz*p.nz;x<0&&(e.kx-=p.nx*x*1.3,e.kz-=p.nz*x*1.3),d>0&&(e.v*=Math.exp(-t*4))}}e.y=r.height(e.x,e.z);for(let d of this.people)e.v>5&&!d.cop&&this.knock(e,d,e.v,!1)}lane(e,t,n,s){let[r,o]=Wi[e.d],a=(e.i*it-e.x)*r+(e.j*it-e.z)*o;e.nd===void 0&&(e.nd=this.choose(e));let[l,c]=Wi[e.nd],h=e.nd!==e.d,u=e.chase?24:e.cruise;h&&a<(e.chase?45:30)&&(u=Math.min(u,6.5)),!e.chase&&a>20&&!ol(o!==0,this.t)&&(u=Math.min(u,Math.sqrt(10*Math.max(0,a-22)))),(h?a+(l*o-c*r)*e.off<7:a<0)&&(e.d=e.nd,e.i+=l,e.j+=c,e.nd=void 0,[r,o]=[l,c]);let f=Math.sin(e.yaw),d=Math.cos(e.yaw),p=7+e.v*1.3,x=null;e.pass=Math.max(0,e.pass-t);let g=(v,E,T,A)=>{let S=v.x-e.x,_=v.z-e.z,y=S*f+_*d;if(y<.5||y>p+T||Math.abs(S*-d+_*f)>E)return;let P=Math.sqrt(12*Math.max(0,y-T));P<u&&(u=P,x=A)};if(!(e.pass>2))for(let v of this.cars)v!==e&&g(v,1.9,5.6,"car");for(let v of this.people)v.mode!=="down"&&g(v,1.6,3.6,"person");for(let v of s)g(v,1.9,5.8,"player");n.foot&&g(n,1.6,3.8,"player"),e.stuck=x&&e.v<.6?e.stuck+t:Math.max(0,e.stuck-t*2),e.honk-=t,x==="player"&&e.stuck>1.5&&e.honk<0&&(e.honk=3+Math.random()*3,this.events.push({type:"horn",at:e})),e.stuck>4&&(e.pass=5,e.stuck=0),e.pass>0&&x!=="person"&&(u=Math.max(u,x==="player"?1.5:4));let m=this.F.ramps.some(v=>Math.abs(v.x-e.x)<26&&Math.abs(v.z-e.z)<26&&Math.abs((v.x-e.x)*-o+(v.z-e.z)*r)<9&&(v.x-e.x)*r+(v.z-e.z)*o>-9&&v.x*-o+v.z*r-(e.i*it*-o+e.j*it*r)>0);e.off+=je((m||e.pass?1.7:Lh)-e.off,-4*t,4*t);let w=je((e.i*it-e.x)*-o+(e.j*it-e.z)*r+e.off,-14,14),M=6+e.v*.35;return{want:u,aim:Math.atan2(r*M-o*w,o*M+r*w)}}choose(e){let t=[0,1,3].map(n=>(e.d+n)%4).filter(n=>Math.abs(e.i+Wi[n][0])<=at&&Math.abs(e.j+Wi[n][1])<=at);return e.chase&&this.last?t.sort((n,s)=>Math.hypot((e.i+Wi[n][0]*.6)*it-this.last.x,(e.j+Wi[n][1]*.6)*it-this.last.z)-Math.hypot((e.i+Wi[s][0]*.6)*it-this.last.x,(e.j+Wi[s][1]*.6)*it-this.last.z))[0]:t.includes(e.d)&&Math.random()<.5?e.d:Ns(t)}rejoin(e){let t=l=>je(Math.round(l/it),-at,at),n=t(e.x),s=t(e.z),r=Math.abs(e.x-n*it)<Math.abs(e.z-s*it),o=r?Math.cos(e.yaw)>=0:Math.sin(e.yaw)>=0,a=je((o?Math.ceil:Math.floor)((r?e.z:e.x)/it),-at,at);Object.assign(e,r?{d:o?0:2,i:n,j:a}:{d:o?1:3,i:a,j:s},{nd:void 0,off:3,direct:!1})}sees(e,t,n){let s=Vn(e,t);if(s>n)return!1;for(let r=4;r<s-2;r+=3)if(this.F.hit(e.x+(t.x-e.x)*r/s,e.z+(t.z-e.z)*r/s,.3)?.wall)return!1;return!0}hunt(e,t){let n=t,s=Vn(e,n);if(!this.last||s>70||!this.sees(e,n,70))return e.direct&&this.rejoin(e),null;e.direct=!0;let r=t.foot?0:Math.min(s/30,1),o=Math.atan2(n.x+(n.vx??0)*r-e.x,n.z+(n.vz??0)*r-e.z),a=Math.abs(hn(o-e.yaw)),l=(26+this.stars*3)*Math.max(.22,Math.cos(Math.min(a,1.5)));return t.foot?(l=Math.min(l,Math.sqrt(16*Math.max(0,s-9))),s<16&&e.v<3&&this.stepOut(e)):n.v<6&&(l=Math.min(l,Math.sqrt(16*Math.max(0,s-6)))),{want:l,aim:o}}stepOut(e){e.driver=!1,e.chase=!1,e.lit=!e.dead;let t=this.door(e);this.people.push(this.look({...t,yaw:e.yaw,cop:!0,mode:"chase",shirt:1450815,legs:1053983,hair:1054762,long:!1,hp:3}))}door(e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);for(let s of[1.6,-1.6]){let r=e.x+n*s,o=e.z-t*s;if(!this.F.hit(r,o,.4))return{x:r,z:o}}return{x:e.x-t*3,z:e.z-n*3}}police(e,t){let n=this.cars.filter(l=>l.kind==="police"&&l.driver),s=this.people.filter(l=>l.cop&&l.mode!=="down"),r=[...n.filter(l=>l.chase),...s];if(!this.stars){this.last=null,this.spotted=!1;for(let l of n)l.chase&&(l.chase=!1,this.rejoin(l));for(let l of s)l.cop=!1,l.mode="flee",l.t=0,l.yaw+=Math.PI;this.arrest=0;return}let o=r.some(l=>this.sees(l,t,95));(o||!this.last)&&(this.last={x:t.x,z:t.z}),this.spotted||=o,this.unseen=o?0:this.unseen+e,this.unseen>(this.spotted?9:30)&&(this.unseen=0,this.heat=this.stars-1,this.last={x:t.x,z:t.z},this.stars||this.events.push({type:"lost"})),this.call-=e,this.call<0&&r.length<this.stars&&(this.call=5,this.cars.push(this.newCar(t,75,"police")));let a=t.foot?s.some(l=>Vn(l,t)<1.5):t.v<2.5&&r.some(l=>Vn(l,t)<9.5);this.arrest=a?this.arrest+e:Math.max(0,this.arrest-e*2),this.arrest>(t.foot?.7:2.4)&&(this.arrest=0,this.events.push({type:"busted"}))}stepPerson(e,t,n){let s=this.F;if(e.t+=t,e.mode==="down"){if(e.air)e.vy-=14*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=0&&(e.y=0,e.air=!1);else{let l=Math.exp(-t*4);e.vx*=l,e.vz*=l,e.x+=e.vx*t,e.z+=e.vz*t}this.wall(e),e.hp>0&&e.t>2&&(e.mode=e.cop?"chase":"flee",e.t=0);return}let r=e.pace,o;if(e.mode==="chase"){let l=this.last??n,c=Vn(e,n);o=Math.atan2((n.foot?n:l).x-e.x,(n.foot?n:l).z-e.z),r=n.foot?c<1?0:5.7:c<5?0:4,!n.foot&&c>70?e.t=99:e.t=Math.min(e.t,20)}else if(e.mode==="flee"){if(o=e.yaw,r=5+e.pace*.5,e.t>5){e.mode="walk",e.t=0;let l=h=>je(Math.round(h/it),-at,at),c=h=>{let u=l(h);return je(2*u+ +(h>u*it),br,wr)};e.a=c(e.x),e.b=c(e.z),e.from=-1}}else{e.t=0;let l=Xi(e.a)+e.ox,c=Xi(e.b)+e.oz;Math.hypot(l-e.x,c-e.z)<1.2&&this.nextCorner(e),o=Math.atan2(Xi(e.a)+e.ox-e.x,Xi(e.b)+e.oz-e.z),e.cross!==void 0&&((e.v<.1||e.wait)&&!(ol(!e.cross,this.t)&&ol(!e.cross,this.t+8))?(r=0,e.wait=!0):(e.wait=!1,r=2.3))}e.v+=je(r-e.v,-10*t,9*t),e.yaw+=je(hn(o-e.yaw),-5*t,5*t),e.x+=Math.sin(e.yaw)*e.v*t,e.z+=Math.cos(e.yaw)*e.v*t;let a=this.wall(e);if(a&&e.mode==="flee"&&(e.yaw+=hn(Math.atan2(a.nx,a.nz)+(e.ox>0?1.35:-1.35)-e.yaw)*.3),e.y=s.height(e.x,e.z),e.y>1&&(e.y=0),!e.cop&&e.mode!=="flee"&&!n.foot&&n.v>9){let l=e.x-n.x,c=e.z-n.z,h=(l*n.vx+c*n.vz)/n.v,u=(l*-n.vz+c*n.vx)/n.v;h>0&&h<n.v*.9&&Math.abs(u)<2.4&&(e.mode="flee",e.t=3,e.yaw=Math.atan2(-n.vz*(u||1),n.vx*(u||1)),e.v=Math.max(e.v,3))}}wall(e){let t=this.F.hit(e.x,e.z,.35);return t&&(e.x+=t.nx*t.depth,e.z+=t.nz*t.depth),t}nextCorner(e){let t=[[1,0],[-1,0],[0,1],[0,-1]].map(([o,a],l)=>({a:e.a+o,b:e.b+a,k:l})).filter(o=>o.a>=br&&o.a<=wr&&o.b>=br&&o.b<=wr&&o.k!==(e.from^1)),n=Ns(t);if(!n){e.from=-1;return}let s=n.k<2,r=s?Math.min(n.a,e.a):Math.min(n.b,e.b);e.cross=r&1?void 0:s,e.wait=e.cross!==void 0,Object.assign(e,{a:n.a,b:n.b,from:n.k})}scare(e,t=22){for(let n of this.people)!n.cop&&n.mode!=="down"&&Vn(n,e)<t&&(n.mode="flee",n.t=Math.random(),n.yaw=Math.atan2(n.x-e.x,n.z-e.z)+(Math.random()-.5),n.wait=!1)}drop(e,t,n,s,r){Object.assign(e,{mode:"down",t:0,hp:r,vx:t,vz:n,vy:s,air:!0,v:0,spin:Math.random()<.5?1:-1})}knock(e,t,n,s){if(t.mode==="down")return!1;let r=t.x-e.x,o=t.z-e.z,a=Math.sin(e.yaw),l=Math.cos(e.yaw),c=r*a+o*l,h=r*l-o*a;if(Math.abs(c)>2.5||Math.abs(h)>1.25||(e.y??0)>1.5)return!1;if(n<3.5){let f=Math.sign(h)||1;return t.x+=l*f*(1.3-Math.abs(h)),t.z-=a*f*(1.3-Math.abs(h)),!1}let u=Math.sign(e.vf??1)||1;return this.drop(t,a*u*n*.75+l*h*2,l*u*n*.75-a*h*2,2.5+Math.min(n*.13,5),0),this.scare(t),s&&(this.crime(t.cop?1:.5,t.cop?2:1),this.events.push({type:"hit",at:t,v:n})),!0}drive(e){for(let t of this.cars){let n=el(e,t);if(!n||n.v<1.2)continue;let s=-(e.vx*n.nx+e.vz*n.nz)+n.v*.6>4,r=t.kind==="police";this.events.push({type:"crash",a:null,b:t,...n}),t.hurt+=Math.max(0,n.v-4)/60,n.v>9&&this.scare(t),s&&t.driver&&n.v>6&&this.crime(r?.5:.25,r?1:0),t.hurt>=1&&!t.dead&&(t.dead=!0,t.lit=!1,this.events.push({type:"broken",at:t}),t.driver&&(t.driver=!1,r?this.stepOut(t):(this.people.push(this.look({...this.door(t),yaw:t.yaw,mode:"flee"})),this.crime(.25))))}for(let t of this.people)Math.abs(t.x-e.x)<4&&Math.abs(t.z-e.z)<4&&this.knock(e,t,Math.hypot(e.vx,e.vz),!0)}punch(e){let t=null,n=1.7;for(let a of this.people){let l=Vn(a,e);a.mode!=="down"&&l<n&&Math.abs(hn(Math.atan2(a.x-e.x,a.z-e.z)-e.yaw))<.9&&(n=l,t=a)}if(!t)return null;let s=t,r=Math.sin(e.yaw),o=Math.cos(e.yaw);return s.hp--,s.hp<=0?this.drop(s,r*3,o*3,2,0):(s.x+=r*.4,s.z+=o*.4,s.v=0),this.scare(e,16),this.crime(s.cop?.7:s.hp<=0?.5:.25,s.cop?2:s.hp<=0?1:0),s}take(e){if(this.cars.splice(this.cars.indexOf(e),1),!e.driver)return;let t=this.look({...this.door(e),yaw:e.yaw}),n=Math.sin(e.yaw),s=Math.cos(e.yaw),r=Math.sign((t.x-e.x)*s-(t.z-e.z)*n)||1;this.drop(t,s*r*2.5,-n*r*2.5,1.5,1),this.people.push(t),this.crime(e.kind==="police"?1:.5,e.kind==="police"?2:1),this.scare(e,14)}park(e){return e=this.carState({v:0,driver:!1,...e}),this.cars.push(e),e}runOver(e){return e.air?void 0:this.cars.find(t=>{if(t.v<6)return!1;let n=e.x-t.x,s=e.z-t.z,r=Math.sin(t.yaw),o=Math.cos(t.yaw);return Math.abs(n*r+s*o)<2.7&&Math.abs(n*o-s*r)<1.4})}};var Nh=i=>Array.from({length:i},()=>new lt(0,0,0,0));function Uh(i,e,t,n,s){let r=null,o=i[0];for(let a of i)a.w&&Math.hypot(a.x-e,a.z-n)<.6&&(r=a),a.w<o.w&&(o=a);r?r.w=Math.min(1,r.w+s*.6):s>o.w&&o.set(e,t,n,Math.min(1,s))}function Sr(i,e,t,n,s=""){let r=a=>Array.from({length:e},(l,c)=>`{ vec4 h = ${t?`uHit[${c}]`:`vHit${c}`}; ${a} }`).join(`
`),o=t?`uniform vec4 uHit[${e}];`:Array.from({length:e},(a,l)=>`flat varying vec4 vHit${l};`).join(" ");return i.onBeforeCompile=a=>{t&&(a.uniforms.uHit={value:t}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCar, vCarN; ${o} ${t?"":Array.from({length:e},(l,c)=>`attribute vec4 aHit${c};`).join(" ")}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCar = position; vCarN = ${n==="basic"?"vec3(0.)":"normal"}; ${t?"":Array.from({length:e},(l,c)=>`vHit${c} = aHit${c};`).join(" ")}
        ${r("vec3 q = position - h.xyz; transformed += normalize(vec3(-h.x, -.12, -h.z * .6) + 1e-4) * h.w * exp(-dot(q, q) / .2) * (.18 + .08 * sin(position.z * 17. + position.y * 23.));")}`),n!=="basic"&&(a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCar, vCarN; ${o}
      float dHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float dNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(dHash(i), dHash(i + vec2(1., 0.)), f.x), mix(dHash(i + vec2(0., 1.)), dHash(i + 1.), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
${s}
float dm = 0., dh = 0.; ${r("vec3 q = vCar - h.xyz; float d2 = dot(q, q); dm += h.w * exp(-d2 / .42); dh -= h.w * exp(-d2 / .16);")} dm = min(dm, 1.);
        ${n==="paint"?`if (dm > .02) { vec3 an = abs(vCarN); vec2 g = an.y > max(an.x, an.z) ? vec2(vCar.z, vCar.x) : an.x > an.z ? vec2(vCar.z, vCar.y) : vec2(vCar.x, vCar.y); g.y += .05 * g.x + .02 * sin(g.x * 5.); /* along the panel */ float t = 1. - pow(dm, .55) * .5, gap = smoothstep(.3, .55, dNoise(vec2(g.x * 4.5, g.y * 11.) + 3.)), deep = gap * smoothstep(t, t + .1, dNoise(vec2(g.x * 2.8, g.y * 70.))), fine = gap * smoothstep(t + .02, t + .1, dNoise(vec2(g.x * 6. + 9., g.y * 170.))), chip = smoothstep(t + .12, t + .16, dNoise(g * 19.) * .6 + dNoise(g * 47.) * .4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .43, .44), max(deep, fine * .7)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035), chip); }`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .7, dm * .55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (dm > .02) { float H = dh * .13 + dm * .022 * dNoise(vec2(vCar.z * 7. + vCar.x * 3., vCar.y * 9. + vCar.x * 4.)); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(H) * r1 + dFdy(H) * r2)); }`).replace("#include <clearcoat_normal_fragment_begin>",`#include <clearcoat_normal_fragment_begin>
#ifdef USE_CLEARCOAT
clearcoatNormal = normal;
#endif`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= 1. - dm * .8;
#endif`))},i.customProgramCacheKey=()=>`damage${e}${!!t}${n}${s}`,i}var Lb=i=>i.map(e=>new ge(...e)),Fh=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Db=(i,e,t)=>(i=je((i-e)/(t-e),0,1),i*i*(3-2*i)),Er=i=>(i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv"),i),ui=(i,e)=>{i=Er(i);let t=new We(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,r*3);return i.setAttribute("color",new Et(s,3))},Us=(i,e,t,n,s,r)=>new Mt(i,e,t).translate(n,s,r),Tr=i=>[-1,1].map(i),Fd={sedan:{w:1.84,r:.33,f:1.42,b:-1.36,low:.27,body:[[-2.1,.27],[-2.27,.5],[-2.28,.82],[-2.18,1],[-1.45,1.03],[.95,.98],[1.7,.92],[2.14,.82],[2.27,.62],[2.28,.42],[2.2,.27]],glass:[[-1.72,1],[-.95,1.42],[.12,1.44],[1.08,.95]],roof:[[-1.08,1.385],[-.92,1.45],[.08,1.47],[.26,1.4]],pillars:[[[1.12,.95],[.98,.95],[.06,1.42],[.22,1.42]],[[-.24,.95],[-.36,.95],[-.36,1.43],[-.24,1.43]],[[-1.28,.98],[-1.78,.98],[-1.06,1.42],[-.86,1.42]]],lamp:.7,tail:.84},suv:{w:1.94,r:.39,f:1.45,b:-1.4,low:.36,body:[[-2.16,.36],[-2.3,.6],[-2.3,1.02],[-2.24,1.14],[-1.5,1.15],[1,1.12],[1.8,1.04],[2.2,.9],[2.3,.62],[2.22,.36]],glass:[[-2.14,1.12],[-1.86,1.68],[.02,1.7],[.98,1.1]],roof:[[-1.98,1.64],[-1.86,1.73],[0,1.75],[.2,1.66]],pillars:[[[1.02,1.1],[.88,1.1],[-.04,1.68],[.12,1.68]],[[-.3,1.1],[-.44,1.1],[-.44,1.69],[-.3,1.69]],[[-1.66,1.1],[-2.2,1.1],[-1.92,1.68],[-1.5,1.68]]],lamp:.92,tail:1},van:{w:1.98,r:.37,f:1.6,b:-1.5,low:.34,body:[[-2.45,.34],[-2.5,.6],[-2.48,2.05],[-2.36,2.2],[.5,2.22],[.86,2.1],[1.62,1.26],[2.3,1.06],[2.44,.86],[2.46,.5],[2.36,.34]],glass:[[.66,1.24],[.66,2],[.92,2.02],[1.64,1.22]],roof:null,pillars:[],lamp:.86,tail:1.2}};function Nb(i){let e=(p,x,g,m)=>{let w=new yi;if(m){let M=i.r+.07,v=i.r-i.low,E=Math.asin(je(-v/M,-1,1)),T=M*Math.cos(E);w.moveTo(...p[0]);for(let A of p.slice(1))w.lineTo(...A);for(let A of[i.f,i.b])w.lineTo(A+T,i.low),w.absarc(A,i.r,M,E,Math.PI-E,!1)}else w.setFromPoints(Lb(p));return new Ni(w,{depth:x-2*g,bevelEnabled:g>0,bevelSize:g,bevelThickness:g,bevelOffset:-g,bevelSegments:3,curveSegments:9}).translate(0,0,g-x/2).rotateY(-Math.PI/2)},t=i.glass?Math.min(...i.glass.map(p=>p[1])):9,n=p=>{let x=p.attributes.position;for(let g=0;g<x.count;g++){let m=x.getY(g),w=x.getZ(g);x.setX(g,x.getX(g)*(1-.13*Db(Math.abs(w),1.5,2.45)**2)*(1-.3*Math.max(0,m-t)*(i.roof?1:.22)))}return p},s=(p,x=.5)=>Ao(Er(n(p)),x),r=i.w,o=i.body.reduce((p,x)=>Math.max(p,x[0]),0),a=i.body.reduce((p,x)=>Math.min(p,x[0]),0),l=[e(i.body,r,.08,!0)],c=r-.2;i.roof&&l.push(e(i.roof,c+.01,.02));for(let p of i.pillars)for(let x of[-1,1])l.push(e(p,.05,0).translate(x*(c/2-.015),0,0));Tr(p=>l.push(Us(.2,.13,.1,p*(r/2+.06),t+.1,i.roof?.82:1.2)));let h=[e(i.glass,i.roof?c:r+.012,.015),...i.roof?[]:[e([[.93,2.06],[.97,2.07],[1.69,1.27],[1.63,1.25]],r-.3,.01),e([[-2.52,1.35],[-2.52,1.95],[-2.49,1.95],[-2.5,1.35]],r-.5,0)]],u=[Us(r-.36,.16,.06,0,i.lamp-.3,o-.02),Us(r-.3,.14,.06,0,i.low+.13,a+.02),Us(r-.5,.1,3.9,0,i.low,0)];Tr(p=>{for(let x of i.roof?[.86,-.3,-1.22]:[.55,-.55])u.push(Us(.012,i.roof?.5:1.2,.014,p*(r/2-.002),i.low+(i.roof?.42:.95),x));for(let x of i.roof?[-.12,-1.02]:[-.35])u.push(Us(.03,.03,.16,p*(r/2+.004),t-.13,x))});let f=(p,x,g,m)=>Tr(w=>Us(m,g,.07,w*(r/2-.13-m/2),x,p)),d=Us(.5,.11,.02,0,i.low+.28,a-.012);return{paint:s(Tn(l.map(Er)),.55),glass:s(Tn(h.map(Er))),dark:n(Tn([...u.map(p=>ui(p,723981)),ui(d,14211280)])),lamp:n(Tn(f(o-.075,i.lamp,.11,.4).map(Er))),tail:n(Tn(f(a+.025,i.tail,.13,.34).map(Er)))}}var al=class{constructor(e,t){this.kind=e,this.color=new We(t),this.root=new Lt,this.root.rotation.order="YXZ",this.shadow={visible:!0},this.spin=this.steer=this.roll=this.pitch=0,this.brake=!1,this.hits=Nh(3)}hit(e,t,n,s){Uh(this.hits,e,t,n,s)}mend(){for(let e of this.hits)e.w=0}pose(e,t,n,s,r,o,a,l,c){this.root.position.set(e,0,t),this.root.rotation.set(0,n,0),this.roll=Fh(this.roll,je(a*.004,-.08,.08),7,c),this.pitch=Fh(this.pitch,je(-o*.003,-.04,.04),7,c),this.spin+=s*c/.36,this.steer=-r*.42,this.brake=l}tumble(e){this.root.rotation.set(e.pitch,e.yaw,e.roll),this.root.position.set(0,-.7,0).applyEuler(this.root.rotation),this.root.position.x+=e.x,this.root.position.y+=e.y,this.root.position.z+=e.z,this.brake=!1}lean(e,t,n,s,r){this.lx=Fh(this.lx??0,t,s?2.5:12,r),this.lz=Fh(this.lz??0,n,s?2:12,r),this.root.position.y=e,this.root.rotation.x=this.lx,this.root.rotation.z=this.lz,this.shadow.visible=!s}env(){}dispose(){this.root.removeFromParent()}},zh=class{constructor(e,t,n=72,s=90){this.group=new Lt,this.sets={},this.mats=[],this.max=n;let r=(me,Oe)=>{let He=new me(Oe);return this.mats.push(He),He},o=r($t,{metalness:.25,roughness:.38,clearcoat:1,clearcoatRoughness:.06}),a=r(ct,{color:395274,roughness:.06,metalness:.1}),l=r(ct,{vertexColors:!0,roughness:.65}),c=r(Nt,{}),h=r(ct,{vertexColors:!0,roughness:.65}),u=r(Nt,{}),f=r(ct,{roughness:.8}),d=r(ct,{roughness:.6,vertexColors:!0}),p=(me,Oe,He,re,fe={})=>{let Ae=new Di(Oe,He,re);return Ae.count=0,Ae.frustumCulled=!1,Ae.castShadow=fe.cast??!0,Ae.receiveShadow=fe.cast??!0,Ae.instanceMatrix.setUsage(fr),Ae.setColorAt(0,new We(1,1,1)),Ae.instanceColor.setUsage(fr),fe.layer&&Ae.layers.set(fe.layer),this.group.add(Ae),this.sets[me]=Ae,Ae};Sr(o,3,null,"paint"),Sr(a,3,null,"plain"),Sr(h,3,null,"plain"),Sr(u,3,null,"basic"),this.hits={};for(let[me,Oe]of Object.entries(Fd)){let He=Nb(Oe);p(me+"paint",He.paint,o,n),p(me+"glass",He.glass,a,n,{cast:!1}),p(me+"dark",He.dark,h,n),p(me+"lamp",He.lamp,u,n,{cast:!1}),p(me+"tail",He.tail,u,n,{cast:!1}),this.hits[me]=[0,1,2].map(re=>{let fe=new Fn(new Float32Array(n*4),4).setUsage(fr);for(let Ae of Object.values(He))Ae.setAttribute("aHit"+re,fe);return fe})}let x=[];for(let me=0;me<5;me++)for(let Oe of[-1,1])x.push(ui(new Mt(.012,.045,.42).rotateX(me*Math.PI/5).translate(Oe*.104,0,0),9277846));for(let me of[-1,1])x.push(ui(new _i(.225,.018,6,24).rotateY(Math.PI/2).translate(me*.1,0,0),10330534));p("wheel",Tn([ui(new Jt(.33,.33,.2,22).rotateZ(Math.PI/2),789517),ui(new Jt(.245,.245,.206,18).rotateZ(Math.PI/2),3158840),...x]),l,n*4);let g=(me,Oe,He,re,fe)=>{let Ae=document.createElement("canvas");Ae.width=Oe,Ae.height=He;let Be=Ae.getContext("2d");Be.fillStyle=re,Be.fillRect(0,0,Oe,He),Be.fillStyle=fe,Be.font=`900 ${He*.86}px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif`,Be.textAlign="center",Be.textBaseline="middle",Be.fillText(me,Oe/2,He*.54);let k=new vi(Ae);return k.colorSpace=zt,k.anisotropy=4,k};p("sign",new Mt(.62,.17,.2).translate(0,1.57,-.4),r(Nt,{map:g("TAXI",128,36,"#f4c542","#16181a")}),n,{cast:!1}),p("bar",new Mt(.5,.12,.24).translate(0,1.545,-.4),c,n*2,{cast:!1});let m=Tn(Tr(me=>new Qt(2.1,.42).rotateY(me*Math.PI/2).translate(me*.926,.68,-.24)));p("police",m,r(ct,{map:g("POLICE",320,64,"#12264d","#f4f2ee"),roughness:.5}),n,{cast:!1}),p("blob",new Qt(3.4,6.4).rotateX(-Math.PI/2).translate(0,.02,0),t,n,{cast:!1,layer:kn});let w=new Qt(6,13,1,1).rotateX(-Math.PI/2).translate(0,.05,9),M=document.createElement("canvas");M.width=M.height=64;let v=M.getContext("2d"),E=v.createRadialGradient(32,40,2,32,34,31);E.addColorStop(0,"#fff"),E.addColorStop(.4,"#666"),E.addColorStop(1,"#000"),v.fillStyle=E,v.fillRect(0,0,64,64),p("pool",w,r(Nt,{map:new vi(M),color:new We(.5,.45,.36),blending:lr,transparent:!0,depthWrite:!1}),n,{cast:!1,layer:kn});let T=e.free.signals,A=Tn([new Jt(.07,.1,5.2,8).translate(0,2.6,0),new Mt(.12,.12,4.4).translate(0,5.15,2.1),new Mt(.34,.98,.26).translate(0,4.95,4.2)].map(me=>ui(me,1776928))),S=p("post",A,l,T.length),_=new nr(.12,14),y=new Ye,P=new Un,N=new bn,B=new L(1,1,1);S.count=T.length,p("bulb",_,c,T.length*3,{cast:!1}).count=T.length*3,this.lights=[],T.forEach((me,Oe)=>{S.setMatrixAt(Oe,y.compose(new L(me.x,0,me.z),N.setFromEuler(P.set(0,me.r,0)),B));let He=y.clone();for(let re=0;re<3;re++)this.sets.bulb.setMatrixAt(Oe*3+re,y.copy(He).multiply(new Ye().makeRotationY(Math.PI/2).setPosition(.14,5.25-re*.3,4.2)));this.lights.push(me.alongZ)});let O=(me,Oe,He=0,re=0,fe=0)=>new zn(me,Oe,3,8).translate(He,re,fe),j=(me,Oe,He)=>new zn(me,Oe,3,8).rotateZ(Math.PI/2).translate(0,He,0),Y=(...me)=>Tn(me.map(Er)),ce=s,Q=(me,Oe,He)=>new dn(me,14,8,0,Math.PI*2,Oe,He),Me=Tn([ui(new dn(.115,18,14).scale(.88,1.16,1).translate(0,.77,.01),16777215),ui(O(.05,.08,0,.61),16777215),ui(new dn(.022,8,6).scale(.8,1.3,1).translate(0,.755,.124),15784136),...Tr(me=>ui(new dn(.0145,8,6).translate(me*.041,.79,.107),657930)),ui(new Mt(.05,.009,.01).translate(0,.705,.11),10113096)]);this.parts=[["torso","body",Y(O(.15,.24,0,.32).scale(1.1,1,.78),j(.085,.25,.49),j(.14,.1,.14)),"shirt"],["hips","body",j(.145,.1,.01),"legs"],["head","body",Me,"skin"],["hair","body",Y(Q(.125,0,1.75).scale(.93,1.16,1.05).rotateX(-.62).translate(0,.785,-.008)),"hair"],["long","body",Y(O(.085,.14,0,.68,-.055).scale(1.05,1,1)),"hair"],["arm","arm",O(.054,.23,0,-.135),"shirt"],["fore","fore",Y(O(.04,.22,0,-.12),new dn(.047,10,8).scale(.8,1.2,1).translate(0,-.29,0)),"skin"],["thigh","thigh",O(.08,.33,0,-.18),"legs"],["shin","shin",O(.06,.34,0,-.18),"legs"],["shoe","shin",new zn(.048,.15,4,10).rotateX(Math.PI/2).translate(0,-.42,.05),"shoe"]];for(let[me,,Oe]of this.parts)p("p"+me,Oe,me==="head"?d:f,ce*2);let Se=(me,Oe,He)=>{let re=new At;return re.position.set(Oe,He,0),me?.add(re),re},Ie=Se(null,0,0),Xe=Se(Ie,0,.92);this.rig={root:Ie,body:Xe,phase:0,k:0,legs:Tr(me=>{let Oe=Se(Ie,me*.095,.9);return[Oe,Se(Oe,0,-.39)]}),arms:Tr(me=>{let Oe=Se(Xe,me*.215,.49);return[Oe,Se(Oe,0,-.28)]})},this.on={body:[Xe],arm:this.rig.arms.map(me=>me[0]),fore:this.rig.arms.map(me=>me[1]),thigh:this.rig.legs.map(me=>me[0]),shin:this.rig.legs.map(me=>me[1])}}draw(e,t,n,s,r,o,a,l){let c=a.matrixWorld.elements,h=Math.hypot(c[8],c[10])||1,u=(S,_)=>{let y=S.x-c[12],P=S.z-c[14],N=Math.hypot(y,P);return N>_||l&&N<5||(y*c[8]+P*c[10])/h>22},f=this.sets,d={},p=this.v??=new L,x=new Ye,g=new Ye,m=new Ye,w=new Un,M=this.c??=new We,v=[1,1,1],E=(S,_,y,P,N)=>{let B=f[S],O=d[S]??0;O>=B.instanceMatrix.count||(d[S]=O+1,_.toArray(B.instanceMatrix.array,O*16),B.instanceColor.array.set([y,P,N],O*3))},T=(S,_,y)=>E(S,_,y.r,y.g,y.b);for(let S of e){if(!S.root.visible||S.kind==="super"||u(S.root.position,190))continue;let _=Fd[S.kind]?S.kind:"sedan",y=Fd[_],P=S.root;P.updateMatrix(),x.copy(P.matrix),g.makeRotationFromEuler(w.set(S.pitch,0,S.roll)).premultiply(x);let N=(d[_+"paint"]??0)*4;N<this.max*4&&this.hits[_].forEach((j,Y)=>S.hits[Y].toArray(j.array,N)),T(_+"paint",g,S.color),E(_+"glass",g,...v),E(_+"dark",g,...v);let B=s&&!S.dead?6:1.2,O=S.brake?9:s&&!S.dead?1.6:.35;if(E(_+"lamp",g,B,B*.93,B*.8),E(_+"tail",g,O,O*.03,O*.03),S.kind==="taxi"){let j=s?1.8:1;E("sign",g,j,j,j)}if(S.kind==="police"){E("police",g,...v);let j=Math.floor(n*5)%2;for(let Y of[0,1]){let ce=S.siren?j===Y?14:.4:.5;m.makeTranslation(Y?.27:-.27,0,0).premultiply(g),Y?E("bar",m,ce,ce*.04,ce*.04):E("bar",m,ce*.05,ce*.16,ce)}}for(let j of[y.f,y.b])for(let Y of[-1,1]){let ce=y.r/.33;m.makeRotationFromEuler(w.set(S.spin,j>0?S.steer:0,0,"YXZ")).scale(p.set(1.05,ce,ce)).setPosition(Y*(y.w/2-.12),y.r,j),w.order="XYZ",E("wheel",m.premultiply(x),...v)}S.shadow.visible&&!S.dead&&(E("blob",x,...v),s&&E("pool",x,...v))}let A=this.rig;for(let S of t)if(!u(S,110)){A.phase=S.phase,A.k=S.k,S.down=S.mode==="down",Ud(A,S,o),S.phase=A.phase,S.k=A.k,A.root.scale.setScalar(S.size),A.root.updateMatrixWorld(!0);for(let[_,y,,P]of this.parts)if(!(_==="long"&&!S.long)){M.set(S[P]??1118740);for(let N of this.on[y])T("p"+_,N.matrixWorld,M)}}this.lights.forEach((S,_)=>{let y=r(S,n),P=y&&!r(S,n+2);for(let N=0;N<3;N++){let B=N===(P?1:y?2:0);M.setRGB(...B?[[9,.3,.2],[9,4.5,.3],[.3,8,2.2]][N]:[.03,.03,.03]),M.toArray(f.bulb.instanceColor.array,(_*3+N)*3)}}),f.bulb.instanceColor.needsUpdate=!0;for(let S of Object.values(this.hits))for(let _ of S)_.needsUpdate=!0;for(let S in f)if(S!=="post"&&S!=="bulb"){let _=f[S];_.count=d[S]??0,_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=!0}}dispose(){this.group.removeFromParent();for(let e of Object.values(this.sets))e.geometry.dispose(),e.dispose();for(let e of this.mats)e.map?.dispose(),e.dispose()}};var No={Apex:{top:1,pull:1,grip:1,slide:1,about:"Good at everything"},Vortex:{top:.965,pull:1.02,grip:1.12,slide:1.02,about:"Big wing, sharp in corners"},Comet:{top:1.06,pull:.95,grip:.94,slide:1,about:"Long tail, highest top speed"},Dune:{top:.955,pull:1.12,grip:1,slide:1.12,about:"Rally car, quick away and easy to drift"},Arrow:{top:1.03,pull:1.07,grip:1.08,slide:.85,about:"Open wheels, fast but hard to drift"}},Oh=i=>{let{top:e,pull:t,grip:n,slide:s}=No[i];return{top:e,pull:t,grip:n,slide:s}},Ar=(i,e,t)=>(i=je((i-e)/(t-e),0,1),i*i*(3-2*i)),Ub={},qi=(i,e)=>Ub[i]??=Object.assign(new $t(e),{name:i}),ll=()=>qi("Carbon",{color:855568,roughness:.42,metalness:.3,clearcoat:.6,clearcoatRoughness:.2}),zd=()=>qi("White",{color:15328991,roughness:.4,clearcoat:1}),Od=()=>qi("Metal",{color:10132898,roughness:.3,metalness:.9}),Qn=(i,e,t,n,s,r,o=0)=>new Mt(i,e,t).rotateX(o).translate(n,s,r),Bd=i=>(i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv"),i),kt=i=>[i(-1),i(1)],un=(i,e,t)=>{let n=new L(...i),s=new L(...e),r=s.clone().sub(n);return new Jt(t,t,r.length(),8).applyQuaternion(new bn().setFromUnitVectors(new L(0,1,0),r.normalize())).translate((n.x+s.x)/2,(n.y+s.y)/2,(n.z+s.z)/2)},pn=(i,e,...t)=>{let n=new gt(Tn(t.flat().map(Bd)),e);return i.add(n),n},Ei=(i,e,t)=>new Ni(new yi(i.map(n=>new ge(...n))),{depth:e,bevelEnabled:!1}).translate(0,0,-e/2).rotateY(-Math.PI/2).translate(t,0,0);function Cr(i,e,t,n,s,r,o,a=0){let l=new yi,c=14;for(let f=0;f<=c;f++){let d=f/c;l[f?"lineTo":"moveTo"](e*(.5-d),t*2.6*Math.sqrt(d)*(1-d))}l.lineTo(e*.5,0);let h=new Ni(l,{depth:i,bevelEnabled:!1,steps:12}).translate(0,0,-i/2).rotateY(-Math.PI/2).rotateX(o),u=h.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)+a*(1-(2*u.getX(f)/i)**2));return Ao(Bd(h.translate(n,s,r)),.6)}function Rr(i,e=28){let t=[],n=[];for(let[r,o,a,l,c,h=2.4]of i)for(let u=0;u<e;u++){let f=u/e*Math.PI*2,d=Math.cos(f),p=Math.sin(f);t.push(o+Math.sign(d)*Math.abs(d)**(2/h)*l,a+Math.sign(p)*Math.abs(p)**(2/h)*c,r)}for(let r=0;r<i.length-1;r++)for(let o=0;o<e;o++){let a=r*e+o,l=r*e+(o+1)%e,c=a+e,h=l+e;n.push(a,c,l,l,c,h)}for(let[r,o]of[[0,1],[i.length-1,0]]){let a=t.length/3;t.push(i[r][1],i[r][2],i[r][0]);for(let l=0;l<e;l++){let c=r*e+l,h=r*e+(l+1)%e;o?n.push(a,c,h):n.push(a,h,c)}}let s=new mt;return s.setAttribute("position",new Ze(t,3)),s.setIndex(n),Ao(s,.7)}var Fb={Apex:{move:(i,e,t)=>[i,e,t],parts(){}},Vortex:{move:(i,e,t)=>[i*(1+.05*Ar(Math.abs(t),.7,1.5)*Ar(.95-e,0,.3)),e-.035,t],stripe:1,parts:i=>{pn(i,ll(),Cr(1.86,.4,.05,0,1.27,-1.93,.16,.03),Cr(1.7,.15,.025,0,1.36,-2.12,.5,.03),kt(e=>Ei([[-1.68,1.16],[-2.24,1.14],[-2.26,1.42],[-1.76,1.36]],.022,e*.94)),kt(e=>Ei([[-1.55,.86],[-1.72,.86],[-1.98,1.27],[-1.84,1.29]],.03,e*.46)),Qn(1.86,.03,.34,0,.115,2.12),kt(e=>Ei([[1.95,.1],[2.3,.1],[2.24,.27],[2,.24]],.02,e*.93)),kt(e=>Qn(.09,.035,1.95,e*1,.13,.08)),kt(e=>Cr(.26,.16,.03,e*.9,.36,2.12,.35)),[-.5,-.25,0,.25,.5].map(e=>Ei([[-1.72,.13],[-2.24,.2],[-2.24,.36],[-1.8,.22]],.018,e)))}},Comet:{move:(i,e,t)=>{let n=Ar(-t,1.62,2.02),s=Ar(t,1.9,2.3);return[i*(1-.14*n),e-.03-.05*n*Ar(e,.6,1),t-.52*n+.16*s]},parts:i=>{pn(i,ll(),Ei([[-.5,1.17],[-1.2,1],[-2.35,.8],[-2.46,1.2],[-2.2,1.22],[-1.1,1.14]],.03,0),kt(e=>Ei([[-1.75,.13],[-2.5,.22],[-2.52,.4],[-1.9,.26]],.02,e*.55)),Qn(1.7,.025,.2,0,.11,2.3)),pn(i,zd(),Ei([[-2.3,1],[-2.405,1],[-2.46,1.2],[-2.2,1.22]],.034,0)),pn(i,Od(),kt(e=>new Jt(.045,.045,.12,18).rotateX(Math.PI/2).translate(e*.12,.36,-2.47)))}},Dune:{move:(i,e,t)=>[i*(1+.03*Ar(.95-e,0,.3)),e+.15+.1*Ar(e,.8,1.15),t*.985],wheels:1.13,stripe:2,parts:i=>{let e=[-.48,-.16,.16,.48];pn(i,ll(),Qn(1.36,.03,.06,0,1.375,.3),e.map(t=>new Jt(.115,.1,.1,24).rotateX(Math.PI/2).translate(t,1.47,.3)),un([-.66,1.38,.3],[-.66,1.36,-.62],.018),un([.66,1.38,.3],[.66,1.36,-.62],.018),un([-.66,1.37,-.62],[.66,1.37,-.62],.018),kt(t=>Qn(.3,.34,.02,t*.88,.34,-1.83,-.12)),kt(t=>Qn(.26,.24,.02,t*.9,.3,.98,-.12)),Rr([[.12,0,1.4,.17,.05],[.02,0,1.43,.19,.075],[-.35,0,1.4,.17,.04]],20)),pn(i,Od(),un([-.5,.34,2.3],[.5,.34,2.3],.03),un([-.42,.62,2.27],[.42,.62,2.27],.028),kt(t=>un([t*.5,.34,2.3],[t*.42,.62,2.27],.028)),kt(t=>un([t*.3,.34,2.3],[t*.3,.3,2],.025)),Qn(.8,.025,.34,0,.27,2.1,.5)),pn(i,qi("Headlight",{color:16777215}),e.map(t=>new nr(.092,22).translate(t,1.47,.352)))}}};function zb(i,e){let t=i.clone(!0),n=new L,s=new L,r=t.getObjectByName("Body");t.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=[];r.traverse(l=>l.isMesh&&a.push(l));for(let l of a){let c=new mt,h=o.clone().multiply(l.matrixWorld),u=new tt().getNormalMatrix(h),f=l.geometry.attributes.position,d=l.geometry.attributes.normal,p=new Float32Array(f.count*3),x=new Float32Array(f.count*3),g=.004;for(let w=0;w<f.count;w++){n.fromBufferAttribute(f,w).applyMatrix4(h);let M=e.move(n.x,n.y,n.z),v=e.move(n.x+g,n.y,n.z),E=e.move(n.x,n.y+g,n.z),T=e.move(n.x,n.y,n.z+g),A=new tt().set(...[0,1,2].flatMap(S=>[v[S]-M[S],E[S]-M[S],T[S]-M[S]].map(_=>_/g))).invert().transpose();p.set(M,w*3),s.fromBufferAttribute(d,w).applyMatrix3(u).applyMatrix3(A).normalize().toArray(x,w*3)}c.setAttribute("position",new Et(p,3)),c.setAttribute("normal",new Et(x,3));for(let w of["uv","uv1"])l.geometry.attributes[w]&&c.setAttribute(w,l.geometry.attributes[w]);c.setIndex(l.geometry.index);let m=new gt(c,l.material);m.name=l.name,e.stripe&&/^Paint 1/.test(l.material.name)&&(m.userData.stripe=e.stripe),l.removeFromParent(),r.add(m)}for(let l of[...r.children])l.isMesh||l.removeFromParent();return e.wheels&&t.traverse(l=>{/^Wheel(Front|Rear)[LR]$/.test(l.name)&&(l.scale.setScalar(e.wheels),l.position.y*=e.wheels,l.position.x*=1.02)}),e.parts(r),t}function Ob(){let i=new Lt,e=new Lt;e.name="Body",i.add(e),i.userData.slim=.5;let t=qi("Paint 1",{color:16777215}),n=qi("Tyre",{color:723724,roughness:.85}),s=qi("Band",{color:14266906,roughness:.7});pn(e,t,Rr([[2.5,0,.27,.05,.035],[2.42,0,.28,.1,.06],[2.05,0,.33,.135,.09],[1.5,0,.4,.19,.14,2.8],[.95,0,.44,.27,.19,3],[.5,0,.44,.35,.21,3.2],[0,0,.42,.38,.22,3.4],[-.6,0,.42,.36,.24,3],[-1.2,0,.4,.24,.22],[-1.9,0,.38,.11,.12],[-2.08,0,.38,.07,.08]]),Rr([[-.28,0,.84,.1,.13],[-.42,0,.82,.15,.19],[-.8,0,.7,.15,.24],[-1.3,0,.56,.1,.2],[-1.85,0,.46,.04,.1]]),kt(r=>Rr([[.38,r*.56,.4,.2,.16,3.4],[.1,r*.57,.4,.235,.18,3.4],[-.45,r*.53,.37,.22,.17,3],[-1,r*.4,.33,.16,.13,2.6],[-1.45,r*.24,.3,.07,.08]])),Ei([[-.75,.85],[-1.72,.52],[-1.8,.86],[-1,.93]],.018,0),Cr(1.86,.34,.03,0,.15,2.36,.06,.02)),pn(e,zd(),Cr(1.8,.17,.022,0,.215,2.17,.3,-.01),kt(r=>Ei([[2.1,.1],[2.58,.1],[2.56,.22],[2.12,.33]],.02,r*.94)),Cr(1,.2,.03,0,.93,-2.17,.55),kt(r=>Qn(.012,.035,.7,r*.39,.52,.15))),pn(e,ll(),Cr(1,.34,.04,0,.82,-1.97,.2),kt(r=>Ei([[-1.72,.4],[-2.3,.5],[-2.32,1.03],[-1.8,1]],.02,r*.52)),kt(r=>un([r*.06,.42,-1.9],[r*.06,.82,-2],.02)),Qn(1.34,.025,2.5,0,.1,-.42),[-.36,-.18,0,.18,.36].map(r=>Ei([[-1.6,.1],[-2.2,.16],[-2.2,.3],[-1.7,.16]],.014,r)),Rr([[.46,0,.635,.15,.01],[.3,0,.64,.22,.035],[-.2,0,.64,.22,.05],[-.3,0,.64,.16,.02]]),kt(r=>un([r*.22,.66,-.22],[r*.2,.87,.12],.026)),kt(r=>un([r*.2,.87,.12],[0,.86,.42],.026)),un([0,.86,.42],[0,.6,.56],.022),kt(r=>Rr([[.395,r*.56,.4,.19,.15,3.4],[.3,r*.56,.4,.203,.163,3.4]])),Rr([[-.262,0,.84,.09,.12],[-.3,0,.84,.104,.134]]),kt(r=>[un([r*.16,.36,1.62],[r*.7,.3,1.55],.016),un([r*.2,.36,1.3],[r*.7,.3,1.55],.016),un([r*.17,.5,1.6],[r*.7,.46,1.55],.014),un([r*.2,.5,1.36],[r*.7,.46,1.55],.014),un([r*.16,.3,-1.55],[r*.7,.3,-1.4],.018),un([r*.24,.3,-1.1],[r*.7,.3,-1.4],.018),un([r*.15,.46,-1.5],[r*.7,.47,-1.4],.016)]).flat(),kt(r=>[un([r*.3,.6,.62],[r*.52,.7,.62],.01),Qn(.16,.08,.05,r*.57,.72,.62)]).flat()),pn(e,zd(),new dn(.135,24,18).scale(.95,1.05,1.12).translate(0,.77,-.02)),pn(e,qi("Visor",{color:329223,roughness:.05,clearcoat:1}),new dn(.137,24,8,0,Math.PI,1.2,.62).scale(.96,1.05,1.15).translate(0,.77,-.018)),pn(e,qi("Headlight",{color:16777215}),kt(r=>Qn(.09,.025,.02,r*.87,.27,2.29))),pn(e,qi("Brakelight",{color:3145728}),Qn(.09,.16,.03,0,.4,-2.1),kt(r=>Qn(.02,.3,.02,r*.52,.74,-2.32)));for(let[r,o,a,l]of[["Front",1.55,.32,.355],["Rear",-1.4,.42,.37]])for(let[c,h]of[["L",1],["R",-1]]){let u=new Lt,f=new Lt,d=l;u.name=`Wheel${r}${c}`,f.name=u.name+"Spin",u.position.set(h*(.95-a/2),l,o),u.add(f),i.add(u);let p=new Ua([[.2,-a/2+.02],[.27,-a/2],[d-.03,-a/2+.012],[d,-a/2+.05],[d,a/2-.05],[d-.03,a/2-.012],[.27,a/2],[.2,a/2-.02]].map(x=>new ge(...x)),40).rotateZ(Math.PI/2);pn(f,n,Ao(Bd(p),.6)),pn(f,s,kt(x=>new _i(.295,.007,6,40).rotateY(Math.PI/2).translate(x*a/2,0,0))),pn(f,ll(),new Jt(.205,.205,a-.08,28).rotateZ(Math.PI/2)),pn(f,Od(),[0,1,2,3,4].map(x=>new Mt(.02,.035,.38).rotateX(x*Math.PI/5).translate(h*(a/2-.03),0,0)),new Jt(.04,.04,.05,12).rotateZ(Math.PI/2).translate(h*(a/2-.02),0,0))}return i}var e0={};function cl(i,e,t){return e0[i+t]??=i==="Arrow"?e0.Arrow??=Ob():zb(e,Fb[i])}var t0=i=>i?`{ float a, w; ${i===1?"a = abs(abs(vCar.x) - .2) - .085; w = fwidth(vCar.x); a = smoothstep(w, -w, a) * smoothstep(.15, .3, vCarN.y);":"float d = vCar.z * .8 + vCar.y; w = fwidth(d); a = max(smoothstep(w, -w, abs(d - .5) - .13), smoothstep(w, -w, abs(d - .14) - .06)) * smoothstep(.3, .5, abs(vCarN.x));"} diffuseColor.rgb = mix(diffuseColor.rgb, ${i===1?"vec3(.82, .8, .76)":"vec3(.9, .62, .05)"}, a); }`:"",Do="vec3 an = abs(vCarN); vec2 q = an.y > max(an.x, an.z) ? vCar.xz : an.x > an.z ? vCar.zy : vCar.xy;",hl={Plain:{},Racer:{code:"{ float x = vCar.x - .22, w = fwidth(vCar.x) + 1e-4, a = max(smoothstep(w, -w, abs(x) - .17), smoothstep(w, -w, abs(x - .29) - .035)) * smoothstep(.1, .25, vCarN.y); float d = fwidth(vCar.y) + 1e-4; a = max(a, smoothstep(d, -d, abs(vCar.y - .42) - .03) * smoothstep(.5, .7, abs(vCarN.x))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.85, .83, .79), a); }"},Camo:{code:`{ ${Do} q *= 2.6; q += vCar.x * .7; float a = dNoise(q) * .65 + dNoise(q * 2.3 + 7.) * .35, b = dNoise(q * 1.2 + 31.) * .65 + dNoise(q * 2.7 + 3.) * .35; vec3 c = diffuseColor.rgb; diffuseColor.rgb = mix(c, c * .28 + .012, smoothstep(.5, .52, a)); diffuseColor.rgb = mix(diffuseColor.rgb, c * .55 + .16, smoothstep(.56, .58, b)); }`},Checker:{code:`{ ${Do} vec2 g = q / .17, w = fwidth(g) + 1e-4, f = abs(fract(g) - .5) - .25; f = clamp(f / w + .5, 0., 1.); float k = abs(f.x - f.y); k = mix(k, .5, clamp(max(w.x, w.y) * 1.4 - .4, 0., 1.)); float m = step(vCar.z + sin(vCar.y * 3.) * .2, -.35); vec3 c = mix(vec3(.02), vec3(.8), k); diffuseColor.rgb = mix(diffuseColor.rgb, c, m); }`},Carbon:{code:`{ ${Do} vec2 g = q / .035; float w = max(fwidth(g.x), fwidth(g.y)), k = mod(floor(g.x) + floor(g.y), 2.), s = k > .5 ? fract(g.x) : fract(g.y); s = mix(.35 + .65 * sin(s * 3.1416), .7, clamp(w * 1.5 - .3, 0., 1.)); float e = smoothstep(.02, .0, abs(vCar.y - .5) - .02) * smoothstep(.5, .7, abs(vCarN.x)); diffuseColor.rgb = mix(vec3(.016, .017, .02) * (.4 + s), diffuseColor.rgb, e); }`,mat:{metalness:.35}},Flames:{code:`{ ${Do} float t = vCar.y * 7. + vCar.x * 5.; float lick = dNoise(vec2(t * 1.7, 2.)) * 1.5 + dNoise(vec2(t * 3.7 + vCar.z * 2., 9.)) * .7 + .12 * sin(vCar.z * 7. + t * 2.), f = vCar.z - 2. + lick * 1.55; float a = smoothstep(-.02, .02, f), b = smoothstep(.4, .5, f), c = smoothstep(.95, 1.35, f) * .75; vec3 fire = mix(mix(vec3(.75, .06, .01), vec3(.95, .26, .015), b), vec3(1., .68, .08), c); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012), smoothstep(-.09, -.05, f)), fire, a); }`},Neon:{code:`{ ${Do} vec3 c = diffuseColor.rgb, n = c / max(max(c.r, max(c.g, c.b)), .01); vec2 h = vec2(q.x + q.y * .58, q.y * 1.15) / .3; vec2 l = abs(fract(h) - .5); float w = max(fwidth(h.x), fwidth(h.y)) + .004, a = max(smoothstep(.5 - .05 - w, .5 - .02, l.x), smoothstep(.5 - .05 - w, .5 - .02, l.y)); float run = .35 + .65 * smoothstep(.35, .65, dNoise(floor(h) * 3.7)); diffuseColor.rgb = mix(vec3(.012), c, a); totalEmissiveRadiance += n * n * a * run * 1.5; }`},Galaxy:{code:`{ ${Do} vec2 g = q * 1.5 + vCar.x * .5; float a = dNoise(g) * .6 + dNoise(g * 2.7) * .28 + dNoise(g * 7.) * .12, b = dNoise(g * 1.3 + 20.) * .6 + dNoise(g * 3.1 + 4.) * .4; vec3 c = mix(vec3(.008, .01, .045), vec3(.22, .03, .32), smoothstep(.4, .72, a)); c = mix(c, vec3(.03, .22, .42), smoothstep(.55, .8, b) * .8); vec2 s = q * 26., i = floor(s); float r = dHash(i), st = step(.93, r) * smoothstep(.28, .0, length(fract(s) - .5)) * clamp(1.6 - max(fwidth(s.x), fwidth(s.y)) * 1.5, 0., 1.); diffuseColor.rgb = c; totalEmissiveRadiance += c * .25 + st * vec3(1.1, 1.2, 1.5) * (r - .9) * 10.; }`},Gold:{code:"diffuseColor.rgb = mix(vec3(1., .62, .16), vec3(1., .7, .28), smoothstep(.3, 1., vCarN.y));",mat:{metalness:1,roughness:.17}}};var Yi={car:{Apex:0,Vortex:400,Dune:700,Comet:1200,Arrow:2e3},skin:{Plain:0,Racer:150,Camo:250,Checker:300,Carbon:400,Flames:500,Neon:800,Galaxy:1e3,Gold:1500}},n0=[150,100,75,50,35,25],i0=15,s0=i=>i<200?0:Math.min(400,Math.round((i/100)**1.35*2)),r0=i=>i<25?0:Math.min(250,Math.round((i/10)**1.6)),Bh=class{constructor(e){this.store=e;let t=e.get("coins",0),n=e.get("owned",[]);this.coins=Number.isFinite(t)&&t>0?Math.floor(t):0,this.owned=new Set(Array.isArray(n)?n:[]);let s=e.get("car");!Array.isArray(e.get("owned"))&&s in Yi.car&&this.owned.add("car:"+s)}has(e,t){return Yi[e][t]===0||this.owned.has(`${e}:${t}`)}short(e,t){return Math.max(0,Yi[e][t]-this.coins)}save(){this.store.set("coins",this.coins),this.store.set("owned",[...this.owned])}earn(e){return e>0&&(this.coins+=Math.round(e),this.save()),e}buy(e,t){return!(t in Yi[e])||this.has(e,t)||this.short(e,t)?!1:(this.coins-=Yi[e][t],this.owned.add(`${e}:${t}`),this.save(),!0)}};var kh=class{constructor(e,t){Object.assign(this,{net:e,changed:t,stream:null,calls:new Map,quiet:new Set})}get on(){return!!this.stream}get talking(){return!!this.stream?.getAudioTracks()[0]?.enabled}async join(){if(this.on)return;let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});if(!this.net.private){e.getTracks().forEach(t=>t.stop());return}this.stream=e,this.net.update({voice:!0}),this.sync(),this.changed()}toggle(){let e=this.stream?.getAudioTracks()[0];e&&(e.enabled=!e.enabled,this.changed())}sync(){if(!this.on)return;if(!this.net.private)return this.leave();let{players:e,id:t,peer:n}=this.net,s=new Map(e.filter(r=>r.voice&&r.id!==t).map(r=>[r.id,r]));for(let[r,o]of this.calls)s.has(r)||(this.calls.delete(r),o.close(),o.sound?.remove());for(let[r,o]of s)t<r&&!this.calls.has(r)&&o.pid&&this.hold(r,n.call(o.pid,this.stream))}take(e){let t=this.net.players.find(n=>n.pid===e.peer&&n.voice);if(!this.on||!t||t.id===this.net.id)return e.close();e.answer(this.stream),this.hold(t.id,e)}hold(e,t){if(!t)return;this.calls.get(e)?.close(),this.calls.set(e,t);let n=()=>{this.calls.get(e)===t&&(this.calls.delete(e),t.sound?.remove())};t.on("stream",s=>{t.sound??=new Audio,t.sound.srcObject=s,t.sound.muted=this.quiet.has(e),t.sound.play().catch(()=>{})}),t.on("close",n),t.on("error",n)}mute(e,t){t?this.quiet.add(e):this.quiet.delete(e);let n=this.calls.get(e)?.sound;n&&(n.muted=t)}leave(){for(let t of this.calls.values())t.close(),t.sound?.remove();this.calls.clear(),this.stream?.getTracks().forEach(t=>t.stop());let e=this.on;this.stream=null,e&&(this.net.active&&this.net.update({voice:!1}),this.changed())}};var Bb=[[12,0,-1],[13,0,1],[14,-1,0],[15,1,0]],Hh="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ",kb=i=>Math.abs(i)<.12?0:Math.sign(i)*Math.min(1,((Math.abs(i)-.12)/.85)**1.35),Vh=class{constructor(){this.now=[],this.was=[],this.axes=[0,0,0,0],this.next=0,this.p=null,this.used=!1;for(let e of["pointerdown","keydown"])addEventListener(e,t=>{t.isTrusted&&this.use(!1)},!0)}use(e){this.used!==e&&(this.used=e,document.body.toggleAttribute("data-pad",e))}get sony(){return/054c|dualsense|dualshock|playstation|wireless controller/i.test(this.p?.id??"")}poll(){let e=[];try{e=[...navigator.getGamepads?.()??[]].filter(r=>r?.connected)}catch{}let t=r=>r.buttons.some(o=>o.value>.5)||r.axes.slice(0,4).some(o=>Math.abs(o)>.4),n=this.p;if(this.p=e.find(t)??e.find(r=>r.index===n?.index)??e[0]??null,!this.p){this.now=[],this.was=[],this.axes=[0,0,0,0],this.used&&this.use(!1);return}let s=this.p.buttons.map(r=>r.value>.5);this.was=this.p.index===n?.index?this.now:s,this.now=s,this.axes=[0,1,2,3].map(r=>kb(this.p.axes[r]??0)),t(this.p)&&this.use(!0)}val(e){return this.p?.buttons[e]?.value??0}down(e){return!!this.now[e]}hit(e){return!!this.now[e]&&!this.was[e]}rumble(e,t=180){if(this.used)try{this.p?.vibrationActuator?.playEffect("dual-rumble",{duration:t,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*.7)})?.catch(()=>{})}catch{}}nav(e,t){if(!e)return;let n=[...e.querySelectorAll("button,input,a[href]")].filter(h=>!h.disabled&&h.offsetParent&&h.getClientRects().length),s=document.activeElement;n.includes(s)||(s=null),this.used&&!s&&n.length&&(s=e.querySelector(".primary:not(:disabled)"),n.includes(s)||(s=n[0]),s.focus()),Math.abs(this.axes[3])>.1&&(e.scrollTop+=this.axes[3]*14);let[r,o]=this.axes,a=performance.now(),l=Bb.find(([h,u,f])=>this.down(h)||(u?r*u>.5&&Math.abs(r)>=Math.abs(o):o*f>.5&&Math.abs(o)>Math.abs(r))),c=s?.type==="text";l?(this.held!==l||a>this.next)&&(this.next=a+(this.held===l?110:380),this.held=l,c?this.type(s,l):this.move(e,n,s,l)):this.held=null,this.hit(0)&&s&&(c?s.form.requestSubmit():s.click()),this.hit(1)&&(c?(n.find(h=>h!==s&&h.form===s.form)??n.find(h=>h!==s))?.focus():t(e))}type(e,[,t,n]){let s=e.value;if(t>0)s=(s+"A").slice(0,e.maxLength);else if(t<0)s=s.slice(0,-1);else{let r=Hh.indexOf(s.slice(-1).toUpperCase());s=s.slice(0,-1)+Hh[(r+n+Hh.length)%Hh.length]}e.value=s}move(e,t,n,[,s,r]){let o=n.getBoundingClientRect(),a=null,l=1e9;for(let c of t){if(c===n)continue;let h=c.getBoundingClientRect(),u=(h.left+h.right-o.left-o.right)/2,f=(h.top+h.bottom-o.top-o.bottom)/2,d=s?u*s:f*r;if(d<6)continue;let p=s?Math.max(0,h.top-o.bottom,o.top-h.bottom):Math.max(0,h.left-o.right,o.left-h.right),x=Math.abs(s?f:u);if(s&&p>0)continue;let g=d+p*3+x*.25;g<l&&(l=g,a=c)}a?(a.focus(),a.scrollIntoView({block:"nearest"})):e.scrollTop+=r*90}};var se=i=>document.getElementById(i),{clamp:Rt,lerp:b0}=wh,ms=(i,e,t,n)=>b0(i,e,1-Math.exp(-t*n)),Ct={get(i,e){try{return JSON.parse(localStorage.getItem("wetline."+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("wetline."+i,JSON.stringify(e))}catch{}}},Vo=matchMedia("(pointer:coarse)").matches,dl=matchMedia("(prefers-reduced-motion:reduce)").matches,Gn={"Signal red":"#b00712","Lake blue":"#0a3f8f","Pine green":"#0b4a2c","Chalk white":"#d9d8d2",Graphite:"#26292d","Sunrise orange":"#d1480a"},zo={"Golden hour":{file:"golden.hdr",sun:[6.4,4.5,2.6],env:1,amb:[.3,.34,.42],fogSun:[2.9,2,1.1],exp:1.35},"Cloudy dawn":{file:"dawn.hdr",sun:[4.6,2.7,1.35],env:.72,amb:[.42,.42,.48],fogSun:[2.5,1.45,.75],exp:1.15},"Winter morning":{file:"dawn.hdr",tint:[.8,.98,1.3],low:.27,sun:[4.3,3.7,3.2],env:.8,amb:[.42,.48,.58],fogSun:[2,1.7,1.45],exp:1.05},"City night":{file:"night.hdr",sun:[.42,.58,.95],env:1.5,amb:[.05,.045,.055],fogSun:[.1,.14,.22],exp:1.5,lamps:1}},Go={Low:{cars:22,people:26,dpr:.8,shadow:1024,samples:0,refl:.3,ao:5,steps:10,parts:500},Medium:{cars:38,people:46,dpr:1,shadow:2048,samples:2,refl:.45,ao:8,steps:16,parts:900},High:{cars:50,people:64,dpr:1.5,shadow:3072,samples:4,refl:.6,ao:12,steps:24,parts:1400}},w0={shadows:"Soft shadows",reflections:"Planar reflections",ao:"Ambient occlusion",fog:"Volumetric fog",particles:"Particles",bloom:"Bloom",grade:"Colour grading",motion:"Motion blur"},Hb=[["Moreau","#c9a400",1,"Comet","Plain"],["Ishii","#dcdcdc",.985,"Arrow","Racer"],["Lindqvist","#0d5fa8",.965,"Vortex","Checker"],["Okafor","#1b7a3d",.945,"Dune","Camo"],["Vega","#5c1f7a",.925,"Apex","Flames"]],qh=(i,e,t)=>e in i?e:t,$i=new Bh(Ct),o0=(i,e,t)=>e in Yi[i]&&$i.has(i,e)?e:t,Vb=qh(Jn,Ct.get("map"),"Alpine lake"),Te={map:Vb,music:Ct.get("music",!0)!==!1,car:o0("car",Ct.get("car"),"Apex"),skin:o0("skin",Ct.get("skin"),"Plain"),paint:qh(Gn,Ct.get("paint"),"Signal red"),sky:Ct.get("sky"),quality:qh(Go,Ct.get("quality"),Vo?"Low":"Medium"),grade:qh(nl,Ct.get("grade"),"Golden"),fx:{...Object.fromEntries(Object.keys(w0).map(i=>[i,i!=="motion"||!dl])),...Ct.get("fx",{})}},Wd=()=>{let i=Jn[Te.map].skies;return i.includes(Te.sky)?Te.sky:i[0]},kd=()=>Te.map==="Alpine lake"?"best":"best."+Te.map;Te.sky=Wd();var Ne=_h(Jn[Te.map]),vt=new Vh,ut=new Ch,H={mode:"load",paused:!1,time:0,raceT:0,count:0,cam:0,shake:0,blur:0,scale:1,results:[]},mn,nn,Ht,An,Dr,Lr,yn,ei,Rn,S0,q,Vt,vn,xt,Oo,Xd,Yh,pl=[],Bt=[],Pe=null,Ri,ml=new Set,Gh=1,xs;async function np(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`${i}: ${t.status}`);if(!t.body){let l=await t.arrayBuffer();return e(l.byteLength),l}let n=t.body.getReader(),s=[],r=0;for(;;){let{done:l,value:c}=await n.read();if(l)break;s.push(c),r+=c.length,e(c.length)}let o=new Uint8Array(r),a=0;for(let l of s)o.set(l,a),a+=l.length;return o.buffer}var Hd=i=>{se("bar").style.clipPath=`inset(0 ${100-Rt(i,0,1)*100}% 0 0)`},$h=()=>new Promise(i=>setTimeout(i,20)),Vd={};async function Zh(i,e=()=>{}){let t=zo[i];if(Lr.userData.want=i,!Vd[i]){let s=new yh().parse(await np("assets/"+t.file,e));if(t.tint){let{fromHalfFloat:o,toHalfFloat:a}=Pi,l=t.tint.map(c=>Uint16Array.from({length:31744},(h,u)=>a(Math.min(o(u)*c,65e3))));for(let c=0;c<s.data.length;c++)c%4<3&&(s.data[c]=l[c%4][s.data[c]]??s.data[c])}let r=new Li(s.data,s.width,s.height,Ln,s.type);r.minFilter=r.magFilter=Ot,r.wrapS=ai,r.flipY=!0,r.mapping=go,r.needsUpdate=!0,Vd[i]={t:r,env:S0.fromEquirectangular(r).texture}}if(Lr.userData.want!==i)return;let n=Vd[i];Lr.material.uniforms.t.value=n.t,Lr.material.uniforms.uGain.value=t.env,Lr.material.uniforms.uLow.value=t.low??0,nn.environment=n.env,nn.environmentIntensity=t.env;for(let s of ml)s.envMap=n.env,s.needsUpdate=!0;Xg(t.lamps??0),Dr.visible=!!t.lamps,An.color.setRGB(...t.sun),yn.exposure=t.exp,yn.fog.material.uniforms.uSunCol.value.fromArray(t.fogSun),yn.fog.material.uniforms.uAmb.value.fromArray(t.amb)}function qd(){if(Ct.get("grade")||(Te.grade=Jn[Te.map].theme==="snow"?"Frost":"Golden",yn?.setGrade(Te.grade),yn&&D0()),ei){nn.remove(ei);let e=new Set;ei.traverse(t=>{t.isInstancedMesh&&t.dispose();for(let n of[t.geometry,...[t.material].flat()])n&&!e.has(n)&&(e.add(n),n.map?.dispose(),ml.delete(n),n.dispose())})}let i=Jn[Te.map];Ne=_h(i),U0=Qb(),ei=Wg(Ne,{detail:{Low:.4,Medium:.8,High:1}[Te.quality],theme:i.theme,title:Te.map}),nn.add(ei),Oo?.dispose(),xt=Oo=null,Ne.free&&(xt=new Dh(Ne,{body:(e,t)=>new al(e,t)}),Oo=new zh(Ne,zs.blob()),nn.add(Oo.group)),ei.traverse(e=>{e.material?.envMapIntensity===.55&&ml.add(e.material)})}async function nu(i){if(H.busy||i===Te.map)return;H.busy=!0,se("go").disabled=!0;let e=Te.map,t=se("dlg-online").open;Ut("Building "+i,!0),await $h(),await $h();try{Te.map=i,qd(),Te.sky=Wd(),Zd(),vs(),t&&se("dlg-online").showModal(),Ve.host&&Ve.send("map",hp()),await Zh(Te.sky),Ct.set("map",i),Ct.set("sky",Te.sky),Ut("")}catch(n){console.error(n),i!==e&&(Te.map=e,qd(),Te.sky=Wd(),Zd(),vs(),await Zh(Te.sky).catch(()=>{})),Ut("That track failed to load",!0,3e3)}H.busy=!1,ap(),Zi()}var zs=class i{constructor(e,t,n="Plain"){let s=hl[n]??{};this.root=new Lt,this.root.rotation.order="YXZ";let r=e.clone(!0);this.root.add(r),this.mats=[],this.hits=Nh(6),this.slim=e.userData.slim??1;let o=0,a=new Map,l=c=>{for(;c;c=c.parent)if(c.name==="Body")return!0;return!1};this.wheels=[],this.spins=[],r.traverse(c=>{if(/^Wheel(Front|Rear)[LR]$/.test(c.name)&&this.wheels.push(c),/Spin$/.test(c.name)&&this.spins.push(c),c.name==="Body"&&(this.body=c),!c.isMesh)return;o||=c.userData.stripe,c.castShadow=!/Glass|light|Dash/i.test(c.material.name),c.receiveShadow=!0;let h=l(c),u=c.material.uuid+h;if(!a.has(u)){let f=c.material.clone();f.userData.body=h,a.set(u,f),this.mats.push(f),ml.add(f)}c.material=a.get(u)});for(let c of this.mats){let h=/^Paint/.test(c.name);c.userData.body&&Sr(c,6,this.hits,h?"paint":c.isMeshBasicMaterial?"basic":"plain",/^Paint 1/.test(c.name)?s.code??t0(o):"");let u=c.name;/^Paint 1/.test(u)?(this.paint=c,Object.assign(c,{metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.03},s.mat)):/^Paint 2/.test(u)?(c.color.set(723981),Object.assign(c,{metalness:.4,roughness:.35,clearcoat:1,clearcoatRoughness:.05})):u==="Glass"?(c.color.set(329480),Object.assign(c,{transparent:!0,opacity:.62,roughness:.04,metalness:0,depthWrite:!1})):u==="Headlight"?(c.emissive.setRGB(1,.93,.8),c.emissiveIntensity=7):u==="Brakelight"?(this.brake=c,c.emissive.setRGB(1,.02,.02)):u==="Signallight"&&(c.emissiveIntensity=.4)}this.setPaint(t),this.shadow=new gt(i.blobGeo??=new Qt(3.5,6).rotateX(-Math.PI/2),i.blob()),this.shadow.position.set(0,.015,.2),this.shadow.layers.set(kn),this.root.add(this.shadow),this.roll=this.pitch=0,nn.add(this.root)}static blob(){return i.blobMat??=new Nt({transparent:!0,depthWrite:!1,color:0,map:null,alphaMap:Gb(),opacity:.8})}setPaint(e){this.paint.color.set(e)}hit(e,t,n,s){Uh(this.hits,e*this.slim,t,n,s)}mend(){for(let e of this.hits)e.w=0}pose(e,t,n,s,r,o,a,l,c){this.root.position.set(e,0,t),this.root.rotation.set(0,n,0),this.roll=ms(this.roll,Rt(a*.0022,-.05,.05),7,c),this.pitch=ms(this.pitch,Rt(-o*.0016,-.03,.03),7,c),this.body.rotation.set(this.pitch,0,this.roll),this.body.position.y=Math.abs(this.roll)*.3;for(let h of this.spins)h.rotation.x+=s*c/.384;for(let h of this.wheels)/Front/.test(h.name)&&(h.rotation.y=-r*.42);this.brake.emissiveIntensity=l?14:1.6}tumble(e){this.root.rotation.set(e.pitch,e.yaw,e.roll),this.root.position.set(0,-.6,0).applyEuler(this.root.rotation),this.root.position.x+=e.x,this.root.position.y+=e.y,this.root.position.z+=e.z,this.brake.emissiveIntensity=0}lean(e,t,n,s,r){this.lx=ms(this.lx??0,t,s?2.5:12,r),this.lz=ms(this.lz??0,n,s?2:12,r),this.root.position.y=e,this.root.rotation.x=this.lx,this.root.rotation.z=this.lz,this.shadow.visible=!s}dispose(){nn.remove(this.root);for(let e of this.mats)ml.delete(e),e.dispose()}env(e){for(let t of this.mats)t.envMapIntensity=e}};function Gb(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");if(e.fillStyle="#000",e.fillRect(0,0,64,128),e.filter="blur(7px)",e.fillStyle="#fff",e.fillRect(15,18,34,92),!("filter"in CanvasRenderingContext2D.prototype)){e.fillStyle="#000",e.fillRect(0,0,64,128);for(let t=0;t<14;t++)e.fillStyle=`rgba(255,255,255,${.02+t*.012})`,e.fillRect(8+t,8+t,48-2*t,112-2*t)}return new vi(i)}async function Wb(){await Zt.init(),window.createImageBitmap=void 0,mn=new mh({canvas:se("view"),antialias:!1,powerPreference:"high-performance",stencil:!1}),mn.toneMapping=bi,mn.autoClear=!1,mn.info.autoReset=!1,mn.shadowMap.enabled=!0,mn.shadowMap.type=Ga,mn.shadowMap.autoUpdate=!1,se("view").addEventListener("webglcontextlost",s=>{s.preventDefault(),E0("The graphics context was lost. Reload the page, then try the Low quality setting.")}),nn=new xa,Ht=new Yt(60,1,.25,5e3),Ht.layers.enable(kn),An=new or(16777215,1),An.castShadow=!0,Object.assign(An.shadow.camera,{left:-Mr/2,right:Mr/2,top:Mr/2,bottom:-Mr/2,near:0,far:Ld}),An.shadow.bias=-4e-4,An.shadow.normalBias=.04,nn.add(An,An.target),Dr=new rr(16773336,130,90,.5,.7,1.7),nn.add(Dr,Dr.target),Lr=qg(),nn.add(Lr),S0=new Eo(mn);let i=0,e=s=>{i+=s,Hd(i/64e5*.8)},[t,n]=await Promise.all(["car","car-lod"].map(async s=>(await new xh().parseAsync(await np(`assets/${s}.glb`,e),"")).scene));Xd=t,Yh=n,se("loadmsg").textContent="Growing the forest",await $h(),await document.fonts?.load('italic 900 150px "Sofia Sans Extra Condensed"').catch(()=>{}),qd(),Rn=new Ah(1600),nn.add(Rn.mesh),xs=new Rh,nn.add(xs.mesh),yn=new Th(mn,nn,Ht,An),yn.exposure=1,yn.setGrade(Te.grade),Object.assign(yn.fx,Te.fx),Vt=vn=new zs(cl(Te.car,Xd,"full"),Gn[Te.paint],Te.skin),Ri=new rl(Gn[Te.paint]),nn.add(Ri.root),Bt=pl=Hb.map(([s,r,o,a,l])=>({name:s,skill:o,view:new zs(cl(a,Yh,"lod"),r,l)})),await Zh(Te.sky,e),Hd(.9),se("loadmsg").textContent="Warming up",await $h(),N0(),ru(),Jb(),addEventListener("resize",Jh),vs(!0),dp(.016),Hd(1),iu("menu"),tp=performance.now(),mn.setAnimationLoop(_w),Zt.loaded(),vw()}function E0(i){H.mode="dead",mn?.setAnimationLoop(null),iu("load"),se("loadmsg").textContent=i}function iu(i){document.body.dataset.screen=i}var su=(i,e)=>Object.assign(Mh(Ne,i,e),Oh(Te.car)),Ai={},Kh=i=>Ai[i]??Te[i],Bo=i=>i.toLocaleString("en")+(i===1?" coin":" coins");function T0(){vn.dispose();let i=Vt===vn;vn=new zs(cl(Kh("car"),Xd,"full"),Gn[Te.paint],Kh("skin")),i&&(Vt=vn);for(let e of vn.mats)e.envMap=nn.environment}function A0(i,e){$i.has(i,e)?(Te[i]=e,Ct.set(i,e),delete Ai[i],i==="car"&&Object.assign(q,Oh(e))):Ai[i]=e,T0(),Yd()}function Xb(){for(let i of["car","skin"])if(Ai[i]&&$i.buy(i,Ai[i])){let e=Ai[i];A0(i,e),ut.beep(880,.25),[...se(i).children].find(t=>t.dataset.id===e).focus();return}}function Yd(){let i=No[Kh("car")],e=(o,a)=>{let l=document.createElement("div"),c=document.createElement("i");return c.style.setProperty("--v",Rt((a-.8)/.35,.1,1)),l.append(o,c),l};se("about").textContent=i.about,se("stats").replaceChildren(e("Top speed",.8+(i.top-.94)*2.7),e("Acceleration",i.pull),e("Cornering",i.grip),e("Drift",i.slide));for(let o of["car","skin"])[...se(o).children].forEach(a=>{let l=a.dataset.id,c=$i.has(o,l);a.setAttribute("aria-pressed",Kh(o)===l),a.classList.toggle("locked",!c),a.lastChild.textContent=c?"":Yi[o][l].toLocaleString("en"),a.setAttribute("aria-label",c?l:`${l}, ${Bo(Yi[o][l])}`)});let t=Ai.car?"car":"skin",n=Ai[t],s=se("buy"),r=n?$i.short(t,n):0;s.hidden=!n,n&&(s.disabled=r>0,s.textContent=r?`${n}: ${Bo(r)} short`:`Buy ${n} for ${Bo(Yi[t][n])}`),ip()}function ip(){for(let i of document.querySelectorAll(".coins"))i.textContent=Bo($i.coins)}function sp(i,e){i&&($i.earn(i),ip(),Ut(`${e}  +${i}`,!0,1500),ut.beep(1320,.07))}function ru(){if(xt&&(xt.clear(),Object.assign(xt,{want:Go[Te.quality].cars,crowd:Go[Te.quality].people})),H.out=0,Vt=vn,vn.mend(),Pe=null,Ri.root.visible=!1,document.body.removeAttribute("data-foot"),!Ve.active){Bt=Ne.free?[]:pl;for(let n of pl)n.view.root.visible=!1}let i=n=>[-9-n*8,n%2?3.6:-3.6],e=Ve.players.map(n=>n.id),t=(n,s)=>Ve.active?Math.max(0,e.indexOf(n.id)):s;Bt.forEach((n,s)=>Object.assign(n,bh(Ne,...i(t(n,s)),n.skill??1),{finish:0,net:null,gone:!!n.remote})),q=su(...i(Ve.active?t(Ve):Bt.length)),Object.assign(H,{raceT:0,lapStart:0,lapNo:0,bestLap:0,finished:!1,results:[],wrong:0,drift:0,blur:0,shake:0,auto:!1}),Ti=null,xs.cut(),xt?.reset(q)}function vs(){au(),ru(),q=su(14,0),xt?.reset(q),H.mode="menu",H.paused=!1,H.time=0,ut.hush(),iu("menu"),Ut(""),Zt.playing(!1),Zi()}function Wo(i){H.busy||Xo()&&!Ne.free&&i!==!0||(Ve.host&&Ve.send("start",hp()),au(),ru(),H.mode=Ne.free?"race":"count",H.count=3.6,H.lastBeep=4,H.paused=!1,document.body.toggleAttribute("data-free",!!Ne.free),iu("race"),ut.start(),$d(Ne.free?5:0,Ne.free),F0(!0),Zt.playing(!0),se("again").textContent=Ne.free?"Back to the start":"Restart race",se("again").hidden=Xo()&&!Ne.free,Ut(Ne.free?"Drive anywhere":"",!0,2200))}function $d(i,e){ei.userData.lamps.forEach((t,n)=>t.material.color.setRGB(...e?[.2,9,.8]:n<i?[10,.3,.2]:[.12,.015,.015]))}var a0=0;function Ut(i,e,t){let n=se("call");n.textContent=i,n.className=e?"small":"",clearTimeout(a0),t&&(a0=setTimeout(()=>n.textContent="",t))}var ko=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,R0=()=>1+Bt.filter(i=>i.gone&&!i.finish?!1:i.finish?!H.finished||i.finish<H.finished:i.prog>q.prog).length;function qb(){H.finished=H.raceT,H.auto=!0,H.mode="done";let i=R0(),e=Ne.length*3,t=n0[i-1]??0;$i.earn(t),ip(),Ve.active&&Ve.send("fin",H.finished),Zt.playing(!1),i===1&&Zt.happy(),Ut(i===1?"You win":"Finished",!1,2600),ut.beep(880,.5),H.results=[...Bt.filter(s=>!s.gone||s.finish).map(s=>({name:s.name,t:s.finish||H.raceT+Math.max(.1,(e-s.prog)/55)})),{name:"You",t:H.finished,me:!0}].sort((s,r)=>s.t-r.t);let n=Ct.get(kd(),0);H.bestLap&&(!n||H.bestLap<n)&&Ct.set(kd(),H.bestLap),setTimeout(()=>{H.mode==="done"&&(se("endtitle").textContent=i===1?"First place":`Finished ${["","1st","2nd","3rd","4th","5th","6th"][i]}`,se("table").replaceChildren(...H.results.map((s,r)=>{let o=document.createElement("li");s.me&&(o.className="me");for(let a of[r+1,s.name,ko(s.t)]){let l=document.createElement("span");l.textContent=a,o.append(l)}return o})),se("endbest").textContent=`Best lap ${ko(H.bestLap)}. Your record ${ko(Ct.get(kd(),H.bestLap)||H.bestLap)}. You earned ${Bo(t)} and have ${Bo($i.coins)}.`,au(),se("dlg-end").showModal(),se("rematch").hidden=Xo(),se("waithost").hidden=!Xo())},2800)}var Os=new Set,ys=new Set,jh={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"gas",ArrowUp:"gas",KeyS:"brake",ArrowDown:"brake",Space:"drift",ShiftLeft:"nitro",ShiftRight:"nitro"};function C0(){let i=t=>Os.has(t)||ys.has(t),e={steer:i("right")-i("left"),throttle:+i("gas"),brake:+i("brake"),drift:i("drift"),nitro:i("nitro")};if(Vo&&!vt.used&&!e.brake&&(e.throttle=1),vt.p){let[t,n]=vt.axes,s=vt.down(15)-vt.down(14);(t||s)&&(e.steer=s||t),e.throttle=Math.max(e.throttle,vt.val(7),Pe?-n:0),e.brake=Math.max(e.brake,vt.val(6),Pe?n:0),e.drift||=vt.down(0),e.nitro||=vt.down(1)||!Pe&&vt.down(2)}return e}var ou=()=>[...document.querySelectorAll("dialog[open]")].at(-1);function Yb(i){i.id==="dlg-pause"?gs():i.id==="dlg-end"?vs():i.close?.()}function $b(){let i=vt.used;if(vt.poll(),!vt.p)return;let e=ou(),t=vt.used?vt.sony?"L1":"LB":"E",n=se("use").firstChild;if(n.textContent!==t&&(n.textContent=t),vt.used&&!i&&Ut(ut.ctx?.state==="running"?"Controller ready":"Controller ready. Click once for sound",!0,2200),e||!Ki()){if(vt.hit(9)){if(e?.id==="dlg-pause")return gs();if(!e&&H.mode==="menu")return se("go").click()}return vt.nav(e??(H.mode==="menu"?se("menu"):null),Yb)}vt.hit(9)&&gs(),vt.hit(3)&&rp(),vt.hit(4)&&cp(),vt.hit(2)&&Pe&&Qh(),vt.hit(8)&&I0(),vt.hit(13)&&op(),vt.hit(12)&&fp(),vt.hit(5)&&sn.toggle()}function Zb(i){let e=Ne.at(i.s+12+i.vf*.45),t=hn(Math.atan2(e.x-i.x,e.z-i.z)-i.yaw);return{throttle:i.vf<28?.6:0,brake:i.vf>40?.3:0,steer:Rt(-t*4,-1,1),drift:!1,nitro:!1}}var Ki=()=>H.mode==="race"||H.mode==="count";addEventListener("keydown",i=>{if(document.querySelector("dialog[open]")){i.code==="KeyP"&&se("dlg-pause").open&&gs();return}if(Ki()){if(jh[i.code]){Os.add(jh[i.code]),i.preventDefault();return}i.repeat||(i.code==="KeyC"?rp():i.code==="KeyE"?cp():i.code==="KeyF"?Qh():i.code==="KeyR"?I0():i.code==="KeyP"||i.code==="Escape"?gs():i.code==="KeyM"?op():i.code==="KeyN"?P0():i.code==="KeyV"?sn.toggle():(i.code==="Enter"||i.code==="KeyT")&&(Ve.active&&i.preventDefault(),fp()))}});addEventListener("keyup",i=>{jh[i.code]&&Os.delete(jh[i.code])});addEventListener("blur",()=>{Os.clear(),ys.clear()});document.addEventListener("visibilitychange",()=>{ut.ctx?.[document.hidden?"suspend":"resume"]().catch(()=>{}),document.hidden&&Ki()&&!H.paused&&!Ve.active&&gs()});for(let i of["keydown","pointerdown"])addEventListener(i,()=>{(Ki()||Te.music)&&ut.start()});function rp(){H.cam=(H.cam+1)%3,Ti=null}function I0(){if(Pe||H.out)return;Ne.free&&(Vt.mend(),q.hurt=0,Ve.active&&Ve.send("d",null));let i=Ne.free?Ne.free.road(q.x,q.z,q.yaw):Ne.at(q.s);Object.assign(q,{wreck:null,ghost:1,y:0,vy:0,air:!1,x:i.x,z:i.z,yaw:i.yaw,vx:0,vz:0,w:0,vf:0,vr:0,drifting:!1,lat:0}),Ti=null,xs.cut()}var Kb=()=>np("assets/song.mp3",()=>{}),l0=-1;function jb(){let i=Te.music?(H.mode==="menu"?.55:se("dlg-pause").open?.2:.36)*(sn.on?.35:1):0;ut.ctx&&i!==l0&&(l0=i,ut.music(i,Kb))}function P0(){Te.music=!Te.music,Ct.set("music",Te.music),L0(),ut.start(),H.mode!=="menu"&&Ut(Te.music?"Music on":"Music off",!0,1e3)}function L0(){document.querySelectorAll(".music").forEach(i=>{i.textContent=Te.music?"Music on":"Music off",i.setAttribute("aria-pressed",Te.music)})}function op(){ut.mute(!ut.muted),se("snd").setAttribute("aria-pressed",ut.muted)}function gs(){if(!Ki())return;let i=!se("dlg-pause").open;H.paused=i&&!Ve.active,Os.clear(),ys.clear(),Zt.playing(!i),se("dlg-pause").firstElementChild.textContent=Ve.active?"Menu":"Paused",i?(ut.hush(),se("dlg-pause").showModal()):au()}var au=()=>document.querySelectorAll("dialog[open]").forEach(i=>i.close());function fl(i,e,t,n,s){let r=()=>[...i.children].forEach((o,a)=>o.setAttribute("aria-pressed",e[a]===t()));i.replaceChildren(...e.map(o=>{let a=document.createElement("button");return a.type="button",s?s(a,o):a.textContent=o,a.onclick=()=>{n(o),r()},a})),r()}function ap(){[...se("track").children].forEach(i=>{i.setAttribute("aria-pressed",i.textContent===Te.map),i.disabled=Xo()})}function Zd(){fl(se("sky"),Jn[Te.map].skies,()=>Te.sky,i=>{Te.sky=i,Ct.set("sky",i),Zh(i).catch(()=>Ut("That sky failed to load",!0,3e3))})}function Jb(){let i=t=>Ct.set(t,Te[t]);for(let[t,n]of[["car",No],["skin",hl]])se(t).replaceChildren(...Object.keys(n).map(s=>{let r=document.createElement("button");return r.type="button",r.dataset.id=s,r.append(s,document.createElement("small")),r.onclick=()=>A0(t,s),r}));Yd(),se("garage").onclick=se("purse").onclick=()=>{Yd(),se("dlg-garage").showModal()},se("buy").onclick=Xb,se("dlg-garage").addEventListener("close",()=>{(Ai.car||Ai.skin)&&(Ai={},T0())}),fl(se("paint"),Object.keys(Gn),()=>Te.paint,t=>{Te.paint=t,i("paint"),vn.setPaint(Gn[t]),Ri.mats[0].color.set(Gn[t]),Ri.mats[2].color.set(Gn[t])},(t,n)=>{t.style.setProperty("--c",Gn[n]),t.setAttribute("aria-label",n),t.title=n}),fl(se("track"),Object.keys(Jn),()=>Te.map,t=>{nu(t).then(()=>ap())}),Zd(),fl(se("quality"),Object.keys(Go),()=>Te.quality,t=>{Te.quality=t,i("quality"),H.scale=1,N0()}),D0(),se("fx").replaceChildren(...Object.entries(w0).map(([t,n])=>{let s=document.createElement("label"),r=document.createElement("input");return r.type="checkbox",r.id="fx-"+t,r.checked=Te.fx[t],r.onchange=()=>{Te.fx[t]=yn.fx[t]=r.checked,i("fx"),Rn.mesh.visible=Te.fx.particles},s.append(r,n),s})),Rn.mesh.visible=Te.fx.particles,se("use").onclick=cp,se("view").addEventListener("pointerdown",t=>{t.button===0&&!Vo&&Qh()}),se("go").onclick=()=>Wo(),xw(),se("gfx").onclick=()=>se("dlg-gfx").showModal(),se("how").onclick=()=>se("dlg-how").showModal(),se("cam").onclick=rp,se("snd").onclick=op,se("mic").onclick=()=>sn.toggle(),se("chatbtn").onclick=fp,fw(),mw(),L0(),document.querySelectorAll(".music").forEach(t=>t.onclick=P0),se("pause").onclick=gs;let e={resume:gs,restart:()=>Wo(),menu:vs,graphics:()=>se("dlg-gfx").showModal(),close:t=>t.target.closest("dialog").close()};document.querySelectorAll("[data-act]").forEach(t=>t.onclick=n=>e[t.dataset.act](n)),se("dlg-pause").addEventListener("cancel",t=>{t.preventDefault(),gs()}),se("dlg-end").addEventListener("cancel",t=>{t.preventDefault(),vs()}),document.querySelectorAll("#touch button").forEach(t=>{let n=t.dataset.k,s=()=>{ys.delete(n),t.classList.remove("on")};t.addEventListener("pointerdown",r=>{r.preventDefault(),t.setPointerCapture(r.pointerId),ys.add(n),t.classList.add("on"),n==="hit"&&Qh()});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,s)}),document.querySelectorAll("button").forEach(t=>t.addEventListener("contextmenu",n=>n.preventDefault()))}function D0(){fl(se("grade"),Object.keys(nl),()=>Te.grade,i=>{Te.grade=i,save("grade"),yn.setGrade(i)})}function N0(){let i=Go[Te.quality];An.shadow.mapSize.set(i.shadow,i.shadow),An.shadow.map?.dispose(),An.shadow.map=null,yn.setQuality(i),H.maxParts=i.parts,Jh()}function Jh(){let i=innerWidth,e=innerHeight,t=Go[Te.quality],n=Math.min(devicePixelRatio||1,2)>=1.5?t.dpr:Math.min(t.dpr,1);mn.setPixelRatio(1),mn.setSize(Math.round(i*n*H.scale),Math.round(e*n*H.scale),!1),yn.resize(i*n*H.scale,e*n*H.scale),Ht.aspect=i/e,Ht.updateProjectionMatrix()}var U0,Qb=()=>{let i=1e9,e=1e9,t=-1e9,n=-1e9;if(Ne.free)i=e=-Ne.free.end,t=n=Ne.free.end;else for(let r=0;r<Ne.N;r++)i=Math.min(i,Ne.x[r]),t=Math.max(t,Ne.x[r]),e=Math.min(e,Ne.z[r]),n=Math.max(n,Ne.z[r]);let s=264/Math.max(t-i,n-e);return{k:s,ox:150-(i+t)/2*s,oz:150-(e+n)/2*s}},c0=0;function F0(i){let e=performance.now();if(!i&&e-c0<50)return;c0=e;let t=(h,u)=>{h.textContent!==String(u)&&(h.textContent=u)},n=Math.abs(q.vf)*3.6,s=z0();t(se("speed").firstChild,Math.round(n)),t(se("gear"),q.vf<-.5?"R":s.gear),se("rpm").firstChild.style.transform=`scaleX(${s.rpm})`,se("nos").firstElementChild.style.transform=`scaleX(${q.nitro})`,se("nos").classList.toggle("on",q.boosting),Ne.free?(t(se("lap").firstChild,Ve.active?`${1+Bt.filter(h=>!h.gone).length} driving`:"Free roam"),t(se("time"),`Best drift ${Ct.get("drift",0)}`),t(se("best"),`Best jump ${Ct.get("jump",0)} m`)):(t(se("pos").firstChild,R0()),t(se("pos").lastElementChild,`of ${1+Bt.filter(h=>!h.gone||h.finish).length}`),t(se("lap").firstChild,`Lap ${Rt(Math.floor(q.prog/Ne.length)+1,1,3)} of ${3}`),t(se("time"),ko(H.finished||H.raceT)),t(se("best"),H.bestLap?`Best ${ko(H.bestLap)}`:""));let r=se("map").getContext("2d"),{k:o,ox:a,oz:l}=U0;r.clearRect(0,0,300,300),r.lineJoin="round";for(let[h,u]of[[13,"rgba(12,14,16,.6)"],[6,"#f4f2ee"]]){if(r.lineWidth=h,r.strokeStyle=u,r.beginPath(),Ne.free){let f=Ne.free.end;r.lineWidth*=.45;for(let d=-f;d<=f;d+=it)r.moveTo(a+d*o,l-f*o),r.lineTo(a+d*o,l+f*o),r.moveTo(a-f*o,l+d*o),r.lineTo(a+f*o,l+d*o)}else{for(let f=0;f<Ne.N;f+=5)r.lineTo(a+Ne.x[f]*o,l+Ne.z[f]*o);r.closePath()}r.stroke()}if(Ne.free){r.fillStyle="#3f7a45";for(let h of Ne.free.parks)r.fillRect(a+h.x*o-9,l+h.z*o-9,18,18);r.fillStyle="#ffb02e";for(let h of Ne.free.ramps)r.fillRect(a+h.x*o-3,l+h.z*o-3,6,6)}let c=(h,u,f)=>{r.beginPath(),r.arc(a+h.x*o,l+h.z*o,u,0,7),r.fillStyle=f,r.fill(),r.lineWidth=2.5,r.strokeStyle="#16181a",r.stroke()};for(let h of Bt)h.gone||c(h,7,h.remote?"#ffc845":"#9a9ea2");if(xt)for(let h of xt.cars)h.keep?c(h,7,"#d5121e"):h.chase&&h.driver&&c(h,8,Math.floor(xt.t*4)%2?"#2f6bff":"#ff3340");c(q,Pe?7:10,Vt===vn?"#d5121e":"#f4f2ee"),Pe&&c(Pe,9,"#fff")}function z0(){let i=Math.max(0,q.vf),e=[15,26,38,51,65,100],t=e.findIndex(s=>i<s),n=t?e[t-1]*.62:0;return{gear:t+1,rpm:Rt((i-n)/(Math.min(e[t],92)-n),.08,1)}}var _t=(i=1)=>(Math.random()-.5)*2*i;function h0(i,e,t,n,s,r={}){if(!Te.fx.particles)return;let o=Math.sin(t),a=Math.cos(t),l=H.maxParts/900,c=r.dark?.45:1,h=zo[Te.sky],u=h.amb.map((x,g)=>(x*1.1+h.sun[g]*.055)*c*(Jn[Te.map].theme==="snow"?1.35:1)),f=x=>Rn.emit({...x,y:x.y+(r.y??0)}),d=(x,g)=>({x:i-a*x+o*g,z:e+o*x+a*g}),p=x=>(x*=s*l,Math.floor(x)+(Math.random()<x%1));for(let x of[-1,1]){for(let g=p(Rt(n-12,0,60)*(r.rival?1:2.6));g--;){let m=d(x*.95,-1.7);Rn.emit({...m,y:.12,vx:o*n*.55+_t(1.3)-a*x,vz:a*n*.55+_t(1.3)+o*x,vy:1+Math.random()*n*.035,size:.3+Math.random()*.4,grow:3.4,g:1.2,drag:1.9,life:.35+Math.random()*.45,r:u[0],gr:u[1],b:u[2],a:.035+n*7e-4})}if(r.drift)for(let g=p(130);g--;){let m=d(x*.95,-1.4);Rn.emit({...m,y:.2,vx:o*n*.3+_t(1),vz:a*n*.3+_t(1),vy:.9+Math.random(),size:.8,grow:3,drag:1.4,life:1+Math.random()*.7,r:u[0]*1.15,gr:u[1]*1.12,b:u[2]*1.1,a:.2})}if(r.scrape&&n>8)for(let g=p(110);g--;){let m=d(x*.95,-1.5);Rn.emit({...m,y:.08,vx:o*n*.55+_t(2.6),vz:a*n*.55+_t(2.6),vy:.8+Math.random()*3.6,size:.045,g:10,drag:.7,life:.25+Math.random()*.5,r:15,gr:6.5,b:1.6,a:1,glow:!0})}if(r.boost)for(let g=p(120);g--;){let m=d(x*.42,-2.02);Rn.emit({...m,y:.42+_t(.03),vx:o*(n-9)+_t(.5),vz:a*(n-9)+_t(.5),vy:_t(.3),size:.3,grow:-1.4,life:.07+Math.random()*.09,r:1.6,gr:3.2,b:9,a:1.1,glow:!0})}}}function Ho(i,e,t,n,s,r=0){if(Te.fx.particles)for(let o=0;o<t*H.maxParts/900;o++)Rn.emit({x:i+_t(.4),y:r+.35+Math.random()*.4,z:e+_t(.8),vx:n*.5+_t(5),vz:s*.5+_t(5),vy:1+Math.random()*4.5,size:.05,g:11,drag:.5,life:.35+Math.random()*.5,r:14,gr:6.5,b:1.8,a:1,glow:!0})}function ew(i){q.nitro=Math.min(1,q.nitro+.25),H.mode==="race"&&sp(i0,i.remote?`Takedown: ${i.name}`:"Takedown"),B0(i.wreck),i.remote&&Ve.send("hit",[Math.sign(i.wreck.wroll),i.v],i.id)}function O0(i){H.drift=0,xs.cut(),H.mode==="race"&&Ut(i?`Wrecked by ${i}`:"Wrecked",!0,1700),B0(q.wreck)}function B0(i){if(H.shake=1,ut.thud(12),ut.crash(),Ho(i.x,i.z,45,i.vx,i.vz,i.y-.6),!!Te.fx.particles)for(let e=0;e<9;e++)Rn.emit({x:i.x+_t(1),y:i.y+Math.random(),z:i.z+_t(1),vx:i.vx*.7+_t(4),vz:i.vz*.7+_t(4),vy:1+Math.random()*3,size:.6,grow:3,drag:2,life:.2+Math.random()*.25,r:1.7,gr:.55,b:.1,a:.8,glow:!0})}function u0(i,e){Te.fx.particles&&(Math.random()<e*30&&Rn.emit({x:i.x,y:i.y+.3,z:i.z,vx:i.vx*.4+_t(.8),vz:i.vz*.4+_t(.8),vy:1.4,size:1,grow:2.4,drag:1,life:1.2,r:.06,gr:.06,b:.065,a:.5}),i.ground&&Math.hypot(i.vx,i.vz)>6&&Ho(i.x,i.z,e*160+Math.random(),i.vx,i.vz,i.y-.6))}var Ti=null,Fs=0,Ir=0,Uo=0,Pr=new L,f0=(i,e,t,n)=>{if(Ne.free){for(let s=1;s<n;s+=.4)if(Ne.free.hit(i-Math.sin(t)*s,e-Math.cos(t)*s,.35))return Math.max(1.2,s-.4)}return n};function tw(i){let e=q,t=innerWidth<innerHeight,n;if(Uo=ms(Uo,-vt.axes[2]*2.6,9,i),Ir=e.wreck||!Ti?e.y:ms(Ir,e.y,14,i),H.mode==="menu"||H.mode==="done"){let h=H.mode==="menu"?e.yaw+(dl?.62:.62+Math.sin(H.time*.13)*.38):e.yaw+2.6+H.time*.16,u=t?9:6.6;Ht.position.set(e.x+Math.sin(h)*u,1.15,e.z+Math.cos(h)*u),Ti=null;let d=H.mode==="menu"&&!t?1.5:0,p=e.x-Ht.position.x,x=e.z-Ht.position.z,g=Math.hypot(p,x);Ht.lookAt(e.x+x/g*d,H.mode==="menu"&&t?-1.7:.72,e.z-p/g*d),n=t?56:42}else if(Pe){Ti||(Ti=!0,Fs=Pe.yaw),Fs+=hn(Pe.yaw-Fs)*(1-Math.exp(-i*6)),Ir=Pe.y;let h=Fs+Uo,u=f0(Pe.x,Pe.z,h,3.7);n=t?66:56,Ht.position.set(Pe.x-Math.sin(h)*u,Ir+1.75,Pe.z-Math.cos(h)*u),Ht.lookAt(Pe.x+Math.sin(h)*3,Ir+1.25,Pe.z+Math.cos(h)*3)}else{let h=Math.abs(e.vf)/80,u=Math.hypot(e.vx,e.vz)>6&&e.vf>0?Math.atan2(e.vx,e.vz):e.yaw;Ti||(Ti=!0,Fs=e.yaw),Fs+=hn(e.yaw+hn(u-e.yaw)*(e.drifting?.82:.55)-Fs)*(1-Math.exp(-i*7)),n=58+h*14+(e.boosting?9:0)+(t?14:0);let f=dl?0:H.shake*.16+(e.boosting?.012:0)+h*h*.006;if(H.cam===2&&!e.wreck)Ht.position.set(e.x+Math.sin(e.yaw)*.55+_t(f*.5),e.y+1.19+_t(f*.5),e.z+Math.cos(e.yaw)*.55),Ht.lookAt(e.x+Math.sin(e.yaw+Uo)*20,e.y+.55-Math.sin(Vt.lx??0)*20,e.z+Math.cos(e.yaw+Uo)*20);else{let d=(H.cam?4.7:6.1)+h*.9,p=H.cam?1.35:1.95,x=Fs+Uo,g=f0(e.x,e.z,x,d),m=e.x-Math.sin(x)*g,w=e.z-Math.cos(x)*g;Ht.position.set(m+_t(f),Math.max(Ir+p,Ne.free?Ne.free.height(m,w)+1.1:0)+_t(f),w),Ht.lookAt(e.x+Math.sin(x)*5,Ir+.95,e.z+Math.cos(x)*5)}}H.fov=H.mode==="menu"||!H.fov?n:ms(H.fov,n,5,i),Math.abs(Ht.fov-H.fov)>.01&&(Ht.fov=H.fov,Ht.updateProjectionMatrix()),Ht.getWorldDirection(Pr),Pr.y=0,Pr.normalize().multiplyScalar(Mr*.36).add(Pe??q),Pr.y=e.y;let s=Mr/An.shadow.mapSize.x,r=new L(0,1,0).cross(Bn).normalize(),o=new L().crossVectors(Bn,r),a=Math.round(Pr.dot(r)/s)*s,l=Math.round(Pr.dot(o)/s)*s,c=Pr.dot(Bn);An.target.position.set(0,0,0).addScaledVector(r,a).addScaledVector(o,l).addScaledVector(Bn,c),An.position.copy(An.target.position).addScaledVector(Bn,Ld/2)}function nw(i){H.time+=i;let e=H.auto?Zb(q):ou()||Pe||H.out?{steer:0,throttle:0,brake:0,drift:!1,nitro:!1}:C0(),t=Ne.free;if(H.shake*=Math.exp(-i*6),H.mode==="count"){H.count-=i;let f=Math.ceil(H.count-.3);f<H.lastBeep&&f>0&&(H.lastBeep=f,Ut(f),ut.beep(440),$d(4-f===3?5:(4-f)*2)),H.count<=.3&&(H.mode="race",Ut("Go",!1,900),ut.beep(880,.4),$d(5,!0))}if(H.mode==="race"||H.mode==="done"){H.raceT+=i;let f=Math.ceil(i*120),d=i/f;for(let p=0;p<f;p++){if(_d(q,e,Ne,d),q.hit>.8){H.shake=Math.min(1,H.shake+q.hit*.09),q.hit>2&&ut.thud(q.hit);let x=Math.sign(q.lat);if(t){let g=[q.x-q.hx*2.2,q.z-q.hz*2.2];Ho(...g,4+q.hit*2,q.vx,q.vz,q.y),V0(q.hit,...g)}else Ho(q.x-Ne.tz[q.i]*x,q.z+Ne.tx[q.i]*x,4+q.hit*3,q.vx,q.vz)}xt&&!Pe&&!H.out&&xt.drive(q),q.land>5&&(H.shake=Math.min(1,H.shake+q.land*.04),ut.thud(q.land*.6));for(let x of Bt){if(x.remote?cw(x,d):bd(x,Bt,q,Ne,d),x.gone)continue;if(t){let m=Pe||H.out?null:el(q,x);m?.v>1.2&&G0(m);continue}let g=wd(q,x,Ne);x.wreck&&!x.wreck.t?ew(x):g>.5&&(H.shake=Math.min(1,H.shake+g*.05),ut.thud(g),Ho((q.x+x.x)/2,(q.z+x.z)/2,5,q.vx,q.vz,q.y)),!t&&!x.remote&&!x.finish&&x.prog>=Ne.length*3&&(x.finish=H.raceT)}q.wreck&&!q.wreck.t&&O0()}if(H.mode==="race"&&sw(i),t)iw(),Pe&&!H.out&&aw(i);else{let p=Math.floor(q.prog/Ne.length);if(H.mode==="race"&&p>H.lapNo){let g=H.raceT-H.lapStart;H.lapStart=H.raceT,H.lapNo=p,(!H.bestLap||g<H.bestLap)&&(H.bestLap=g),p>=3?qb():Ut(p===2?"Final lap":`Lap ${ko(g)}`,!0,2200)}let x=q.vx*Ne.tx[q.i]+q.vz*Ne.tz[q.i]<-4;H.wrong=x?H.wrong+i:0,H.wrong>1&&H.mode==="race"&&Ut("Wrong way",!0,500)}}xt&&ow(i),hw(i);let[n,s]=ei.userData.gallery,r=f=>f>n&&f<s,o=Math.abs(q.vf);vn.root.visible=!0,Gh=ms(Gh,r(q.s)?.45:1,6,i);let a=zo[Te.sky].env;Vt.env(Gh*a),Vt.pose(q.x,q.z,q.yaw,q.vf,q.drifting?-q.driftDir*.75:q.steer,q.acc*+(o>1),q.w*q.vf,q.braking,i),t&&Kd(Vt,q,q.air,i),q.wreck&&(Vt.tumble(q.wreck),u0(q.wreck,i)),Vt.shadow.visible=!q.wreck&&!q.air,Vt.root.visible=!(q.ghost>0&&q.ghost*7%1>.6);let l=H.mode==="menu",c=Jn[Te.map].theme==="canyon";for(let f of Bt)if(f.man){let d=f.foot,p=1-Math.exp(-i*10);f.man.root.visible=!l&&!f.gone,d.x+=(d.to.x-d.x)*p,d.y+=(d.to.y-d.y)*p,d.z+=(d.to.z-d.z)*p,d.yaw+=hn(d.to.yaw-d.yaw)*p,d.air=d.y>Ne.free?.height(d.x,d.z)+.15,f.man.pose(d,i)}for(let f of Bt){if(f.view.root.visible=!l&&!f.gone&&!(f.ghost>0&&f.ghost*7%1>.6),f.view.shadow.visible=!f.wreck,l||f.gone)continue;if(f.wreck){f.view.tumble(f.wreck),u0(f.wreck,i);continue}f.view.pose(f.x,f.z,f.yaw,f.v,Rt(f.k*40,-.5,.5),0,-f.k*f.v*f.v,f.braking,i),t&&Kd(f.view,f,f.y>t.height(f.x,f.z)+.5,i);let d=r((f.s%Ne.length+Ne.length)%Ne.length);f.view.env((d?.3:1)*a),Math.hypot(f.x-Ht.position.x,f.z-Ht.position.z)<130&&h0(f.x,f.z,f.yaw,f.v,i,{rival:!0,dark:d,y:f.y,drift:f.drifting,boost:f.boosting,scrape:c&&f.braking})}!l&&!q.wreck&&!q.air&&h0(q.x,q.z,q.yaw,o,i,{drift:q.drifting,scrape:c&&(q.drifting||q.braking),boost:q.boosting,dark:r(q.s),y:q.y}),(H.mode==="race"||H.mode==="done")&&(q.air||q.wreck||q.y>.05?xs.cut():xs.lay(q));let h=ei.userData.lamp,u=f=>zo[Te.sky].lamps?t?1.5:1+1.1*Math.cos(Math.PI*(f/h[0]-.5))**2:1;if(Vt.env(Gh*a*u(q.s)),!l)for(let f of Bt)zo[Te.sky].lamps&&f.view.env(a*u(f.s));if(Dr.visible){let f=Math.sin(q.yaw),d=Math.cos(q.yaw);Dr.position.set(q.x+f*2.3,q.y+.75,q.z+d*2.3),Dr.target.position.set(q.x+f*26,.1,q.z+d*26)}if(Rn.update(i),tw(i),H.blur=ms(H.blur,dl||l?0:Rt((o-35)/60,0,.6)+(q.boosting?.5:0),5,i),!l){F0();let f=z0();if(H.mode==="done"&&se("dlg-end").open||se("dlg-pause").open||q.wreck||Pe||H.out?ut.hush():ut.update(H.mode==="count"?.12+e.throttle*.5:f.rpm,e.throttle,o,q.drifting?Rt(Math.abs(q.vr)/9,.15,1):0,q.boosting),xt&&!se("dlg-pause").open){let d=Pe??q,p=200;for(let x of xt.cars)x.kind==="police"&&x.chase&&x.driver&&(p=Math.min(p,Math.hypot(x.x-d.x,x.z-d.z)));ut.siren(Rt(1-p/130,0,1))}}Oo&&Oo.draw([...xt.cars.map(f=>f.body),Vt,...Bt.filter(f=>!f.gone).map(f=>f.view)].filter(f=>f.kind),xt.people,xt.t,!!zo[Te.sky].lamps,ol,i,Ht,l)}function Kd(i,e,t,n){let s=Ne.free,r=1.4,o=Math.sin(e.yaw),a=Math.cos(e.yaw),l=(c,h)=>s.height(e.x+c*r,e.z+h*r)-s.height(e.x-c*r,e.z-h*r);t?i.lean(e.y,e.vy===void 0?0:-Math.atan2(e.vy,45),0,!0,n):i.lean(e.y,-Math.atan(Rt(l(o,a)/(2*r),-.6,.6)),Math.atan(Rt(l(a,-o)/(2*r),-.6,.6)),!1,n)}function iw(){if(q.jumped){let i=Math.round(q.jumped);q.jumped=0,i>=25&&(i>Ct.get("jump",0)&&Ct.set("jump",i),sp(r0(i),`Jump ${i} m`))}}function sw(i){if(q.drifting)H.drift+=Math.abs(Math.atan2(q.vr,q.vf))*Math.abs(q.vf)*i*12;else if(H.drift){let e=Math.round(H.drift/10)*10;H.drift=0,e>=200&&(Ne.free&&e>Ct.get("drift",0)&&Ct.set("drift",e),sp(s0(e),`Drift ${e}`))}}var k0=Object.keys(Lo);function H0(){let i=null,e=3.6;for(let t of[q,...xt.cars]){if(t.dead||t.wreck||t!==q&&Math.abs(t.v)>9)continue;let n=Math.hypot(t.x-Pe.x,t.z-Pe.z);n<e&&(e=n,i=t)}return i}function lp(){let i=Pe&&H0(),e=Pe?i?i===q||!i.driver?"Get in":`Take the ${Lo[i.kind].name}`:"":"Get out",t=se("use");t.lastChild.textContent!==e&&(t.lastChild.textContent=e),t.classList.toggle("off",!e),document.body.toggleAttribute("data-foot",!!Pe)}function cp(){if(!(!Ne.free||H.mode!=="race"||H.out||q.wreck||se("dlg-pause").open)){if(Pe){let i=H0();if(!i)return Ut("No car close enough",!0,1200);if(i!==q){xt.park({x:q.x,z:q.z,y:q.y,yaw:q.yaw,kind:q.kind??"super",color:q.color,body:Vt,keep:Vt===vn,hurt:q.hurt??0});let e=i.driver;xt.take(i),i.body.kind&&(i.body.siren=!1),q=Object.assign(Mh(Ne,0,0),{x:i.x,z:i.z,y:i.y,yaw:i.yaw,kind:i.kind,color:i.color,perf:Lo[i.kind].perf,hurt:i.hurt,nitro:q.nitro,ghost:.01},i.kind==="super"?Oh(Te.car):{}),Vt=i.body,xs.cut(),e&&Ut(`You took a ${Lo[i.kind].name}`,!0,1500)}Pe=null,Ri.root.visible=!1,Ve.active&&Ve.send("w",null)}else{if(Math.abs(q.vf)>5||q.air)return Ut("Slow down to get out",!0,1500);if(Pe=Sd(q,Ne),!Pe)return Ut("No room to get out here",!0,1500);Object.assign(q,{vx:0,vz:0,vf:0,vr:0,v:0,drifting:!1}),H.drift=0,Ri.root.visible=!0}Ti=null,ut.thud(3),ys.clear(),lp()}}function Qh(){if(!Pe||H.out||H.mode!=="race"||Pe.punch>.3||Pe.air||se("dlg-pause").open)return;Pe.punch=1;let i=xt.punch(Pe);i&&(ut.thud(6),Jd(i,5))}function jd(i,e,t,n,s){let r=Math.sin(e.yaw),o=Math.cos(e.yaw),a=t-e.x,l=n-e.z,c=[Rt(a*o-l*r,-.95,.95),.62+_t(.14),Rt(a*r+l*o,-2.2,2.2),Rt(s,.06,1)].map(h=>+h.toFixed(2));return i.hit(...c),c}function V0(i,e,t){if(i<1.5)return;q.hurt=Math.min(.95,(q.hurt??0)+Math.max(0,i-4)/90);let n=jd(Vt,q,e,t,i/24);Ve.active&&Ve.send("d",n)}function G0(i){V0(i.v,i.x,i.z),H.shake=Math.min(1,H.shake+i.v*.035),ut.thud(i.v),i.v>9&&ut.crash(),Ho(i.x,i.z,4+i.v*1.6,q.vx,q.vz,q.y)}var d0=(i,e,t)=>{Te.fx.particles&&Math.random()<t*e&&Rn.emit({x:i.x+Math.sin(i.yaw)*1.6,y:(i.y??0)+.9,z:i.z+Math.cos(i.yaw)*1.6,vx:_t(.4),vz:_t(.4),vy:1.3,size:.4,grow:1.5,drag:1,life:1.3,r:.16,gr:.16,b:.17,a:.3})},Jd=(i,e)=>{if(Te.fx.particles)for(let t=0;t<e;t++)Rn.emit({x:i.x+_t(.3),y:(i.y??0)+1+_t(.3),z:i.z+_t(.3),vx:_t(1.5),vz:_t(1.5),vy:.5+Math.random(),size:.25,grow:1.4,drag:2,life:.45,r:.5,gr:.47,b:.42,a:.3})};function p0(i){H.out||(H.out=2.8,Os.clear(),ys.clear(),Ut(i,!1,2700),ut.beep(196,.7),H.drift=0)}function rw(){xt.cars=xt.cars.filter(i=>!i.keep),Pe=null,Ri.root.visible=!1,Ve.active&&Ve.send("w",null),Vt!==vn&&Vt.dispose(),Vt=vn,vn.mend(),Ve.active&&Ve.send("d",null),q=su(-9,0),q.ghost=1.5,Ti=null,xs.cut(),xt.reset(q),lp()}function ow(i){let e=H.mode==="race",t=Pe??q,n=Pe?{x:Pe.x,z:Pe.z,v:Pe.v,foot:!0}:{x:q.x,z:q.z,vx:q.vx,vz:q.vz,v:Math.hypot(q.vx,q.vz)};xt.step(i,n,[q,...Bt.filter(r=>!r.gone)],e&&!H.out);for(let r of xt.cars){let o=r.body;o.kind&&(o.siren=r.kind==="police"&&(r.chase&&xt.stars>0||!!r.lit),o.dead=!!r.dead),r.hurt>.55&&d0(r,r.dead?16:7,i),o.pose(r.x,r.z,r.yaw,r.v,r.steer,r.acc,-r.steer*r.v*r.v*.06,r.braking,i),Kd(o,r,!1,i)}(q.hurt??0)>.55&&d0(q,4+q.hurt*14,i);for(let r of xt.events.splice(0)){let o=Math.hypot((r.at?.x??t.x)-t.x,(r.at?.z??t.z)-t.z);r.type==="hit"?(ut.thud(4+r.v*.15),Jd(r.at,12),H.shake=Math.min(1,H.shake+.25)):r.type==="crash"?(r.a?(jd(r.a.body,r.a,r.x,r.z,r.v/13),Math.hypot(r.x-t.x,r.z-t.z)<60&&ut.thud(r.v*.6)):G0(r),jd(r.b.body,r.b,r.x,r.z,r.v/13)):r.type==="broken"?(Jd(r.at,14),Ut(`${Lo[r.at.kind].name?.replace(/^./,a=>a.toUpperCase())??"Car"} broken down`,!0,1400)):r.type==="horn"?o<60&&ut.horn(1-o/60):r.type==="lost"?Ut("You lost them",!0,1800):r.type==="busted"&&p0("Busted")}let s=Pe&&e&&!H.out&&xt.runOver(Pe);if(s&&(p0("Wasted"),xt.drop(Pe,Math.sin(s.yaw)*7,Math.cos(s.yaw)*7,4.5,0),Pe.down=!0,ut.thud(9)),H.out&&(Pe?.down&&(Pe.t+=i,Pe.air&&(Pe.vy-=14*i,Pe.x+=Pe.vx*i,Pe.z+=Pe.vz*i,Pe.y+=Pe.vy*i,Pe.y<=0&&(Pe.y=0,Pe.air=!1))),Pe?(Pe.down||(Pe.v=0),Ri.pose(Pe,i)):q.vx=q.vz=0,H.out-=i,H.out<=0&&(H.out=0,rw())),e){H.out||lp();let r=xt.stars,o=se("stars");o.dataset.n!==String(r)&&(r>+o.dataset.n&&ut.beep(660,.12),o.dataset.n=r,o.firstElementChild.textContent="\u2605".repeat(r),o.lastElementChild.textContent="\u2605".repeat(5-r),o.setAttribute("aria-label",`Wanted level ${r} of 5`)),o.classList.toggle("unseen",xt.unseen>1)}}var m0=0;function aw(i){q.wreck||(q.vx=q.vz=0);let e=ou()?{steer:0,throttle:0,brake:0}:C0(),t=s=>ys.has(s);Vo&&!vt.used&&(e.throttle=+(t("drift")||t("nitro")||Os.has("gas"))),Ed(Pe,{turn:e.steer,walk:e.throttle-e.brake,run:e.nitro,jump:e.drift&&(!Vo||vt.used)},Ne,i,[q,...Bt.filter(s=>!s.gone),...xt.cars]),Ri.pose(Pe,i),Pe.punch=Math.max(0,(Pe.punch??0)-i*3.2);let n=Math.floor(Ri.phase/Math.PI);n!==m0&&(m0=n,Pe.air||ut.thud(.7))}var Ve=new Ph({msg:lw,list:up,end:()=>{sn.leave(),eu(),H.mode!=="menu"&&vs(),Ut("The host left the room",!0,3500)},room:()=>hp(),call:i=>sn.take(i)}),sn=new kh(Ve,()=>Zi()),Xo=()=>Ve.active&&!Ve.host,hp=()=>({map:Te.map,live:Ki()}),lu=()=>({name:H.name,paint:Te.paint}),g0='700 54px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif';function x0(i){let e=i.tag?.parent??i.view.root;i.tag&&(i.tag.removeFromParent(),i.tag.material.map.dispose(),i.tag.material.dispose());let t=document.createElement("canvas"),n=t.getContext("2d");n.font=g0,t.width=Math.ceil(n.measureText(i.name).width)+44,t.height=72,n.font=g0,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgb(12,14,16)",n.fillRect(0,0,t.width,72),n.fillStyle="#fff",n.fillText(i.name,t.width/2,39);let s=new vi(t);s.colorSpace=zt;let r=i.tag=new va(new ao({map:s,transparent:!1,sizeAttenuation:!1}));r.scale.set(t.width/72*.036,.036,1),r.position.y=2.3,r.layers.set(kn),e.add(r)}function up(i){let e=new Map(Bt.filter(t=>t.remote).map(t=>[t.id,t]));for(let t of pl)t.view.root.visible=!1;Bt=i.filter(t=>t.id!==Ve.id).map(t=>{let n=e.get(t.id);if(e.delete(t.id),n)return n.name!==t.name&&(n.name=t.name,x0(n)),n;n={...bh(Ne,0,0,1),id:t.id,name:t.name,paint:t.paint,remote:!0,gone:!0,finish:0,net:null,pace:new il(5,6e3),view:new zs(Yh,Gn[t.paint]??"#d9d8d2")},n.own=n.view;for(let s of n.view.mats)s.envMap=nn.environment;return x0(n),Ki()&&Ut(`${t.name} joined`,!0,1600),n});for(let t of e.values())t.tag.material.map.dispose(),t.tag.material.dispose(),t.view.dispose(),t.own.dispose(),t.man?.dispose();Zt.room(Ve.code,i.length<6),sn.sync(),Zi()}function eu(){let i=Ve.active;sn.leave(),sn.quiet.clear(),se("chat").replaceChildren(),Ve.leave(),Bt.some(e=>e.remote)&&up([]),Bt=Ne.free?[]:pl,(i||Zt.on)&&Zt.room(null),Zi()}var ul=null,Gd=!1;async function v0(i){if(Jn[i?.map]&&(ul=i,!Gd)){for(Gd=!0;ul;){if(H.busy){await new Promise(t=>setTimeout(t,100));continue}let e=ul;e.map!==Te.map&&await nu(e.map),ul===e&&(ul=null,e.go&&Ve.active&&e.map===Te.map&&!(Ne.free&&Ki())&&Wo(!0))}Gd=!1,Zi()}}function lw(i,e,t){if(e==="map")return H.live=!!t?.live,void v0({map:t?.map,go:!!t?.live&&!!Jn[t?.map]?.free});if(e==="start")return void v0({map:t?.map,go:!0});let n=Bt.find(s=>s.remote&&s.id===i);if(n)if(e==="s"){if(!Array.isArray(t)||t.length<9||!t.every((g,m)=>Number.isFinite(g)&&Math.abs(g)<(m===10?2**24:1e5)))return;let[s,r,o,a,l,c,h,u,f]=t,d=!n.net;n.net={x:s,y:r,z:o,yaw:a,vx:Rt(l,-120,120),vz:Rt(c,-120,120),prog:h,age:0},n.seen=performance.now(),n.steer=Rt(f,-1,1),n.drifting=!!(u&2),n.boosting=!!(u&4),n.braking=!!(u&8);let p=`${t[11]},${t[12]},${t[13]}`;if(p!==n.look){n.look=p,n.paint=Object.keys(Gn)[t[12]]??n.paint;let g=n.own;n.own=new zs(cl(Object.keys(No)[t[11]]??"Apex",Yh,"lod"),Gn[n.paint]??"#d9d8d2",Object.keys(hl)[t[13]]);for(let m of n.own.mats)m.envMap=nn.environment;n.view===g?(n.view=n.own,n.man||n.own.root.add(n.tag)):n.own.root.visible=!1,g.dispose()}let x=k0[t[9]]??"super";x!==(n.view.kind??"super")&&(n.view.root.visible=!1,n.view!==n.own&&n.view.dispose(),n.view=x==="super"?n.own:new al(x,Rt(t[10]|0,0,16777215)),nn.add(n.view.root),n.man||n.view.root.add(n.tag)),u&16&&(n.ghost=Math.max(n.ghost,.25)),d&&Object.assign(n,{x:s,y:r,z:o,yaw:a}),u&1&&!n.wreck&&!(n.ghost>0)&&Ki()&&Hi(n,Ne,Math.random()<.5?1:-1,Math.min(Math.hypot(l,c),60)*.8)}else if(e==="w"){if(t===null){n.foot=null,n.man?.dispose(),n.man=null,n.view.root.add(n.tag);return}if(!Array.isArray(t)||t.length!==5||!t.every(c=>Number.isFinite(c)&&Math.abs(c)<1e4))return;let[s,r,o,a,l]=t;n.foot={...n.foot??{x:s,y:r,z:o,yaw:a},v:Rt(l,-8,8),to:{x:s,y:r,z:o,yaw:a}},n.man||(n.man=new rl(Gn[n.paint]??"#d9d8d2"),nn.add(n.man.root),n.man.root.add(n.tag))}else e==="c"?typeof t=="string"&&n.pace.ok()&&!sn.quiet.has(i)&&$0(n.name,t):e==="d"?t===null?n.view.mend():Array.isArray(t)&&t.length===4&&t.every(Number.isFinite)&&n.view.hit(Rt(t[0],-1,1),Rt(t[1],.2,1.2),Rt(t[2],-2.4,2.4),Rt(t[3],0,1)):e==="hit"?!Ne.free&&Array.isArray(t)&&H.mode==="race"&&!q.wreck&&!q.ghost&&(Hi(q,Ne,Math.sign(+t[0]||0),Rt(+t[1]||0,5,90)),O0(n.name)):e==="fin"&&Number.isFinite(t)&&t>20&&(n.finish=t)}function cw(i,e){if(i.ghost=Math.max(0,i.ghost-e),i.wreck){Qa(i,Ne,e)&&(i.wreck=null,i.ghost=Ja);return}let t=i.net;if(i.gone=!t||performance.now()-i.seen>4e3,i.gone)return;t.age+=e,t.age<.6&&(t.x+=t.vx*e,t.z+=t.vz*e,i.x+=t.vx*e,i.z+=t.vz*e);let n=Math.hypot(t.x-i.x,t.z-i.z)>25?1:1-Math.exp(-e*9);i.x+=(t.x-i.x)*n,i.z+=(t.z-i.z)*n,i.y+=(t.y-i.y)*n,i.yaw+=hn(t.yaw-i.yaw)*n;let s=Ne.locate(i.x,i.z);i.s=s.s,i.lat=s.lat,i.prog=t.prog,i.v=t.vx*Math.sin(i.yaw)+t.vz*Math.cos(i.yaw),i.k=-(i.steer??0)*.01,i.dl=i.attack=0}var y0=0;function hw(i){if(!Ve.active||!(Ki()||H.mode==="done")||(y0+=i)<.066)return;y0=0;let e=q,t=n=>+n.toFixed(2);Ve.send("s",[t(e.x),t(e.y),t(e.z),+e.yaw.toFixed(3),t(e.vx),t(e.vz),t(e.prog),!!e.wreck|e.drifting<<1|e.boosting<<2|e.braking<<3|(e.ghost>0)<<4,t(e.steer),k0.indexOf(e.kind??"super"),e.color??0,Object.keys(No).indexOf(Te.car),Object.keys(Gn).indexOf(Te.paint),Object.keys(hl).indexOf(Te.skin)]),Pe&&Ve.send("w",[t(Pe.x),t(Pe.y),t(Pe.z),+Pe.yaw.toFixed(3),t(Pe.v)])}var uw={service:"The multiplayer service could not be reached. Check your connection and try again.",nobody:"No open room has that code.",full:"That room is full."};async function cu(i,e){if(H.linking)return;H.linking=!0,Zi(e);let t="";eu();try{await i(),Bt.length||up(Ve.players)}catch(n){console.warn(n),eu(),t=uw[n.why]??"Could not connect."}H.linking=!1,ru(),H.mode==="menu"&&(q=su(14,0)),Zi(t),t&&!se("dlg-online").open&&Ut(t,!0,4e3)}var tu=i=>cu(()=>Ve.join(lu(),i),"Joining\u2026"),W0=()=>cu(()=>Ve.quick(lu()),"Looking for players\u2026").then(async()=>{Ve.host&&(Te.map!=="Open city"&&await nu("Open city"),Wo())});function Zi(i){if(!se("go").onclick)return;let e=Ve.active,t=Xo(),n=!!Ne.free;se("go").textContent=t&&!n?"Waiting for host":n?"Start driving":"Start race",se("go").disabled=!!H.busy||t&&!n,se("online").textContent=e?`Room ${Ve.code}`:"Play online",ap(),document.body.toggleAttribute("data-online",e),document.body.toggleAttribute("data-nochat",Zt.chatOff()),se("mic").hidden=!sn.on,se("mic").setAttribute("aria-pressed",sn.talking),se("mic").setAttribute("aria-label",sn.talking?"Turn microphone off":"Turn microphone on");let s=se("on-voice");s.hidden=!Ve.private||Zt.chatOff(),s.textContent=sn.on?"Leave voice chat":"Join voice chat",se("on-pub").hidden=!e||Ve.private,se("on-out").hidden=e||!!H.linking,se("on-in").hidden=!e||!!H.linking,se("on-note").textContent=i??(H.linking?se("on-note").textContent:""),e&&(se("on-code").textContent=Ve.code,se("on-list").replaceChildren(...Ve.players.map(r=>{let o=document.createElement("li");if(o.append(Object.assign(document.createElement("span"),{textContent:r.name+(r.id===Ve.id?" (you)":"")+(r.id===0?", host":"")+(r.voice?", voice on":"")})),r.id!==Ve.id){let a=document.createElement("button"),l=sn.quiet.has(r.id);a.textContent=l?"Unmute":"Mute",a.setAttribute("aria-label",`${a.textContent} ${r.name}`),a.onclick=()=>{sn.mute(r.id,!l),Zi()},o.append(a)}return o})),se("on-tip").textContent=t?"The host picks the track and starts the race.":"You are the host. Close this panel, pick a track and start when everyone is in.")}var X0=()=>!Ih(H.name),Qd=null;function q0(i){Qd=i??null;let e=se("nm-input");e.value=X0()?H.name:"",se("nm-note").textContent=i?"Other players see this above your car.":"",se("dlg-name").showModal(),vt.used||e.focus()}function ep(i){X0()?i():q0(i)}function Y0(i){H.name=i,Ct.set("name",i),se("who").textContent=i,Ve.active&&Ve.update({name:i})}function fw(){se("who").onclick=()=>q0();let i=()=>{let e=Qd;Qd=null,e?.()};se("nm-form").onsubmit=e=>{e.preventDefault();let t=Ds(se("nm-input").value);if(Ih(t)){se("nm-note").textContent="Please pick another name, using letters or numbers.";return}Y0(t),se("dlg-name").close()},se("dlg-name").addEventListener("close",i)}var dw=["Hi!","Nice drift!","Follow me","Race me","Wait for me","Good game"],pw=new il(5,6e3);function fp(){!Ve.active||Zt.chatOff()||ou()||(Os.clear(),ys.clear(),se("ch-input").value="",se("dlg-chat").showModal(),!Vo&&!vt.used&&se("ch-input").focus())}function _0(i){if(i=Dd(i),se("dlg-chat").close(),!(!i||!Ve.active)){if(!pw.ok())return Ut("Slow down a little",!0,1200);Ve.send("c",i),$0(H.name,i,!0)}}function $0(i,e,t){if(Zt.chatOff())return;let n=document.createElement("p"),s=document.createElement("b");s.textContent=i,t&&(s.className="mine"),n.append(s," "+Dd(e));let r=se("chat");for(r.append(n);r.children.length>6;)r.firstChild.remove();setTimeout(()=>n.classList.add("old"),9e3),t||ut.beep(990,.05)}function mw(){se("phrases").replaceChildren(...dw.map(i=>{let e=document.createElement("button");return e.type="button",e.textContent=i,e.onclick=()=>_0(i),e})),se("ch-form").onsubmit=i=>{i.preventDefault(),_0(se("ch-input").value)}}async function gw(){if(sn.on)return sn.leave();se("on-note").textContent="Asking for your microphone\u2026";try{await sn.join(),se("on-note").textContent="You are in voice chat. Press V in the game to turn your microphone on or off."}catch(i){console.info("voice",i.name),se("on-note").textContent=i.name==="NotFoundError"?"No microphone was found. You can still use text chat.":"The microphone is blocked here. You can still use text chat."}}function xw(){se("on-voice").onclick=gw,se("online").onclick=()=>ep(()=>{Zi(),se("dlg-online").showModal()}),se("on-quick").onclick=W0,se("on-new").onclick=()=>cu(()=>Ve.create(lu()),"Opening a room\u2026"),se("on-leave").onclick=()=>{eu(),H.mode!=="menu"&&vs()},se("on-join").onsubmit=i=>{i.preventDefault();let e=se("on-input").value.trim();e&&tu(e)},se("on-copy").onclick=async()=>{let i=Zt.link(Ve.code)||(window.top===window?`${location.origin}${location.pathname}?room=${Ve.code}`:Ve.code);try{await navigator.clipboard.writeText(i),se("on-note").textContent="Copied. Send it to your friends."}catch{se("on-note").textContent="Copying is blocked here. Tell your friends the room code instead."}}}async function vw(){let i=Ds(Ct.get("name"));Y0(Ih(i)?Ds(await Zt.name())||i||`Driver ${100+Math.random()*900|0}`:i),Zt.onMute(t=>ut.force(t)),Zt.onJoin(t=>ep(()=>tu(t)));let e=Zt.invited()||new URLSearchParams(location.search).get("room");e?ep(()=>{se("dlg-online").showModal(),tu(e)}):Zt.instant()&&cu(()=>Ve.create(lu()),"Opening a room\u2026").then(async()=>{Ve.host&&(Te.map!=="Open city"&&await nu("Open city"),Wo())})}function yw(i){mn.info.reset();let e=yn.move.cars=[];for(let t of new Set([vn,Vt,...Bt.map(n=>n.view),...(xt?.cars??[]).map(n=>n.body)])){let n=t.root;n&&(t.was??=n.position.clone(),e.push({pos:n.position,yaw:n.rotation.y,go:n.position.clone().sub(t.was)}),t.was.copy(n.position))}ei.userData.fall?.(Ht,i,Te.fx.particles&&!(H.mode!=="menu"&&q&&q.s>ei.userData.gallery[0]-4&&q.s<ei.userData.gallery[1]+4)),yn.move.dt=dl?0:i,yn.render(H.time,H.blur)}var M0=0;function dp(i){$b(),jb(),H.paused||nw(i),H.shake>M0+.08&&vt.rumble(H.shake),M0=H.shake,yw(H.paused?0:i)}var tp=0,Wh=0,Xh=0,Fo=16;function _w(i){let e=i-tp;tp=i,dp(Rt(e/1e3,.001,.05)),!(e>250)&&(Fo=b0(Fo,e,.05),Wh=Fo>21?Wh+e:0,Xh=Fo<17.4?Xh+e:0,Wh>1200&&H.scale>.5?(H.scale=Math.max(.5,H.scale*.87),H.cap=H.scale,Wh=0,Fo=16,Jh()):Xh>6e3&&H.scale<Math.min(1,(H.cap??1)*1.08)&&(H.scale=Math.min(1,H.scale*1.07),Xh=0,Jh()),se("dlg-gfx").open&&(se("perf").textContent=`${Math.round(1e3/Fo)} fps, rendering at ${mn.domElement.width} by ${mn.domElement.height}. The resolution adapts to keep the race smooth.`))}window.wetline={G:H,P:wh,get T(){return Ne},set:Te,tick:dp,startRace:Wo,toMenu:vs,get player(){return q},get rivals(){return Bt},get pipe(){return yn},get parts(){return Rn},get renderer(){return mn},get world(){return ei},net:Ve,get camera(){return Ht},get foot(){return Pe},get town(){return xt},get view(){return Vt},get own(){return vn},sound:ut,shop:$i,pad:vt,voice:sn,joinRoom:tu,quickPlay:W0,halt(){mn.setAnimationLoop(null)}};Wb().catch(i=>{console.error(i),E0(/webgl/i.test(i.message)?"This browser could not start WebGL 2, which the game needs. Try a current Chrome, Edge, Firefox or Safari with hardware acceleration on.":`The game could not load (${i.message}). Reload to try again.`)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
