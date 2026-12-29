(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Lo="180",Nh=0,cl=1,Oh=2,Do=1,Io=2,Gn=3,ai=0,We=1,Ke=2,Wn=0,Ki=1,Be=2,hl=3,ul=4,Fh=5,vi=100,Bh=101,zh=102,kh=103,Hh=104,Gh=200,Vh=201,Wh=202,Xh=203,Oa=204,Fa=205,qh=206,Yh=207,$h=208,Kh=209,Zh=210,Jh=211,Qh=212,jh=213,t0=214,Ba=0,za=1,ka=2,Qi=3,Ha=4,Ga=5,Va=6,Wa=7,Lc=0,e0=1,n0=2,ri=0,Dc=1,Ic=2,Uc=3,Gr=4,Nc=5,Oc=6,Fc=7,Bc=300,ji=301,ts=302,Ur=303,Xa=304,Vr=306,Yn=1e3,yi=1001,qa=1002,yn=1003,i0=1004,$s=1005,An=1006,Jr=1007,bi=1008,Dn=1009,zc=1010,kc=1011,As=1012,Uo=1013,Mi=1014,Vn=1015,Xn=1016,No=1017,Oo=1018,Rs=1020,Hc=35902,Gc=35899,Vc=1021,Wc=1022,_n=1023,Cs=1026,Ps=1027,Xc=1028,Fo=1029,qc=1030,Bo=1031,zo=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Ya=35840,$a=35841,Ka=35842,Za=35843,Ja=36196,Qa=37492,ja=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,vo=36495,xo=36283,_o=36284,yo=36285,bo=36286,s0=3200,r0=3201,Yc=0,a0=1,si="",Ee="srgb",es="srgb-linear",Nr="linear",pe="srgb",Ci=7680,dl=519,o0=512,l0=513,c0=514,$c=515,h0=516,u0=517,d0=518,f0=519,So=35044,fl="300 es",Rn=2e3,Or=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pl=1234567;const Ms=Math.PI/180,ns=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function ko(s,t){return(s%t+t)%t}function p0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function m0(s,t,e){return s!==t?(e-s)/(t-s):0}function Es(s,t,e){return(1-e)*s+e*t}function g0(s,t,e,n){return Es(s,t,1-Math.exp(-e*n))}function v0(s,t=1){return t-Math.abs(ko(s,t*2)-t)}function x0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function _0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function y0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function b0(s,t){return s+Math.random()*(t-s)}function S0(s){return s*(.5-Math.random())}function M0(s){s!==void 0&&(pl=s);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E0(s){return s*Ms}function w0(s){return s*ns}function T0(s){return(s&s-1)===0&&s!==0}function A0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function R0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function C0(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Kc={DEG2RAD:Ms,RAD2DEG:ns,generateUUID:Cn,clamp:ee,euclideanModulo:ko,mapLinear:p0,inverseLerp:m0,lerp:Es,damp:g0,pingpong:v0,smoothstep:x0,smootherstep:_0,randInt:y0,randFloat:b0,randFloatSpread:S0,seededRandom:M0,degToRad:E0,radToDeg:w0,isPowerOfTwo:T0,ceilPowerOfTwo:A0,floorPowerOfTwo:R0,setQuaternionFromProperEuler:C0,normalize:me,denormalize:xn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const w=Math.sqrt(E),R=Math.atan2(w,p*M);m=Math.sin(m*R)/w,o=Math.sin(o*R)/w}const y=o*M;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new D,ml=new Fs;class Qt{constructor(t,e,n,i,r,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],E=i[4],y=i[7],w=i[2],R=i[5],A=i[8];return r[0]=a*v+o*M+l*w,r[3]=a*m+o*E+l*R,r[6]=a*p+o*y+l*A,r[1]=c*v+h*M+u*w,r[4]=c*m+h*E+u*R,r[7]=c*p+h*y+u*A,r[2]=f*v+d*M+g*w,r[5]=f*m+d*E+g*R,r[8]=f*p+d*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jr.makeScale(t,e)),this}rotate(t){return this.premultiply(jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new Qt;function Zc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function P0(){const s=Fr("canvas");return s.style.display="block",s}const gl={};function Ls(s){s in gl||(gl[s]=!0,console.warn(s))}function L0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),s}const oe=D0();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Pi;class I0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pi===void 0&&(Pi=Fr("canvas")),Pi.width=t.width,Pi.height=t.height;const i=Pi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U0=0;class Ho{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ta(i[a].image)):r.push(ta(i[a]))}else r=ta(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?I0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let N0=0;const ea=new D;class Qe extends os{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=yi,i=yi,r=An,a=bi,o=_n,l=Dn,c=Qe.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Cn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Bc;Qe.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(d+1)/2,w=(p+1)/2,R=(h+f)/4,A=(u+v)/4,_=(g+m)/4;return E>y&&E>w?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=R/n,r=A/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=R/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=_/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class O0 extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Qe(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends O0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jc extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class F0 extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Zs.subVectors(this.max,us),Li.subVectors(t.a,us),Di.subVectors(t.b,us),Ii.subVectors(t.c,us),Jn.subVectors(Di,Li),Qn.subVectors(Ii,Di),ci.subVectors(Li,Ii);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-ci.z,ci.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,ci.z,0,-ci.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-ci.y,ci.x,0];return!na(e,Li,Di,Ii,Zs)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Li,Di,Ii,Zs))?!1:(Js.crossVectors(Jn,Qn),e=[Js.x,Js.y,Js.z],na(e,Li,Di,Ii,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,Ks=new Bs,Li=new D,Di=new D,Ii=new D,Jn=new D,Qn=new D,ci=new D,us=new D,Zs=new D,Js=new D,hi=new D;function na(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){hi.fromArray(s,r);const o=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const B0=new Bs,ds=new D,ia=new D;class zs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(ia)),this.expandByPoint(ds.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Fn=new D,sa=new D,Qs=new D,jn=new D,ra=new D,js=new D,aa=new D;class Wr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sa.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(sa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=jn.dot(this.direction),l=-jn.dot(Qs),c=jn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sa).addScaledVector(Qs,f),d}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,r){ra.subVectors(e,t),js.subVectors(n,t),aa.crossVectors(ra,js);let a=this.direction.dot(aa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);const l=o*this.direction.dot(js.crossVectors(jn,js));if(l<0)return null;const c=o*this.direction.dot(ra.cross(jn));if(c<0||l+c>a)return null;const h=-o*jn.dot(aa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z0,t,k0)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ti.crossVectors(n,an),ti.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ti.crossVectors(n,an)),ti.normalize(),tr.crossVectors(an,ti),i[0]=ti.x,i[4]=tr.x,i[8]=an.x,i[1]=ti.y,i[5]=tr.y,i[9]=an.y,i[2]=ti.z,i[6]=tr.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],E=n[7],y=n[11],w=n[15],R=i[0],A=i[4],_=i[8],x=i[12],b=i[1],P=i[5],I=i[9],F=i[13],z=i[2],N=i[6],V=i[10],K=i[14],W=i[3],ht=i[7],yt=i[11],Tt=i[15];return r[0]=a*R+o*b+l*z+c*W,r[4]=a*A+o*P+l*N+c*ht,r[8]=a*_+o*I+l*V+c*yt,r[12]=a*x+o*F+l*K+c*Tt,r[1]=h*R+u*b+f*z+d*W,r[5]=h*A+u*P+f*N+d*ht,r[9]=h*_+u*I+f*V+d*yt,r[13]=h*x+u*F+f*K+d*Tt,r[2]=g*R+v*b+m*z+p*W,r[6]=g*A+v*P+m*N+p*ht,r[10]=g*_+v*I+m*V+p*yt,r[14]=g*x+v*F+m*K+p*Tt,r[3]=M*R+E*b+y*z+w*W,r[7]=M*A+E*P+y*N+w*ht,r[11]=M*_+E*I+y*V+w*yt,r[15]=M*x+E*F+y*K+w*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,E=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,w=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,R=e*M+n*E+i*y+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=M*A,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*p-n*f*p)*A,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*A,t[4]=E*A,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*A,t[8]=y*A,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*A,t[12]=w*A,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,E=l*h,y=l*u,w=n.x,R=n.y,A=n.z;return i[0]=(1-(v+p))*w,i[1]=(d+y)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(d-y)*R,i[5]=(1-(f+p))*R,i[6]=(m+M)*R,i[7]=0,i[8]=(g+E)*A,i[9]=(m-M)*A,i[10]=(1-(f+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ui.set(i[0],i[1],i[2]).length();const a=Ui.set(i[4],i[5],i[6]).length(),o=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Rn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Rn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Rn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Rn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new D,mn=new _e,z0=new D(0,0,0),k0=new D(1,1,1),ti=new D,tr=new D,an=new D,_l=new _e,yl=new Fs;class In{constructor(t=0,e=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Go{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let H0=0;const bl=new D,Ni=new Fs,Bn=new _e,er=new D,fs=new D,G0=new D,V0=new Fs,Sl=new D(1,0,0),Ml=new D(0,1,0),El=new D(0,0,1),wl={type:"added"},W0={type:"removed"},Oi={type:"childadded",child:null},oa={type:"childremoved",child:null};class Re extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new D,e=new In,n=new Fs,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(fs,er,this.up):Bn.lookAt(er,fs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new D,zn=new D,la=new D,kn=new D,Fi=new D,Bi=new D,Tl=new D,ca=new D,ha=new D,ua=new D,da=new ve,fa=new ve,pa=new ve;class dn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),zn.subVectors(n,e),la.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(zn),l=gn.dot(la),c=zn.dot(zn),h=zn.dot(la),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(da,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(pa,r.z),a}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),zn.subVectors(t,e),gn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Fi.subVectors(i,n),Bi.subVectors(r,n),ca.subVectors(t,n);const l=Fi.dot(ca),c=Bi.dot(ca);if(l<=0&&c<=0)return e.copy(n);ha.subVectors(t,i);const h=Fi.dot(ha),u=Bi.dot(ha);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Fi,a);ua.subVectors(t,r);const d=Fi.dot(ua),g=Bi.dot(ua);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Tl.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Tl,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Fi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},nr={h:0,s:0,l:0};function ma(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=ko(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return oe.workingToColorSpace(ke.copy(this),t),Math.round(ee(ke.r*255,0,255))*65536+Math.round(ee(ke.g*255,0,255))*256+Math.round(ee(ke.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ee){oe.workingToColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(nr);const n=Es(ei.h,nr.h,e),i=Es(ei.s,nr.s,e),r=Es(ei.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Gt;Gt.NAMES=Qc;let X0=0;class Kn extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Ki,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Fa,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ve extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new D,ir=new at;let q0=0;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=So,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==So&&(t.usage=this.usage),t}}class jc extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class th extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Y0=0;const hn=new _e,ga=new Re,zi=new D,on=new Bs,ps=new Bs,Oe=new D;class Le extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?th:jc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(on.min,ps.min),on.expandByPoint(Oe),Oe.addVectors(on.max,ps.max),on.expandByPoint(Oe)):(on.expandByPoint(ps.min),on.expandByPoint(ps.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),Oe.add(zi)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new D,l[_]=new D;const c=new D,h=new D,u=new D,f=new at,d=new at,g=new at,v=new D,m=new D;function p(_,x,b){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[_].add(v),o[x].add(v),o[b].add(v),l[_].add(m),l[x].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,x=M.length;_<x;++_){const b=M[_],P=b.start,I=b.count;for(let F=P,z=P+I;F<z;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const E=new D,y=new D,w=new D,R=new D;function A(_){w.fromBufferAttribute(i,_),R.copy(w);const x=o[_];E.copy(x),E.sub(w.multiplyScalar(w.dot(x))).normalize(),y.crossVectors(R,x);const P=y.dot(l[_])<0?-1:1;a.setXYZW(_,E.x,E.y,E.z,P)}for(let _=0,x=M.length;_<x;++_){const b=M[_],P=b.start,I=b.count;for(let F=P,z=P+I;F<z;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new _e,ui=new Wr,sr=new zs,Rl=new D,rr=new D,ar=new D,or=new D,va=new D,lr=new D,Cl=new D,cr=new D;class ft extends Re{constructor(t=new Le,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(va.fromBufferAttribute(u,t),a?lr.addScaledVector(va,h):lr.addScaledVector(va.sub(e),h))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(sr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(sr,Rl)===null||ui.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Al.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Al),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=E;y<w;y+=3){const R=o.getX(y),A=o.getX(y+1),_=o.getX(y+2);i=hr(this,p,t,n,c,h,u,R,A,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);i=hr(this,a,t,n,c,h,u,M,E,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=E;y<w;y+=3){const R=y,A=y+1,_=y+2;i=hr(this,p,t,n,c,h,u,R,A,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,E=m+1,y=m+2;i=hr(this,a,t,n,c,h,u,M,E,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function $0(s,t,e,n,i,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ai,o),l===null)return null;cr.copy(o),cr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,rr),s.getVertexPosition(l,ar),s.getVertexPosition(c,or);const h=$0(s,t,e,n,rr,ar,or,Cl);if(h){const u=new D;dn.getBarycoord(Cl,rr,ar,or,u),i&&(h.uv=dn.getInterpolatedAttribute(i,o,l,c,u,new at)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};dn.getNormal(rr,ar,or,f.normal),h.face=f,h.barycoord=u}return h}class nn extends Le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(v,m,p,M,E,y,w,R,A,_,x){const b=y/A,P=w/_,I=y/2,F=w/2,z=R/2,N=A+1,V=_+1;let K=0,W=0;const ht=new D;for(let yt=0;yt<V;yt++){const Tt=yt*P-F;for(let Wt=0;Wt<N;Wt++){const se=Wt*b-I;ht[v]=se*M,ht[m]=Tt*E,ht[p]=z,c.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[p]=R>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Wt/A),u.push(1-yt/_),K+=1}}for(let yt=0;yt<_;yt++)for(let Tt=0;Tt<A;Tt++){const Wt=f+Tt+N*yt,se=f+Tt+N*(yt+1),fe=f+(Tt+1)+N*(yt+1),ae=f+(Tt+1)+N*yt;l.push(Wt,se,ae),l.push(se,fe,ae),W+=6}o.addGroup(d,W,x),d+=W,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=is(s[e]);for(const i in n)t[i]=n[i]}return t}function K0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Ds={clone:is,merge:Ye};var Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nh extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new D,Pl=new at,Ll=new at;class $e extends nh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Ll),e.subVectors(Ll,Pl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,Hi=1;class Q0 extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(ki,Hi,t,e);i.layers=this.layers,this.add(i);const r=new $e(ki,Hi,t,e);r.layers=this.layers,this.add(r);const a=new $e(ki,Hi,t,e);a.layers=this.layers,this.add(a);const o=new $e(ki,Hi,t,e);o.layers=this.layers,this.add(o);const l=new $e(ki,Hi,t,e);l.layers=this.layers,this.add(l);const c=new $e(ki,Hi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ih extends Qe{constructor(t=[],e=ji,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class j0 extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ih(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Wn});r.uniforms.tEquirect.value=e;const a=new ft(i,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=An),new Q0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class kt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tu={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Vo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Vo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sh extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class eu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=So,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new D;class Br{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Br(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pn extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const ms=new D,Vi=new D,Wi=new D,Xi=new at,gs=new at,rh=new _e,ur=new D,vs=new D,dr=new D,Dl=new at,_a=new at,Il=new at;class Ln extends Re{constructor(t=new Pn){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eu(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Br(n,3,0,!1)),Gi.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),rh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;fr(ur.set(-.5,-.5,0),Wi,a,Vi,i,r),fr(vs.set(.5,-.5,0),Wi,a,Vi,i,r),fr(dr.set(.5,.5,0),Wi,a,Vi,i,r),Dl.set(0,0),_a.set(1,0),Il.set(1,1);let o=t.ray.intersectTriangle(ur,vs,dr,!1,ms);if(o===null&&(fr(vs.set(-.5,.5,0),Wi,a,Vi,i,r),_a.set(0,1),o=t.ray.intersectTriangle(ur,dr,vs,!1,ms),o===null))return;const l=t.ray.origin.distanceTo(ms);l<t.near||l>t.far||e.push({distance:l,point:ms.clone(),uv:dn.getInterpolation(ms,ur,vs,dr,Dl,_a,Il,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fr(s,t,e,n,i,r){Xi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(gs.x=r*Xi.x-i*Xi.y,gs.y=i*Xi.x+r*Xi.y):gs.copy(Xi),s.copy(t),s.x+=gs.x,s.y+=gs.y,s.applyMatrix4(rh)}const ya=new D,nu=new D,iu=new Qt;class ii{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ya.subVectors(n,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||iu.getNormalMatrix(t),i=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new zs,su=new at(.5,.5),pr=new D;class Wo{constructor(t=new ii,e=new ii,n=new ii,i=new ii,r=new ii,a=new ii){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],E=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,p-g,w-M).normalize(),i[1].setComponents(c+a,d+h,p+g,w+M).normalize(),i[2].setComponents(c+o,d+u,p+v,w+E).normalize(),i[3].setComponents(c-o,d-u,p-v,w-E).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,w-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,w-y).normalize(),e===Rn)i[5].setComponents(c+l,d+f,p+m,w+y).normalize();else if(e===Or)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);const e=su.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(pr.x=i.normal.x>0?t.max.x:t.min.x,pr.y=i.normal.y>0?t.max.y:t.min.y,pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ah extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new D,kr=new D,Ul=new _e,xs=new Wr,mr=new zs,ba=new D,Nl=new D;class ru extends Re{constructor(t=new Le,e=new ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zr.fromBufferAttribute(e,i-1),kr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zr.distanceTo(kr);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(i),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;Ul.copy(i).invert(),xs.copy(t.ray).applyMatrix4(Ul);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),E=gr(this,t,xs,l,p,M,v);E&&e.push(E)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=gr(this,t,xs,l,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=gr(this,t,xs,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=gr(this,t,xs,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(zr.fromBufferAttribute(o,i),kr.fromBufferAttribute(o,r),e.distanceSqToSegment(zr,kr,ba,Nl)>n)return;ba.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ba);if(!(c<t.near||c>t.far))return{distance:c,point:Nl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Ol=new D,Fl=new D;class au extends ru{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ol.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ol.distanceTo(Fl);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xo extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bl=new _e,Mo=new Wr,vr=new zs,xr=new D;class oh extends Re{constructor(t=new Le,e=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;Bl.copy(i).invert(),Mo.copy(t.ray).applyMatrix4(Bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);xr.fromBufferAttribute(u,m),zl(xr,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)xr.fromBufferAttribute(u,g),zl(xr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zl(s,t,e,n,i,r,a){const o=Mo.distanceSqToPoint(s);if(o<e){const l=new D;Mo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Sn extends Qe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lh extends Qe{constructor(t,e,n=Mi,i,r,a,o=yn,l=yn,c,h=Cs,u=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ch extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xr extends Le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Je extends Le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function M(){const y=new D,w=new D;let R=0;const A=(e-t)/n;for(let _=0;_<=r;_++){const x=[],b=_/r,P=b*(e-t)+t;for(let I=0;I<=i;I++){const F=I/i,z=F*l+o,N=Math.sin(z),V=Math.cos(z);w.x=P*N,w.y=-b*n+m,w.z=P*V,u.push(w.x,w.y,w.z),y.set(N,A,V).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-b),x.push(g++)}v.push(x)}for(let _=0;_<i;_++)for(let x=0;x<r;x++){const b=v[x][_],P=v[x+1][_],I=v[x+1][_+1],F=v[x][_+1];(t>0||x!==0)&&(h.push(b,P,F),R+=3),(e>0||x!==r-1)&&(h.push(P,I,F),R+=3)}c.addGroup(p,R,0),p+=R}function E(y){const w=g,R=new at,A=new D;let _=0;const x=y===!0?t:e,b=y===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const P=g;for(let I=0;I<=i;I++){const z=I/i*l+o,N=Math.cos(z),V=Math.sin(z);A.x=x*V,A.y=m*b,A.z=x*N,u.push(A.x,A.y,A.z),f.push(0,b,0),R.x=N*.5+.5,R.y=V*.5*b+.5,d.push(R.x,R.y),g++}for(let I=0;I<i;I++){const F=w+I,z=P+I;y===!0?h.push(z,z+1,F):h.push(z+1,z,F),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qo extends Je{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ks extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const E=new D,y=new D,w=new D;for(let R=0;R<e.length;R+=3)d(e[R+0],E),d(e[R+1],y),d(e[R+2],w),l(E,y,w,M)}function l(M,E,y,w){const R=w+1,A=[];for(let _=0;_<=R;_++){A[_]=[];const x=M.clone().lerp(y,_/R),b=E.clone().lerp(y,_/R),P=R-_;for(let I=0;I<=P;I++)I===0&&_===R?A[_][I]=x:A[_][I]=x.clone().lerp(b,I/P)}for(let _=0;_<R;_++)for(let x=0;x<2*(R-_)-1;x++){const b=Math.floor(x/2);x%2===0?(f(A[_][b+1]),f(A[_+1][b]),f(A[_][b])):(f(A[_][b+1]),f(A[_+1][b+1]),f(A[_+1][b]))}}function c(M){const E=new D;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(M),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){const M=new D;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const y=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(y,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const E=a[M+0],y=a[M+2],w=a[M+4],R=Math.max(E,y,w),A=Math.min(E,y,w);R>.9&&A<.1&&(E<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,E){const y=M*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){const M=new D,E=new D,y=new D,w=new D,R=new at,A=new at,_=new at;for(let x=0,b=0;x<r.length;x+=9,b+=6){M.set(r[x+0],r[x+1],r[x+2]),E.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),R.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),w.copy(M).add(E).add(y).divideScalar(3);const P=m(w);v(R,b+0,M,P),v(A,b+2,E,P),v(_,b+4,y,P)}}function v(M,E,y,w){w<0&&M.x===1&&(a[E]=M.x-1),y.x===0&&y.z===0&&(a[E]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.vertices,t.indices,t.radius,t.details)}}class Yo extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new at:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],r=[],a=[],o=new D,l=new _e;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ee(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $o extends Un{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ou extends $o{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ko(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const _r=new D,Sa=new Ko,Ma=new Ko,Ea=new Ko;class lu extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(_r.subVectors(i[0],i[1]).add(i[0]),c=_r);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Sa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Ma.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ea.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ma.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ea.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sa.calc(l),Ma.calc(l),Ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function cu(s,t){const e=1-s;return e*e*t}function hu(s,t){return 2*(1-s)*s*t}function uu(s,t){return s*s*t}function ws(s,t,e,n){return cu(s,t)+hu(s,e)+uu(s,n)}function du(s,t){const e=1-s;return e*e*e*t}function fu(s,t){const e=1-s;return 3*e*e*s*t}function pu(s,t){return 3*(1-s)*s*s*t}function mu(s,t){return s*s*s*t}function Ts(s,t,e,n,i){return du(s,t)+fu(s,e)+pu(s,n)+mu(s,i)}class hh extends Un{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,i.x,r.x,a.x,o.x),Ts(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gu extends Un{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,i.x,r.x,a.x,o.x),Ts(t,i.y,r.y,a.y,o.y),Ts(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uh extends Un{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dh extends Un{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends Un{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y),ws(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(kl(o,l.x,c.x,h.x,u.x),kl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var Eo=Object.freeze({__proto__:null,ArcCurve:ou,CatmullRomCurve3:lu,CubicBezierCurve:hh,CubicBezierCurve3:gu,EllipseCurve:$o,LineCurve:uh,LineCurve3:vu,QuadraticBezierCurve:dh,QuadraticBezierCurve3:xu,SplineCurve:fh});class _u extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Eo[i.type]().fromJSON(i))}return this}}class Hl extends _u{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new uh(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new dh(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new hh(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new $o(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ph extends Hl{constructor(t){super(t),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Hl().fromJSON(i))}return this}}function yu(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wu(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Is(r,a,e,o,l,c,0),a}function mh(s,t,e,n,i){let r;if(i===Ou(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gl(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gl(a/n|0,s[a],s[a+1],r);return r&&ss(r,r.next)&&(Ns(r),r=r.next),r}function Ei(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Is(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Pu(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Su(s,n,i,r):bu(s)){t.push(l.i,s.i,c.i),Ns(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Mu(Ei(s),t),Is(s,t,e,n,i,r,2)):a===2&&Eu(s,t,e,n,i,r):Is(Ei(s),t,e,n,i,r,1);break}}}function bu(s){const t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&bs(i,o,r,l,a,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Su(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Ae(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),p=wo(d,g,t,e,n),M=wo(v,m,t,e,n);let E=s.prevZ,y=s.nextZ;for(;E&&E.z>=p&&y&&y.z<=M;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=m&&E!==i&&E!==a&&bs(o,h,l,u,c,f,E.x,E.y)&&Ae(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&bs(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=m&&E!==i&&E!==a&&bs(o,h,l,u,c,f,E.x,E.y)&&Ae(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&bs(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ss(n,i)&&vh(n,e,e.next,i)&&Us(n,i)&&Us(i,n)&&(t.push(n.i,e.i,i.i),Ns(e),Ns(e.next),e=s=i),e=e.next}while(e!==s);return Ei(e)}function Eu(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iu(a,o)){let l=xh(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Is(a,t,e,n,i,r,0),Is(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function wu(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=mh(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Du(c))}i.sort(Tu);for(let r=0;r<i.length;r++)e=Au(i[r],e);return e}function Tu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Au(s,t){const e=Ru(s,t);if(!e)return t;const n=xh(e,s);return Ei(n,n.next),Ei(e,e.next)}function Ru(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(ss(s,e))return e;do{if(ss(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Us(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Cu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Cu(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Pu(s,t,e,n){let i=s;do i.z===0&&(i.z=wo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lu(i)}function Lu(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function wo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Du(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gh(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function bs(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&gh(s,t,e,n,i,r,a,o)}function Iu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Uu(s,t)&&(Us(s,t)&&Us(t,s)&&Nu(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||ss(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ss(s,t){return s.x===t.x&&s.y===t.y}function vh(s,t,e,n){const i=br(Ae(s,t,e)),r=br(Ae(s,t,n)),a=br(Ae(e,n,s)),o=br(Ae(e,n,t));return!!(i!==r&&a!==o||i===0&&yr(s,e,t)||r===0&&yr(s,n,t)||a===0&&yr(e,s,n)||o===0&&yr(e,t,n))}function yr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function br(s){return s>0?1:s<0?-1:0}function Uu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Us(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Nu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xh(s,t){const e=To(s.i,s.x,s.y),n=To(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gl(s,t,e,n){const i=To(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ns(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function To(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ou(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Fu{static triangulate(t,e,n=2){return yu(t,e,n)}}class Yi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Yi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Vl(t),Wl(n,t);let a=t.length;e.forEach(Vl);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Wl(n,e[l]);const o=Fu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Vl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Wl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Zo extends Le{constructor(t=new ph([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ce(i,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Bu;let E,y=!1,w,R,A,_;p&&(E=p.getSpacedPoints(h),y=!0,f=!1,w=p.computeFrenetFrames(h,!1),R=new D,A=new D,_=new D),f||(m=0,d=0,g=0,v=0);const x=o.extractPoints(c);let b=x.shape;const P=x.holes;if(!Yi.isClockWise(b)){b=b.reverse();for(let st=0,j=P.length;st<j;st++){const Q=P[st];Yi.isClockWise(Q)&&(P[st]=Q.reverse())}}function F(st){const Q=10000000000000001e-36;let J=st[0];for(let gt=1;gt<=st.length;gt++){const ot=gt%st.length,vt=st[ot],$t=vt.x-J.x,Yt=vt.y-J.y,L=$t*$t+Yt*Yt,S=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(J.x),Math.abs(J.y)),G=Q*S*S;if(L<=G){st.splice(ot,1),gt--;continue}J=vt}}F(b),P.forEach(F);const z=P.length,N=b;for(let st=0;st<z;st++){const j=P[st];b=b.concat(j)}function V(st,j,Q){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(j,Q)}const K=b.length;function W(st,j,Q){let J,gt,ot;const vt=st.x-j.x,$t=st.y-j.y,Yt=Q.x-st.x,L=Q.y-st.y,S=vt*vt+$t*$t,G=vt*L-$t*Yt;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(S),it=Math.sqrt(Yt*Yt+L*L),$=j.x-$t/Y,Nt=j.y+vt/Y,mt=Q.x-L/it,Dt=Q.y+Yt/it,It=((mt-$)*L-(Dt-Nt)*Yt)/(vt*L-$t*Yt);J=$+vt*It-st.x,gt=Nt+$t*It-st.y;const lt=J*J+gt*gt;if(lt<=2)return new at(J,gt);ot=Math.sqrt(lt/2)}else{let Y=!1;vt>Number.EPSILON?Yt>Number.EPSILON&&(Y=!0):vt<-Number.EPSILON?Yt<-Number.EPSILON&&(Y=!0):Math.sign($t)===Math.sign(L)&&(Y=!0),Y?(J=-$t,gt=vt,ot=Math.sqrt(S)):(J=vt,gt=$t,ot=Math.sqrt(S/2))}return new at(J/ot,gt/ot)}const ht=[];for(let st=0,j=N.length,Q=j-1,J=st+1;st<j;st++,Q++,J++)Q===j&&(Q=0),J===j&&(J=0),ht[st]=W(N[st],N[Q],N[J]);const yt=[];let Tt,Wt=ht.concat();for(let st=0,j=z;st<j;st++){const Q=P[st];Tt=[];for(let J=0,gt=Q.length,ot=gt-1,vt=J+1;J<gt;J++,ot++,vt++)ot===gt&&(ot=0),vt===gt&&(vt=0),Tt[J]=W(Q[J],Q[ot],Q[vt]);yt.push(Tt),Wt=Wt.concat(Tt)}let se;if(m===0)se=Yi.triangulateShape(N,P);else{const st=[],j=[];for(let Q=0;Q<m;Q++){const J=Q/m,gt=d*Math.cos(J*Math.PI/2),ot=g*Math.sin(J*Math.PI/2)+v;for(let vt=0,$t=N.length;vt<$t;vt++){const Yt=V(N[vt],ht[vt],ot);Ft(Yt.x,Yt.y,-gt),J===0&&st.push(Yt)}for(let vt=0,$t=z;vt<$t;vt++){const Yt=P[vt];Tt=yt[vt];const L=[];for(let S=0,G=Yt.length;S<G;S++){const Y=V(Yt[S],Tt[S],ot);Ft(Y.x,Y.y,-gt),J===0&&L.push(Y)}J===0&&j.push(L)}}se=Yi.triangulateShape(st,j)}const fe=se.length,ae=g+v;for(let st=0;st<K;st++){const j=f?V(b[st],Wt[st],ae):b[st];y?(A.copy(w.normals[0]).multiplyScalar(j.x),R.copy(w.binormals[0]).multiplyScalar(j.y),_.copy(E[0]).add(A).add(R),Ft(_.x,_.y,_.z)):Ft(j.x,j.y,0)}for(let st=1;st<=h;st++)for(let j=0;j<K;j++){const Q=f?V(b[j],Wt[j],ae):b[j];y?(A.copy(w.normals[st]).multiplyScalar(Q.x),R.copy(w.binormals[st]).multiplyScalar(Q.y),_.copy(E[st]).add(A).add(R),Ft(_.x,_.y,_.z)):Ft(Q.x,Q.y,u/h*st)}for(let st=m-1;st>=0;st--){const j=st/m,Q=d*Math.cos(j*Math.PI/2),J=g*Math.sin(j*Math.PI/2)+v;for(let gt=0,ot=N.length;gt<ot;gt++){const vt=V(N[gt],ht[gt],J);Ft(vt.x,vt.y,u+Q)}for(let gt=0,ot=P.length;gt<ot;gt++){const vt=P[gt];Tt=yt[gt];for(let $t=0,Yt=vt.length;$t<Yt;$t++){const L=V(vt[$t],Tt[$t],J);y?Ft(L.x,L.y+E[h-1].y,E[h-1].x+Q):Ft(L.x,L.y,u+Q)}}}Z(),rt();function Z(){const st=i.length/3;if(f){let j=0,Q=K*j;for(let J=0;J<fe;J++){const gt=se[J];Lt(gt[2]+Q,gt[1]+Q,gt[0]+Q)}j=h+m*2,Q=K*j;for(let J=0;J<fe;J++){const gt=se[J];Lt(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let j=0;j<fe;j++){const Q=se[j];Lt(Q[2],Q[1],Q[0])}for(let j=0;j<fe;j++){const Q=se[j];Lt(Q[0]+K*h,Q[1]+K*h,Q[2]+K*h)}}n.addGroup(st,i.length/3-st,0)}function rt(){const st=i.length/3;let j=0;Rt(N,j),j+=N.length;for(let Q=0,J=P.length;Q<J;Q++){const gt=P[Q];Rt(gt,j),j+=gt.length}n.addGroup(st,i.length/3-st,1)}function Rt(st,j){let Q=st.length;for(;--Q>=0;){const J=Q;let gt=Q-1;gt<0&&(gt=st.length-1);for(let ot=0,vt=h+m*2;ot<vt;ot++){const $t=K*ot,Yt=K*(ot+1),L=j+J+$t,S=j+gt+$t,G=j+gt+Yt,Y=j+J+Yt;ne(L,S,G,Y)}}}function Ft(st,j,Q){l.push(st),l.push(j),l.push(Q)}function Lt(st,j,Q){ye(st),ye(j),ye(Q);const J=i.length/3,gt=M.generateTopUV(n,i,J-3,J-2,J-1);U(gt[0]),U(gt[1]),U(gt[2])}function ne(st,j,Q,J){ye(st),ye(j),ye(J),ye(j),ye(Q),ye(J);const gt=i.length/3,ot=M.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);U(ot[0]),U(ot[1]),U(ot[3]),U(ot[1]),U(ot[2]),U(ot[3])}function ye(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function U(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Eo[i.type]().fromJSON(i)),new Zo(n,t.options)}}const Bu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(f,1-g),new at(v,1-p)]:[new at(o,1-l),new at(h,1-u),new at(d,1-g),new at(m,1-p)]}};function zu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jo extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class Qo extends ks{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qo(t.radius,t.detail)}}class Ti extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let E=0;E<c;E++){const y=E*u-r;g.push(y,-M,0),v.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const E=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),R=M+1+c*p;d.push(E,y,R),d.push(y,w,R)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hs extends Le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new D,g=new at;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,E=M,y=M+n+1,w=M+n+2,R=M+1;o.push(E,y,R),o.push(y,w,R)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rs extends Le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],E=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const R=w/e;u.x=-t*Math.cos(i+R*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(i+R*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+y,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const E=h[p][M+1],y=h[p][M],w=h[p+1][M],R=h[p+1][M+1];(p!==0||a>0)&&d.push(E,y,R),(p!==n-1||l<Math.PI)&&d.push(y,w,R)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fn extends Le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,M=(i+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ku extends Kn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Hu extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zt extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gu extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vu extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _h extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new _e,Xl=new D,ql=new D;class jo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ql),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wu extends jo{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ns*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ta extends qr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yl=new _e,_s=new D,Aa=new D;class Xu extends jo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),Aa.copy(n.position),Aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Aa),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl,n.coordinateSystem,n.reversedDepth)}}class Os extends qr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tl extends nh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qu extends jo{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lr extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yu extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class $u{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const $l=new _e;class Ku{constructor(t,e,n=0,i=1/0){this.ray=new Wr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $l.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($l),this}intersectObject(t,e=!0,n=[]){return Ao(t,this,n,e),n.sort(Kl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ao(t[i],this,n,e);return n.sort(Kl),n}}function Kl(s,t){return s.distance-t.distance}function Ao(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ao(r[a],t,e,!0)}}class Zu extends au{constructor(t=10,e=10,n=4473924,i=8947848){n=new Gt(n),i=new Gt(i);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,g=-o;f<=e;f++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=f===r?n:i;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}const h=new Le;h.setAttribute("position",new ce(l,3)),h.setAttribute("color",new ce(c,3));const u=new ah({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Zl(s,t,e,n){const i=Ju(n);switch(e){case Vc:return s*t;case Xc:return s*t/i.components*i.byteLength;case Fo:return s*t/i.components*i.byteLength;case qc:return s*t*2/i.components*i.byteLength;case Bo:return s*t*2/i.components*i.byteLength;case Wc:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case zo:return s*t*4/i.components*i.byteLength;case Ar:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:case Za:return Math.max(s,16)*Math.max(t,8)/4;case Ya:case Ka:return Math.max(s,8)*Math.max(t,8)/2;case Ja:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case mo:case go:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case xo:case _o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yo:case bo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ju(s){switch(s){case Dn:case zc:return{byteLength:1,components:1};case As:case kc:case Xn:return{byteLength:2,components:1};case No:case Oo:return{byteLength:2,components:4};case Mi:case Uo:case Vn:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lo);function yh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,Md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,Jd=`struct PhysicalMaterial {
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
}`,Qd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Tp=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 color;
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
}`,Lp=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ju,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:vd,color_fragment:xd,color_pars_fragment:_d,color_pars_vertex:yd,color_vertex:bd,common:Sd,cube_uv_reflection_fragment:Md,defaultnormal_vertex:Ed,displacementmap_pars_vertex:wd,displacementmap_vertex:Td,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Id,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:Nd,fog_vertex:Od,fog_pars_vertex:Fd,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Qd,lights_fragment_maps:jd,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:df,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:vf,normal_fragment_maps:xf,normal_pars_fragment:_f,normal_pars_vertex:yf,normal_vertex:bf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Tf,opaque_fragment:Af,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:Pf,dithering_fragment:Lf,dithering_pars_fragment:Df,roughnessmap_fragment:If,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Of,shadowmap_vertex:Ff,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:$f,uv_pars_fragment:Kf,uv_pars_vertex:Zf,uv_vertex:Jf,worldpos_vertex:Qf,background_vert:jf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distanceRGBA_vert:op,distanceRGBA_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:_p,meshnormal_frag:yp,meshphong_vert:bp,meshphong_frag:Sp,meshphysical_vert:Mp,meshphysical_frag:Ep,meshtoon_vert:wp,meshtoon_frag:Tp,points_vert:Ap,points_frag:Rp,shadow_vert:Cp,shadow_frag:Pp,sprite_vert:Lp,sprite_frag:Dp},bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ye([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ye([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ye([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ye([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ye([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ye([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ye([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ye([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ye([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ye([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ye([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ye([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ye([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Tn.physical={uniforms:Ye([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Sr={r:0,b:0,g:0},fi=new In,Ip=new _e;function Up(s,t,e,n,i,r,a){const o=new Gt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function v(E){let y=!1;const w=g(E);w===null?p(o,l):w&&w.isColor&&(p(w,1),y=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Vr)?(h===void 0&&(h=new ft(new nn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:is(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fi.copy(y.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(fi)),h.material.toneMapped=oe.getTransfer(w.colorSpace)!==pe,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ft(new Ti(2,2),new Ze({name:"BackgroundMaterial",uniforms:is(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Sr,eh(s)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,y,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:v,addToRenderList:m,dispose:M}}function Np(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(b,P,I,F,z){let N=!1;const V=u(F,I,P);r!==V&&(r=V,c(r.object)),N=d(b,F,I,z),N&&g(b,F,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(b,P,I,F),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,P,I){const F=I.wireframe===!0;let z=n[b.id];z===void 0&&(z={},n[b.id]=z);let N=z[P.id];N===void 0&&(N={},z[P.id]=N);let V=N[F];return V===void 0&&(V=f(l()),N[F]=V),V}function f(b){const P=[],I=[],F=[];for(let z=0;z<e;z++)P[z]=0,I[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,P,I,F){const z=r.attributes,N=P.attributes;let V=0;const K=I.getAttributes();for(const W in K)if(K[W].location>=0){const yt=z[W];let Tt=N[W];if(Tt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),yt===void 0||yt.attribute!==Tt||Tt&&yt.data!==Tt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(b,P,I,F){const z={},N=P.attributes;let V=0;const K=I.getAttributes();for(const W in K)if(K[W].location>=0){let yt=N[W];yt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const Tt={};Tt.attribute=yt,yt&&yt.data&&(Tt.data=yt.data),z[W]=Tt,V++}r.attributes=z,r.attributesNum=V,r.index=F}function v(){const b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const I=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;I[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),z[b]!==P&&(s.vertexAttribDivisor(b,P),z[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let I=0,F=P.length;I<F;I++)P[I]!==b[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function E(b,P,I,F,z,N,V){V===!0?s.vertexAttribIPointer(b,P,I,z,N):s.vertexAttribPointer(b,P,I,F,z,N)}function y(b,P,I,F){v();const z=F.attributes,N=I.getAttributes(),V=P.defaultAttributeValues;for(const K in N){const W=N[K];if(W.location>=0){let ht=z[K];if(ht===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ht!==void 0){const yt=ht.normalized,Tt=ht.itemSize,Wt=t.get(ht);if(Wt===void 0)continue;const se=Wt.buffer,fe=Wt.type,ae=Wt.bytesPerElement,Z=fe===s.INT||fe===s.UNSIGNED_INT||ht.gpuType===Uo;if(ht.isInterleavedBufferAttribute){const rt=ht.data,Rt=rt.stride,Ft=ht.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<W.locationSize;Lt++)p(W.location+Lt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)m(W.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Lt=0;Lt<W.locationSize;Lt++)E(W.location+Lt,Tt/W.locationSize,fe,yt,Rt*ae,(Ft+Tt/W.locationSize*Lt)*ae,Z)}else{if(ht.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let rt=0;rt<W.locationSize;rt++)E(W.location+rt,Tt/W.locationSize,fe,yt,Tt*ae,Tt/W.locationSize*rt*ae,Z)}}else if(V!==void 0){const yt=V[K];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(W.location,yt);break;case 3:s.vertexAttrib3fv(W.location,yt);break;case 4:s.vertexAttrib4fv(W.location,yt);break;default:s.vertexAttrib1fv(W.location,yt)}}}}M()}function w(){_();for(const b in n){const P=n[b];for(const I in P){const F=P[I];for(const z in F)h(F[z].object),delete F[z];delete P[I]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const I in P){const F=P[I];for(const z in F)h(F[z].object),delete F[z];delete P[I]}delete n[b.id]}function A(b){for(const P in n){const I=n[P];if(I[b.id]===void 0)continue;const F=I[b.id];for(const z in F)h(F[z].object),delete F[z];delete I[b.id]}}function _(){x(),a=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:_,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Op(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==_n&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const _=A===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!_)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:w,maxSamples:R}}function Bp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new ii,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,E=M*4;let y=p.clippingState||null;l.value=y,y=h(g,f,E,d);for(let w=0;w!==E;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=d;E!==v;++E,y+=4)a.copy(u[E]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function zp(s){let t=new WeakMap;function e(a,o){return o===Ur?a.mapping=ji:o===Xa&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ur||o===Xa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new j0(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const $i=4,Jl=[.125,.215,.35,.446,.526,.582],xi=20,Ra=new tl,Ql=new Gt;let Ca=null,Pa=0,La=0,Da=!1;const gi=(1+Math.sqrt(5))/2,qi=1/gi,jl=[new D(-gi,qi,0),new D(gi,qi,0),new D(-qi,0,gi),new D(qi,0,gi),new D(0,gi,-qi),new D(0,gi,qi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],kp=new D;class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=kp}=r;Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Pa,La),this._renderer.xr.enabled=Da,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Xn,format:_n,colorSpace:es,depthBuffer:!1},i=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(r)),this._blurMaterial=Gp(r,t,e)}return i}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,i,r){const l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ql),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Ve({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new ft(new nn,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(Ql),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const w=this._cubeSize;Mr(i,y*w,E>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ji||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jl[(i-r-1)%jl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ft(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let M=0;for(let A=0;A<xi;++A){const _=A/v,x=Math.exp(-_*_/2);p.push(x),A===0?M+=x:A<m&&(M+=2*x)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const y=this._sizeLods[i],w=3*y*(i>E-$i?i-E+$i:0),R=4*(this._cubeSize-y);Mr(e,w,R,3*y,2*y),l.setRenderTarget(e),l.render(u,Ra)}}function Hp(s){const t=[],e=[],n=[];let i=s;const r=s-$i+1+Jl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-$i?l=Jl[a-s+$i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),E=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let R=0;R<d;R++){const A=R%3*2/3-1,_=R>2?0:-1,x=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];M.set(x,v*g*R),E.set(f,m*g*R);const b=[R,R,R,R,R,R];y.set(b,p*g*R)}const w=new Le;w.setAttribute("position",new je(M,v)),w.setAttribute("uv",new je(E,m)),w.setAttribute("faceIndex",new je(y,p)),t.push(w),i>$i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(s,t,e){const n=new bn(s,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gp(s,t,e){const n=new Float32Array(xi),i=new D(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ec(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function nc(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Vp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ur||l===Xa,h=l===ji||l===ts;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Hr(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Hr(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xp(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let E=0,y=M.length;E<y;E+=3){const w=M[E+0],R=M[E+1],A=M[E+2];f.push(w,R,R,A,A,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let E=0,y=M.length/3-1;E<y;E+=3){const w=E+0,R=E+1,A=E+2;f.push(w,R,R,A,A,w)}}else return;const m=new(Zc(f)?th:jc)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function qp(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $p(s,t,e){const n=new WeakMap,i=new ve;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*R*4*u),_=new Jc(A,w,R,u);_.type=Vn,_.needsUpdate=!0;const x=y*4;for(let P=0;P<u;P++){const I=p[P],F=M[P],z=E[P],N=w*R*4*P;for(let V=0;V<I.count;V++){const K=V*x;g===!0&&(i.fromBufferAttribute(I,V),A[N+K+0]=i.x,A[N+K+1]=i.y,A[N+K+2]=i.z,A[N+K+3]=0),v===!0&&(i.fromBufferAttribute(F,V),A[N+K+4]=i.x,A[N+K+5]=i.y,A[N+K+6]=i.z,A[N+K+7]=0),m===!0&&(i.fromBufferAttribute(z,V),A[N+K+8]=i.x,A[N+K+9]=i.y,A[N+K+10]=i.z,A[N+K+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new at(w,R)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Kp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const bh=new Qe,ic=new lh(1,1),Sh=new Jc,Mh=new F0,Eh=new ih,sc=[],rc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=sc[i];if(r===void 0&&(r=new Float32Array(i),sc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yr(s,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Zp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;lc.set(n),s.uniformMatrix2fv(this.addr,!1,lc),Ne(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;oc.set(n),s.uniformMatrix3fv(this.addr,!1,oc),Ne(e,n)}}function nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ac.set(n),s.uniformMatrix4fv(this.addr,!1,ac),Ne(e,n)}}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ic.compareFunction=$c,r=ic):r=bh,e.setTexture2D(t||r,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mh,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Eh,i)}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sh,i)}function mm(s){switch(s){case 5126:return Zp;case 35664:return Jp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(s,t){s.uniform1fv(this.addr,t)}function vm(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function xm(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function _m(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function ym(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function bm(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sm(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mm(s,t){s.uniform1iv(this.addr,t)}function Em(s,t){s.uniform2iv(this.addr,t)}function wm(s,t){s.uniform3iv(this.addr,t)}function Tm(s,t){s.uniform4iv(this.addr,t)}function Am(s,t){s.uniform1uiv(this.addr,t)}function Rm(s,t){s.uniform2uiv(this.addr,t)}function Cm(s,t){s.uniform3uiv(this.addr,t)}function Pm(s,t){s.uniform4uiv(this.addr,t)}function Lm(s,t,e){const n=this.cache,i=t.length,r=Yr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||bh,r[a])}function Dm(s,t,e){const n=this.cache,i=t.length,r=Yr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mh,r[a])}function Im(s,t,e){const n=this.cache,i=t.length,r=Yr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Eh,r[a])}function Um(s,t,e){const n=this.cache,i=t.length,r=Yr(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Sh,r[a])}function Nm(s){switch(s){case 5126:return gm;case 35664:return vm;case 35665:return xm;case 35666:return _m;case 35674:return ym;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return Mm;case 35667:case 35671:return Em;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Um}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class Bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function cc(s,t){s.seq.push(t),s.map[t.id]=t}function zm(s,t,e){const n=s.name,i=n.length;for(Ia.lastIndex=0;;){const r=Ia.exec(n),a=Ia.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){cc(e,c===void 0?new Om(o,s,t):new Fm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Bm(o),cc(e,u)),e=u}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);zm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function hc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const km=37297;let Hm=0;function Gm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const uc=new Qt;function Vm(s){oe._getMatrix(uc,oe.workingColorSpace,s);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Nr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gm(s.getShaderSource(t),o)}else return r}function Wm(s,t){const e=Vm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(s,t){let e;switch(t){case Dc:e="Linear";break;case Ic:e="Reinhard";break;case Uc:e="Cineon";break;case Gr:e="ACESFilmic";break;case Oc:e="AgX";break;case Fc:e="Neutral";break;case Nc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new D;function qm(){oe.getLuminanceCoefficients(Er);const s=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function $m(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Km(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ss(s){return s!==""}function fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(s){return s.replace(Zm,Qm)}const Jm=new Map;function Qm(s,t){let e=jt[t];if(e===void 0){const n=Jm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ro(e)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(s){return s.replace(jm,tg)}function tg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Do?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Io?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case ts:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case e0:t="ENVMAP_BLENDING_MIX";break;case n0:t="ENVMAP_BLENDING_ADD";break}return t}function rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ag(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=eg(e),c=ng(e),h=ig(e),u=sg(e),f=rg(e),d=Ym(e),g=$m(r),v=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(m=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?jt.tonemapping_pars_fragment:"",e.toneMapping!==ri?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Ro(a),a=fc(a,e),a=pc(a,e),o=Ro(o),o=fc(o,e),o=pc(o,e),a=mc(a),o=mc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+m+a,y=M+p+o,w=hc(i,i.VERTEX_SHADER,E),R=hc(i,i.FRAGMENT_SHADER,y);i.attachShader(v,w),i.attachShader(v,R),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(P){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(w)||"",z=i.getShaderInfoLog(R)||"",N=I.trim(),V=F.trim(),K=z.trim();let W=!0,ht=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,R);else{const yt=dc(i,w,"vertex"),Tt=dc(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+yt+`
`+Tt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(V===""||K==="")&&(ht=!1);ht&&(P.diagnostics={runnable:W,programLog:N,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(w),i.deleteShader(R),_=new Dr(i,v),x=Km(i,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,km)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=R,this}let og=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,r,a){const o=new Go,l=new lg,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,P,I,F){const z=I.fog,N=F.geometry,V=x.isMeshStandardMaterial?I.environment:null,K=(x.isMeshStandardMaterial?e:t).get(x.envMap||V),W=K&&K.mapping===Vr?K.image.height:null,ht=g[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const yt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Tt=yt!==void 0?yt.length:0;let Wt=0;N.morphAttributes.position!==void 0&&(Wt=1),N.morphAttributes.normal!==void 0&&(Wt=2),N.morphAttributes.color!==void 0&&(Wt=3);let se,fe,ae,Z;if(ht){const de=Tn[ht];se=de.vertexShader,fe=de.fragmentShader}else se=x.vertexShader,fe=x.fragmentShader,l.update(x),ae=l.getVertexShaderID(x),Z=l.getFragmentShaderID(x);const rt=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,ne=!!x.map,ye=!!x.matcap,U=!!K,st=!!x.aoMap,j=!!x.lightMap,Q=!!x.bumpMap,J=!!x.normalMap,gt=!!x.displacementMap,ot=!!x.emissiveMap,vt=!!x.metalnessMap,$t=!!x.roughnessMap,Yt=x.anisotropy>0,L=x.clearcoat>0,S=x.dispersion>0,G=x.iridescence>0,Y=x.sheen>0,it=x.transmission>0,$=Yt&&!!x.anisotropyMap,Nt=L&&!!x.clearcoatMap,mt=L&&!!x.clearcoatNormalMap,Dt=L&&!!x.clearcoatRoughnessMap,It=G&&!!x.iridescenceMap,lt=G&&!!x.iridescenceThicknessMap,Et=Y&&!!x.sheenColorMap,Xt=Y&&!!x.sheenRoughnessMap,Ot=!!x.specularMap,St=!!x.specularColorMap,Jt=!!x.specularIntensityMap,B=it&&!!x.transmissionMap,dt=it&&!!x.thicknessMap,_t=!!x.gradientMap,Ct=!!x.alphaMap,ct=x.alphaTest>0,tt=!!x.alphaHash,Ut=!!x.extensions;let Kt=ri;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Kt=s.toneMapping);const be={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:fe,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:es,alphaToCoverage:!!x.alphaToCoverage,map:ne,matcap:ye,envMap:U,envMapMode:U&&K.mapping,envMapCubeUVHeight:W,aoMap:st,lightMap:j,bumpMap:Q,normalMap:J,displacementMap:f&&gt,emissiveMap:ot,normalMapObjectSpace:J&&x.normalMapType===a0,normalMapTangentSpace:J&&x.normalMapType===Yc,metalnessMap:vt,roughnessMap:$t,anisotropy:Yt,anisotropyMap:$,clearcoat:L,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:S,iridescence:G,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:Y,sheenColorMap:Et,sheenRoughnessMap:Xt,specularMap:Ot,specularColorMap:St,specularIntensityMap:Jt,transmission:it,transmissionMap:B,thicknessMap:dt,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Ki&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ct,alphaHash:tt,combine:x.combine,mapUv:ne&&v(x.map.channel),aoMapUv:st&&v(x.aoMap.channel),lightMapUv:j&&v(x.lightMap.channel),bumpMapUv:Q&&v(x.bumpMap.channel),normalMapUv:J&&v(x.normalMap.channel),displacementMapUv:gt&&v(x.displacementMap.channel),emissiveMapUv:ot&&v(x.emissiveMap.channel),metalnessMapUv:vt&&v(x.metalnessMap.channel),roughnessMapUv:$t&&v(x.roughnessMap.channel),anisotropyMapUv:$&&v(x.anisotropyMap.channel),clearcoatMapUv:Nt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(x.sheenRoughnessMap.channel),specularMapUv:Ot&&v(x.specularMap.channel),specularColorMapUv:St&&v(x.specularColorMap.channel),specularIntensityMapUv:Jt&&v(x.specularIntensityMap.channel),transmissionMapUv:B&&v(x.transmissionMap.channel),thicknessMapUv:dt&&v(x.thicknessMap.channel),alphaMapUv:Ct&&v(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(J||Yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(ne||Ct),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ne&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:ot&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(M(b,x),E(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function M(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function E(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const b=g[x.type];let P;if(b){const I=Tn[b];P=Ds.clone(I.uniforms)}else P=x.uniforms;return P}function w(x,b){let P;for(let I=0,F=h.length;I<F;I++){const z=h[I];if(z.cacheKey===b){P=z,++P.usedTimes;break}}return P===void 0&&(P=new ag(s,b,x,r),h.push(P)),P}function R(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function _(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:_}}function ug(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function dg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||dg),n.length>1&&n.sort(f||vc),i.length>1&&i.sort(f||vc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function fg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new xc,s.set(n,[a])):i>=r.length?(a=new xc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Gt};break;case"SpotLight":e={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gg=0;function vg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xg(s){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new _e,a=new _e;function o(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,E=0,y=0,w=0,R=0,A=0;c.sort(vg);for(let x=0,b=c.length;x<b;x++){const P=c[x],I=P.color,F=P.intensity,z=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*F,u+=I.g*F,f+=I.b*F;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],F);A++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,W=e.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=P.shadow.matrix,M++}n.directional[d]=V,d++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(I).multiplyScalar(F),V.distance=z,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[v]=V;const K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=K.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=N,y++}v++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(I).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const K=P.shadow,W=e.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(F),V.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==M||_.numPointShadows!==E||_.numSpotShadows!==y||_.numSpotMaps!==w||_.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,_.directionalLength=d,_.pointLength=g,_.spotLength=v,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=M,_.numPointShadows=E,_.numSpotShadows=y,_.numSpotMaps=w,_.numLightProbes=A,n.version=gg++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const E=c[p];if(E.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function _c(s){const t=new xg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _g(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new _c(s),t.set(i,[o])):r>=a.length?(o=new _c(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Sg(s,t,e){let n=new Wo;const i=new at,r=new at,a=new ve,o=new Gu({depthPacking:r0}),l=new Vu,c={},h=e.maxTextureSize,u={[ai]:We,[We]:ai,[Ke]:Ke},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:yg,fragmentShader:bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let p=this.type;this.render=function(R,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Wn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==Gn&&this.type===Gn,z=p===Gn&&this.type!==Gn;for(let N=0,V=R.length;N<V;N++){const K=R[N],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ht=W.getFrameExtents();if(i.multiply(ht),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ht.x),i.x=r.x*ht.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ht.y),i.y=r.y*ht.y,W.mapSize.y=r.y)),W.map===null||F===!0||z===!0){const Tt=this.type!==Gn?{minFilter:yn,magFilter:yn}:{};W.map!==null&&W.map.dispose(),W.map=new bn(i.x,i.y,Tt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const yt=W.getViewportCount();for(let Tt=0;Tt<yt;Tt++){const Wt=W.getViewport(Tt);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),I.viewport(a),W.updateMatrices(K,Tt),n=W.getFrustum(),y(A,_,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&M(W,_),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(x,b,P)};function M(R,A){const _=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(A,null,_,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(A,null,_,d,v,null)}function E(R,A,_,x){let b=null;const P=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)b=P;else if(b=_.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=b.uuid,F=A.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let N=z[F];N===void 0&&(N=b.clone(),z[F]=N,A.addEventListener("dispose",w)),b=N}if(b.visible=A.visible,b.wireframe=A.wireframe,x===Gn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=s.properties.get(b);I.light=_}return b}function y(R,A,_,x,b){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Gn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);const F=t.update(R),z=R.material;if(Array.isArray(z)){const N=F.groups;for(let V=0,K=N.length;V<K;V++){const W=N[V],ht=z[W.materialIndex];if(ht&&ht.visible){const yt=E(R,ht,x,b);R.onBeforeShadow(s,R,A,_,F,yt,W),s.renderBufferDirect(_,null,F,yt,R,W),R.onAfterShadow(s,R,A,_,F,yt,W)}}}else if(z.visible){const N=E(R,z,x,b);R.onBeforeShadow(s,R,A,_,F,N,null),s.renderBufferDirect(_,null,F,N,R,null),R.onAfterShadow(s,R,A,_,F,N,null)}}const I=R.children;for(let F=0,z=I.length;F<z;F++)y(I[F],A,_,x,b)}function w(R){R.target.removeEventListener("dispose",w);for(const _ in c){const x=c[_],b=R.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const Mg={[Ba]:za,[ka]:Va,[Ha]:Wa,[Qi]:Ga,[za]:Ba,[Va]:ka,[Wa]:Ha,[Ga]:Qi};function Eg(s,t){function e(){let B=!1;const dt=new ve;let _t=null;const Ct=new ve(0,0,0,0);return{setMask:function(ct){_t!==ct&&!B&&(s.colorMask(ct,ct,ct,ct),_t=ct)},setLocked:function(ct){B=ct},setClear:function(ct,tt,Ut,Kt,be){be===!0&&(ct*=Kt,tt*=Kt,Ut*=Kt),dt.set(ct,tt,Ut,Kt),Ct.equals(dt)===!1&&(s.clearColor(ct,tt,Ut,Kt),Ct.copy(dt))},reset:function(){B=!1,_t=null,Ct.set(-1,0,0,0)}}}function n(){let B=!1,dt=!1,_t=null,Ct=null,ct=null;return{setReversed:function(tt){if(dt!==tt){const Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=tt;const Kt=ct;ct=null,this.setClear(Kt)}},getReversed:function(){return dt},setTest:function(tt){tt?rt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(tt){_t!==tt&&!B&&(s.depthMask(tt),_t=tt)},setFunc:function(tt){if(dt&&(tt=Mg[tt]),Ct!==tt){switch(tt){case Ba:s.depthFunc(s.NEVER);break;case za:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case Qi:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=tt}},setLocked:function(tt){B=tt},setClear:function(tt){ct!==tt&&(dt&&(tt=1-tt),s.clearDepth(tt),ct=tt)},reset:function(){B=!1,_t=null,Ct=null,ct=null,dt=!1}}}function i(){let B=!1,dt=null,_t=null,Ct=null,ct=null,tt=null,Ut=null,Kt=null,be=null;return{setTest:function(de){B||(de?rt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(de){dt!==de&&!B&&(s.stencilMask(de),dt=de)},setFunc:function(de,Nn,Mn){(_t!==de||Ct!==Nn||ct!==Mn)&&(s.stencilFunc(de,Nn,Mn),_t=de,Ct=Nn,ct=Mn)},setOp:function(de,Nn,Mn){(tt!==de||Ut!==Nn||Kt!==Mn)&&(s.stencilOp(de,Nn,Mn),tt=de,Ut=Nn,Kt=Mn)},setLocked:function(de){B=de},setClear:function(de){be!==de&&(s.clearStencil(de),be=de)},reset:function(){B=!1,dt=null,_t=null,Ct=null,ct=null,tt=null,Ut=null,Kt=null,be=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,E=null,y=null,w=null,R=null,A=new Gt(0,0,0),_=0,x=!1,b=null,P=null,I=null,F=null,z=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let ht=null,yt={};const Tt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),se=new ve().fromArray(Tt),fe=new ve().fromArray(Wt);function ae(B,dt,_t,Ct){const ct=new Uint8Array(4),tt=s.createTexture();s.bindTexture(B,tt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<_t;Ut++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(dt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return tt}const Z={};Z[s.TEXTURE_2D]=ae(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Qi),Q(!1),J(cl),rt(s.CULL_FACE),st(Wn);function rt(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Rt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Ft(B,dt){return u[B]!==dt?(s.bindFramebuffer(B,dt),u[B]=dt,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Lt(B,dt){let _t=d,Ct=!1;if(B){_t=f.get(dt),_t===void 0&&(_t=[],f.set(dt,_t));const ct=B.textures;if(_t.length!==ct.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Ut=ct.length;tt<Ut;tt++)_t[tt]=s.COLOR_ATTACHMENT0+tt;_t.length=ct.length,Ct=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(_t)}function ne(B){return g!==B?(s.useProgram(B),g=B,!0):!1}const ye={[vi]:s.FUNC_ADD,[Bh]:s.FUNC_SUBTRACT,[zh]:s.FUNC_REVERSE_SUBTRACT};ye[kh]=s.MIN,ye[Hh]=s.MAX;const U={[Gh]:s.ZERO,[Vh]:s.ONE,[Wh]:s.SRC_COLOR,[Oa]:s.SRC_ALPHA,[Zh]:s.SRC_ALPHA_SATURATE,[$h]:s.DST_COLOR,[qh]:s.DST_ALPHA,[Xh]:s.ONE_MINUS_SRC_COLOR,[Fa]:s.ONE_MINUS_SRC_ALPHA,[Kh]:s.ONE_MINUS_DST_COLOR,[Yh]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[Qh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[t0]:s.ONE_MINUS_CONSTANT_ALPHA};function st(B,dt,_t,Ct,ct,tt,Ut,Kt,be,de){if(B===Wn){v===!0&&(Rt(s.BLEND),v=!1);return}if(v===!1&&(rt(s.BLEND),v=!0),B!==Fh){if(B!==m||de!==x){if((p!==vi||y!==vi)&&(s.blendEquation(s.FUNC_ADD),p=vi,y=vi),de)switch(B){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Be:s.blendFunc(s.ONE,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Be:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,E=null,w=null,R=null,A.set(0,0,0),_=0,m=B,x=de}return}ct=ct||dt,tt=tt||_t,Ut=Ut||Ct,(dt!==p||ct!==y)&&(s.blendEquationSeparate(ye[dt],ye[ct]),p=dt,y=ct),(_t!==M||Ct!==E||tt!==w||Ut!==R)&&(s.blendFuncSeparate(U[_t],U[Ct],U[tt],U[Ut]),M=_t,E=Ct,w=tt,R=Ut),(Kt.equals(A)===!1||be!==_)&&(s.blendColor(Kt.r,Kt.g,Kt.b,be),A.copy(Kt),_=be),m=B,x=!1}function j(B,dt){B.side===Ke?Rt(s.CULL_FACE):rt(s.CULL_FACE);let _t=B.side===We;dt&&(_t=!_t),Q(_t),B.blending===Ki&&B.transparent===!1?st(Wn):st(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Ct=B.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function J(B){B!==Nh?(rt(s.CULL_FACE),B!==P&&(B===cl?s.cullFace(s.BACK):B===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),P=B}function gt(B){B!==I&&(V&&s.lineWidth(B),I=B)}function ot(B,dt,_t){B?(rt(s.POLYGON_OFFSET_FILL),(F!==dt||z!==_t)&&(s.polygonOffset(dt,_t),F=dt,z=_t)):Rt(s.POLYGON_OFFSET_FILL)}function vt(B){B?rt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function $t(B){B===void 0&&(B=s.TEXTURE0+N-1),ht!==B&&(s.activeTexture(B),ht=B)}function Yt(B,dt,_t){_t===void 0&&(ht===null?_t=s.TEXTURE0+N-1:_t=ht);let Ct=yt[_t];Ct===void 0&&(Ct={type:void 0,texture:void 0},yt[_t]=Ct),(Ct.type!==B||Ct.texture!==dt)&&(ht!==_t&&(s.activeTexture(_t),ht=_t),s.bindTexture(B,dt||Z[B]),Ct.type=B,Ct.texture=dt)}function L(){const B=yt[ht];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(B){se.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),se.copy(B))}function Xt(B){fe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),fe.copy(B))}function Ot(B,dt){let _t=c.get(dt);_t===void 0&&(_t=new WeakMap,c.set(dt,_t));let Ct=_t.get(B);Ct===void 0&&(Ct=s.getUniformBlockIndex(dt,B.name),_t.set(B,Ct))}function St(B,dt){const Ct=c.get(dt).get(B);l.get(dt)!==Ct&&(s.uniformBlockBinding(dt,Ct,B.__bindingPointIndex),l.set(dt,Ct))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,yt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,E=null,y=null,w=null,R=null,A=new Gt(0,0,0),_=0,x=!1,b=null,P=null,I=null,F=null,z=null,se.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Rt,bindFramebuffer:Ft,drawBuffers:Lt,useProgram:ne,setBlending:st,setMaterial:j,setFlipSided:Q,setCullFace:J,setLineWidth:gt,setPolygonOffset:ot,setScissorTest:vt,activeTexture:$t,bindTexture:Yt,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:It,texImage3D:lt,updateUBOMapping:Ot,uniformBlockBinding:St,texStorage2D:mt,texStorage3D:Dt,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:$,compressedTexSubImage3D:Nt,scissor:Et,viewport:Xt,reset:Jt}}function wg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return d?new OffscreenCanvas(L,S):Fr("canvas")}function v(L,S,G){let Y=1;const it=Yt(L);if((it.width>G||it.height>G)&&(Y=G/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Y*it.width),Nt=Math.floor(Y*it.height);u===void 0&&(u=g($,Nt));const mt=S?g($,Nt):u;return mt.width=$,mt.height=Nt,mt.getContext("2d").drawImage(L,0,0,$,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+Nt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(L,S,G,Y,it=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=S;if(S===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),S===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),S===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){const Nt=it?Nr:oe.getTransfer(Y);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Nt===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(L,S){let G;return L?S===null||S===Mi||S===Rs?G=s.DEPTH24_STENCIL8:S===Vn?G=s.DEPTH32F_STENCIL8:S===As&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===Rs?G=s.DEPTH_COMPONENT24:S===Vn?G=s.DEPTH_COMPONENT32F:S===As&&(G=s.DEPTH_COMPONENT16),G}function w(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function R(L){const S=L.target;S.removeEventListener("dispose",R),_(S),S.isVideoTexture&&h.delete(S)}function A(L){const S=L.target;S.removeEventListener("dispose",A),b(S)}function _(L){const S=n.get(L);if(S.__webglInit===void 0)return;const G=L.source,Y=f.get(G);if(Y){const it=Y[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&x(L),Object.keys(Y).length===0&&f.delete(G)}n.remove(L)}function x(L){const S=n.get(L);s.deleteTexture(S.__webglTexture);const G=L.source,Y=f.get(G);delete Y[S.__cacheKey],a.memory.textures--}function b(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let it=0;it<S.__webglFramebuffer[Y].length;it++)s.deleteFramebuffer(S.__webglFramebuffer[Y][it]);else s.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[Y]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=L.textures;for(let Y=0,it=G.length;Y<it;Y++){const $=n.get(G[Y]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[Y])}n.remove(L)}let P=0;function I(){P=0}function F(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function z(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function N(L,S){const G=n.get(L);if(L.isVideoTexture&&vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,L,S);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function V(L,S){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Z(G,L,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function K(L,S){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Z(G,L,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function W(L,S){const G=n.get(L);if(L.version>0&&G.__version!==L.version){rt(G,L,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}const ht={[Yn]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[qa]:s.MIRRORED_REPEAT},yt={[yn]:s.NEAREST,[i0]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},Tt={[o0]:s.NEVER,[f0]:s.ALWAYS,[l0]:s.LESS,[$c]:s.LEQUAL,[c0]:s.EQUAL,[d0]:s.GEQUAL,[h0]:s.GREATER,[u0]:s.NOTEQUAL};function Wt(L,S){if(S.type===Vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===Jr||S.magFilter===$s||S.magFilter===bi||S.minFilter===An||S.minFilter===Jr||S.minFilter===$s||S.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ht[S.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ht[S.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ht[S.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,yt[S.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==$s&&S.minFilter!==bi||S.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(L,S){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R));const Y=S.source;let it=f.get(Y);it===void 0&&(it={},f.set(Y,it));const $=z(S);if($!==L.__cacheKey){it[$]===void 0&&(it[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[$].usedTimes++;const Nt=it[L.__cacheKey];Nt!==void 0&&(it[L.__cacheKey].usedTimes--,Nt.usedTimes===0&&x(S)),L.__cacheKey=$,L.__webglTexture=it[$].texture}return G}function fe(L,S,G){return Math.floor(Math.floor(L/G)/S)}function ae(L,S,G,Y){const $=L.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,G,Y,S.data);else{$.sort((lt,Et)=>lt.start-Et.start);let Nt=0;for(let lt=1;lt<$.length;lt++){const Et=$[Nt],Xt=$[lt],Ot=Et.start+Et.count,St=fe(Xt.start,S.width,4),Jt=fe(Et.start,S.width,4);Xt.start<=Ot+1&&St===Jt&&fe(Xt.start+Xt.count-1,S.width,4)===St?Et.count=Math.max(Et.count,Xt.start+Xt.count-Et.start):(++Nt,$[Nt]=Xt)}$.length=Nt+1;const mt=s.getParameter(s.UNPACK_ROW_LENGTH),Dt=s.getParameter(s.UNPACK_SKIP_PIXELS),It=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let lt=0,Et=$.length;lt<Et;lt++){const Xt=$[lt],Ot=Math.floor(Xt.start/4),St=Math.ceil(Xt.count/4),Jt=Ot%S.width,B=Math.floor(Ot/S.width),dt=St,_t=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),e.texSubImage2D(s.TEXTURE_2D,0,Jt,B,dt,_t,G,Y,S.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Dt),s.pixelStorei(s.UNPACK_SKIP_ROWS,It)}}function Z(L,S,G){let Y=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=s.TEXTURE_3D);const it=se(L,S),$=S.source;e.bindTexture(Y,L.__webglTexture,s.TEXTURE0+G);const Nt=n.get($);if($.version!==Nt.__version||it===!0){e.activeTexture(s.TEXTURE0+G);const mt=oe.getPrimaries(oe.workingColorSpace),Dt=S.colorSpace===si?null:oe.getPrimaries(S.colorSpace),It=S.colorSpace===si||mt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=v(S.image,!1,i.maxTextureSize);lt=$t(S,lt);const Et=r.convert(S.format,S.colorSpace),Xt=r.convert(S.type);let Ot=E(S.internalFormat,Et,Xt,S.colorSpace,S.isVideoTexture);Wt(Y,S);let St;const Jt=S.mipmaps,B=S.isVideoTexture!==!0,dt=Nt.__version===void 0||it===!0,_t=$.dataReady,Ct=w(S,lt);if(S.isDepthTexture)Ot=y(S.format===Ps,S.type),dt&&(B?e.texStorage2D(s.TEXTURE_2D,1,Ot,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Et,Xt,null));else if(S.isDataTexture)if(Jt.length>0){B&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,Jt[0].width,Jt[0].height);for(let ct=0,tt=Jt.length;ct<tt;ct++)St=Jt[ct],B?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,St.width,St.height,Et,Xt,St.data):e.texImage2D(s.TEXTURE_2D,ct,Ot,St.width,St.height,0,Et,Xt,St.data);S.generateMipmaps=!1}else B?(dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,lt.width,lt.height),_t&&ae(S,lt,Et,Xt)):e.texImage2D(s.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Et,Xt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Ot,Jt[0].width,Jt[0].height,lt.depth);for(let ct=0,tt=Jt.length;ct<tt;ct++)if(St=Jt[ct],S.format!==_n)if(Et!==null)if(B){if(_t)if(S.layerUpdates.size>0){const Ut=Zl(St.width,St.height,S.format,S.type);for(const Kt of S.layerUpdates){const be=St.data.subarray(Kt*Ut/St.data.BYTES_PER_ELEMENT,(Kt+1)*Ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Kt,St.width,St.height,1,Et,be)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,lt.depth,Et,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,Ot,St.width,St.height,lt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,lt.depth,Et,Xt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,Ot,St.width,St.height,lt.depth,0,Et,Xt,St.data)}else{B&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,Jt[0].width,Jt[0].height);for(let ct=0,tt=Jt.length;ct<tt;ct++)St=Jt[ct],S.format!==_n?Et!==null?B?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,St.width,St.height,Et,St.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,St.width,St.height,Et,Xt,St.data):e.texImage2D(s.TEXTURE_2D,ct,Ot,St.width,St.height,0,Et,Xt,St.data)}else if(S.isDataArrayTexture)if(B){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Ot,lt.width,lt.height,lt.depth),_t)if(S.layerUpdates.size>0){const ct=Zl(lt.width,lt.height,S.format,S.type);for(const tt of S.layerUpdates){const Ut=lt.data.subarray(tt*ct/lt.data.BYTES_PER_ELEMENT,(tt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,Et,Xt,Ut)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,Xt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,Et,Xt,lt.data);else if(S.isData3DTexture)B?(dt&&e.texStorage3D(s.TEXTURE_3D,Ct,Ot,lt.width,lt.height,lt.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,Xt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,Et,Xt,lt.data);else if(S.isFramebufferTexture){if(dt)if(B)e.texStorage2D(s.TEXTURE_2D,Ct,Ot,lt.width,lt.height);else{let ct=lt.width,tt=lt.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Ot,ct,tt,0,Et,Xt,null),ct>>=1,tt>>=1}}else if(Jt.length>0){if(B&&dt){const ct=Yt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ct.width,ct.height)}for(let ct=0,tt=Jt.length;ct<tt;ct++)St=Jt[ct],B?_t&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Et,Xt,St):e.texImage2D(s.TEXTURE_2D,ct,Ot,Et,Xt,St);S.generateMipmaps=!1}else if(B){if(dt){const ct=Yt(lt);e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ct.width,ct.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Xt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Ot,Et,Xt,lt);m(S)&&p(Y),Nt.__version=$.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function rt(L,S,G){if(S.image.length!==6)return;const Y=se(L,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const $=n.get(it);if(it.version!==$.__version||Y===!0){e.activeTexture(s.TEXTURE0+G);const Nt=oe.getPrimaries(oe.workingColorSpace),mt=S.colorSpace===si?null:oe.getPrimaries(S.colorSpace),Dt=S.colorSpace===si||Nt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const It=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!It&&!lt?Et[tt]=v(S.image[tt],!0,i.maxCubemapSize):Et[tt]=lt?S.image[tt].image:S.image[tt],Et[tt]=$t(S,Et[tt]);const Xt=Et[0],Ot=r.convert(S.format,S.colorSpace),St=r.convert(S.type),Jt=E(S.internalFormat,Ot,St,S.colorSpace),B=S.isVideoTexture!==!0,dt=$.__version===void 0||Y===!0,_t=it.dataReady;let Ct=w(S,Xt);Wt(s.TEXTURE_CUBE_MAP,S);let ct;if(It){B&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Jt,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){ct=Et[tt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){const Kt=ct[Ut];S.format!==_n?Ot!==null?B?_t&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Kt.width,Kt.height,Ot,Kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Jt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Kt.width,Kt.height,Ot,St,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Jt,Kt.width,Kt.height,0,Ot,St,Kt.data)}}}else{if(ct=S.mipmaps,B&&dt){ct.length>0&&Ct++;const tt=Yt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){B?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Ot,St,Et[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,Et[tt].width,Et[tt].height,0,Ot,St,Et[tt].data);for(let Ut=0;Ut<ct.length;Ut++){const be=ct[Ut].image[tt].image;B?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,be.width,be.height,Ot,St,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Jt,be.width,be.height,0,Ot,St,be.data)}}else{B?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,St,Et[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,Ot,St,Et[tt]);for(let Ut=0;Ut<ct.length;Ut++){const Kt=ct[Ut];B?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Ot,St,Kt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Jt,Ot,St,Kt.image[tt])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=it.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Rt(L,S,G,Y,it,$){const Nt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),Dt=E(G.internalFormat,Nt,mt,G.colorSpace),It=n.get(S),lt=n.get(G);if(lt.__renderTarget=S,!It.__hasExternalTextures){const Et=Math.max(1,S.width>>$),Xt=Math.max(1,S.height>>$);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,$,Dt,Et,Xt,S.depth,0,Nt,mt,null):e.texImage2D(it,$,Dt,Et,Xt,0,Nt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ot(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,it,lt.__webglTexture,0,gt(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,it,lt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(L,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),S.depthBuffer){const Y=S.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,$=y(S.stencilBuffer,it),Nt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=gt(S);ot(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,$,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,L)}else{const Y=S.textures;for(let it=0;it<Y.length;it++){const $=Y[it],Nt=r.convert($.format,$.colorSpace),mt=r.convert($.type),Dt=E($.internalFormat,Nt,mt,$.colorSpace),It=gt(S);G&&ot(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,Dt,S.width,S.height):ot(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,Dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const it=Y.__webglTexture,$=gt(S);if(S.depthTexture.format===Cs)ot(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(S.depthTexture.format===Ps)ot(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ne(L){const S=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const Y=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=Y}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=L.texture.mipmaps;Y&&Y.length>0?Lt(S.__webglFramebuffer[0],L):Lt(S.__webglFramebuffer,L)}else if(G){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ft(S.__webglDepthbuffer[Y],L,!1);else{const it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,$)}}else{const Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Ft(S.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(L,S,G){const Y=n.get(L);S!==void 0&&Rt(Y.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ne(L)}function U(L){const S=L.texture,G=n.get(L),Y=n.get(S);L.addEventListener("dispose",A);const it=L.textures,$=L.isWebGLCubeRenderTarget===!0,Nt=it.length>1;if(Nt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=S.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)G.__webglFramebuffer[mt][Dt]=s.createFramebuffer()}else G.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)G.__webglFramebuffer[mt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let mt=0,Dt=it.length;mt<Dt;mt++){const It=n.get(it[mt]);It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&ot(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Dt=it[mt];G.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const It=r.convert(Dt.format,Dt.colorSpace),lt=r.convert(Dt.type),Et=E(Dt.internalFormat,It,lt,Dt.colorSpace,L.isXRRenderTarget===!0),Xt=gt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Et,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)Rt(G.__webglFramebuffer[mt][Dt],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Dt);else Rt(G.__webglFramebuffer[mt],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,Dt=it.length;mt<Dt;mt++){const It=it[mt],lt=n.get(It);let Et=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,lt.__webglTexture),Wt(Et,It),Rt(G.__webglFramebuffer,L,It,s.COLOR_ATTACHMENT0+mt,Et,0),m(It)&&p(Et)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),Wt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)Rt(G.__webglFramebuffer[Dt],L,S,s.COLOR_ATTACHMENT0,mt,Dt);else Rt(G.__webglFramebuffer,L,S,s.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}L.depthBuffer&&ne(L)}function st(L){const S=L.textures;for(let G=0,Y=S.length;G<Y;G++){const it=S[G];if(m(it)){const $=M(L),Nt=n.get(it).__webglTexture;e.bindTexture($,Nt),p($),e.unbindTexture()}}}const j=[],Q=[];function J(L){if(L.samples>0){if(ot(L)===!1){const S=L.textures,G=L.width,Y=L.height;let it=s.COLOR_BUFFER_BIT;const $=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(L),mt=S.length>1;if(mt)for(let It=0;It<S.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Dt=L.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<S.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const lt=n.get(S[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,G,Y,0,0,G,Y,it,s.NEAREST),l===!0&&(j.length=0,Q.length=0,j.push(s.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(j.push($),Q.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let It=0;It<S.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const lt=n.get(S[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function gt(L){return Math.min(i.maxSamples,L.samples)}function ot(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(L){const S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function $t(L,S){const G=L.colorSpace,Y=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==es&&G!==si&&(oe.getTransfer(G)===pe?(Y!==_n||it!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=ye,this.setupRenderTarget=U,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ot}function Tg(s,t){function e(n,i=si){let r;const a=oe.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===No)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return s.BYTE;if(n===kc)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===Uo)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===Vc)return s.ALPHA;if(n===Wc)return s.RGB;if(n===_n)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===Xc)return s.RED;if(n===Fo)return s.RED_INTEGER;if(n===qc)return s.RG;if(n===Bo)return s.RG_INTEGER;if(n===zo)return s.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===$a||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Qa)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===go||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===_o||n===yo||n===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ch(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends os{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Cg,p={},M=e.getContextAttributes();let E=null,y=null;const w=[],R=[],A=new at;let _=null;const x=new $e;x.viewport=new ve;const b=new $e;b.viewport=new ve;const P=[x,b],I=new Yu;let F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=w[Z];return rt===void 0&&(rt=new xa,w[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=w[Z];return rt===void 0&&(rt=new xa,w[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=w[Z];return rt===void 0&&(rt=new xa,w[Z]=rt),rt.getHandSpace()};function N(Z){const rt=R.indexOf(Z.inputSource);if(rt===-1)return;const Rt=w[rt];Rt!==void 0&&(Rt.update(Z.inputSource,Z.frame,c||a),Rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<w.length;Z++){const rt=R[Z];rt!==null&&(R[Z]=null,w[Z].disconnect(rt))}F=null,z=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(E),d=null,f=null,u=null,i=null,y=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",V),i.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,Lt=null;M.depth&&(Lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Ps:Cs,Ft=M.stencil?Rs:Mi);const ne={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ne),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:_n,type:Dn,depthTexture:new lh(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let rt=0;rt<Z.removed.length;rt++){const Rt=Z.removed[rt],Ft=R.indexOf(Rt);Ft>=0&&(R[Ft]=null,w[Ft].disconnect(Rt))}for(let rt=0;rt<Z.added.length;rt++){const Rt=Z.added[rt];let Ft=R.indexOf(Rt);if(Ft===-1){for(let ne=0;ne<w.length;ne++)if(ne>=R.length){R.push(Rt),Ft=ne;break}else if(R[ne]===null){R[ne]=Rt,Ft=ne;break}if(Ft===-1)break}const Lt=w[Ft];Lt&&Lt.connect(Rt)}}const W=new D,ht=new D;function yt(Z,rt,Rt){W.setFromMatrixPosition(rt.matrixWorld),ht.setFromMatrixPosition(Rt.matrixWorld);const Ft=W.distanceTo(ht),Lt=rt.projectionMatrix.elements,ne=Rt.projectionMatrix.elements,ye=Lt[14]/(Lt[10]-1),U=Lt[14]/(Lt[10]+1),st=(Lt[9]+1)/Lt[5],j=(Lt[9]-1)/Lt[5],Q=(Lt[8]-1)/Lt[0],J=(ne[8]+1)/ne[0],gt=ye*Q,ot=ye*J,vt=Ft/(-Q+J),$t=vt*-Q;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX($t),Z.translateZ(vt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Yt=ye+vt,L=U+vt,S=gt-$t,G=ot+(Ft-$t),Y=st*U/L*Yt,it=j*U/L*Yt;Z.projectionMatrix.makePerspective(S,G,Y,it,Yt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Tt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let rt=Z.near,Rt=Z.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),I.near=b.near=x.near=rt,I.far=b.far=x.far=Rt,(F!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,z=I.far),I.layers.mask=Z.layers.mask|6,x.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const Ft=Z.parent,Lt=I.cameras;Tt(I,Ft);for(let ne=0;ne<Lt.length;ne++)Tt(Lt[ne],Ft);Lt.length===2?yt(I,x,b):I.projectionMatrix.copy(x.projectionMatrix),Wt(Z,I,Ft)};function Wt(Z,rt,Rt){Rt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(Rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ns*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return p[Z]};let se=null;function fe(Z,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;Rt.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let U=0;U<Rt.length;U++){const st=Rt[U];let j=null;if(d!==null)j=d.getViewport(st);else{const J=u.getViewSubImage(f,st);j=J.viewport,U===0&&(t.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(y))}let Q=P[U];Q===void 0&&(Q=new $e,Q.layers.enable(U),Q.viewport=new ve,P[U]=Q),Q.matrix.fromArray(st.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(st.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(j.x,j.y,j.width,j.height),U===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(Q)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const U=u.getDepthInformation(Rt[0]);U&&U.isValid&&U.texture&&m.init(U,i.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Rt.length;U++){const st=Rt[U].camera;if(st){let j=p[st];j||(j=new ch,p[st]=j);const Q=u.getCameraImage(st);j.sourceTexture=Q}}}}for(let Rt=0;Rt<w.length;Rt++){const Ft=R[Rt],Lt=w[Rt];Ft!==null&&Lt!==void 0&&Lt.update(Ft,rt,c||a)}se&&se(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const ae=new yh;ae.setAnimationLoop(fe),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}}const pi=new In,Lg=new _e;function Dg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),E=M.envMap,y=M.envMapRotation;E&&(m.envMap.value=E,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(pi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ig(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){const y=E.program;n.uniformBlockBinding(M,y)}function c(M,E){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",m));const w=E.program;n.updateUBOMapping(M,w);const R=t.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function h(M){const E=u();M.__bindingPointIndex=E;const y=s.createBuffer(),w=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const E=i[M.id],y=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let R=0,A=y.length;R<A;R++){const _=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,b=_.length;x<b;x++){const P=_[x];if(d(P,R,x,w)===!0){const I=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let N=0;N<F.length;N++){const V=F[N],K=v(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,I+z,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,E,y,w){const R=M.value,A=E+"_"+y;if(w[A]===void 0)return typeof R=="number"||typeof R=="boolean"?w[A]=R:w[A]=R.clone(),!0;{const _=w[A];if(typeof R=="number"||typeof R=="boolean"){if(_!==R)return w[A]=R,!0}else if(_.equals(R)===!1)return _.copy(R),!0}return!1}function g(M){const E=M.uniforms;let y=0;const w=16;for(let A=0,_=E.length;A<_;A++){const x=Array.isArray(E[A])?E[A]:[E[A]];for(let b=0,P=x.length;b<P;b++){const I=x[b],F=Array.isArray(I.value)?I.value:[I.value];for(let z=0,N=F.length;z<N;z++){const V=F[z],K=v(V),W=y%w,ht=W%K.boundary,yt=W+ht;y+=ht,yt!==0&&w-yt<K.storage&&(y+=w-yt),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=K.storage}}}const R=y%w;return R>0&&(y+=w-R),M.__size=y,M.__cache={},this}function v(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class wh{constructor(t={}){const{canvas:e=P0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=Ee;let R=0,A=0,_=null,x=-1,b=null;const P=new ve,I=new ve;let F=null;const z=new Gt(0);let N=0,V=e.width,K=e.height,W=1,ht=null,yt=null;const Tt=new ve(0,0,V,K),Wt=new ve(0,0,V,K);let se=!1;const fe=new Wo;let ae=!1,Z=!1;const rt=new _e,Rt=new D,Ft=new ve,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function ye(){return _===null?W:1}let U=n;function st(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lo}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ct,!1),U===null){const k="webgl2";if(U=st(k,T),U===null)throw st(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,Q,J,gt,ot,vt,$t,Yt,L,S,G,Y,it,$,Nt,mt,Dt,It,lt,Et,Xt,Ot,St,Jt;function B(){j=new Wp(U),j.init(),Ot=new Tg(U,j),Q=new Fp(U,j,t,Ot),J=new Eg(U,j),Q.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),gt=new Yp(U),ot=new ug,vt=new wg(U,j,J,ot,Q,Ot,gt),$t=new zp(y),Yt=new Vp(y),L=new Qu(U),St=new Np(U,L),S=new Xp(U,L,gt,St),G=new Kp(U,S,L,gt),lt=new $p(U,Q,vt),mt=new Bp(ot),Y=new hg(y,$t,Yt,j,Q,St,mt),it=new Dg(y,ot),$=new fg,Nt=new _g(j),It=new Up(y,$t,Yt,J,G,d,l),Dt=new Sg(y,G,Q),Jt=new Ig(U,gt,Q,J),Et=new Op(U,j,gt),Xt=new qp(U,j,gt),gt.programs=Y.programs,y.capabilities=Q,y.extensions=j,y.properties=ot,y.renderLists=$,y.shadowMap=Dt,y.state=J,y.info=gt}B();const dt=new Pg(y,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(V,K,!1))},this.getSize=function(T){return T.set(V,K)},this.setSize=function(T,k,X=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,K=k,e.width=Math.floor(T*W),e.height=Math.floor(k*W),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*W,K*W).floor()},this.setDrawingBufferSize=function(T,k,X){V=T,K=k,W=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,k,X,q){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,k,X,q),J.viewport(P.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Wt)},this.setScissor=function(T,k,X,q){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,k,X,q),J.scissor(I.copy(Wt).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){J.setScissorTest(se=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){yt=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let q=0;if(T){let H=!1;if(_!==null){const ut=_.texture.format;H=ut===zo||ut===Bo||ut===Fo}if(H){const ut=_.texture.type,Mt=ut===Dn||ut===Mi||ut===As||ut===Rs||ut===No||ut===Oo,Pt=It.getClearColor(),At=It.getClearAlpha(),Vt=Pt.r,qt=Pt.g,Bt=Pt.b;Mt?(g[0]=Vt,g[1]=qt,g[2]=Bt,g[3]=At,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Vt,v[1]=qt,v[2]=Bt,v[3]=At,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),It.dispose(),$.dispose(),Nt.dispose(),ot.dispose(),$t.dispose(),Yt.dispose(),G.dispose(),St.dispose(),Jt.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Mn),dt.removeEventListener("sessionend",il),oi.stop()};function _t(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=gt.autoReset,k=Dt.enabled,X=Dt.autoUpdate,q=Dt.needsUpdate,H=Dt.type;B(),gt.autoReset=T,Dt.enabled=k,Dt.autoUpdate=X,Dt.needsUpdate=q,Dt.type=H}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){const k=T.target;k.removeEventListener("dispose",tt),Ut(k)}function Ut(T){Kt(T),ot.remove(T)}function Kt(T){const k=ot.get(T).programs;k!==void 0&&(k.forEach(function(X){Y.releaseProgram(X)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,q,H,ut){k===null&&(k=Lt);const Mt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=Ch(T,k,X,q,H);J.setMaterial(q,Mt);let At=X.index,Vt=1;if(q.wireframe===!0){if(At=S.getWireframeAttribute(X),At===void 0)return;Vt=2}const qt=X.drawRange,Bt=X.attributes.position;let ie=qt.start*Vt,ge=(qt.start+qt.count)*Vt;ut!==null&&(ie=Math.max(ie,ut.start*Vt),ge=Math.min(ge,(ut.start+ut.count)*Vt)),At!==null?(ie=Math.max(ie,0),ge=Math.min(ge,At.count)):Bt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,Bt.count));const Ce=ge-ie;if(Ce<0||Ce===1/0)return;St.setup(H,q,Pt,X,At);let Se,xe=Et;if(At!==null&&(Se=L.get(At),xe=Xt,xe.setIndex(Se)),H.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*ye()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(H.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),J.setLineWidth(zt*ye()),H.isLineSegments?xe.setMode(U.LINES):H.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else H.isPoints?xe.setMode(U.POINTS):H.isSprite&&xe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const zt=H._multiDrawStarts,we=H._multiDrawCounts,he=H._multiDrawCount,sn=At?L.get(At).bytesPerElement:1,Ri=ot.get(q).currentProgram.getUniforms();for(let rn=0;rn<he;rn++)Ri.setValue(U,"_gl_DrawID",rn),xe.render(zt[rn]/sn,we[rn])}else if(H.isInstancedMesh)xe.renderInstances(ie,Ce,H.count);else if(X.isInstancedBufferGeometry){const zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,zt);xe.renderInstances(ie,Ce,we)}else xe.render(ie,Ce)};function be(T,k,X){T.transparent===!0&&T.side===Ke&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Ys(T,k,X),T.side=ai,T.needsUpdate=!0,Ys(T,k,X),T.side=Ke):Ys(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),p=Nt.get(X),p.init(k),E.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const q=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ut=H.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const Pt=ut[Mt];be(Pt,X,H),q.add(Pt)}else be(ut,X,H),q.add(ut)}),p=E.pop(),q},this.compileAsync=function(T,k,X=null){const q=this.compile(T,k,X);return new Promise(H=>{function ut(){if(q.forEach(function(Mt){ot.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){H(T);return}setTimeout(ut,10)}j.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let de=null;function Nn(T){de&&de(T)}function Mn(){oi.stop()}function il(){oi.start()}const oi=new yh;oi.setAnimationLoop(Nn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(T){de=T,dt.setAnimationLoop(T),T===null?oi.stop():oi.start()},dt.addEventListener("sessionstart",Mn),dt.addEventListener("sessionend",il),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(k),k=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,_),p=Nt.get(T,E.length),p.init(k),E.push(p),rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),fe.setFromProjectionMatrix(rt,Rn,k.reversedDepth),Z=this.localClippingEnabled,ae=mt.init(this.clippingPlanes,Z),m=$.get(T,M.length),m.init(),M.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&Kr(ut,k,-1/0,y.sortObjects)}Kr(T,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ht,yt),ne=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ne&&It.addToRenderList(m,T),this.info.render.frame++,ae===!0&&mt.beginShadows();const X=p.state.shadowsArray;Dt.render(X,T,k),ae===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ut=k.cameras;if(H.length>0)for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const At=ut[Mt];rl(q,H,T,At)}ne&&It.render(T);for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const At=ut[Mt];sl(m,T,At,At.viewport)}}else H.length>0&&rl(q,H,T,k),ne&&It.render(T),sl(m,T,k);_!==null&&A===0&&(vt.updateMultisampleRenderTarget(_),vt.updateRenderTargetMipmap(_)),T.isScene===!0&&T.onAfterRender(y,T,k),St.resetDefaultState(),x=-1,b=null,E.pop(),E.length>0?(p=E[E.length-1],ae===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Kr(T,k,X,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||fe.intersectsSprite(T)){q&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);const Mt=G.update(T),Pt=T.material;Pt.visible&&m.push(T,Mt,Pt,X,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||fe.intersectsObject(T))){const Mt=G.update(T),Pt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(Pt)){const At=Mt.groups;for(let Vt=0,qt=At.length;Vt<qt;Vt++){const Bt=At[Vt],ie=Pt[Bt.materialIndex];ie&&ie.visible&&m.push(T,Mt,ie,X,Ft.z,Bt)}}else Pt.visible&&m.push(T,Mt,Pt,X,Ft.z,null)}}const ut=T.children;for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++)Kr(ut[Mt],k,X,q)}function sl(T,k,X,q){const H=T.opaque,ut=T.transmissive,Mt=T.transparent;p.setupLightsView(X),ae===!0&&mt.setGlobalState(y.clippingPlanes,X),q&&J.viewport(P.copy(q)),H.length>0&&qs(H,k,X),ut.length>0&&qs(ut,k,X),Mt.length>0&&qs(Mt,k,X),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function rl(T,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new bn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Xn:Dn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ut=p.state.transmissionRenderTarget[q.id],Mt=q.viewport||P;ut.setSize(Mt.z*y.transmissionResolutionScale,Mt.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),At=y.getActiveCubeFace(),Vt=y.getActiveMipmapLevel();y.setRenderTarget(ut),y.getClearColor(z),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ne&&It.render(X);const qt=y.toneMapping;y.toneMapping=ri;const Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ae===!0&&mt.setGlobalState(y.clippingPlanes,q),qs(T,X,q),vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut),j.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ge=0,Ce=k.length;ge<Ce;ge++){const Se=k[ge],xe=Se.object,zt=Se.geometry,we=Se.material,he=Se.group;if(we.side===Ke&&xe.layers.test(q.layers)){const sn=we.side;we.side=We,we.needsUpdate=!0,al(xe,X,q,zt,we,he),we.side=sn,we.needsUpdate=!0,ie=!0}}ie===!0&&(vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut))}y.setRenderTarget(Pt,At,Vt),y.setClearColor(z,N),Bt!==void 0&&(q.viewport=Bt),y.toneMapping=qt}function qs(T,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ut=T.length;H<ut;H++){const Mt=T[H],Pt=Mt.object,At=Mt.geometry,Vt=Mt.group;let qt=Mt.material;qt.allowOverride===!0&&q!==null&&(qt=q),Pt.layers.test(X.layers)&&al(Pt,k,X,At,qt,Vt)}}function al(T,k,X,q,H,ut){T.onBeforeRender(y,k,X,q,H,ut),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,k,X,q,T,ut),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=We,H.needsUpdate=!0,y.renderBufferDirect(X,k,q,H,T,ut),H.side=ai,H.needsUpdate=!0,y.renderBufferDirect(X,k,q,H,T,ut),H.side=Ke):y.renderBufferDirect(X,k,q,H,T,ut),T.onAfterRender(y,k,X,q,H,ut)}function Ys(T,k,X){k.isScene!==!0&&(k=Lt);const q=ot.get(T),H=p.state.lights,ut=p.state.shadowsArray,Mt=H.state.version,Pt=Y.getParameters(T,H.state,ut,k,X),At=Y.getProgramCacheKey(Pt);let Vt=q.programs;q.environment=T.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(T.isMeshStandardMaterial?Yt:$t).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",tt),Vt=new Map,q.programs=Vt);let qt=Vt.get(At);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===Mt)return ll(T,Pt),qt}else Pt.uniforms=Y.getUniforms(T),T.onBeforeCompile(Pt,y),qt=Y.acquireProgram(Pt,At),Vt.set(At,qt),q.uniforms=Pt.uniforms;const Bt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=mt.uniform),ll(T,Pt),q.needsLights=Lh(T),q.lightsStateVersion=Mt,q.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function ol(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ll(T,k){const X=ot.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ch(T,k,X,q,H){k.isScene!==!0&&(k=Lt),vt.resetTextureUnits();const ut=k.fog,Mt=q.isMeshStandardMaterial?k.environment:null,Pt=_===null?y.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:es,At=(q.isMeshStandardMaterial?Yt:$t).get(q.envMap||Mt),Vt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color;let Ce=ri;q.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Se!==void 0?Se.length:0,zt=ot.get(q),we=p.state.lights;if(ae===!0&&(Z===!0||T!==b)){const Xe=T===b&&q.id===x;mt.setState(q,T,Xe)}let he=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==we.state.version||zt.outputColorSpace!==Pt||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==At||q.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==mt.numPlanes||zt.numIntersection!==mt.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==qt||zt.morphTargets!==Bt||zt.morphNormals!==ie||zt.morphColors!==ge||zt.toneMapping!==Ce||zt.morphTargetsCount!==xe)&&(he=!0):(he=!0,zt.__version=q.version);let sn=zt.currentProgram;he===!0&&(sn=Ys(q,k,H));let Ri=!1,rn=!1,hs=!1;const Te=sn.getUniforms(),ln=zt.uniforms;if(J.useProgram(sn.program)&&(Ri=!0,rn=!0,hs=!0),q.id!==x&&(x=q.id,rn=!0),Ri||b!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",T.projectionMatrix),Te.setValue(U,"viewMatrix",T.matrixWorldInverse);const tn=Te.map.cameraPosition;tn!==void 0&&tn.setValue(U,Rt.setFromMatrixPosition(T.matrixWorld)),Q.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,rn=!0,hs=!0)}if(H.isSkinnedMesh){Te.setOptional(U,H,"bindMatrix"),Te.setOptional(U,H,"bindMatrixInverse");const Xe=H.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Te.setValue(U,"boneTexture",Xe.boneTexture,vt))}H.isBatchedMesh&&(Te.setOptional(U,H,"batchingTexture"),Te.setValue(U,"batchingTexture",H._matricesTexture,vt),Te.setOptional(U,H,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",H._indirectTexture,vt),Te.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",H._colorsTexture,vt));const cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&lt.update(H,X,sn),(rn||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,Te.setValue(U,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ln.envMap.value=At,ln.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),rn&&(Te.setValue(U,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Ph(ln,hs),ut&&q.fog===!0&&it.refreshFogUniforms(ln,ut),it.refreshMaterialUniforms(ln,q,W,K,p.state.transmissionRenderTarget[T.id]),Dr.upload(U,ol(zt),ln,vt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Dr.upload(U,ol(zt),ln,vt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(U,"center",H.center),Te.setValue(U,"modelViewMatrix",H.modelViewMatrix),Te.setValue(U,"normalMatrix",H.normalMatrix),Te.setValue(U,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Xe=q.uniformsGroups;for(let tn=0,Zr=Xe.length;tn<Zr;tn++){const li=Xe[tn];Jt.update(li,sn),Jt.bind(li,sn)}}return sn}function Ph(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Lh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(T,k,X){const q=ot.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ot.get(T.texture).__webglTexture=k,ot.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const X=ot.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Dh=U.createFramebuffer();this.setRenderTarget=function(T,k=0,X=0){_=T,R=k,A=X;let q=!0,H=null,ut=!1,Mt=!1;if(T){const At=ot.get(T);if(At.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)vt.setupRenderTarget(T);else if(At.__hasExternalTextures)vt.rebindTextures(T,ot.get(T.texture).__webglTexture,ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Bt=T.depthTexture;if(At.__boundDepthTexture!==Bt){if(Bt!==null&&ot.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const qt=ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?H=qt[k][X]:H=qt[k],ut=!0):T.samples>0&&vt.useMultisampledRTT(T)===!1?H=ot.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[X]:H=qt,P.copy(T.viewport),I.copy(T.scissor),F=T.scissorTest}else P.copy(Tt).multiplyScalar(W).floor(),I.copy(Wt).multiplyScalar(W).floor(),F=se;if(X!==0&&(H=Dh),J.bindFramebuffer(U.FRAMEBUFFER,H)&&q&&J.drawBuffers(T,H),J.viewport(P),J.scissor(I),J.setScissorTest(F),ut){const At=ot.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,X)}else if(Mt){const At=k;for(let Vt=0;Vt<T.textures.length;Vt++){const qt=ot.get(T.textures[Vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Vt,qt.__webglTexture,X,At)}}else if(T!==null&&X!==0){const At=ot.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,X)}x=-1},this.readRenderTargetPixels=function(T,k,X,q,H,ut,Mt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){J.bindFramebuffer(U.FRAMEBUFFER,At);try{const Vt=T.textures[Pt],qt=Vt.format,Bt=Vt.type;if(!Q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&X>=0&&X<=T.height-H&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt),U.readPixels(k,X,q,H,Ot.convert(qt),Ot.convert(Bt),ut))}finally{const Vt=_!==null?ot.get(_).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,q,H,ut,Mt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At)if(k>=0&&k<=T.width-q&&X>=0&&X<=T.height-H){J.bindFramebuffer(U.FRAMEBUFFER,At);const Vt=T.textures[Pt],qt=Vt.format,Bt=Vt.type;if(!Q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt),U.readPixels(k,X,q,H,Ot.convert(qt),Ot.convert(Bt),0);const ge=_!==null?ot.get(_).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,ge);const Ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await L0(U,Ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(ie),U.deleteSync(Ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,X=0){const q=Math.pow(2,-X),H=Math.floor(T.image.width*q),ut=Math.floor(T.image.height*q),Mt=k!==null?k.x:0,Pt=k!==null?k.y:0;vt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Mt,Pt,H,ut),J.unbindTexture()};const Ih=U.createFramebuffer(),Uh=U.createFramebuffer();this.copyTextureToTexture=function(T,k,X=null,q=null,H=0,ut=null){ut===null&&(H!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=H,H=0):ut=0);let Mt,Pt,At,Vt,qt,Bt,ie,ge,Ce;const Se=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(X!==null)Mt=X.max.x-X.min.x,Pt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Vt=X.min.x,qt=X.min.y,Bt=X.isBox3?X.min.z:0;else{const cn=Math.pow(2,-H);Mt=Math.floor(Se.width*cn),Pt=Math.floor(Se.height*cn),T.isDataArrayTexture?At=Se.depth:T.isData3DTexture?At=Math.floor(Se.depth*cn):At=1,Vt=0,qt=0,Bt=0}q!==null?(ie=q.x,ge=q.y,Ce=q.z):(ie=0,ge=0,Ce=0);const xe=Ot.convert(k.format),zt=Ot.convert(k.type);let we;k.isData3DTexture?(vt.setTexture3D(k,0),we=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(vt.setTexture2DArray(k,0),we=U.TEXTURE_2D_ARRAY):(vt.setTexture2D(k,0),we=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const he=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),hs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);const Te=T.isDataArrayTexture||T.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const cn=ot.get(T),Xe=ot.get(k),tn=ot.get(cn.__renderTarget),Zr=ot.get(Xe.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let li=0;li<At;li++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(T).__webglTexture,H,Bt+li),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.get(k).__webglTexture,ut,Ce+li)),U.blitFramebuffer(Vt,qt,Mt,Pt,ie,ge,Mt,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ot.has(T)){const cn=ot.get(T),Xe=ot.get(k);J.bindFramebuffer(U.READ_FRAMEBUFFER,Ih),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Uh);for(let tn=0;tn<At;tn++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,H,Bt+tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,H),ln?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,ut,Ce+tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,ut),H!==0?U.blitFramebuffer(Vt,qt,Mt,Pt,ie,ge,Mt,Pt,U.COLOR_BUFFER_BIT,U.NEAREST):ln?U.copyTexSubImage3D(we,ut,ie,ge,Ce+tn,Vt,qt,Mt,Pt):U.copyTexSubImage2D(we,ut,ie,ge,Vt,qt,Mt,Pt);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(we,ut,ie,ge,Ce,Mt,Pt,At,xe,zt,Se.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(we,ut,ie,ge,Ce,Mt,Pt,At,xe,Se.data):U.texSubImage3D(we,ut,ie,ge,Ce,Mt,Pt,At,xe,zt,Se):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,ie,ge,Mt,Pt,xe,zt,Se.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,ie,ge,Se.width,Se.height,xe,Se.data):U.texSubImage2D(U.TEXTURE_2D,ut,ie,ge,Mt,Pt,xe,zt,Se);U.pixelStorei(U.UNPACK_ROW_LENGTH,he),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,hs),ut===0&&k.generateMipmaps&&U.generateMipmap(we),J.unbindTexture()},this.initRenderTarget=function(T){ot.get(T).__webglFramebuffer===void 0&&vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?vt.setTextureCube(T,0):T.isData3DTexture?vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?vt.setTexture2DArray(T,0):vt.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){R=0,A=0,_=null,J.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ug=new tl(-1,1,1,-1,0,1);class Ng extends Le{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const Og=new Ng;class nl{constructor(t){this._mesh=new ft(Og,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ug)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Fg extends cs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ds.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new nl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yc extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Bg extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class zg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fg(Ir),this.copyPass.material.blending=Wn,this.clock=new $u}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yc!==void 0&&(a instanceof yc?n=!0:a instanceof Bg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kg extends cs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const Hg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class as extends cs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new bn(r,a,{type:Xn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new bn(r,a,{type:Xn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Hg;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ds.clone(Ir.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader,blending:Be,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Ve,this._fsQuad=new nl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=as.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=as.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}as.BlurDirectionX=new at(1,0);as.BlurDirectionY=new at(0,1);const wr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Gg extends cs{constructor(){super(),this.uniforms=Ds.clone(wr.uniforms),this.material=new Hu({name:wr.name,uniforms:this.uniforms,vertexShader:wr.vertexShader,fragmentShader:wr.fragmentShader}),this._fsQuad=new nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ys=new D;function un(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;ys.copy(t),ys[n]=0,ys.normalize();const c=.5*a/(a+o),h=1-ys.angleTo(s)/l;return Math.sign(ys[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Gs extends nn{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new D,m=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[M+0]=un(v,c,"z","y",r,n),d[M+1]=1-un(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[M+0]=1-un(v,c,"z","y",r,n),d[M+1]=1-un(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[M+0]=1-un(v,c,"x","z",r,t),d[M+1]=un(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[M+0]=1-un(v,c,"x","z",r,t),d[M+1]=1-un(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[M+0]=1-un(v,c,"x","y",r,t),d[M+1]=1-un(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[M+0]=un(v,c,"x","y",r,t),d[M+1]=1-un(v,c,"y","x",r,e);break}}static fromJSON(t){return new Gs(t.width,t.height,t.depth,t.segments,t.radius)}}function O(s=1,t){return t===void 0?Math.random()*s:s+Math.random()*(t-s)}function Th(s,t){return Math.floor(O(s,t+1))}function Vs(s){return s[Math.floor(Math.random()*s.length)]}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function Vg(s,t,e){return s+(t-s)*e}function Hn(s,t,e,n){return Vg(s,t,1-Math.exp(-e*n))}function Zn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function wi(s,t,e,n,i,r=.5,a=2){for(let o=0;o<n;o++){s.fillStyle=Vs(i);const l=O(r,a);s.beginPath(),s.arc(O(t),O(e),l,0,Math.PI*2),s.fill()}}function Ah(s,t,e,n,i,r=90,a=1){s.lineCap="round";for(let o=0;o<n;o++){s.strokeStyle=Vs(i),s.lineWidth=O(.4,a);const l=O(t),c=O(e),h=O(6,r),u=O(-.35,.35)+(Math.random()<.2?Math.PI/2:0);s.beginPath(),s.moveTo(l,c),s.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),s.stroke()}}function Ws(s,t,e,n="rgba(8,8,7,0.55)",i=1){const r=s.createLinearGradient(0,e,0,0);r.addColorStop(0,n),r.addColorStop(.45,"rgba(0,0,0,0)"),r.addColorStop(1,n),s.save(),s.globalAlpha=.65*i,s.fillStyle=r,s.fillRect(0,0,t,e),s.restore()}function $n(s=128,t=2.2){const[e,n]=Zn(s),i=n.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(255,255,255,0.9)"),i.addColorStop(.45,"rgba(255,255,255,0.28)"),i.addColorStop(.75,"rgba(255,255,255,0.06)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,s,s);const r=new Sn(e);return r.colorSpace=Ee,r}function Wg(s=26,t=84){const[n,i]=Zn(1024),r=f=>(f/t+.5)*1024,a=f=>(f/t+.5)*1024;i.fillStyle="#17191a",i.fillRect(0,0,1024,1024);for(let f=0;f<150;f++){const d=O(1024),g=O(1024),v=O(30,190),m=i.createRadialGradient(d,g,0,d,g,v),p=Vs(["rgba(50,54,55,0.22)","rgba(8,9,10,0.28)","rgba(55,46,36,0.16)","rgba(28,36,33,0.2)"]);m.addColorStop(0,p),m.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=m,i.fillRect(d-v,g-v,v*2,v*2)}wi(i,1024,1024,9e3,["rgba(255,255,255,0.06)","rgba(0,0,0,0.22)","rgba(150,148,140,0.08)","rgba(70,62,52,0.14)"],.4,2.1);for(let f=0;f<20;f++){i.strokeStyle=`rgba(5,5,5,${O(.1,.28)})`,i.lineWidth=O(8,24),i.beginPath();const d=O(1024),g=O(-100,1024*.6);i.moveTo(g,d),i.bezierCurveTo(g+180,d+O(-90,90),g+360,d+O(-90,90),g+600,d+O(-130,130)),i.stroke()}for(let f=0;f<30;f++){let d=O(1024),g=O(1024),v=O(Math.PI*2);i.strokeStyle="rgba(3,4,4,0.7)",i.lineWidth=O(1,3.2),i.beginPath(),i.moveTo(d,g);const m=Th(4,11);for(let p=0;p<m;p++)v+=O(-.8,.8),d+=Math.cos(v)*O(14,48),g+=Math.sin(v)*O(14,48),i.lineTo(d,g);i.stroke(),i.strokeStyle="rgba(125,125,115,0.12)",i.lineWidth=1,i.beginPath(),i.moveTo(d,g+2),i.lineTo(d-30,g+5),i.stroke()}for(let f=0;f<14;f++){const d=O(1024),g=O(1024),v=O(20,80),m=i.createRadialGradient(d,g,0,d,g,v);m.addColorStop(0,"rgba(4,10,9,0.62)"),m.addColorStop(.7,"rgba(8,20,16,0.34)"),m.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.translate(d,g),i.scale(1,O(.45,.8)),i.translate(-d,-g),i.fillStyle=m,i.beginPath(),i.arc(d,g,v,0,Math.PI*2),i.fill(),i.restore()}i.strokeStyle="rgba(5,6,6,0.55)",i.lineWidth=3;for(let f=0;f<=84;f+=9){const d=(f/t+.5)*1024;i.beginPath(),i.moveTo(d,0),i.lineTo(d,1024),i.stroke(),i.beginPath(),i.moveTo(0,d),i.lineTo(1024,d),i.stroke(),i.strokeStyle="rgba(130,130,120,0.06)",i.lineWidth=1,i.beginPath(),i.moveTo(d+3,0),i.lineTo(d+3,1024),i.stroke(),i.strokeStyle="rgba(5,6,6,0.55)",i.lineWidth=3}const o=r(0),l=a(0),c=s/t*1024;i.save(),i.strokeStyle="rgba(211,151,27,0.2)",i.lineWidth=13,i.beginPath(),i.arc(o,l,c,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(230,172,32,0.5)",i.lineWidth=5,i.setLineDash([34,22]),i.beginPath(),i.arc(o,l,c,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(210,220,215,0.2)",i.lineWidth=3,i.beginPath(),i.arc(o,l,c*.62,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(210,220,215,0.13)",i.lineWidth=2,i.beginPath(),i.arc(o,l,c*.28,0,Math.PI*2),i.stroke();for(let f=0;f<48;f++){const d=f/48*Math.PI*2,g=c*(f%4===0?.88:.94),v=c*.985;i.strokeStyle=f%4===0?"rgba(232,178,48,0.45)":"rgba(216,220,210,0.2)",i.lineWidth=f%4===0?4:2,i.beginPath(),i.moveTo(o+Math.cos(d)*g,l+Math.sin(d)*g),i.lineTo(o+Math.cos(d)*v,l+Math.sin(d)*v),i.stroke()}i.strokeStyle="rgba(233,164,26,0.36)",i.lineWidth=7;for(let f=0;f<100;f++){const d=f/100*Math.PI*2;if(f>70&&f<80)continue;const g=c-24,v=c-6;i.beginPath(),i.moveTo(o+Math.cos(d)*g,l+Math.sin(d)*g),i.lineTo(o+Math.cos(d+.016)*v,l+Math.sin(d+.016)*v),i.stroke()}i.strokeStyle="rgba(222,226,216,0.24)",i.lineWidth=6;for(const[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.beginPath(),i.moveTo(o+f*c*.2,l+d*c*.1),i.lineTo(o+f*c*.2,l+d*c*.2),i.lineTo(o+f*c*.1,l+d*c*.2),i.stroke();i.strokeStyle="rgba(232,178,48,0.5)",i.lineWidth=9,i.beginPath(),i.moveTo(o-38,l),i.lineTo(o+38,l),i.stroke(),i.beginPath(),i.moveTo(o,l-38),i.lineTo(o,l+38),i.stroke(),i.font='900 52px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.fillStyle="rgba(220,214,190,0.38)",i.fillText("SECTOR 09",o,l-c*.72),i.font='700 25px "Arial Narrow", Impact, sans-serif',i.fillStyle="rgba(232,178,48,0.4)",i.fillText("Q U A R A N T I N E   Y A R D",o,l-c*.72+32),i.font='700 25px "Arial Narrow", Impact, sans-serif',i.fillStyle="rgba(220,214,190,0.26)",i.fillText("H E L I X   I N D U S T R I E S  //  B A Y  0 4",o,l+c*.8),i.fillStyle="rgba(232,178,48,0.25)",i.save(),i.translate(o,l+c*.42),i.beginPath(),i.moveTo(0,-20),i.lineTo(22,10),i.lineTo(9,10),i.lineTo(9,28),i.lineTo(-9,28),i.lineTo(-9,10),i.lineTo(-22,10),i.closePath(),i.fill(),i.restore(),i.restore(),wi(i,1024,1024,5200,["rgba(14,16,17,0.5)","rgba(20,20,19,0.4)","rgba(80,76,66,0.16)"],.8,4.5),Ws(i,1024,1024,"rgba(7,9,9,0.6)",1),Ah(i,1024,1024,260,["rgba(0,0,0,0.22)","rgba(180,175,160,0.07)"],150,2);const h=i.createRadialGradient(o,l,1024*.3,o,l,1024*.72);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.72,"rgba(4,6,6,0.38)"),h.addColorStop(1,"rgba(3,5,5,0.9)"),i.fillStyle=h,i.fillRect(0,0,1024,1024);const u=new Sn(n);return u.colorSpace=Ee,u.anisotropy=8,u}function Ua(s=[96,99,94]){const[e,n]=Zn(512);n.fillStyle=`rgb(${s[0]},${s[1]},${s[2]})`,n.fillRect(0,0,512,512);for(let r=0;r<80;r++){const a=O(512),o=O(512),l=O(12,90),c=n.createRadialGradient(a,o,0,a,o,l),h=Math.random()<.6;c.addColorStop(0,h?`rgba(20,22,20,${O(.08,.22)})`:`rgba(190,190,175,${O(.05,.14)})`),c.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=c,n.fillRect(a-l,o-l,l*2,l*2)}wi(n,512,512,4200,["rgba(0,0,0,0.2)","rgba(255,255,255,0.08)","rgba(60,55,45,0.16)"],.5,2.2);for(let r=0;r<140;r++)n.fillStyle="rgba(8,10,9,0.5)",n.beginPath(),n.ellipse(O(512),O(512),O(1,4),O(1,3),O(6),0,7),n.fill();for(let r=0;r<6;r++){let a=O(512),o=O(512),l=O(-1,1);n.strokeStyle="rgba(8,9,9,0.65)",n.lineWidth=O(1,2.4),n.beginPath(),n.moveTo(a,o);for(let c=0;c<8;c++)l+=O(-.7,.7),a+=Math.cos(l)*O(15,45),o+=Math.sin(l)*O(10,35),n.lineTo(a,o);n.stroke()}for(let r=0;r<10;r++){const a=O(512),o=O(512*.6),l=O(30,150),c=n.createLinearGradient(0,o,0,o+l);c.addColorStop(0,`rgba(120,62,24,${O(.15,.36)})`),c.addColorStop(1,"rgba(120,62,24,0)"),n.fillStyle=c,n.fillRect(a,o,O(3,11),l)}Ws(n,512,512,"rgba(10,11,10,0.55)",.9);const i=new Sn(e);return i.colorSpace=Ee,i.wrapS=i.wrapT=Yn,i.anisotropy=4,i}function _i(s="#5a6a72",t={}){const{chips:e="#7a4a26",dark:n="#1c2124",scratch:i=.4,streaks:r=!0}=t,a=256,[o,l]=Zn(a);l.fillStyle=s,l.fillRect(0,0,a,a);for(let u=0;u<35;u++){const f=O(a),d=O(a),g=O(16,70),v=l.createRadialGradient(f,d,0,f,d,g);v.addColorStop(0,Math.random()<.5?"rgba(0,0,0,0.16)":"rgba(255,255,255,0.07)"),v.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=v,l.fillRect(f-g,d-g,g*2,g*2)}if(r)for(let u=0;u<240;u++){l.strokeStyle=Math.random()<.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.06)",l.lineWidth=O(.4,1.2);const f=O(a),d=O(a);l.beginPath(),l.moveTo(d,f),l.lineTo(d+O(20,110),f+O(-1,1)),l.stroke()}for(let u=0;u<26;u++){const f=O(a),d=O(a),g=O(1.2,6);l.fillStyle=Math.random()<.6?e:n,l.globalAlpha=O(.35,.8),l.beginPath();for(let v=0;v<6;v++){const m=v/6*Math.PI*2+O(.5),p=g*O(.5,1.2);l.lineTo(f+Math.cos(m)*p,d+Math.sin(m)*p)}l.closePath(),l.fill()}l.globalAlpha=1,Ah(l,a,a,46,["rgba(215,220,220,0.3)","rgba(10,10,10,0.4)",`rgba(150,80,35,${i*.4})`],46,1.3);const c=l.createLinearGradient(0,a*.72,0,a);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(10,10,9,0.38)"),l.fillStyle=c,l.fillRect(0,0,a,a);const h=new Sn(o);return h.colorSpace=Ee,h.wrapS=h.wrapT=Yn,h.anisotropy=4,h}function Co(s=256){const[t,e]=Zn(s);e.fillStyle="#808080",e.fillRect(0,0,s,s);for(let i=0;i<800;i++)e.fillStyle=Math.random()<.5?`rgba(255,255,255,${O(.05,.2)})`:`rgba(0,0,0,${O(.05,.2)})`,e.fillRect(O(s),O(s),O(1,14),O(.5,2));wi(e,s,s,1600,["rgba(255,255,255,0.2)","rgba(0,0,0,0.25)"],.5,2);const n=new Sn(t);return n.wrapS=n.wrapT=Yn,n}function bc(s="#3d5a63",t="HELIX",e=!0){const[r,a]=Zn(512,512);a.fillStyle=s,a.fillRect(0,0,512,512);for(let l=0;l<512;l+=32){let c=a.createLinearGradient(l,0,l+32,0);c.addColorStop(0,"rgba(0,0,0,0.34)"),c.addColorStop(.28,"rgba(255,255,255,0.12)"),c.addColorStop(.55,"rgba(255,255,255,0.03)"),c.addColorStop(.82,"rgba(0,0,0,0.12)"),c.addColorStop(1,"rgba(0,0,0,0.38)"),a.fillStyle=c,a.fillRect(l,0,32,512)}a.fillStyle="rgba(8,10,10,0.55)",a.fillRect(0,0,512,26),a.fillRect(0,482,512,30),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,26,512,5);for(let l=0;l<46;l++){const c=O(512),h=O(30,240),u=a.createLinearGradient(0,24,0,24+h);u.addColorStop(0,`rgba(132,66,26,${O(.25,.6)})`),u.addColorStop(.5,`rgba(102,50,20,${O(.1,.3)})`),u.addColorStop(1,"rgba(100,50,20,0)"),a.fillStyle=u,a.fillRect(c,24,O(2,9),h)}if(wi(a,512,512,1600,["rgba(0,0,0,0.18)","rgba(255,255,255,0.06)","rgba(120,64,28,0.2)"],.6,3.4),a.save(),a.translate(512*.5,512*.42),a.fillStyle="rgba(12,16,16,0.36)",a.fillRect(-150,-66,300,136),a.strokeStyle="rgba(232,226,210,0.4)",a.lineWidth=4,a.strokeRect(-150,-66,300,136),a.font='900 82px "Arial Narrow", Impact, sans-serif',a.textAlign="center",a.fillStyle="rgba(236,230,214,0.82)",a.fillText(t,0,16),a.font='700 23px "Courier New", monospace',a.fillStyle="rgba(236,200,110,0.72)",a.fillText("SECTOR 09 // CARGO 4471",0,48),a.restore(),e){a.save(),a.beginPath(),a.rect(30,512*.76,512*.46,30),a.clip();for(let l=-40;l<512;l+=34)a.fillStyle="#d6a123",a.beginPath(),a.moveTo(l,512*.76+30),a.lineTo(l+17,512*.76+30),a.lineTo(l+47,512*.76),a.lineTo(l+30,512*.76),a.fill(),a.fillStyle="#17191a",a.beginPath(),a.moveTo(l+17,512*.76+30),a.lineTo(l+34,512*.76+30),a.lineTo(l+64,512*.76),a.lineTo(l+47,512*.76),a.fill();a.restore()}Ws(a,512,512,"rgba(5,7,7,0.7)",1.1);const o=new Sn(r);return o.colorSpace=Ee,o.anisotropy=4,o}function Xg(){const[t,e]=Zn(256);e.fillStyle="#c9941c",e.fillRect(0,0,256,256),e.fillStyle="#161818";for(let i=-256;i<256*2;i+=72)e.beginPath(),e.moveTo(i,0),e.lineTo(i+36,0),e.lineTo(i+36+256,256),e.lineTo(i+256,256),e.closePath(),e.fill();wi(e,256,256,900,["rgba(20,20,20,0.5)","rgba(120,70,30,0.45)","rgba(220,200,130,0.12)"],.6,3.5),Ws(e,256,256,"rgba(8,8,8,0.72)",1.2);const n=new Sn(t);return n.colorSpace=Ee,n.wrapS=n.wrapT=Yn,n.anisotropy=4,n}function Sc(s="#4a5054"){const[e,n]=Zn(256);n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=16){const a=n.createLinearGradient(r,0,r+16,0);a.addColorStop(0,"rgba(0,0,0,0.32)"),a.addColorStop(.35,"rgba(255,255,255,0.15)"),a.addColorStop(.7,"rgba(0,0,0,0.05)"),a.addColorStop(1,"rgba(0,0,0,0.34)"),n.fillStyle=a,n.fillRect(r,0,16,256)}for(let r=0;r<28;r++){const a=O(256),o=O(20,150),l=n.createLinearGradient(0,0,0,o);l.addColorStop(0,`rgba(126,62,26,${O(.2,.55)})`),l.addColorStop(1,"rgba(126,62,26,0)"),n.fillStyle=l,n.fillRect(a,0,O(2,7),o)}wi(n,256,256,700,["rgba(0,0,0,0.2)","rgba(255,255,255,0.06)","rgba(120,62,28,0.22)"],.6,2.6),Ws(n,256,256,"rgba(6,8,8,0.68)",1);const i=new Sn(e);return i.colorSpace=Ee,i.wrapS=i.wrapT=Yn,i.anisotropy=4,i}function Rh(s="main"){const[n,i]=Zn(512,256);if(s==="bench"){const a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,"#3e4d59"),a.addColorStop(.42,"#27323a"),a.addColorStop(.52,"#221f1c"),a.addColorStop(1,"#0b0c0d"),i.fillStyle=a,i.fillRect(0,0,512,256);const o=[[80,48,95,26,"#fff3dc",.95],[230,38,130,20,"#d6efff",.8],[385,58,76,22,"#ffb26b",.9],[150,118,36,24,"#6fd4ff",.55],[330,124,46,18,"#ffc27a",.5]];for(const[l,c,h,u,f,d]of o)i.save(),i.filter="blur(7px)",i.globalAlpha=d,i.fillStyle=f,i.fillRect(l,c,h,u),i.restore();i.fillStyle="rgba(255,255,255,0.8)",i.fillRect(88,52,78,8),i.fillStyle="rgba(255,220,170,0.8)",i.fillRect(392,62,60,7)}else{const a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,"#0b151d"),a.addColorStop(.34,"#213a48"),a.addColorStop(.49,"#a45a2e"),a.addColorStop(.53,"#3a2a1e"),a.addColorStop(1,"#0a0b0b"),i.fillStyle=a,i.fillRect(0,0,512,256);let o=i.createRadialGradient(512*.72,256*.45,0,512*.72,256*.45,95);o.addColorStop(0,"rgba(255,190,110,0.95)"),o.addColorStop(.25,"rgba(255,130,55,0.5)"),o.addColorStop(1,"rgba(255,110,30,0)"),i.fillStyle=o,i.fillRect(512*.72-100,256*.45-100,200,200);let l=i.createRadialGradient(512*.22,256*.28,0,512*.22,256*.28,90);l.addColorStop(0,"rgba(90,170,215,0.45)"),l.addColorStop(1,"rgba(60,120,160,0)"),i.fillStyle=l,i.fillRect(512*.22-95,256*.28-95,190,190),i.fillStyle="rgba(6,10,11,0.85)";let c=0;for(;c<512;){const h=O(14,34),u=O(10,32);i.fillRect(c,256*.52-u,h,u+4),c+=h+O(1,8)}}const r=new Sn(n);return r.mapping=Ur,r.colorSpace=Ee,r}const xt={box:new nn(1,1,1),sphere:new rs(.5,14,10),sphereLow:new rs(.5,8,6),cyl:new Je(.5,.5,1,14),cylLow:new Je(.5,.5,1,8),cone:new qo(.5,1,10),torus:new fn(.5,.08,8,20)};function Fe(s,t=2.2){return new Ve({color:new Gt(s).multiplyScalar(t),toneMapped:!1})}function re(s,t,e,n=1,i=1,r=1,a=0,o=0,l=0,c=0,h=0,u=0,f=!0){const d=new ft(t,e);return d.scale.set(n,i,r),d.position.set(a,o,l),d.rotation.set(c,h,u),d.castShadow=f,d.receiveShadow=f,s.add(d),d}function Ht(s,t,e,n,i,r,a,o,l,c=0,h=0,u=0,f=!0){const d=new ft(new Gs(t,e,n,2,Math.min(i,t/2.05,e/2.05,n/2.05)),r);return d.position.set(a,o,l),d.rotation.set(c,h,u),d.castShadow=f,d.receiveShadow=f,s.add(d),d}function wt(s,t,e,n,i,r,a,o,l=0,c=0,h=0,u=!0){return re(s,xt.box,i,t,e,n,r,a,o,l,c,h,u)}function ue(s,t,e,n,i,r,a,o,l=0,c=0,h=0,u=14,f=!0){const d=u<=8?xt.cylLow:xt.cyl,g=new ft(d,i);if(g.scale.set(t*2,n,t*2),t===0)g.scale.x=e*2,g.scale.z=e*2;else if(Math.abs(t-e)>1e-4){const v=new Je(t,e,1,u);g.geometry=v,g.scale.set(1,n,1)}return g.position.set(r,a,o),g.rotation.set(l,c,h),g.castShadow=f,g.receiveShadow=f,s.add(g),g}function qg(){const s=Co(256);s.repeat.set(2,2);const t=Co(256);t.repeat.set(3,3);const n=Xg().clone();return n.needsUpdate=!0,n.repeat.set(1,1),{armorOrange:new Zt({map:_i("#c46122",{chips:"#693d1f",dark:"#1d2022"}),bumpMap:s,bumpScale:.035,metalness:.58,roughness:.46}),armorYellow:new Zt({map:_i("#d19a22",{chips:"#4d3d1f",dark:"#1d1d1b"}),bumpMap:s,bumpScale:.03,metalness:.5,roughness:.48}),gunmetal:new Zt({map:_i("#3a444b",{chips:"#76512f",dark:"#101315",streaks:!0}),bumpMap:s,bumpScale:.04,metalness:.86,roughness:.4}),darkMetal:new Zt({map:_i("#23292d",{chips:"#5c422c",dark:"#0a0c0d"}),bumpMap:s,bumpScale:.04,metalness:.82,roughness:.46}),graphite:new Zt({color:1448220,metalness:.65,roughness:.6}),steel:new Zt({color:10200231,metalness:.96,roughness:.27,bumpMap:t,bumpScale:.02}),paleSteel:new Zt({color:12897486,metalness:.95,roughness:.22}),copper:new Zt({color:12018738,metalness:.93,roughness:.32}),brass:new Zt({color:12883517,metalness:.93,roughness:.3}),rubber:new Zt({color:789774,metalness:.05,roughness:.94}),hazard:new Zt({map:n,metalness:.42,roughness:.55,bumpMap:s,bumpScale:.025}),concrete:new Zt({map:Ua([106,108,101]),bumpMap:s,bumpScale:.05,metalness:.04,roughness:.93}),concreteDark:new Zt({map:Ua([68,72,70]),color:12105904,bumpMap:s,bumpScale:.06,metalness:.04,roughness:.95}),rust:new Zt({map:_i("#6a4a32",{chips:"#3e2a1e",dark:"#181412",scratch:.6}),metalness:.5,roughness:.74}),corrugated:new Zt({map:Sc("#4b5357"),metalness:.55,roughness:.62,side:Ke}),corrugatedRust:new Zt({map:Sc("#6a4a38"),metalness:.45,roughness:.72,side:Ke}),roof:new Zt({color:2633007,metalness:.5,roughness:.7}),glass:new Zt({color:594968,metalness:.9,roughness:.08}),window:null,coreCyan:Fe(5824767,2.5),coreSoftCyan:Fe(2795215,1.5),coreOrange:Fe(16743202,2.6),coreYellow:Fe(16761418,2.3),coreRed:Fe(16726808,2.5),toxic:Fe(9305914,2),toxicDim:new Zt({color:3963428,emissive:5424159,emissiveIntensity:.7,roughness:.4,metalness:.1}),sandbag:new Zt({map:Ua([118,104,78]),bumpMap:s,bumpScale:.08,roughness:.98,metalness:0})}}function Yg(s){const t=new kt;t.name="robot";const e=new kt;t.add(e);const n=$n(128),i=(_,x=.65)=>new Pn({map:n,color:_,blending:Be,transparent:!0,opacity:x,depthWrite:!1}),r=[];function a(_){const x=new kt;x.position.set(_*.48,1.42,0),t.add(x),re(x,xt.cyl,s.darkMetal,.56,.34,.56,0,0,0,0,0,Math.PI/2),re(x,xt.cyl,s.steel,.36,.38,.36,0,0,0,0,0,Math.PI/2),Ht(x,.45,.6,.5,.07,s.gunmetal,0,-.34,.01),Ht(x,.37,.36,.12,.04,s.armorOrange,0,-.32,.27,-.06),wt(x,.3,.07,.08,s.steel,0,-.48,.3);const b=new kt;b.position.set(0,-.65,.02),x.add(b),re(b,xt.cyl,s.steel,.36,.47,.36,0,0,0,0,0,Math.PI/2),re(b,xt.cyl,s.graphite,.4,.08,.4,_*.24,0,0,0,0,Math.PI/2),Ht(b,.4,.56,.45,.06,s.darkMetal,0,-.36,-.01),Ht(b,.36,.46,.13,.04,s.armorOrange,0,-.36,.22,.04),wt(b,.42,.2,.32,s.gunmetal,0,-.04,.16,.25),wt(b,.3,.09,.06,s.hazard,0,-.45,.29),wt(b,.08,.38,.08,s.steel,_*.23,-.4,.05),ue(b,.05,.05,.44,s.steel,0,-.3,-.25,.12),ue(b,.07,.07,.22,s.graphite,0,-.46,-.27,.12);const P=new kt;P.position.set(0,-.64,0),b.add(P),re(P,xt.cyl,s.steel,.3,.38,.3,0,0,0,0,0,Math.PI/2),Ht(P,.52,.23,.84,.07,s.darkMetal,0,-.07,.13),Ht(P,.48,.16,.26,.05,s.steel,0,-.09,.5),wt(P,.55,.07,.22,s.armorOrange,0,.035,.38,-.1),wt(P,.54,.12,.18,s.graphite,0,-.11,-.25);for(const I of[-.28,.05,.5])wt(P,.56,.06,.07,s.graphite,0,-.17,I);return{hip:x,knee:b,ankle:P}}const o=a(-1),l=a(1);Ht(e,1,.4,.72,.1,s.darkMetal,0,1.52,0),Ht(e,.46,.36,.18,.05,s.armorOrange,0,1.52,.4,-.08),wt(e,.28,.1,.06,s.steel,0,1.56,.49);for(const _ of[-1,1])ue(e,.12,.12,.15,s.steel,_*.5,1.52,.05,0,0,Math.PI/2),Ht(e,.32,.35,.1,.04,s.armorOrange,_*.38,1.43,.3,-.2,_*.3,0);ue(e,.36,.42,.34,s.graphite,0,1.82,-.02);for(let _=0;_<3;_++)re(e,xt.torus,s.steel,.74-_*.03,.74-_*.03,.74-_*.03,0,1.73+_*.1,-.02,Math.PI/2,0,0);for(const _ of[-1,1])ue(e,.065,.065,.46,s.copper,_*.4,1.88,.16,.18,0,_*.24),ue(e,.07,.07,.12,s.steel,_*.43,2.08,.2,.18,0,_*.24);Ht(e,1.44,1.08,1,.14,s.gunmetal,0,2.37,.02);for(const _ of[-1,1]){Ht(e,.55,.74,.17,.06,s.armorOrange,_*.39,2.44,.52,-.1,_*.11,0),wt(e,.32,.08,.06,s.steel,_*.42,2.69,.58,-.1,_*.11,_*.12),wt(e,.1,.5,.08,s.steel,_*.64,2.4,.54,-.1,_*.11,0);for(let x=0;x<2;x++)ue(e,.035,.035,.06,s.paleSteel,_*.5,2.68-x*.11,.6,Math.PI/2,0,0,8)}Ht(e,1.36,.22,.86,.07,s.darkMetal,0,2.92,0),Ht(e,1.06,.13,.56,.04,s.armorOrange,0,3.01,.08,-.04),wt(e,.5,.035,.34,s.hazard,0,3.075,.2,-.04);for(let _=0;_<4;_++)wt(e,.085,.045,.09,s.graphite,-.16+_*.105,1.99,.49);Ht(e,.72,.26,.5,.06,s.darkMetal,0,1.94,.34,-.1);const c=new kt;c.position.set(0,2.43,.54),e.add(c),ue(c,.36,.4,.16,s.darkMetal,0,0,.02,Math.PI/2,0,0,18),re(c,xt.torus,s.steel,.62,.62,.62,0,0,.105),re(c,xt.torus,s.armorYellow,.48,.48,.48,0,0,.12),ue(c,.215,.215,.08,s.coreCyan,0,0,.12,Math.PI/2,0,0,24),ue(c,.11,.11,.1,Fe(14285823,3.2),0,0,.15,Math.PI/2,0,0,20);for(let _=0;_<3;_++){const x=_*Math.PI*2/3+.5;wt(c,.05,.3,.04,s.steel,Math.cos(x)*.31,Math.sin(x)*.31,.11,0,0,x+Math.PI/2)}for(const _ of[.14]){const x=new Ln(i(3394815,.5));x.position.set(0,0,_+.08),x.scale.set(1.5,1.5,1),c.add(x),r.push(x)}Ht(e,1.02,.84,.36,.09,s.darkMetal,0,2.6,-.58),Ht(e,.78,.24,.2,.05,s.armorOrange,0,2.99,-.62);const h=new kt;h.position.set(0,2.46,-.78),e.add(h),ue(h,.31,.35,.14,s.gunmetal,0,0,0,Math.PI/2,0,0,18),re(h,xt.torus,s.steel,.52,.52,.52,0,0,-.06),ue(h,.18,.18,.07,s.coreCyan,0,0,-.09,Math.PI/2,0,0,20);const u=new Ln(i(3394815,.55));u.position.set(0,0,-.19),u.scale.set(1.6,1.6,1),h.add(u),r.push(u);const f=[];for(const _ of[-1,1])ue(e,.09,.115,.66,s.darkMetal,_*.38,3.05,-.62,-.08),ue(e,.125,.125,.1,s.steel,_*.38,3.1,-.62,-.08),re(e,xt.torus,s.steel,.24,.24,.24,_*.38,3.33,-.65,Math.PI/2,0,0),ue(e,.075,.075,.04,s.coreOrange,_*.38,3.36,-.655,-.08,0,0,12,!1),f.push(new D(_*.38,3.37,-.68));for(const _ of[-1,1])for(let x=0;x<3;x++)wt(e,.09,.46,.06,s.graphite,_*.68,2.45,-.35-x*.12,0,_*.4,0);const d=new kt;d.position.set(0,3.15,.1),e.add(d),ue(d,.17,.21,.2,s.graphite,0,-.13,-.03),Ht(d,.62,.42,.6,.08,s.gunmetal,0,.03,0),Ht(d,.52,.24,.13,.04,s.steel,0,.01,.3,.04),wt(d,.4,.075,.05,s.coreCyan,0,.045,.372,.04),wt(d,.58,.11,.46,s.armorOrange,0,.24,.03,-.08),wt(d,.18,.08,.08,s.coreOrange,0,-.09,.35);for(const _ of[-1,1])ue(d,.12,.12,.1,s.darkMetal,_*.35,.02,-.02,0,0,Math.PI/2,12),ue(d,.07,.07,.03,s.steel,_*.405,.02,-.02,0,0,Math.PI/2,12),wt(d,.06,.12,.28,s.armorOrange,_*.3,.13,-.1,0,0,_*.08);ue(d,.026,.032,.52,s.steel,.22,.45,-.16,-.08),ue(d,.045,.045,.07,s.coreOrange,.22,.73,-.18,-.08,0,0,10,!1);const g=_=>{const x=new kt;return x.position.set(_*1,2.78,0),e.add(x),re(x,xt.sphere,s.graphite,.62,.62,.62,0,0,0),Ht(x,.62,.56,.86,.1,s.armorOrange,_*.13,.1,0,0,0,_*-.14),Ht(x,.5,.18,.9,.05,s.armorOrange,_*.16,.38,0,0,0,_*-.14),wt(x,.56,.055,.3,s.hazard,_*.2,.2,.32,0,0,_*-.14),wt(x,.36,.09,.1,s.steel,_*.14,.53,-.14,0,0,_*-.14),ue(x,.055,.055,.07,s.paleSteel,_*.3,.36,.33,Math.PI/2,0,0,8),ue(x,.055,.055,.07,s.paleSteel,_*.27,.26,-.38,Math.PI/2,0,0,8),x},v=g(-1),m=g(1),p=new kt;p.position.set(-1.08,2.55,.04),e.add(p),Ht(p,.36,.54,.42,.07,s.darkMetal,-.04,-.3,.02),Ht(p,.3,.26,.12,.04,s.armorOrange,-.06,-.3,.25);const M=new kt;M.position.set(-.05,-.58,.02),p.add(M),re(M,xt.cyl,s.steel,.34,.4,.34,0,0,0,0,0,Math.PI/2),Ht(M,.44,.64,.48,.07,s.gunmetal,-.02,-.34,0),Ht(M,.38,.44,.13,.05,s.armorOrange,-.02,-.34,.25),wt(M,.36,.09,.34,s.hazard,-.02,-.2,.2),wt(M,.06,.52,.56,s.steel,-.27,-.36,0),Ht(M,.42,.3,.44,.08,s.darkMetal,-.02,-.77,.02);for(let _=0;_<3;_++)wt(M,.11,.1,.12,s.steel,-.15+_*.13,-.8,.25);const E=new kt;E.position.set(1.04,2.58,.08),e.add(E),re(E,xt.sphere,s.graphite,.42,.42,.42,0,0,0),Ht(E,.36,.56,.42,.07,s.darkMetal,.02,-.26,.18,-.62),re(E,xt.cyl,s.steel,.32,.4,.32,0,-.4,.42,0,0,Math.PI/2),Ht(E,.4,.48,.44,.07,s.gunmetal,-.06,-.52,.38,-1.08,0,.28),Ht(E,.34,.26,.12,.05,s.armorOrange,-.06,-.44,.6,-1.08,0,.28),Ht(E,.34,.27,.36,.07,s.darkMetal,-.19,-.64,.27);for(let _=0;_<3;_++)wt(E,.075,.08,.09,s.steel,-.27+_*.08,-.67,.44,.3);const y=new kt;e.add(y),y.visible=!1;for(const _ of[-1,1]){Ht(y,.7,.22,.94,.06,s.armorOrange,_*1.14,3.22,0,0,0,_*-.14),Ht(y,.3,.12,.96,.04,s.steel,_*1.32,3.1,0,0,0,_*-.14),wt(y,.62,.05,.22,s.hazard,_*1.15,3.345,.3,0,0,_*-.14),ue(y,.07,.07,.07,s.paleSteel,_*1.2,3.37,-.32,0,0,0,8),Ht(y,.42,.48,.14,.05,s.armorOrange,_*.68,1.6,.24,-.18,_*.5,_*.08),wt(y,.36,.07,.05,s.steel,_*.72,1.41,.33,-.18,_*.5,_*.08),Ht(y,.2,.42,.46,.05,s.armorOrange,_*.76,1.1,.02,0,0,_*.06),wt(y,.12,.62,.14,s.steel,_*.64,2.44,.58,-.1,_*.11,0);for(let x=0;x<2;x++)wt(y,.2,.04,.04,s.coreCyan,_*.38,2.18-x*.09,.6,-.1,_*.11,0,!1)}re(y,xt.torus,s.coreCyan,.72,.72,.72,0,2.43,.72);for(let _=0;_<2;_++)re(y,xt.torus,s.coreCyan,.64-_*.16,.64-_*.16,.64-_*.16,0,2.46,-.92-_*.06);for(let _=0;_<4;_++){const x=_*Math.PI/2+Math.PI/4;wt(y,.06,.28,.07,s.coreCyan,Math.cos(x)*.26,2.46+Math.sin(x)*.26,-.9,0,0,x,!1)}ue(y,.022,.028,.4,s.steel,-.22,3.42,-.16,-.08),wt(y,.34,.08,.26,s.armorYellow,0,3.1,.28,-.04),wt(y,.08,.52,.64,s.gunmetal,-.31,-.34,.02,0,0,.02);const w=new kt;e.add(w),w.visible=!1;for(const _ of[-1,1]){const x=new kt;x.position.set(_*1.12,3.55,-.08),w.add(x),Ht(x,.5,.44,.86,.08,s.gunmetal,0,0,0),Ht(x,.54,.17,.56,.05,s.armorOrange,0,.17,-.04),wt(x,.46,.065,.72,s.hazard,0,.02,.05);for(let b=-1;b<=1;b++)for(let P=-1;P<=1;P++)b===0&&P===0||(ue(x,.075,.075,.12,s.graphite,b*.12,P*.1-.02,.46,Math.PI/2,0,0,12),ue(x,.052,.052,.05,s.coreRed,b*.12,P*.1-.02,.51,Math.PI/2,0,0,10,!1));wt(x,.16,.26,.36,s.darkMetal,-_*.22,-.26,0,0,0,_*.35),Ht(w,.12,.56,.3,.04,s.armorOrange,_*.38,3.6,-.06,-.2,0,_*-.28),wt(w,.06,.36,.1,s.steel,_*.46,3.84,-.14,-.2,0,_*-.28),wt(w,.12,.46,.62,s.armorYellow,_*1.43,3.12,0,0,0,_*-.14)}const R=new kt;R.position.set(0,2.95,-.92),w.add(R),re(R,xt.torus,s.darkMetal,1.78,1.78,1.78,0,.1,0),re(R,xt.torus,s.coreCyan,1.5,1.5,1.5,0,.1,-.03,0,0,0,!1);for(let _=0;_<6;_++){const x=_*Math.PI/3;wt(R,.1,.16,.14,s.steel,Math.cos(x)*.82,.1+Math.sin(x)*.82,.02,0,0,x)}Ht(w,1.56,.24,1.06,.08,s.darkMetal,0,2.86,0);for(const _ of[-1,1])wt(w,.1,.86,.12,s.steel,_*.73,2.4,.5,-.1,_*.11,0),wt(w,.16,.28,.1,s.coreOrange,_*.68,1.86,.31,-.08,_*.3,0,!1);Ht(w,.34,.14,.16,.04,s.steel,0,3.24,.38,-.08),wt(w,.2,.05,.06,s.coreCyan,0,3.25,.47,-.08,0,0,!1);const A=new kt;return A.position.set(.86,2.14,.34),e.add(A),{group:t,body:e,head:d,armL:p,elbowL:M,armR:E,shL:v,shR:m,legL:o,legR:l,tier2:y,tier3:w,gunMount:A,glowSprites:r,exhaustTips:f,baseGun:new D(.86,2.14,.34)}}const Po={walker:{name:"WALKER",hp:36,speed:2.35,dmg:9,radius:.62,scale:1,range:1.35,scrap:[2,4],attackCd:1.05,skin:7176805,skinDark:4281404,cloth:3951702,pants:3815984,eye:10354522,lean:.08,armPose:-1.2,bulk:1,score:10},runner:{name:"RUNNER",hp:24,speed:4.45,dmg:6,radius:.55,scale:.92,range:1.3,scrap:[2,4],attackCd:.72,skin:10129011,skinDark:6181952,cloth:8006434,pants:2434858,eye:16762967,lean:.36,armPose:-1.45,bulk:.86,score:14},spitter:{name:"SPITTER",hp:56,speed:1.8,dmg:11,radius:.72,scale:1.06,range:11,scrap:[5,7],attackCd:2.5,skin:7313989,skinDark:4088108,cloth:9075763,pants:3356196,eye:12255038,lean:.14,armPose:-1.05,bulk:1.1,ranged:!0,score:22},brute:{name:"BRUTE",hp:220,speed:1.5,dmg:24,radius:1.15,scale:1.5,range:2.1,scrap:[10,15],attackCd:1.45,skin:6123354,skinDark:3687477,cloth:3488310,pants:2434335,eye:16735032,lean:.16,armPose:-.8,bulk:1.45,score:60},boss:{name:"ABOMINATION",hp:1750,speed:1.32,dmg:34,radius:1.65,scale:2.1,range:2.9,scrap:[55,70],attackCd:1.8,skin:5135952,skinDark:2897710,cloth:2895148,pants:1907738,eye:16724504,lean:.12,armPose:-.75,bulk:1.6,score:300}};function Mc(s,t){const e=Po[s],n=new kt,i={skin:new Zt({color:e.skin,roughness:.82,metalness:.02}),skinDark:new Zt({color:e.skinDark,roughness:.9}),cloth:new Zt({color:e.cloth,roughness:.95}),pants:new Zt({color:e.pants,roughness:.95}),gore:new Zt({color:4855058,roughness:.55,metalness:.05}),bone:new Zt({color:13617064,roughness:.65}),metal:t?t.rust:new Zt({color:6113850,roughness:.8,metalness:.5})},r={};for(const w in i)r[w]=i[w].clone();const a=Fe(e.eye,2.8),o=s==="spitter"?Fe(10354488,1.8):s==="boss"?Fe(16726551,2.6):null,l=e.bulk,c=.64*l,h=new kt;n.add(h);const u=new kt;u.position.set(0,.92,0),u.rotation.x=e.lean,h.add(u),Ht(u,c*.82,.28,.34*l,.08,r.pants,0,.02,0,0,0,0,!0),Ht(u,c,.66,.4*l,.14,r.cloth,0,.42,0),Ht(u,c*.62,.3,.41*l,.1,r.skin,.02,.6,.005),wt(u,c*.36,.3,.03,r.cloth,-c*.23,.34,.205*l+.005,0,0,.2);for(let w=0;w<3;w++)wt(u,c*.12,O(.18,.36),.035,w===0?r.gore:r.cloth,(-.26+w*.26)*c,.04-O(0,.06),.19*l,0,0,O(-.15,.15));wt(u,c*.86,.075,.37*l,r.gore,0,.09,.02);for(const w of[-1,1])if(s==="brute"||s==="boss")for(let R=0;R<3;R++)wt(u,.16*l,.045,.04,r.bone,w*c*.29,.5+R*.08,.21*l,0,0,w*.2);const f=w=>{const R=new kt;R.position.set(w*.21*l,.86,0),h.add(R),wt(R,.25*l,.46,.27*l,r.pants,0,-.22,0),re(R,xt.sphere,r.skinDark,.26*l,.2,.25*l,0,-.45,.02),wt(R,.2*l,.4,.22*l,r.pants,0,-.63,.03),wt(R,.16*l,.17,.185*l,r.skin,0,-.66,.045),wt(R,.24*l,.13,.44*l,r.gore,0,-.86,.12);for(let A=0;A<3;A++)wt(R,.05*l,.06,.12,r.bone,(A-1)*.075*l,-.85,.37);return R},d=f(-1),g=f(1),v=(w,R=1)=>{const A=new kt;A.position.set(w*(c*.56),.66,.03),u.add(A),A.rotation.x=e.armPose,A.rotation.z=w*.16;const _=.19*l*R,x=s==="brute"||s==="boss"?.48:.56;re(A,xt.sphere,r.cloth,_*1.55,_*1.5,_*1.55,0,0,0),wt(A,_,x*.52,_,r.cloth,0,-x*.24,0),wt(A,_*.82,x*.24,_*.82,r.skin,0,-x*.53,0),re(A,xt.sphere,r.skinDark,_,_,_,0,-x*.62,0);const b=new kt;b.position.set(0,-x*.62,0),A.add(b),b.rotation.x=.25,wt(b,_*.8,x*.62,_*.8,r.skin,0,-x*.3,0),wt(b,_*.95,.16,_*.95,r.cloth,0,-x*.12,0);const P=new kt;P.position.set(0,-x*.64,0),b.add(P),re(P,xt.sphere,r.skinDark,_*1.15,_*.98,_*1.28,0,0,.02);for(let I=0;I<3;I++)wt(P,_*.2,_*.62,_*.2,r.bone,(I-1)*_*.32,-_*.5,.09,.5,0,0);return{arm:A,elbow:b,hand:P}},m=v(-1),p=v(1,s==="brute"||s==="boss"?1.28:1),M=new kt;M.position.set(0,.82,.03),u.add(M),M.rotation.x=-e.lean*.6,ue(M,.12*l,.14*l,.14,r.skinDark,0,.04,0,0,0,0,10),re(M,xt.sphere,r.skin,.48*l,.58*l,.5*l,0,.3,.01);const E=Ht(M,.34*l,.15*l,.3*l,.05,r.skinDark,0,.13,.1,.2);wt(M,.26*l,.055,.2*l,r.gore,0,.185,.17,.2);for(let w=0;w<4;w++)wt(M,.035,.05,.035,r.bone,(w-1.5)*.06*l,.2,.255*l,.1);wt(M,.42*l,.055,.12,r.skinDark,0,.42,.19,-.16);for(const w of[-1,1])wt(M,.085*l,.055,.04,a,w*.105*l,.33,.243*l,0,0,w*.15,!1);if((s==="walker"||s==="spitter")&&(wt(M,.38*l,.08,.34*l,r.pants,0,.57,-.02,.05),wt(M,.12*l,.22,.3*l,r.pants,-.22*l,.45,-.05,0,0,.15)),s==="runner"&&(Ht(M,.56,.34,.5,.12,r.cloth,0,.5,-.06),Ht(M,.62,.3,.3,.08,r.cloth,0,.36,-.25,-.45)),s==="spitter"){for(const[w,R,A,_]of[[0,.58,-.25,.6],[.18,.36,-.28,.36],[-.2,.44,-.26,.4],[.02,.3,.2,.26]]){const x=re(u,xt.sphere,o,_,_*1.05,_,w,R,A,0,0,0,!1);x.material=new Zt({color:6068778,emissive:8257324,emissiveIntensity:1.15,roughness:.35,transparent:!0,opacity:.93}),r["sac"+w]=x.material}wt(M,.1,.18,.06,o,0,.07,.26,.1,0,0,!1)}if(s==="brute"){const w=r.metal;Ht(u,.86,.46,.12,.04,w,0,.47,.29,-.05),wt(u,.94,.08,.15,r.bone,0,.7,.26);for(const R of[-1,1]){re(u,xt.sphere,w,.62,.48,.68,R*.52*l,.68,0),ue(u,.07,.07,.06,r.bone,R*.55,.82,.15,Math.PI/2,0,0,8);for(let A=0;A<3;A++)re(p.hand,xt.cone,r.bone,.1,.28,.1,(A-1)*.11,-.04,.2,1.4,0,0)}for(let R=0;R<3;R++)re(u,xt.cone,r.bone,.16,.44,.16,(R-1)*.26,.62,-.32,-1,0,0)}if(s==="boss"){Ht(u,1.05,.5,.16,.06,r.metal,0,.46,.35,-.06);for(const w of[-1,1]){re(u,xt.sphere,r.metal,.88,.7,.95,w*.6*l,.66,0),re(M,xt.cone,r.bone,.2,.66,.2,w*.3,.56,.02,w*-.15,0,w*-.65),re(M,xt.cone,r.bone,.12,.34,.12,w*.48,.76,0,w*-.1,0,w*-1.05);for(let R=0;R<4;R++)wt(u,.28,.055,.07,r.bone,w*.22,.56-R*.09,.37,0,0,w*-.2);for(let R=0;R<3;R++)re(u,xt.cone,r.bone,.2,.62,.2,w*(.26+R*.1),.66-R*.14,-.32,-1,0,w*.3)}re(u,xt.sphere,o,.42,.42,.24,0,.44,.38,0,0,0,!1);for(let w=0;w<5;w++)wt(u,.045,O(.2,.42),.035,o,O(-.42,.42),O(.2,.68),.345,O(-.3,.3),0,O(-.4,.4),!1);for(let w=0;w<3;w++)re(p.hand,xt.cone,r.metal,.13,.54,.13,(w-1)*.13,-.08,.28,1.35,0,0);for(let w=0;w<4;w++)ue(u,.06,.06,.56,r.gore,(w-1.5)*.22,.22,-.4,-.5,0,0)}const y=Object.values(r);for(const w of y)w.emissive&&(w.userData.baseEmissive=w.emissive.getHex());return n.scale.setScalar(e.scale),n.userData.parts={body:h,torso:u,head:M,jaw:E,legL:d,legR:g,armL:m,armR:p},n.userData.flashMats=y.filter(w=>w.emissive),n.userData.eyeMat=a,n}function $g(s,t=3.2){const e=new kt,n=new ph;n.moveTo(-.4,0),n.lineTo(.4,0),n.lineTo(.31,.2),n.lineTo(.16,.78),n.lineTo(-.16,.78),n.lineTo(-.31,.2),n.closePath();const i=new Zo(n,{depth:t,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2,steps:1});i.translate(0,0,-t/2);const r=new ft(i,s.concrete);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new ft(new nn(.29,.045,t*.86),s.hazard);a.position.set(0,.79,0),a.castShadow=!0,a.receiveShadow=!0,e.add(a);for(const o of[-t*.3,t*.3]){const l=new ft(xt.torus,s.steel);l.scale.set(.24,.24,.24),l.position.set(0,.86,o),l.rotation.y=Math.PI/2,l.castShadow=!0,e.add(l);const c=new ft(xt.box,s.steel);c.scale.set(.08,.08,.16),c.position.set(0,.82,o),e.add(c)}for(const o of[-1,1]){const l=new ft(xt.cylLow,s.rust);l.scale.set(.05,.42,.05),l.position.set(.06,.55,o*(t/2+.2)),l.rotation.set(o*.45,0,.1),e.add(l);const c=new ft(xt.cylLow,s.rust);c.scale.set(.045,.3,.045),c.position.set(-.1,.66,o*(t/2+.1)),c.rotation.set(o*.7,0,-.15),e.add(c)}return e}function Kg(s,t="#3f5d64",e="HELIX"){const n=new kt,i=2.7,r=2.75,a=6.3,o=bc(t,e),l=new Zt({map:o,metalness:.5,roughness:.6,bumpMap:s.concrete.bumpMap,bumpScale:.04}),c=bc(t,e,!1),h=new Zt({map:c,metalness:.5,roughness:.6}),u=[l,l,s.roof,s.roof,h,h],f=new ft(new nn(i,r,a),u);f.position.y=r/2+.06,f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(const d of[-1,1]){for(const m of[-1,1]){const p=new ft(xt.box,s.darkMetal);p.scale.set(.16,r+.08,.16),p.position.set(d*i/2,r/2+.06,m*a/2),p.castShadow=!0,n.add(p)}const g=new ft(xt.box,s.darkMetal);g.scale.set(.14,.15,a),g.position.set(d*i/2,r+.02,0),g.castShadow=!0,n.add(g);const v=new ft(xt.box,s.darkMetal);v.scale.set(.14,.2,a),v.position.set(d*i/2,.12,0),n.add(v)}for(const d of[-1,1]){const g=new ft(xt.box,s.darkMetal);g.scale.set(i,.14,.14),g.position.set(0,r+.02,d*a/2),n.add(g)}for(const d of[-.55,.55]){const g=new ft(xt.cylLow,s.steel);g.scale.set(.055,r*.95,.055),g.position.set(d,r/2+.06,a/2+.09),n.add(g);for(const v of[.35,r/2,r-.4]){const m=new ft(xt.box,s.steel);m.scale.set(.22,.09,.1),m.position.set(d,v+.06,a/2+.1),n.add(m)}}return n}function Zg(s,t=null,e=!1){const n=new kt,i=t||new Zt({map:_i("#7c3d22",{chips:"#4b2d1e",dark:"#17110e",scratch:.6}),metalness:.55,roughness:.62}),r=new ft(xt.cyl,i);r.scale.set(.74,.98,.74),r.position.y=.49,r.castShadow=!0,r.receiveShadow=!0,n.add(r);for(const o of[.2,.5,.8]){const l=new ft(xt.torus,s.rust);l.scale.set(.79,.79,.4),l.position.y=o,l.rotation.x=Math.PI/2,n.add(l)}const a=new ft(xt.cyl,s.darkMetal);if(a.scale.set(.72,.05,.72),a.position.y=.985,n.add(a),e){const o=new ft(xt.cyl,s.coreOrange);o.scale.set(.58,.03,.58),o.position.y=1.015,n.add(o);const l=[];for(let c=0;c<3;c++){const h=new Ln(new Pn({map:$n(96),color:c===0?16752939:16734742,blending:Be,transparent:!0,opacity:.85,depthWrite:!1}));h.position.set(O(-.1,.1),1.3+c*.2,O(-.1,.1)),h.scale.set(1.5-c*.25,1.8-c*.3,1),n.add(h),l.push(h)}n.userData.flames=l}return n}function Jg(s){const t=new kt,e=new ft(xt.cyl,s.darkMetal);e.scale.set(.22,7.4,.22),e.position.y=3.7,e.castShadow=!0,t.add(e);const n=new ft(xt.box,s.concreteDark);n.scale.set(.8,.35,.8),n.position.y=.17,t.add(n);const i=new ft(xt.box,s.darkMetal);i.scale.set(.16,.16,1.8),i.position.set(0,7.25,.78),i.rotation.x=-.16,t.add(i);const r=new ft(xt.box,s.gunmetal);r.scale.set(.95,.36,.56),r.position.set(0,7.02,1.62),r.rotation.x=.55,r.castShadow=!0,t.add(r);const a=new ft(xt.box,Fe(16769971,2));a.scale.set(.82,.06,.44),a.position.set(0,6.87,1.74),a.rotation.x=.55,t.add(a);const o=new Ln(new Pn({map:$n(128),color:16761722,blending:Be,transparent:!0,opacity:.65,depthWrite:!1}));return o.position.set(0,6.8,1.85),o.scale.set(3.2,3.2,1),t.add(o),t.userData.lightPos=new D(0,6.6,2),t}function Qg(s){const t=new kt;Ht(t,1.85,.52,4.1,.14,s.rust,0,.62,0),Ht(t,1.7,.34,1.65,.18,s.gunmetal,0,1.05,-.25),Ht(t,1.55,.46,.9,.12,s.rust,0,.88,1.45,-.08),wt(t,1.42,.22,.04,s.glass,0,1.12,.58,.35),wt(t,1.42,.22,.04,s.glass,0,1.12,-1.08,-.35);for(const e of[-1,1])wt(t,.04,.22,1.1,s.glass,e*.84,1.1,-.25);for(const e of[-1,1])for(const n of[-1.25,1.3])ue(t,.4,.4,.28,s.rubber,e*.96,.4,n,0,0,Math.PI/2,16),ue(t,.2,.2,.3,s.rust,e*.97,.4,n,0,0,Math.PI/2,12);wt(t,1.92,.2,.2,s.darkMetal,0,.48,2.08),wt(t,1.92,.2,.2,s.darkMetal,0,.48,-2.08);for(const e of[-1,1])wt(t,.36,.16,.05,s.coreYellow,e*.58,.72,1.93,0,0,0,!1);Ht(t,1.2,.3,.8,.08,s.graphite,0,.94,1.25,-.22);for(let e=0;e<3;e++)ue(t,.08,.08,.2,s.steel,(e-1)*.32,1.1,1.2,.4,0,0,10);return wt(t,.9,.34,.06,s.armorOrange,.42,.68,2.03,0,0,-.08),t}function jg(s,t=7){const e=new kt,n=new ft(xt.box,s.concreteDark);n.scale.set(1.05,t,1.05),n.position.y=t/2,n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new ft(xt.box,s.concrete);i.scale.set(1.45,.55,1.45),i.position.y=.27,i.castShadow=!0,e.add(i);const r=new ft(xt.box,s.concrete);r.scale.set(1.3,.3,1.3),r.position.y=t+.1,r.castShadow=!0,e.add(r);const a=new ft(new Yo(.6,0),s.concreteDark);a.position.set(.3,t+.25,0),a.rotation.set(.4,.2,.7),a.castShadow=!0,e.add(a);for(let l=0;l<4;l++){const c=new ft(xt.cylLow,s.rust);c.scale.set(.055,1.3,.055),c.position.set((l-1.5)*.28,t+.62,(l%2-.5)*.32),c.rotation.set(O(-.35,.35),0,O(-.35,.35)),e.add(c)}const o=new ft(xt.box,s.hazard);return o.scale.set(1.08,.42,1.08),o.position.y=1.35,e.add(o),e}function t1(s,t=3.2,e=2.5){const n=new kt;if(!s.fenceMat){const o=document.createElement("canvas");o.width=128,o.height=128;const l=o.getContext("2d");l.clearRect(0,0,128,128),l.strokeStyle="rgba(112,120,118,0.95)",l.lineWidth=2;for(let h=-128;h<256;h+=18)l.beginPath(),l.moveTo(h,0),l.lineTo(h+128,128),l.stroke(),l.beginPath(),l.moveTo(h,128),l.lineTo(h+128,0),l.stroke();l.fillStyle="rgba(110,68,38,0.55)";for(let h=0;h<24;h++)l.fillRect(O(128),O(128),O(3,14),O(2,8));const c=new Sn(o);c.wrapS=c.wrapT=Yn,c.colorSpace=Ee,c.anisotropy=4,s.fenceMat=new Zt({map:c,transparent:!0,alphaTest:.25,side:Ke,metalness:.6,roughness:.6,color:11187377})}const i=new ft(new Ti(t,e),s.fenceMat);i.position.y=e/2+.1,i.castShadow=!1,n.add(i);for(const o of[-1,1]){const l=new ft(xt.cylLow,s.rust);l.scale.set(.15,e+.65,.15),l.position.set(o*t/2,(e+.65)/2,0),l.castShadow=!0,n.add(l)}const r=new ft(xt.cylLow,s.darkMetal);r.scale.set(.09,t,.09),r.rotation.z=Math.PI/2,r.position.y=e+.08,n.add(r);const a=new ft(xt.cylLow,s.rust);return a.scale.set(.06,t,.06),a.rotation.z=Math.PI/2,a.position.y=e+.34,n.add(a),n}function e1(s){const t=new kt,e=new ft(xt.box,s.concreteDark);e.scale.set(9,.3,7),e.position.y=.15,e.receiveShadow=!0,t.add(e);const n=new ft(xt.box,s.corrugated);n.scale.set(9,5.2,.22),n.position.set(0,2.7,-3.4),n.castShadow=!0,t.add(n);const i=new ft(xt.box,s.corrugatedRust);i.scale.set(.22,5.2,6.8),i.position.set(-4.4,2.7,0),i.castShadow=!0,t.add(i);const r=new ft(xt.box,s.corrugatedRust);r.scale.set(9.8,.2,7.6),r.position.set(.2,5.6,.1),r.rotation.z=-.1,r.rotation.x=.05,r.castShadow=!0,t.add(r);for(const o of[-4.3,0,4.3]){const l=new ft(xt.box,s.darkMetal);l.scale.set(.22,5.7,.22),l.position.set(o,2.85,3.25),l.castShadow=!0,t.add(l)}const a=new ft(xt.box,s.darkMetal);a.scale.set(9.4,.3,.28),a.position.set(0,5.5,3.25),t.add(a);for(const o of[-2.8,1.4]){const l=new ft(xt.box,s.rust);l.scale.set(1.9,.16,.9),l.position.set(o,1.1,-2.75),l.castShadow=!0,t.add(l);for(const h of[-.8,.8]){const u=new ft(xt.box,s.darkMetal);u.scale.set(.1,1.1,.8),u.position.set(o+h,.55,-2.75),t.add(u)}const c=new ft(xt.box,s.armorOrange);c.scale.set(.55,.4,.5),c.position.set(o+O(-.5,.5),1.38,-2.75),c.rotation.y=O(-.3,.3),t.add(c)}for(let o=0;o<4;o++){const l=new ft(xt.sphereLow,Fe(16757598,1.5));l.scale.set(.16,.22,.16),l.position.set(-3+o*2,4.45,1.9),t.add(l);const c=new ft(xt.cylLow,s.rubber);c.scale.set(.025,.9,.025),c.position.set(-3+o*2,4.95,1.9),t.add(c)}return t}function n1(s){const t=new kt,[e]=[document.createElement("canvas"),null];e.width=128,e.height=256;const n=e.getContext("2d");n.fillStyle="#070b0d",n.fillRect(0,0,128,256);for(let o=8;o<256;o+=16)for(let l=6;l<128;l+=14){const c=Math.random();n.fillStyle=c<.13?"rgba(255,186,95,0.95)":c<.2?"rgba(100,200,230,0.8)":"rgba(10,16,19,0.9)",n.fillRect(l,o,8,9)}const i=new Sn(e);i.colorSpace=Ee;const r=new Zt({color:1251870,roughness:.9,metalness:.1,map:i,emissive:3551274,emissiveMap:i,emissiveIntensity:.55}),a=new Zt({color:725011,roughness:.95});for(let o=0;o<26;o++){const l=o/26*Math.PI*2+O(-.08,.08),c=O(46,68),h=O(6,14),u=O(6,12),f=O(8,26)*(.6+Math.random()*.8),d=new ft(xt.box,o%3===0?r:a);if(d.scale.set(h,f,u),d.position.set(Math.cos(l)*c,f/2-.5,Math.sin(l)*c),d.rotation.y=-l,t.add(d),o%4===0){const g=new ft(xt.cylLow,a);g.scale.set(.3,6,.3),g.position.set(Math.cos(l)*c,f+2.5,Math.sin(l)*c),t.add(g)}}for(const[o,l,c]of[[-38,-42,30],[36,-40,24],[48,22,26]]){const h=new ft(new Je(1.3,2,c,12),a);h.position.set(o,c/2,l),t.add(h);const u=new ft(xt.box,Fe(16734751,1.5));u.scale.set(2.4,.25,2.4),u.position.set(o,c,l),t.add(u)}return t}function i1(s){const t=new kt;for(let n=0;n<9;n++){const i=Vs([s.rust,s.darkMetal,s.gunmetal,s.armorOrange,s.corrugatedRust]),r=new ft(xt.box,i);r.scale.set(O(.25,1.2),O(.12,.4),O(.3,1)),r.position.set(O(-.9,.9),O(.08,.45),O(-.7,.7)),r.rotation.set(O(-.5,.5),O(3),O(-.5,.5)),r.castShadow=!0,t.add(r)}const e=new ft(xt.torus,s.rubber);return e.scale.set(.9,.9,.9),e.position.set(.5,.16,.4),e.rotation.x=Math.PI/2,e.rotation.z=.4,t.add(e),t}const He=[null,{tier:1,mk:"MK-I",name:"SCRAPPER",cost:0,hp:100,speed:6.5,dmgMult:1,rateMult:1,dashCd:1.9,desc:"Baseline salvage frame."},{tier:2,mk:"MK-II",name:"REAVER",cost:30,hp:150,speed:6.85,dmgMult:1.25,rateMult:1.12,dashCd:1.65,desc:"Plated chassis, overcharged reactor. +25% damage. Unlocks ARC LANCE."},{tier:3,mk:"MK-III",name:"TITAN",cost:70,hp:230,speed:7.15,dmgMult:1.55,rateMult:1.22,dashCd:1.45,desc:"Siege-class frame with shoulder ordnance. +55% damage. Unlocks VIPER ROTARY & THUNDERHEAD."}],En=["rivet","breacher","arc","viper","thunder"],Me={rivet:{id:"rivet",name:"RIVET CARBINE",short:"RIVET",cls:"ASSAULT CARBINE",cost:0,tier:1,auto:!0,damage:12,rpm:440,mag:30,reload:1.35,spread:.028,pellets:1,speed:72,range:46,pierce:0,color:16756823,cssColor:"#ffb057",shake:.055,recoil:.045,knock:.22,zoom:1,desc:"Standard-issue scrap iron. Full-auto, dependable, hungry for brass.",stats:{DMG:42,RATE:66,ACC:80,MAG:58},parts:[{id:"receiver",name:"RECEIVER SHELL",note:"Serial 09-RC. Stripped, cleaned, ready to take a beating."},{id:"barrel",name:"BARREL ASSEMBLY",note:"Cold-forged 7.62 tube with a hand-cut muzzle brake."},{id:"piston",name:"GAS PISTON",note:"Cycles the action. Keep it greasy and it never jams."},{id:"handguard",name:"HANDGUARD",note:"Vented steel shroud. Keeps the heat off your knuckles."},{id:"mag",name:"30-RND MAGAZINE",note:"Bent steel box. Feed lips hand-tuned for scrap rounds."},{id:"stock",name:"FOLDING STOCK",note:"Worn polymer buttstock with a rubber recoil pad."},{id:"optic",name:"IRON SIGHT RAIL",note:"Red-dot holo sight zeroed for 25 meters."}],bolts:["BOLT 01 · TRUNNION","BOLT 02 · GAS BLOCK","BOLT 03 · HANDGUARD","BOLT 04 · STOCK HINGE","BOLT 05 · OPTIC RAIL"]},breacher:{id:"breacher",name:"BREACHER 12",short:"BREACHER",cls:"RIOT SHOTGUN",cost:22,tier:1,auto:!0,damage:10,rpm:82,mag:6,reload:2,spread:.18,pellets:9,speed:60,range:21,pierce:0,color:16743483,cssColor:"#ff7c3b",shake:.3,recoil:.22,knock:1.15,zoom:1.04,desc:"Nine pellets of close-quarters persuasion. Clears a doorway — or a horde.",stats:{DMG:82,RATE:22,ACC:38,MAG:30},parts:[{id:"receiver",name:"RIOT RECEIVER",note:"Heavy-gauge receiver, reinforced at the locking lug."},{id:"barrels",name:"TWIN BARREL",note:"Matched 12-gauge tubes, chrome-lined and shortened."},{id:"pump",name:"PUMP FOREND",note:"Ribbed forend. Rack it hard, rack it often."},{id:"tube",name:"SHELL TUBE",note:"Six-round magazine tube with a machined follower."},{id:"stock",name:"RECOIL STOCK",note:"Thick recoil pad — your shoulder will thank you."},{id:"choke",name:"BREACH CHOKE",note:"Slotted door-buster choke. Watch the muzzle."}],bolts:["BOLT 01 · LOCKING LUG","BOLT 02 · BARREL CLAMP","BOLT 03 · PUMP CARRIER","BOLT 04 · TUBE CAP","BOLT 05 · STOCK BRACE","BOLT 06 · CHOKE COLLAR"]},arc:{id:"arc",name:"ARC LANCE",short:"ARC",cls:"TESLA RIFLE",cost:40,tier:2,auto:!0,damage:38,rpm:165,mag:14,reload:1.75,spread:.012,pellets:1,speed:98,range:45,pierce:2,chain:1,color:6285311,cssColor:"#5fe7ff",shake:.13,recoil:.09,knock:.35,zoom:1,desc:"Accelerates a steel slug through a live tesla coil. Pierces two targets and arcs to a third.",stats:{DMG:66,RATE:42,ACC:90,MAG:52},parts:[{id:"receiver",name:"CAPACITOR HOUSING",note:"Insulated receiver with ceramic bus bars."},{id:"barrel",name:"ACCELERATOR RAIL",note:"Copper-lined rail wound by hand. Do not lick."},{id:"coils",name:"TESLA COIL ARRAY",note:"Three field coils. Charge them up and let them sing."},{id:"core",name:"CAPACITOR CORE",note:"Salvaged reactor cell. Holds a nasty charge."},{id:"stock",name:"INSULATED STOCK",note:"Rubber-dipped skeleton stock. Grounds stray current."},{id:"fork",name:"MUZZLE FORK",note:"Twin tungsten prongs that focus the arc."}],bolts:["BOLT 01 · BUS BAR","BOLT 02 · RAIL CLAMP","BOLT 03 · COIL MOUNT","BOLT 04 · CORE RETAINER","BOLT 05 · STOCK YOKE","BOLT 06 · FORK COLLAR"]},viper:{id:"viper",name:"VIPER ROTARY",short:"VIPER",cls:"SIX-BARREL MINIGUN",cost:65,tier:3,auto:!0,damage:9,rpm:1050,mag:120,reload:3,spread:.065,pellets:1,speed:80,range:42,pierce:0,color:16765803,cssColor:"#ffd36b",shake:.04,recoil:.02,knock:.07,zoom:1.08,spinUp:.45,desc:"Six barrels, one drive motor, zero mercy. Spins up before it shreds.",stats:{DMG:38,RATE:98,ACC:46,MAG:96},parts:[{id:"receiver",name:"DRIVE HOUSING",note:"Cast gearbox shell with a reinforced motor mount."},{id:"cluster",name:"SIX-BARREL CLUSTER",note:"Six cold-hammered barrels on a rotating yoke."},{id:"drum",name:"FEED DRUM",note:"120-round drum. Heavy as sin, feeds like silk."},{id:"motor",name:"ROTARY DRIVE",note:"Battery-fed drive motor and planetary gear set."},{id:"handle",name:"CARRY HANDLE",note:"Top rail and carry handle with a heat shield."},{id:"stock",name:"PINTLE STOCK",note:"Skeleton stock braced for sustained fire."}],bolts:["BOLT 01 · GEARBOX COVER","BOLT 02 · BARREL YOKE","BOLT 03 · DRUM LATCH","BOLT 04 · MOTOR MOUNT","BOLT 05 · DRIVE PIN","BOLT 06 · HANDLE RAIL","BOLT 07 · STOCK PINTLE"]},thunder:{id:"thunder",name:"THUNDERHEAD",short:"THUNDERHEAD",cls:"RAIL CANNON",cost:95,tier:3,auto:!1,damage:210,rpm:42,mag:3,reload:2.6,spread:.004,pellets:1,speed:160,range:75,pierce:99,color:12577023,cssColor:"#bfe8ff",shake:.46,recoil:.4,knock:1.6,zoom:1.1,heavy:!0,desc:"A portable mass driver. One shot. Everything in a line is gone.",stats:{DMG:100,RATE:12,ACC:97,MAG:22},parts:[{id:"receiver",name:"BREECH BLOCK",note:"Solid tungsten breech rated for absurd pressures."},{id:"railA",name:"ACCELERATOR RAIL A",note:"Upper rail, precision-ground to a mirror finish."},{id:"railB",name:"ACCELERATOR RAIL B",note:"Lower rail. Mind the gap — that is where the magic happens."},{id:"capacitor",name:"CAPACITOR BANK",note:"Twin high-density cells wrapped in copper bus."},{id:"stock",name:"BRACE STOCK",note:"Hydraulic brace stock to soak up the kick."},{id:"brake",name:"MUZZLE BRAKE",note:"Three-port brake. Redirects the boom sideways."}],bolts:["BOLT 01 · BREECH LOCK","BOLT 02 · UPPER RAIL","BOLT 03 · LOWER RAIL","BOLT 04 · CAPACITOR BUS","BOLT 05 · STOCK BRACE","BOLT 06 · BRAKE PORT","BOLT 07 · GROUND LUG"]}},Ec={rivet:'<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M8 40l30-11h28v31l-15 9H22l-9-8z"/><path d="M62 27h66l8 8h34v14h-26l-4 12H84l-5 16-15 4-8-4 8-28H54z"/><path d="M92 58h16l-4 24H88z"/><path d="M118 20h24v7h-24zM172 31h28v7h-28z"/></g><g fill="var(--accent,#ff8a2a)"><rect x="126" y="30" width="30" height="5" rx="1"/><rect x="58" y="64" width="22" height="6" rx="1" transform="rotate(-72 58 64)"/><rect x="198" y="27" width="9" height="15" rx="1"/></g><circle cx="140" cy="36" r="3" fill="#0c0e0f"/></svg>',breacher:'<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M10 35l34-10h26v33l-14 9H24l-12-9z"/><path d="M66 24h58l6 7h76v17h-52v9H88l-6 13H66z"/><path d="M104 52h50l6 8-8 9h-48z"/><path d="M126 28h28v4h-28zM150 38h12v3h-12z"/></g><g fill="var(--accent,#ff8a2a)"><rect x="142" y="30" width="36" height="5" rx="1"/><rect x="202" y="26" width="12" height="19" rx="2"/><rect x="104" y="57" width="42" height="5" rx="1"/></g><circle cx="96" cy="35" r="3.5" fill="#0c0e0f"/></svg>',arc:'<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M8 39l30-9h22v29l-10 8H22l-12-9z"/><path d="M56 27h54l6 6h62v13h-50v4h-20v9H78l-6 10H56z"/><path d="M100 18h24v6h-24z"/></g><g fill="none" stroke="var(--accent,#5fe7ff)" stroke-width="4"><rect x="118" y="27" width="11" height="26" rx="3"/><rect x="139" y="29" width="11" height="22" rx="3"/><rect x="160" y="31" width="11" height="18" rx="3"/><path d="M186 28v24M200 28v24" stroke-linecap="round"/><path d="M190 41h10" stroke-width="2.5"/></g><g fill="var(--accent,#5fe7ff)" opacity=".7"><rect x="74" y="30" width="18" height="5" rx="1"/><circle cx="92" cy="34" r="3.5"/></g></svg>',viper:'<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M6 38l28-12h38v36l-16 8H20l-14-8z"/><path d="M68 22h64l12 9h58v18h-46v15H84l-8 9H62z"/><circle cx="102" cy="57" r="21"/></g><g fill="#0c0e0f"><circle cx="102" cy="57" r="11"/><circle cx="131" cy="30" r="3"/><circle cx="131" cy="35" r="3"/><circle cx="131" cy="41" r="3"/><path d="M146 43h44v3h-44zM154 47h30v2h-30z"/></g><g fill="var(--accent,#ffd36b)"><rect x="140" y="25" width="34" height="5" rx="1"/><rect x="186" y="27" width="9" height="18" rx="2"/><circle cx="102" cy="57" r="5"/></g></svg>',thunder:'<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M4 38l28-10h26v32l-14 9H18L4 60z"/><path d="M58 24h54l10 8h44v22h-38l-10 10H72l-8 8H56z"/><path d="M20 48h34v5H20z"/></g><g fill="none" stroke="var(--accent,#bfe8ff)" stroke-width="5" stroke-linecap="round"><path d="M122 28h58M122 42h58M164 25v20M178 25v20"/><path d="M182 24l18 8v10l-18 8" fill="none"/></g><g fill="var(--accent,#bfe8ff)" opacity=".85"><rect x="68" y="35" width="34" height="5" rx="1"/><circle cx="107" cy="36" r="4"/></g></svg>'};function s1(){const s=(t,e,n,i={})=>new Zt({color:t,metalness:e,roughness:n,...i});return{gunmetal:s(2501939,.9,.34),gunmetalLight:s(4476502,.92,.3),dark:s(1053461,.55,.48),steel:s(9147545,.96,.24),polymer:s(1776926,.15,.78),rubber:s(855567,.05,.92),orange:s(13658658,.55,.42),yellow:s(14065955,.5,.45),brass:s(12950083,.95,.28),copper:s(12151605,.95,.3),glowCyan:s(4905215,.25,.35,{emissive:3525119,emissiveIntensity:2.8}),glowOrange:s(16747050,.25,.35,{emissive:16738838,emissiveIntensity:2.4}),glowRed:s(16730926,.25,.35,{emissive:16724753,emissiveIntensity:2.4}),glowGreen:s(8257346,.25,.35,{emissive:7143214,emissiveIntensity:2.4})}}function $r(s,t,e=0,n=0,i=0,r=0,a=0,o=0){const l=new ft(s,t);return l.position.set(e,n,i),l.rotation.set(r,a,o),l.castShadow=!0,l.receiveShadow=!0,l}const pt=(s,t,e,n,i,r,a,o=0,l=0,c=0)=>$r(new nn(s,t,e),n,i,r,a,o,l,c),wn=(s,t,e,n,i,r,a,o,l=0,c=0,h=0)=>$r(new Gs(s,t,e,2,n),i,r,a,o,l,c,h),Ge=(s,t,e,n,i,r,a=16,o=s)=>$r(new Je(o,s,t,a),e,n,i,r,Math.PI/2,0,0),en=(s,t,e,n,i,r,a=8,o=20)=>$r(new fn(s,t,a,o),e,n,i,r);function r1(s,t){const e=new kt,n=new Re;e.userData.muzzle=n,e.userData.spinners=[];const i=(...r)=>{for(const a of r)e.add(a)};if(s==="rivet")i(pt(.21,.28,.55,t.polymer,0,0,-.33,-.06),pt(.24,.31,.08,t.rubber,0,-.02,-.63,-.06),pt(.11,.11,.42,t.gunmetal,0,.15,-.28,-.06),wn(.27,.33,.86,.045,t.gunmetal,0,.04,.26),wn(.285,.14,.3,.03,t.orange,0,.15,.13),pt(.3,.07,.09,t.steel,0,.03,.66),pt(.12,.28,.16,t.polymer,0,-.19,-.04,.3),pt(.125,.3,.15,t.rubber,0,-.2,-.05,.3),pt(.16,.46,.27,t.gunmetalLight,0,-.34,.38,-.3),pt(.17,.07,.3,t.dark,0,-.56,.42,-.3),pt(.24,.245,.62,t.gunmetalLight,0,.055,.98),pt(.255,.07,.46,t.orange,0,.13,.98),pt(.19,.09,.05,t.dark,0,.06,.82),pt(.19,.09,.05,t.dark,0,.06,.96),pt(.19,.09,.05,t.dark,0,.06,1.1),pt(.13,.07,.36,t.dark,0,.245,.25),pt(.15,.16,.2,t.gunmetal,0,.34,.25),pt(.1,.055,.02,t.glowCyan,0,.355,.354),pt(.085,.07,.06,t.dark,0,.24,.46),Ge(.047,.52,t.steel,0,.07,1.47),Ge(.075,.17,t.gunmetal,0,.07,1.76),pt(.17,.035,.035,t.dark,0,.07,1.68),pt(.16,.035,.035,t.dark,0,.07,1.82),pt(.055,.16,.08,t.dark,0,.17,1.68),pt(.022,.06,.26,t.glowOrange,.143,.09,.38)),n.position.set(0,.07,1.88);else if(s==="breacher")i(pt(.24,.32,.44,t.polymer,0,-.005,-.3,-.1),pt(.27,.36,.08,t.rubber,0,-.03,-.53,-.1),pt(.13,.12,.26,t.gunmetal,0,.15,-.26,-.1),wn(.32,.37,.9,.05,t.gunmetal,0,.045,.26),wn(.33,.13,.42,.03,t.orange,0,.18,.18),pt(.13,.3,.16,t.polymer,0,-.19,-.03,.35),Ge(.068,1.08,t.gunmetalLight,.08,.085,1.28),Ge(.068,1.08,t.gunmetalLight,-.08,.085,1.28),pt(.27,.13,.2,t.steel,0,.085,.72),pt(.36,.085,.1,t.dark,0,.085,1.05),pt(.36,.085,.1,t.dark,0,.085,1.48),Ge(.075,.86,t.gunmetal,0,-.07,1.22),wn(.34,.25,.55,.035,t.orange,0,-.01,1.14),pt(.35,.08,.07,t.dark,0,-.01,.94),pt(.35,.08,.07,t.dark,0,-.01,1.12),pt(.35,.08,.07,t.dark,0,-.01,1.3),Ge(.092,.19,t.dark,.08,.085,1.86),Ge(.092,.19,t.dark,-.08,.085,1.86),pt(.29,.21,.08,t.steel,0,.085,1.83),pt(.2,.055,.05,t.dark,0,.23,.3),pt(.07,.05,.05,t.glowOrange,0,.262,.5)),n.position.set(0,.085,1.99);else if(s==="arc")i(pt(.2,.25,.5,t.polymer,0,.02,-.35,-.05),pt(.25,.05,.34,t.gunmetal,0,.14,-.38),pt(.25,.05,.34,t.gunmetal,0,-.09,-.38),pt(.23,.3,.1,t.rubber,0,.01,-.63,-.05),wn(.3,.36,.78,.05,t.gunmetal,0,.05,.22),wn(.31,.13,.48,.03,t.gunmetalLight,0,.22,.22),pt(.13,.3,.16,t.polymer,0,-.19,-.03,.32),Ge(.1,.5,t.glowCyan,0,.06,.1,20),en(.11,.024,t.copper,0,.06,-.05),en(.11,.024,t.copper,0,.06,.25),pt(.04,.2,.48,t.steel,.155,.07,.1),pt(.04,.2,.48,t.steel,-.155,.07,.1),pt(.24,.15,1,t.gunmetalLight,0,.07,1.1),pt(.06,.06,.94,t.copper,0,.155,1.1),en(.135,.035,t.copper,0,.07,.86),en(.135,.035,t.gunmetalLight,0,.07,1.02),en(.135,.035,t.copper,0,.07,1.18),en(.135,.035,t.gunmetalLight,0,.07,1.34),en(.135,.035,t.copper,0,.07,1.5),pt(.04,.035,.9,t.glowCyan,.13,.1,1.16),pt(.04,.035,.9,t.glowCyan,-.13,.1,1.16),pt(.06,.07,.38,t.steel,.1,.11,1.77),pt(.06,.07,.38,t.steel,-.1,.11,1.77),pt(.26,.1,.08,t.gunmetal,0,.07,1.62),pt(.035,.035,.2,t.glowCyan,0,.07,1.7),pt(.017,.045,.34,t.glowCyan,.162,.24,.26),pt(.017,.045,.34,t.glowCyan,-.162,.24,.26)),n.position.set(0,.07,1.98);else if(s==="viper"){i(pt(.17,.24,.42,t.polymer,0,.01,-.33,-.04),pt(.25,.06,.38,t.gunmetalLight,0,.15,-.34),pt(.25,.06,.38,t.gunmetalLight,0,-.1,-.34),pt(.22,.3,.1,t.rubber,0,.01,-.59),wn(.36,.4,.9,.055,t.gunmetal,0,.04,.24),pt(.38,.12,.44,t.orange,0,.17,.2),pt(.14,.3,.16,t.polymer,0,-.19,-.02,.3),Ge(.28,.34,t.gunmetalLight,0,-.23,.26,24),en(.2,.03,t.orange,0,-.23,.43),Ge(.09,.36,t.dark,0,-.23,.26,16),pt(.3,.3,.34,t.gunmetalLight,0,.06,.79),pt(.21,.06,.62,t.gunmetal,0,.25,.36),pt(.15,.07,.15,t.dark,0,.285,.52),pt(.27,.13,.18,t.gunmetal,0,.11,1.02),pt(.27,.13,.18,t.gunmetal,0,.11,1.5));const r=new kt;r.position.set(0,.07,1.12);for(let a=0;a<6;a++){const o=a/6*Math.PI*2,l=Math.cos(o)*.085,c=Math.sin(o)*.085;r.add(Ge(.032,1.2,a===0?t.dark:t.steel,l,c,.15,12)),r.add(Ge(.046,.09,t.dark,l,c,.78,12))}r.add(en(.15,.035,t.gunmetalLight,0,0,.18)),r.add(en(.14,.03,t.brass,0,0,-.33)),e.add(r),e.userData.spinners.push(r),i(pt(.1,.05,.05,t.glowOrange,.2,.15,.64),pt(.22,.04,.42,t.glowOrange,0,.2,.32)),n.position.set(0,.07,1.92)}else s==="thunder"&&(i(pt(.22,.28,.58,t.gunmetal,0,.04,-.34,-.03),pt(.27,.09,.5,t.gunmetalLight,0,.2,-.34),pt(.27,.09,.5,t.gunmetalLight,0,-.12,-.34),pt(.25,.36,.1,t.rubber,0,.03,-.66),pt(.28,.16,.3,t.orange,0,.17,-.38),wn(.38,.46,.82,.06,t.gunmetal,0,.04,.22),pt(.4,.13,.46,t.orange,0,.22,.2),pt(.15,.32,.17,t.polymer,0,-.22,-.02,.3),Ge(.105,.54,t.gunmetalLight,.235,0,.1,18),Ge(.105,.54,t.gunmetalLight,-.235,0,.1,18),Ge(.085,.12,t.glowCyan,.235,0,-.22,18),Ge(.085,.12,t.glowCyan,-.235,0,-.22,18),en(.11,.022,t.copper,.235,0,.04),en(.11,.022,t.copper,.235,0,.22),en(.11,.022,t.copper,-.235,0,.04),en(.11,.022,t.copper,-.235,0,.22),pt(.14,.07,1.56,t.gunmetalLight,0,.15,1.42),pt(.14,.07,1.56,t.gunmetalLight,0,-.015,1.42),pt(.05,.09,1.44,t.steel,0,.09,1.42),pt(.05,.09,1.44,t.steel,0,.045,1.42),pt(.22,.055,.3,t.dark,0,.07,.82),pt(.22,.055,.3,t.dark,0,.07,1.34),pt(.22,.055,.3,t.dark,0,.07,1.86),pt(.045,.085,.96,t.glowCyan,.195,.07,1.3),pt(.045,.085,.96,t.glowCyan,-.195,.07,1.3),pt(.16,.03,.24,t.glowCyan,0,.3,.24),wn(.34,.34,.3,.04,t.dark,0,.07,2.26),pt(.42,.07,.06,t.steel,0,.07,2.2),pt(.42,.07,.06,t.steel,0,.07,2.33),pt(.05,.22,.2,t.dark,0,.07,2.27),pt(.2,.09,.64,t.orange,0,.23,1.25),pt(.16,.4,.12,t.steel,0,.02,.7)),n.position.set(0,.07,2.48));return e.add(n),e}function a1(s,t,e={}){const n=!!e.lowPerf,i=qg();t.fog=new Vo(528403,.0092);try{const I=new Hr(s),F=Rh("main"),z=I.fromEquirectangular(F);t.environment=z.texture,t.environmentIntensity=.8,F.dispose(),I.dispose()}catch(I){console.warn("env map failed",I)}const r=new _h(3891316,2431761,1.16);t.add(r);const a=new Lr(12113902,2.08);a.position.set(-16,27,13),a.target.position.set(0,0,-2),a.castShadow=!0;const o=n?1024:2048;a.shadow.mapSize.set(o,o),a.shadow.camera.left=-31,a.shadow.camera.right=31,a.shadow.camera.top=31,a.shadow.camera.bottom=-31,a.shadow.camera.near=2,a.shadow.camera.far=80,a.shadow.bias=-6e-4,a.shadow.normalBias=.035,t.add(a,a.target);const l=new Lr(16758387,.72);l.position.set(10,9,16),t.add(l);const c=new Lr(4831718,.5);c.position.set(-10,6,-12),t.add(c);const h=Wg(26,84);h.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy());const u=new Zt({map:h,metalness:.08,roughness:.88,color:15002344}),f=new ft(new Ti(86,86),u);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,t.add(f);const d=new ft(new Xr(230,48),new Zt({color:329737,roughness:1}));d.rotation.x=-Math.PI/2,d.position.y=-.04,t.add(d),$n(128);const g=new ft(new Hs(30,62,64),new Ve({color:329480,transparent:!0,opacity:.62,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.012,t.add(g);const v=new kt;t.add(v);for(let I=0;I<14;I++){const F=I/14*Math.PI*2+.12,z=new ft(new nn(2.6,.05,.46),i.hazard);z.position.set(Math.cos(F)*25.2,.03,Math.sin(F)*25.2),z.rotation.y=-F+Math.PI/2,z.rotation.z=0,z.receiveShadow=!0,v.add(z)}const m=[[.22,31.5,"#3d5a62","HELIX"],[.75,33,"#7a3f26","CARGO"],[1.35,30.4,"#4d5638","S-09"],[2.05,32.5,"#324853","HELIX"],[2.75,31,"#6f3a24","BIOHAZ"],[3.45,32.2,"#3b565e","CARGO"],[4.15,31.2,"#545a36","S-09"],[4.85,32.8,"#784026","HELIX"],[5.55,30.8,"#36505a","CARGO"],[6.05,33.2,"#6a3a27","HELIX"]];for(const[I,F,z,N]of m){const V=Kg(i,z,N);V.position.set(Math.cos(I)*F,0,Math.sin(I)*F),V.rotation.y=-I+Math.PI/2+O(-.08,.08),v.add(V)}for(let I=0;I<16;I++){const F=I/16*Math.PI*2+.19;if(I%5===2)continue;const z=26.1+O(-.15,.25),N=$g(i,O(2.8,3.6));N.position.set(Math.cos(F)*z,0,Math.sin(F)*z),N.rotation.y=-F+Math.PI/2+O(-.12,.12),v.add(N)}for(let I=0;I<12;I++){const F=I/12*Math.PI*2+.42;if(I%4===1)continue;const z=28.4,N=t1(i,3.4,2.5);N.position.set(Math.cos(F)*z,0,Math.sin(F)*z),N.rotation.y=-F+Math.PI/2,v.add(N)}for(const[I,F,z]of[[-21.5,-14.5,7.5],[20.8,-16.2,6.2],[22.2,11.8,8],[-22.6,10.4,6.8],[-8.5,-25.6,7.2],[10.5,-26.2,6.5]]){const N=jg(i,z);N.position.set(I,0,F),N.rotation.y=O(0,3),v.add(N)}const p=[],M=[];[.55,1.62,2.75,3.9,5.02].forEach((I,F)=>{const N=Jg(i);N.position.set(Math.cos(I)*27.4,0,Math.sin(I)*27.4);const V=-Math.cos(I),K=-Math.sin(I);N.rotation.y=Math.atan2(V,K),v.add(N);const W=new Os(16762762,n?46:74,30,2);W.position.set(Math.cos(I)*(27.4-4.4),6.6,Math.sin(I)*(27.4-4.4)),t.add(W)}),[.35,1.45,2.35,3.55,4.55,5.65].forEach(I=>{const z=Zg(i,null,!0);z.position.set(Math.cos(I)*24.35,0,Math.sin(I)*24.35),z.rotation.y=O(0,3),v.add(z),(z.userData.flames||[]).forEach(V=>p.push({sprite:V,base:V.scale.x,phase:O(0,9),y:V.position.y}));const N=new Os(16738850,n?14:24,11,2);N.position.set(Math.cos(I)*(24.35-.4),1.6,Math.sin(I)*(24.35-.4)),t.add(N),M.push({light:N,base:N.intensity,phase:O(0,9)})});for(const[I,F,z]of[[-27.5,4.2,.7],[11.5,-28.6,1.9],[27.2,-6.5,-.5]]){const N=Qg(i);N.position.set(I,0,F),N.rotation.y=z,v.add(N)}const w=e1(i);w.position.set(-11.5,0,-31.5),w.rotation.y=.12,v.add(w);for(const[I,F,z]of[[-24.2,-6.4,1.15],[24,3.2,1],[6,-24.6,1.2],[-15.5,21,1.1],[17.8,17.2,.95],[-3.2,25,1.05],[25.6,-13.4,1],[-25.6,16,1]]){const N=i1(i);N.position.set(I,0,F),N.scale.setScalar(z),N.rotation.y=O(0,6),v.add(N)}const R=n1();t.add(R);const A=new Ve({color:3020041,transparent:!0,opacity:.5,blending:Be,depthWrite:!1,side:We,fog:!1}),_=new Ve({color:797240,transparent:!0,opacity:.42,blending:Be,depthWrite:!1,side:We,fog:!1});t.add(new ft(new rs(190,24,12,0,Math.PI*2,Math.PI*.36,Math.PI*.22),A)),t.add(new ft(new rs(186,24,12,0,Math.PI*2,Math.PI*.1,Math.PI*.25),_));const x=$n(128),b=new Pn({map:x,color:2837077,transparent:!0,opacity:.11,depthWrite:!1});for(let I=0;I<10;I++){const F=I/10*Math.PI*2+O(-.2,.2),z=O(26,36),N=new Ln(b);N.position.set(Math.cos(F)*z,O(1.2,2.6),Math.sin(F)*z);const V=O(14,24);N.scale.set(V*1.8,V*.6,1),t.add(N)}function P(I,F){for(const z of p){const N=.82+Math.sin(F*9+z.phase)*.12+Math.sin(F*17+z.phase*2)*.07;z.sprite.scale.set(z.base*N,z.base*(1.15+Math.sin(F*11+z.phase)*.13),1),z.sprite.material.opacity=.62+Math.sin(F*13+z.phase)*.2}for(const z of M)z.light.intensity=z.base*(.82+Math.sin(F*10+z.phase)*.14+Math.sin(F*23+z.phase)*.06)}return{M:i,ground:f,moon:a,hemi:r,warmKey:l,coolRim:c,update:P,props:v}}class o1{constructor(t,e=520){this.max=e,this.cursor=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.data=[];for(let r=0;r<e;r++)this.pos[r*3+1]=-999,this.data.push({life:0,max:1,vx:0,vy:0,vz:0,g:0,drag:0});const n=new Le;n.setAttribute("position",new je(this.pos,3)),n.setAttribute("color",new je(this.col,3));const i=new Xo({size:.24,map:$n(64),vertexColors:!0,transparent:!0,blending:Be,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.points=new oh(n,i),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points)}spawnBurst(t,e,n,i,r=8,a=4,o={}){const l=new Gt(i),{life:c=.45,lifeVar:h=.5,up:u=.5,gravity:f=7,spread:d=1,drag:g=1.6,dir:v=null,bright:m=1.4}=o;for(let p=0;p<r;p++){const M=this.cursor;this.cursor=(this.cursor+1)%this.max;const E=this.data[M],y=Math.random()*Math.PI*2,w=a*O(.35,1);let R=Math.cos(y)*w*d,A=Math.sin(y)*w*d,_=O(-.2,1)*a*u;v&&(R=R*.45+v.x*w,A=A*.45+v.z*w,_+=(v.y||0)*w),E.vx=R,E.vy=_,E.vz=A,E.g=f,E.drag=g,E.max=c*O(1-h*.5,1+h*.5),E.life=E.max,this.pos[M*3]=t,this.pos[M*3+1]=e,this.pos[M*3+2]=n;const x=m*O(.7,1.4);this.col[M*3]=l.r*x,this.col[M*3+1]=l.g*x,this.col[M*3+2]=l.b*x}}update(t){const e=this.pos,n=this.data;let i=!1;for(let r=0;r<this.max;r++){const a=n[r];if(a.life<=0){e[r*3+1]>-500&&(e[r*3+1]=-999);continue}if(i=!0,a.life-=t,a.life<=0){e[r*3+1]=-999;continue}const o=Math.exp(-a.drag*t);a.vx*=o,a.vz*=o,a.vy=a.vy*o-a.g*t,e[r*3]+=a.vx*t,e[r*3+1]+=a.vy*t,e[r*3+2]+=a.vz*t,e[r*3+1]<.03&&(e[r*3+1]=.03,a.vy*=-.3,a.vx*=.6,a.vz*=.6);const l=Math.max(0,a.life/a.max),c=l*l;this.col[r*3]*=.9+.1*c,this.col[r*3+1]*=.87+.13*c,this.col[r*3+2]*=.85+.15*c}(i||this._wasDirty)&&(this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0),this._wasDirty=i}clear(){for(let t=0;t<this.max;t++)this.data[t].life=0,this.pos[t*3+1]=-999;this.points.geometry.attributes.position.needsUpdate=!0}}class l1{constructor(t,e=40){this.pool=[];const n=new Je(.5,.5,1,6,1,!0);n.rotateX(Math.PI/2);for(let i=0;i<e;i++){const r=new Ve({color:16777215,transparent:!0,opacity:0,blending:Be,depthWrite:!1,toneMapped:!1,side:Ke}),a=new ft(n,r);a.visible=!1,a.frustumCulled=!1,a.renderOrder=6,t.add(a),this.pool.push({mesh:a,mat:r,life:0,max:.1,w:.05})}this.cursor=0}fire(t,e,n,i,r,a,o=16760944,l=.05,c=.085,h=1.4){const u=this.pool[this.cursor];this.cursor=(this.cursor+1)%this.pool.length;const f=i-t,d=r-e,g=a-n,v=Math.hypot(f,d,g)||.01;u.mesh.position.set(t+f/2,e+d/2,n+g/2),u.mesh.lookAt(i,r,a),u.mesh.scale.set(l,l,v),u.mat.color.set(o).multiplyScalar(2.2),u.mat.opacity=h,u.mesh.visible=!0,u.life=c,u.max=c,u.w=l,u.baseOpacity=h}update(t){for(const e of this.pool){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.mesh.visible=!1;continue}const n=e.life/e.max;e.mat.opacity=e.baseOpacity*n}}}function c1(){const s=Co(256);s.repeat.set(2,2);const t=(n,i)=>_i(n,i),e=n=>new Zt(n);return{body:e({map:t("#46525b",{chips:"#805634",dark:"#0c0f11"}),bumpMap:s,bumpScale:.04,metalness:.9,roughness:.33}),bodyDark:e({map:t("#232a2f",{chips:"#5b4531",dark:"#060708"}),bumpMap:s,bumpScale:.04,metalness:.86,roughness:.42}),orange:e({map:t("#cc6423",{chips:"#6a3b1e",dark:"#1a1a18"}),bumpMap:s,bumpScale:.035,metalness:.58,roughness:.43}),yellow:e({map:t("#d3a127",{chips:"#584521",dark:"#191814"}),bumpMap:s,bumpScale:.03,metalness:.52,roughness:.48}),steel:e({map:t("#8a959a",{chips:"#5d4c3d",dark:"#1b1e20",scratch:.5}),bumpMap:s,bumpScale:.025,metalness:.97,roughness:.24}),chrome:e({color:13160658,metalness:1,roughness:.13}),dark:e({color:856082,metalness:.72,roughness:.5}),polymer:e({color:1448219,metalness:.12,roughness:.72}),rubber:e({color:658188,metalness:.04,roughness:.94}),copper:e({color:12151605,metalness:.96,roughness:.27}),brass:e({color:12950853,metalness:.95,roughness:.26}),glowCyan:Fe(5628671,2.1),glowOrange:Fe(16744998,2),glowWhite:Fe(14219007,2.3),glowRed:Fe(16727578,2),glowGreen:Fe(9305914,1.9),glass:new Zt({color:1785162,metalness:.6,roughness:.08,transparent:!0,opacity:.65})}}let C=null;function Ai(s,t,e,n=0,i=0,r=0,a=0,o=0,l=0){const c=new ft(t,e);return c.position.set(n,i,r),c.rotation.set(a,o,l),c.castShadow=!0,c.receiveShadow=!0,s.add(c),c}function et(s,t,e,n,i,r,a,o,l=0,c=0,h=0){return Ai(s,new nn(e,n,i),t,r,a,o,l,c,h)}function nt(s,t,e,n,i,r,a,o,l,c=0,h=0,u=0){return Ai(s,new Gs(e,n,i,2,Math.min(r,e/2.05,n/2.05,i/2.05)),t,a,o,l,c,h,u)}function te(s,t,e,n,i,r,a,o=24,l=e){const c=new Je(l,e,n,o);return Ai(s,c,t,i,r,a,0,0,Math.PI/2)}function le(s,t,e,n,i,r,a,o=28,l=e){const c=new Je(l,e,n,o);return Ai(s,c,t,i,r,a,Math.PI/2,0,0)}function Ji(s,t,e,n,i,r,a,o=10,l=28){return Ai(s,new fn(e,n,o,l),t,i,r,a,0,Math.PI/2,0)}function wc(s,t,e,n,i,r,a,o=10,l=28){return Ai(s,new fn(e,n,o,l),t,i,r,a)}function mi(s,t,e,n,i,r,a,o=28){return le(s,t,e,n,i,r,a,o)}function Xs(s,t,e,n,i,r,a,o=Math.PI,l=0){return Ai(s,new fn(e,n,8,18,o),t,i,r,a,0,0,l)}function Ie(s,t,e,n,i,r=1.2,a=.5,o=null){const l=new Ln(new Pn({map:o||Ie.tex,color:t,blending:Be,transparent:!0,opacity:a,depthWrite:!1}));return l.position.set(e,n,i),l.scale.set(r,r,1),s.add(l),l}Ie.tex=null;function h1(s,t,e,n,i=.026){for(const[r,a]of t)le(s,e,i,.035,r,a,n,8)}function u1(s){const t=new kt,e=Me[s],n={};for(const a of e.parts){const o=new kt;o.visible=!1,n[a.id]={group:o,offset:new D},t.add(o)}return{root:t,def:e,parts:n,P:a=>n[a].group,off:(a,o,l,c)=>{n[a].offset.set(o,l,c)},sockets:[],glows:[],halfW:3.3,halfH:1}}function d1(s){const{P:t,off:e}=s,n=t("receiver");e("receiver",0,-1.2,.25),nt(n,C.body,1.66,.5,.36,.055,.18,.14,0),nt(n,C.bodyDark,.8,.14,.28,.035,.34,.41,0);for(let h=-.02;h<=.72;h+=.12)et(n,C.dark,.07,.045,.22,h,.495,0);nt(n,C.orange,.62,.22,.045,.02,.06,.055,.19),nt(n,C.orange,.2,.09,.05,.02,-.34,.2,.19),et(n,C.dark,.38,.13,.025,.42,.25,.19),nt(n,C.steel,.25,.09,.05,.02,.44,.26,.205),et(n,C.dark,.2,.025,.05,.55,.3,.24,0,0,-.1),et(n,C.dark,.32,.045,.16,-.02,-.09,-.02),nt(n,C.bodyDark,.3,.19,.31,.03,.06,-.09,0),le(n,C.steel,.07,.05,-.2,.02,.22,16),et(n,C.orange,.14,.035,.04,-.2,.02,.235,0,0,.5),le(n,C.steel,.045,.04,.5,.06,.21,12),le(n,C.steel,.045,.04,-.12,.2,.225,12),nt(n,C.polymer,.23,.56,.27,.055,-.32,-.3,0,0,0,-.26);for(let h=0;h<4;h++)et(n,C.bodyDark,.2,.028,.03,-.34-h*.013,-.17-h*.09,.135,0,0,-.26);nt(n,C.orange,.25,.055,.285,.02,-.45,-.555,0,0,0,-.26),Xs(n,C.bodyDark,.15,.026,-.1,-.1,0,Math.PI,-Math.PI/2),et(n,C.bodyDark,.36,.04,.08,-.13,-.115,0),et(n,C.steel,.045,.16,.05,-.1,-.03,0,0,0,.25),h1(n,[[-.4,.2],[.67,.33],[.67,-.02],[-.28,.33]],C.steel,.205,.032),s.glows.push(Ie(n,5628671,-.2,.12,.25,.55,.4));const i=t("barrel");e("barrel",2.7,.55,.1),te(i,C.dark,.075,.32,1.16,.17,0),nt(i,C.body,.36,.34,.34,.045,1.12,.15,0),te(i,C.steel,.058,1.48,1.92,.17,0),et(i,C.steel,.16,.05,.16,1.86,.285,0),et(i,C.bodyDark,.3,.2,.22,1.92,.24,0),te(i,C.bodyDark,.13,.22,2.08,.24,0,16),le(i,C.steel,.065,.12,2.08,.385,0,14),et(i,C.steel,.08,.24,.1,2.24,.3,0),et(i,C.bodyDark,.46,.1,.22,2.52,.17,0),te(i,C.dark,.095,.34,2.59,.17,0,20);for(const h of[2.5,2.61,2.71])te(i,C.steel,.105,.035,h,.17,0,20);for(const h of[2.585,2.69])et(i,C.dark,.04,.13,.22,h,.17,0);const r=t("piston");e("piston",1.6,1,.25),te(r,C.steel,.035,.92,1.5,.31,.065),te(r,C.copper,.05,.3,1.16,.31,.065);for(let h=0;h<8;h++)Ji(r,C.steel,.062,.014,1.34+h*.075,.31,.065,8,16);nt(r,C.body,.22,.17,.26,.03,1.92,.3,.02);const a=t("handguard");e("handguard",1.8,-.35,.45),nt(a,C.orange,.98,.33,.32,.055,1.44,.2,0),nt(a,C.body,.92,.07,.22,.02,1.44,.385,0);for(let h=1.06;h<=1.85;h+=.14)et(a,C.dark,.075,.04,.2,h,.43,0);for(const h of[1.22,1.44,1.66])et(a,C.dark,.14,.05,.025,h,.25,.166),et(a,C.dark,.14,.05,.025,h,.14,.166);et(a,C.bodyDark,.06,.34,.34,1.93,.2,0),le(a,C.steel,.04,.04,1.05,.1,.17,12);const o=t("mag");e("mag",.25,-1.8,.3),nt(o,C.bodyDark,.25,.55,.25,.035,.02,-.38,0,0,0,.08),nt(o,C.body,.26,.42,.26,.035,-.03,-.82,0,0,0,.22),nt(o,C.orange,.27,.07,.27,.02,-.105,-1.05,0,0,0,.22);for(let h=0;h<4;h++)et(o,C.dark,.23,.025,.04,0+h*.016,-.6-h*.105,.13,0,0,.18);et(o,C.steel,.16,.11,.2,.02,-.07,0);const l=t("stock");e("stock",-2.6,.4,.3),nt(l,C.polymer,1.25,.29,.29,.07,-1.32,.18,0),nt(l,C.orange,.55,.09,.3,.03,-1.75,.31,0),et(l,C.bodyDark,.95,.065,.2,-1.3,-.02,0,0,0,-.11),et(l,C.bodyDark,.76,.07,.2,-1.32,-.15,0,0,0,.25),nt(l,C.rubber,.16,.72,.35,.035,-2.05,-.02,0,0,0,-.06),nt(l,C.bodyDark,.17,.6,.32,.03,-1.99,0,0,0,0,-.06),le(l,C.steel,.055,.1,-2.18,.2,0,14),nt(l,C.body,.3,.24,.34,.04,-.66,.13,0),le(l,C.steel,.075,.08,-.64,.3,.15,14);const c=t("optic");return e("optic",.2,1.55,.3),nt(c,C.bodyDark,.62,.09,.24,.025,.27,.53,0),nt(c,C.body,.42,.26,.3,.045,.28,.68,0),et(c,C.dark,.3,.17,.04,.28,.69,.155),et(c,C.glowCyan,.22,.11,.02,.28,.695,.175),et(c,C.orange,.1,.32,.32,.1,.69,0),et(c,C.orange,.1,.32,.32,.46,.69,0),le(c,C.steel,.055,.1,.28,.545,.12,14),le(c,C.steel,.045,.08,.55,.69,.1,12),s.glows.push(Ie(c,5628671,.28,.7,.24,.6,.35)),s.sockets=[{x:.68,y:.06,z:.235,label:"TRUNNION"},{x:1.94,y:.36,z:.255,label:"GAS BLOCK"},{x:1.22,y:.1,z:.225,label:"HANDGUARD"},{x:-.62,y:.31,z:.235,label:"STOCK HINGE"},{x:.46,y:.55,z:.265,label:"OPTIC RAIL"}],s.halfW=2.95,s.halfH=1.05,s.centerX=.25,s.centerY=-.02,s}function f1(s){const{P:t,off:e}=s,n=t("receiver");e("receiver",0,-1.2,.25),nt(n,C.body,1.62,.56,.4,.07,.2,.14,0),nt(n,C.bodyDark,.74,.12,.3,.035,.32,.44,0),nt(n,C.orange,.56,.2,.05,.025,.02,.09,.2),nt(n,C.orange,.36,.14,.05,.025,.55,.27,.2),et(n,C.dark,.42,.14,.03,.42,.27,.21),nt(n,C.steel,.28,.1,.055,.02,.44,.28,.225);for(let c=0;c<4;c++)et(n,C.dark,.07,.035,.22,.02+c*.12,.515,0);et(n,C.steel,.18,.07,.1,.7,.37,.17,0,0,-.1),le(n,C.steel,.075,.055,-.22,.04,.22,16),et(n,C.orange,.15,.04,.045,-.22,.04,.24,0,0,.45);for(const c of[-.45,.86])le(n,C.steel,.04,.04,c,.41,.17,12);nt(n,C.polymer,.25,.56,.27,.055,-.3,-.3,0,0,0,-.3);for(let c=0;c<4;c++)et(n,C.bodyDark,.21,.03,.03,-.33-c*.016,-.17-c*.09,.135,0,0,-.3);nt(n,C.orange,.26,.055,.285,.02,-.44,-.56,0,0,0,-.3),Xs(n,C.bodyDark,.15,.028,-.08,-.1,0,Math.PI,-Math.PI/2),et(n,C.bodyDark,.36,.04,.08,-.11,-.115,0),et(n,C.steel,.05,.16,.05,-.08,-.03,0,0,0,.28),s.glows.push(Ie(n,16747050,.02,.1,.28,.7,.3));const i=t("barrels");e("barrels",3,.45,.15),te(i,C.body,.34,.3,.98,.13,0,24),te(i,C.steel,.072,1.86,1.98,.245,0),te(i,C.steel,.072,1.86,1.98,.02,0),et(i,C.bodyDark,1.74,.045,.13,2,.135,0),nt(i,C.orange,.75,.055,.15,.02,1.55,.375,0),nt(i,C.body,.13,.34,.27,.03,2.18,.13,0),et(i,C.steel,.09,.072,.3,2.2,.13,0);for(const c of[2.25,2.36])te(i,C.dark,.084,.035,c,.245,0);te(i,C.steel,.032,.1,2.88,.245,0,12),te(i,C.steel,.032,.1,2.88,.02,0,12),et(i,C.orange,.25,.06,.28,1.25,.37,0);const r=t("pump");e("pump",1.55,-.45,.5),nt(r,C.orange,1.08,.3,.44,.07,1.62,-.13,0);for(let c=0;c<8;c++)et(r,C.dark,.045,.26,.46,1.2+c*.12,-.13,0),et(r,C.orange,.05,.27,.465,1.26+c*.12,-.13,0);nt(r,C.body,.36,.09,.3,.03,1.12,.04,0);const a=t("tube");e("tube",1.2,-1.35,.25),te(a,C.bodyDark,.082,1.7,1.68,-.19,0),te(a,C.steel,.092,.14,2.56,-.19,0,20),te(a,C.orange,.098,.06,2.44,-.19,0,20);for(const c of[1.03,2.08])nt(a,C.body,.11,.26,.26,.025,c,-.02,0);et(a,C.steel,.06,.25,.2,2.6,-.19,0);const o=t("stock");e("stock",-2.6,.35,.3),nt(o,C.body,.35,.3,.36,.05,-.67,.13,0),nt(o,C.polymer,.95,.24,.3,.065,-1.2,.16,0,0,0,.05),nt(o,C.polymer,.62,.56,.34,.08,-1.86,.04,0,0,0,-.14),nt(o,C.orange,.55,.1,.35,.035,-1.82,.27,0,0,0,-.14),nt(o,C.rubber,.17,.72,.38,.04,-2.18,-.01,0,0,0,-.14),et(o,C.bodyDark,.34,.06,.37,-2.06,-.17,0,0,0,-.14);for(const[c,h]of[[-1.75,.2],[-1.85,.12],[-1.6,.28]])le(o,C.steel,.04,.04,c,h,.18,12);nt(o,C.bodyDark,.62,.16,.3,.04,-1.25,-.08,0,0,0,-.15);const l=t("choke");e("choke",2.8,.3,.35),nt(l,C.bodyDark,.36,.5,.36,.065,2.9,.13,0),nt(l,C.orange,.1,.54,.38,.035,2.79,.13,0);for(const c of[.24,.02])te(l,C.steel,.085,.05,3.1,c,0,20);for(const c of[2.85,2.96])et(l,C.dark,.055,.07,.4,c,.3,0),et(l,C.dark,.055,.07,.4,c,.07,0);for(const c of[2.86,2.97])et(l,C.dark,.055,.17,.3,c,.13,0);return et(l,C.steel,.36,.06,.22,2.92,.4,0),s.sockets=[{x:.62,y:.3,z:.235,label:"LOCKING LUG"},{x:2.2,y:.13,z:.19,label:"BARREL CLAMP"},{x:1.18,y:.12,z:.2,label:"PUMP CARRIER"},{x:2.56,y:-.19,z:.12,label:"TUBE CAP"},{x:-.62,y:.32,z:.215,label:"STOCK BRACE"},{x:2.86,y:.36,z:.21,label:"CHOKE COLLAR"}],s.halfW=3.25,s.halfH=1.05,s.centerX=.32,s.centerY=-.02,s}function p1(s){const{P:t,off:e}=s,n=t("receiver");e("receiver",0,-1.2,.25),nt(n,C.body,1.68,.52,.4,.07,.16,.13,0),nt(n,C.bodyDark,.86,.14,.32,.04,.33,.44,0);for(let h=0;h<6;h++)et(n,C.dark,.07,.04,.22,0+h*.13,.53,0);nt(n,C.orange,.5,.22,.05,.025,0,.05,.205),nt(n,C.bodyDark,.26,.3,.06,.03,.6,.11,.21),et(n,C.yellow,.08,.16,.03,.6,.11,.25);for(const h of[.3,.42])et(n,C.steel,.05,.14,.03,h,.1,.24);nt(n,C.orange,.18,.1,.05,.02,-.5,.25,.205),le(n,C.steel,.05,.05,-.4,.05,.22,12);for(let h=0;h<4;h++)et(n,C.dark,.04,.15,.06,.68,.22-h*.075,.2);nt(n,C.polymer,.25,.56,.28,.055,-.31,-.3,0,0,0,-.3);for(let h=0;h<4;h++)et(n,C.bodyDark,.21,.03,.03,-.34-h*.016,-.17-h*.09,.14,0,0,-.3);nt(n,C.glowCyan,.06,.2,.29,.02,-.3,-.3,0,0,0,-.3),nt(n,C.bodyDark,.28,.07,.3,.025,-.4,-.5,0,0,0,-.3),Xs(n,C.bodyDark,.15,.028,-.08,-.1,0,Math.PI,-Math.PI/2),et(n,C.bodyDark,.36,.04,.08,-.11,-.115,0),et(n,C.steel,.05,.16,.05,-.08,-.03,0,0,0,.28),et(n,C.glowCyan,.3,.03,.03,.35,.2,.215),s.glows.push(Ie(n,5233919,.35,.2,.28,.95,.35));const i=t("barrel");e("barrel",2.9,.45,.12),te(i,C.bodyDark,.22,.3,1.13,.18,0,20),nt(i,C.steel,1.95,.17,.24,.035,1.98,.18,0),et(i,C.copper,1.84,.05,.28,1.98,.275,0),et(i,C.bodyDark,1.72,.1,.18,1.98,.07,0);for(const h of[1.2,2.76])nt(i,C.orange,.1,.22,.31,.025,h,.18,0);for(const h of[1.5,1.8,2.1,2.4])et(i,C.glowCyan,.035,.05,.25,h,.27,0);et(i,C.steel,.08,.06,.08,2.76,.4,0);const r=t("coils");e("coils",1.9,1,.3);const a=[1.35,1.68,2.01,2.34,2.64];for(let h=0;h<a.length;h++)Ji(r,h%2===0?C.copper:C.steel,.225,.05,a[h],.18,0,12,30),Ji(r,C.glowCyan,.185,.024,a[h]+.028,.18,0,8,24),et(r,C.bodyDark,.075,.42,.16,a[h],0,0,0,0,0),le(r,C.brass,.036,.05,a[h],.41,.03,10);et(r,C.bodyDark,1.68,.08,.2,2,-.04,0),s.glows.push(Ie(r,4184575,2,.18,.2,1.8,.22));const o=t("core");e("core",.3,1.25,.35),te(o,C.glowCyan,.135,1.18,.22,.62,.02,24),te(o,C.glass,.155,1.05,.22,.62,.02,24),te(o,C.steel,.17,.16,-.42,.62,.02,24),te(o,C.steel,.17,.16,.86,.62,.02,24);for(const h of[-.24,.12,.48])Ji(o,C.copper,.175,.028,h,.62,.02,10,28);for(const h of[-1,1])et(o,C.bodyDark,.9,.045,.05,.22,.62+h*.18,.02);nt(o,C.bodyDark,.24,.17,.34,.035,.22,.43,0),nt(o,C.orange,.42,.065,.24,.02,.22,.82,0),le(o,C.brass,.035,.42,-.2,.62,.17,12),s.glows.push(Ie(o,4579583,.22,.62,.22,2,.42));const l=t("stock");e("stock",-2.6,.35,.3),nt(l,C.body,.4,.34,.38,.055,-.6,.14,0),et(l,C.polymer,1.35,.14,.22,-1.35,.29,0),et(l,C.polymer,1.4,.13,.22,-1.35,-.04,0,0,0,-.05),nt(l,C.polymer,.48,.18,.28,.04,-1.14,.125,0,0,0,.12),et(l,C.orange,.5,.07,.26,-1.5,.29,0),et(l,C.glowCyan,.32,.04,.23,-1.38,.29,0),nt(l,C.rubber,.2,.76,.38,.045,-2.12,.05,0,0,0,-.06),nt(l,C.bodyDark,.16,.64,.33,.035,-2.03,.06,0,0,0,-.06),et(l,C.steel,.07,.44,.12,-1.72,.14,0,0,0,.22);for(const[h,u]of[[-1.95,.35],[-1.95,-.2]])le(l,C.steel,.055,.08,h,u,.1,12);const c=t("fork");e("fork",2.65,.2,.35),nt(c,C.bodyDark,.26,.46,.36,.055,2.86,.18,0),nt(c,C.orange,.09,.5,.38,.03,2.79,.18,0),et(c,C.steel,.64,.09,.16,3.22,.38,0),et(c,C.steel,.64,.09,.16,3.22,-.02,0),et(c,C.glowCyan,.58,.045,.06,3.22,.38,.09),et(c,C.glowCyan,.58,.045,.06,3.22,-.02,.09),et(c,C.bodyDark,.12,.52,.22,3,.18,0),le(c,C.brass,.06,.3,3.18,.18,.02,14),te(c,C.glowWhite,.06,.74,3.26,.18,.02,16);for(const h of[.34,.02])le(c,C.steel,.035,.06,3.48,h,.09,10);return s.glows.push(Ie(c,4579583,3.32,.18,.18,1.3,.38)),s.sockets=[{x:.6,y:.33,z:.245,label:"BUS BAR"},{x:2.1,y:.42,z:.175,label:"RAIL CLAMP"},{x:2,y:-.06,z:.16,label:"COIL MOUNT"},{x:-.5,y:.38,z:.225,label:"CORE RETAINER"},{x:-.62,y:.31,z:.225,label:"STOCK YOKE"},{x:1.17,y:.03,z:.18,label:"FORK COLLAR"}],s.halfW=3.5,s.halfH=1.15,s.centerX=.62,s.centerY=.05,s}function m1(s){const{P:t,off:e}=s,n=t("receiver");e("receiver",0,-1.2,.25),nt(n,C.body,1.82,.68,.48,.08,.08,.16,0),nt(n,C.bodyDark,.9,.14,.36,.045,.22,.47,0),nt(n,C.orange,.72,.3,.06,.035,.12,.17,.255),nt(n,C.bodyDark,.42,.16,.07,.03,.64,.14,.255);for(let h=0;h<5;h++)et(n,C.dark,.05,.1,.03,.5+h*.075,.14,.295);for(let h=0;h<4;h++)et(n,C.dark,.06,.04,.24,-.25+h*.13,.545,0);nt(n,C.bodyDark,.3,.18,.35,.035,.86,.16,0);for(const[h,u]of[[-.55,.37],[.75,.35],[.78,-.08],[-.62,-.06],[.42,.42]])le(n,C.steel,.045,.04,h,u,.275,12);nt(n,C.polymer,.26,.56,.29,.06,-.42,-.33,0,0,0,-.28);for(let h=0;h<4;h++)et(n,C.bodyDark,.22,.03,.03,-.45-h*.016,-.2-h*.09,.145,0,0,-.28);nt(n,C.orange,.27,.06,.3,.025,-.56,-.58,0,0,0,-.28),Xs(n,C.bodyDark,.16,.03,-.16,-.12,0,Math.PI,-Math.PI/2),et(n,C.bodyDark,.36,.045,.09,-.19,-.135,0),et(n,C.steel,.055,.18,.055,-.16,-.04,0,0,0,.25),et(n,C.yellow,.3,.07,.035,-.48,.1,.245,0,0,-.2),s.glows.push(Ie(n,16751154,.1,.15,.34,.9,.28));const i=t("cluster");e("cluster",3.1,.5,.2),te(i,C.bodyDark,.26,.24,1.08,.16,0,24);const r=[[.16,.09],[.16,0],[.16,-.09],[.31,.05],[.31,-.05],[.02,.03]];for(const[h,u]of r)te(i,C.steel,.048,1.92,2.03,h,u,16),te(i,C.dark,.058,.13,2.96,h,u,16),te(i,C.dark,.052,.04,2.9,h,u,16);for(const h of[1.42,2.18,2.78]){te(i,C.body,.215,.075,h,.16,0,28),te(i,C.bodyDark,.225,.035,h-.055,.16,0,28);for(let u=0;u<6;u++){const f=u*Math.PI/3+.2;le(i,C.steel,.035,.06,h,.16+Math.sin(f)*.16,Math.cos(f)*.16+.02,8)}}nt(i,C.orange,.9,.07,.3,.025,1.78,.37,0),nt(i,C.bodyDark,.78,.09,.34,.03,1.78,.02,0),et(i,C.glowOrange,.55,.035,.035,1.75,.43,.08),s.glows.push(Ie(i,16747562,2.98,.16,.15,1.5,.22));const a=t("drum");e("drum",.2,-1.7,.4),mi(a,C.bodyDark,.6,.44,.12,-.36,.02,36),mi(a,C.body,.56,.06,.12,-.36,.26,36),mi(a,C.orange,.42,.075,.12,-.36,.285,36),mi(a,C.bodyDark,.24,.08,.12,-.36,.295,28),mi(a,C.steel,.1,.12,.12,-.36,.31,16),wc(a,C.steel,.5,.035,.12,-.36,.28),wc(a,C.steel,.33,.025,.12,-.36,.3);for(let h=0;h<6;h++){const u=h*Math.PI/3+.3;le(a,C.steel,.035,.05,.12+Math.cos(u)*.33,-.36+Math.sin(u)*.33,.325,8)}nt(a,C.bodyDark,.38,.32,.36,.04,.56,-.06,0);for(let h=0;h<3;h++)et(a,C.brass,.055,.17,.08,.46+h*.075,.06,.2,0,0,.2);s.glows.push(Ie(a,16753210,.12,-.36,.37,1.2,.25));const o=t("motor");e("motor",-1.2,.45,.45),le(o,C.body,.22,.25,-.48,.14,.21,28),le(o,C.copper,.15,.27,-.48,.14,.22,28),le(o,C.bodyDark,.09,.3,-.48,.14,.23,20),mi(o,C.orange,.11,.05,-.48,.14,.4,20),mi(o,C.glowCyan,.045,.06,-.48,.14,.42,16);for(let h=0;h<8;h++){const u=h*Math.PI/4;et(o,C.bodyDark,.055,.1,.06,-.48+Math.cos(u)*.2,.14+Math.sin(u)*.2,.32,0,0,u)}nt(o,C.bodyDark,.3,.26,.22,.035,-.06,.1,.2),s.glows.push(Ie(o,5234687,-.48,.14,.44,1,.4));const l=t("handle");e("handle",.2,1.5,.25),nt(l,C.bodyDark,1.8,.11,.22,.035,.3,.66,0);for(let h=-.45;h<=1;h+=.13)et(l,C.dark,.07,.04,.2,h,.73,0);for(const h of[-.25,.95])nt(l,C.body,.2,.22,.26,.035,h,.55,0);te(l,C.polymer,.115,.55,.32,.77,0,20);for(let h=.08;h<=.58;h+=.1)Ji(l,C.dark,.12,.018,h,.77,0,8,20);for(const h of[-.09,.73])le(l,C.steel,.045,.05,h,.74,.12,12);const c=t("stock");e("stock",-2.7,.35,.3),nt(c,C.body,.34,.42,.4,.055,-.78,.2,0),et(c,C.bodyDark,1.25,.12,.26,-1.5,.35,0,0,0,-.06),et(c,C.steel,1.2,.075,.22,-1.46,.05,0,0,0,.2),nt(c,C.polymer,.45,.16,.3,.04,-1.22,.28,0,0,0,.12),nt(c,C.bodyDark,.15,.78,.38,.04,-2.18,.13,0,0,0,-.06),nt(c,C.rubber,.16,.84,.4,.045,-2.29,.13,0,0,0,-.06),et(c,C.orange,.34,.09,.28,-1.84,.36,0,0,0,.02),et(c,C.yellow,.08,.42,.09,-1.46,.2,0,0,0,.38);for(const[h,u]of[[-2.04,.36],[-2.04,-.15],[-1,.34]])le(c,C.steel,.045,.06,h,u,.16,12);return s.sockets=[{x:.56,y:.35,z:.3,label:"GEARBOX COVER"},{x:1.42,y:.42,z:.16,label:"BARREL YOKE"},{x:.5,y:-.19,z:.38,label:"DRUM LATCH"},{x:-.16,y:.33,z:.3,label:"MOTOR MOUNT"},{x:-.48,y:.14,z:.46,label:"DRIVE PIN"},{x:.73,y:.67,z:.16,label:"HANDLE RAIL"},{x:-.74,y:.38,z:.24,label:"STOCK PINTLE"}],s.halfW=3.1,s.halfH=1.2,s.centerX=.25,s.centerY=.04,s}function g1(s){const{P:t,off:e}=s,n=t("receiver");e("receiver",0,-1.25,.25),nt(n,C.body,1.95,.72,.5,.09,.02,.12,0),nt(n,C.bodyDark,1.2,.16,.4,.05,.18,.48,0),nt(n,C.orange,.85,.3,.065,.035,.1,.18,.265),nt(n,C.bodyDark,.52,.2,.075,.035,.62,.16,.265);for(let c=0;c<6;c++)et(n,C.dark,.055,.13,.03,.45+c*.075,.16,.31);for(let c=0;c<5;c++)nt(n,C.steel,.07,.44,.3,.025,-.68,.24-c*.075,0),nt(n,C.bodyDark,.07,.46,.33,.025,-.73,.24-c*.075,0);nt(n,C.bodyDark,.32,.2,.36,.04,.96,.12,0),nt(n,C.orange,.2,.1,.06,.02,-.52,.2,.26);for(const[c,h]of[[-.72,.48],[.72,.36],[.83,-.16],[-.68,-.2],[.36,.42]])le(n,C.steel,.05,.045,c,h,.285,12);nt(n,C.polymer,.28,.6,.31,.065,-.38,-.36,0,0,0,-.26);for(let c=0;c<4;c++)et(n,C.bodyDark,.24,.035,.03,-.41-c*.017,-.21-c*.1,.16,0,0,-.26);nt(n,C.orange,.3,.065,.33,.025,-.52,-.65,0,0,0,-.26),Xs(n,C.bodyDark,.17,.035,-.1,-.12,0,Math.PI,-Math.PI/2),et(n,C.bodyDark,.38,.05,.1,-.13,-.135,0),et(n,C.steel,.06,.19,.06,-.1,-.04,0,0,0,.26),et(n,C.yellow,.35,.07,.03,-.38,.1,.285,0,0,-.2),s.glows.push(Ie(n,16747050,-.2,.2,.34,.9,.28));const i=t("railA");e("railA",2.8,.9,.25),nt(i,C.steel,2.28,.16,.3,.035,2.04,.4,0),et(i,C.glowCyan,1.88,.03,.1,2.06,.33,.12),et(i,C.bodyDark,2.1,.06,.34,2.04,.49,0);for(const c of[1.1,1.88,2.62,3.02])nt(i,C.orange,.1,.21,.33,.03,c,.4,0),le(i,C.steel,.035,.05,c,.4,.17,10);et(i,C.bodyDark,.16,.24,.34,3.13,.4,0);const r=t("railB");e("railB",2.8,-.95,.25),nt(r,C.steel,2.28,.16,.3,.035,2.04,-.08,0),et(r,C.glowCyan,1.88,.03,.1,2.06,-.005,.12),et(r,C.bodyDark,2.1,.06,.34,2.04,-.17,0);for(const c of[1.1,1.88,2.62,3.02])nt(r,C.orange,.1,.21,.33,.03,c,-.08,0),le(r,C.steel,.035,.05,c,-.08,.17,10);et(r,C.bodyDark,.16,.24,.34,3.13,-.08,0),et(r,C.steel,.16,.1,.16,1.22,-.26,0);for(const c of[1.45,1.72,2.25,2.5])et(i,C.glowWhite,.045,.22,.045,c,.16,.12),et(i,C.glowWhite,.045,.22,.045,c,.16,-.12);const a=t("capacitor");e("capacitor",-.4,1.4,.35),nt(a,C.bodyDark,.9,.22,.46,.05,-.28,.46,0);for(const c of[.16,-.16]){te(a,C.body,.19,1.42,-.32,.72,c,24),te(a,C.steel,.215,.16,-1.02,.72,c,24),te(a,C.steel,.215,.16,.38,.72,c,24),te(a,C.orange,.2,.2,-.72,.72,c,24),te(a,C.glowCyan,.205,.14,.2,.72,c,24);for(const h of[-.52,-.28,-.04])Ji(a,C.copper,.215,.032,h,.72,c,10,28)}for(const c of[-.1,.1])et(a,C.bodyDark,.055,.28,.52,c-.32,.6,0);for(const c of[-1,1])te(a,C.copper,.045,.48,.46,.53,c*.13),et(a,C.orange,.2,.09,.5,.5,.5,0),le(a,C.brass,.06,.08,-.32,.93,.24,12);s.glows.push(Ie(a,4971775,-.35,.74,.35,2.3,.34)),s.glows.push(Ie(a,4971775,-.55,.74,-.3,1.8,.26));const o=t("stock");e("stock",-2.7,.35,.3),nt(o,C.body,.38,.52,.42,.06,-.64,.15,0),nt(o,C.polymer,1.1,.3,.36,.075,-1.35,.3,0,0,0,.06),nt(o,C.polymer,.66,.34,.38,.07,-1.74,-.04,0,0,0,-.12),te(o,C.steel,.065,1.25,-1.42,.02,.12,18),te(o,C.copper,.09,.48,-1.2,.02,.12,18),te(o,C.steel,.075,1.05,-1.34,.52,0,18),nt(o,C.orange,.65,.11,.38,.04,-1.5,.42,0,0,0,.06),nt(o,C.rubber,.2,.95,.44,.05,-2.2,.08,0,0,0,-.07),nt(o,C.bodyDark,.15,.84,.38,.04,-2.08,.1,0,0,0,-.07),et(o,C.hazard,.4,.14,.39,-1.92,.24,0,0,0,-.07);for(const[c,h]of[[-1.88,.42],[-1.9,-.2],[-.82,.34]])le(o,C.steel,.05,.06,c,h,.19,12);const l=t("brake");e("brake",3.2,.2,.35),nt(l,C.bodyDark,.46,.74,.46,.08,3.35,.16,0),nt(l,C.orange,.1,.7,.48,.035,3.19,.16,0),nt(l,C.orange,.1,.7,.48,.035,3.52,.16,0);for(const c of[.36,-.04])et(l,C.glowCyan,.26,.11,.48,3.35,c,0),et(l,C.dark,.11,.13,.5,3.35,c,0),et(l,C.steel,.26,.035,.5,3.35,c-.085,0);return nt(l,C.steel,.16,.1,.56,.035,3.35,.16,0),te(l,C.glowWhite,.1,.56,3.36,.16,.32,20),s.glows.push(Ie(l,6480639,3.36,.16,.34,1.6,.3)),s.sockets=[{x:.48,y:.36,z:.33,label:"BREECH LOCK"},{x:2.18,y:.47,z:.22,label:"UPPER RAIL"},{x:2.18,y:-.15,z:.22,label:"LOWER RAIL"},{x:.62,y:.47,z:.34,label:"CAPACITOR BUS"},{x:-.66,y:.42,z:.3,label:"STOCK BRACE"},{x:3.52,y:.47,z:.26,label:"BRAKE PORT"},{x:1,y:-.12,z:.28,label:"GROUND LUG"}],s.halfW=3.65,s.halfH=1.35,s.centerX=.55,s.centerY=.22,s}const v1={rivet:d1,breacher:f1,arc:p1,viper:m1,thunder:g1};function x1(s,t){C=t,Ie.tex||(Ie.tex=$n(96));const e=u1(s);return v1[s](e),{root:e.root,parts:e.parts,sockets:e.sockets,halfW:e.halfW,halfH:e.halfH,centerX:e.centerX,centerY:e.centerY,glows:e.glows}}const Na=s=>1-Math.pow(1-s,3),_1=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;class y1{constructor(t){this.canvas=t,this.active=!1,this.currentId=null,this.time=0,this.orbitY=0,this.orbitX=-.03,this.dragY=0,this.dragX=-.03,this.dragging=!1,this.dragStart=null,this.partAnims=[],this.boltAnims=[],this.flashes=[],this.celebrateT=0,this.socketsVisible=!1,this.particleData=[];const e=new wh({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.outputColorSpace=Ee,e.toneMapping=Gr,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.type=Io,this.renderer=e;const n=Math.max(1,t.parentElement?.clientWidth||600),i=Math.max(1,t.parentElement?.clientHeight||420);e.setSize(n,i,!1);const r=new sh;this.scene=r;const a=new Hr(e),o=Rh("bench");this.envRT=a.fromEquirectangular(o),r.environment=this.envRT.texture,r.environmentIntensity=.85,o.dispose(),a.dispose(),this.camera=new $e(28,n/i,.1,100),this.camera.position.set(.6,1.8,11),r.add(new _h(10470623,1709329,.55));const l=new Ta(16773340,950,40,.62,.55,1.4);l.position.set(-4.8,5.6,8.5),l.target.position.set(0,.2,0),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-5e-4,l.shadow.camera.near=1,l.shadow.camera.far=30,r.add(l,l.target);const c=new Ta(5622271,560,30,.7,.7,1.5);c.position.set(5.5,1.8,3.5),c.target.position.set(0,.2,0),r.add(c,c.target);const h=new Ta(16743216,420,26,.8,.7,1.5);h.position.set(-6.2,-2.2,3),h.target.position.set(0,0,0),r.add(h,h.target);const u=new Lr(8231861,.45);u.position.set(2,4,8),r.add(u);const f=new Os(5232895,14,9,2);f.position.set(0,-1.3,2.2),r.add(f),this.lights={key:l,rimCyan:c,rimOrange:h},this.mats=c1(),this.glowTex=$n(96),this.models={},this.gunRoot=new kt,r.add(this.gunRoot);const d=new kt;r.add(d);const g=new Zt({color:1185820,metalness:.85,roughness:.38,envMapIntensity:.8}),v=new ft(new Je(3.15,3.32,.28,72),g);v.position.y=-1.55,v.receiveShadow=!0,d.add(v);const m=new Ve({color:new Gt(16747050).multiplyScalar(1.7),toneMapped:!1}),p=new ft(new fn(2.98,.022,8,100),m);p.rotation.x=Math.PI/2,p.position.y=-1.405,d.add(p);const M=new ft(new fn(2.3,.012,6,90),new Ve({color:3903144,transparent:!0,opacity:.55}));M.rotation.x=Math.PI/2,M.position.y=-1.4,d.add(M);for(let P=0;P<16;P++){const I=P/16*Math.PI*2,F=new ft(new nn(.045,.02,P%4===0?.36:.18),new Ve({color:P%4===0?16751164:5077128}));F.position.set(Math.cos(I)*2.72,-1.4,Math.sin(I)*2.72),F.rotation.y=-I,d.add(F)}const E=new Zu(30,30,4160142,1980998);E.rotation.x=Math.PI/2,E.position.set(0,0,-2.8),E.material.transparent=!0,E.material.opacity=.22,E.material.depthWrite=!1,r.add(E);const y=new kt;y.position.z=-2.75,r.add(y);const w=new Ve({color:4953002,transparent:!0,opacity:.35,depthWrite:!1}),R=new ft(new fn(3.38,.012,6,110,Math.PI*1.35),w);y.add(R);const A=new ft(new fn(3.75,.01,6,110,Math.PI*.7),w);A.rotation.z=1.2,y.add(A);for(let P=0;P<36;P++){const I=P/36*Math.PI*2,F=new ft(new nn(P%3===0?.025:.06,P%3===0?.3:.13,.01),w);F.position.set(Math.cos(I)*3.2,Math.sin(I)*3.2,0),F.rotation.z=I,y.add(F)}this.bpGroup=y;const _=new ft(new Ti(26,16),new ku({color:0,opacity:.38}));_.position.set(0,0,-2.4),_.receiveShadow=!0,r.add(_);const x=140;this.sparkGeo=new Le,this.sparkPos=new Float32Array(x*3),this.sparkCol=new Float32Array(x*3),this.sparkGeo.setAttribute("position",new je(this.sparkPos,3)),this.sparkGeo.setAttribute("color",new je(this.sparkCol,3)),this.sparks=new oh(this.sparkGeo,new Xo({size:.075,vertexColors:!0,transparent:!0,opacity:.95,blending:Be,depthWrite:!1,map:this.glowTex})),this.sparks.frustumCulled=!1,r.add(this.sparks);for(let P=0;P<x;P++)this.sparkPos[P*3+1]=-99,this.particleData.push({life:0,vx:0,vy:0,vz:0,max:1});this.sparkCursor=0,this.sparkFlash=new Ln(new Pn({map:this.glowTex,color:16760938,blending:Be,transparent:!0,opacity:0,depthWrite:!1})),this.sparkFlash.position.set(0,0,.5),r.add(this.sparkFlash),t.addEventListener("pointerdown",P=>{this.dragging=!0,this.dragStart={x:P.clientX,y:P.clientY,dy:this.dragY,dx:this.dragX},t.setPointerCapture?.(P.pointerId)}),t.addEventListener("pointermove",P=>{!this.dragging||!this.dragStart||(this.dragY=Pe(this.dragStart.dy+(P.clientX-this.dragStart.x)*.006,-1.1,1.1),this.dragX=Pe(this.dragStart.dx+(P.clientY-this.dragStart.y)*.004,-.45,.4))});const b=()=>{this.dragging=!1};t.addEventListener("pointerup",b),t.addEventListener("pointercancel",b),t.addEventListener("dblclick",()=>{this.dragY=0,this.dragX=-.03})}ensureModel(t){if(this.models[t])return this.models[t];const e=x1(t,this.mats),n=e.root;return e.rings=[],e.bolts=[],e.sockets.forEach((i,r)=>{const a=new kt;a.position.set(i.x,i.y,i.z+.015);const o=new ft(new fn(.092,.016,8,28),new Ve({color:new Gt(16747050).multiplyScalar(1.8),toneMapped:!1,transparent:!0,opacity:.95,depthTest:!1})),l=new ft(new Xr(.03,16),new Ve({color:new Gt(16758123).multiplyScalar(2.2),toneMapped:!1,transparent:!0,opacity:.95,depthTest:!1}));l.position.z=.002,a.add(o,l),a.renderOrder=10,a.visible=!1,n.add(a),e.rings.push(a);const c=new kt,h=new ft(new Je(.135,.135,.028,24),this.mats.steel);h.rotation.x=Math.PI/2,h.castShadow=!0;const u=new ft(new Je(.088,.094,.085,6),this.mats.steel);u.rotation.x=Math.PI/2,u.position.z=.045,u.castShadow=!0;const f=new ft(new Je(.04,.04,.03,6),this.mats.dark);f.rotation.x=Math.PI/2,f.position.z=.092;const d=new ft(new Hs(.095,.105,6),new Ve({color:16753226,transparent:!0,opacity:.65,side:Ke}));d.position.z=.005,d.rotation.z=Math.PI/6,c.add(h,u,f,d);const g=new D(i.x,i.y,i.z+.035);c.position.copy(g),c.visible=!1,n.add(c),e.bolts.push(c),e.sockets[r].finalPos=g}),e.glows.forEach((i,r)=>{i.userData.baseOpacity=i.material.opacity}),this.gunRoot.add(n),n.visible=!1,this.models[t]=e,e}prepare(t,e=null,n=!1){const i=this.ensureModel(t);this.currentId&&this.models[this.currentId]&&this.currentId!==t&&(this.models[this.currentId].root.visible=!1),this.currentId=t,this.rec=i,i.root.visible=!0,this.partAnims.length=0,this.boltAnims.length=0,this.celebrateT=0,this.orbitY=0,this.orbitX=-.03,this.dragY=0,this.dragX=-.03;const r=Me[t],a=n||!e||e.complete;i.root.rotation.set(0,0,0),i.root.position.set(0,0,0),r.parts.forEach((o,l)=>{const c=i.parts[o.id].group;c.position.set(0,0,0),c.rotation.set(0,0,0),c.visible=a||e.started&&l<e.partIdx}),i.bolts.forEach((o,l)=>{const c=a||e&&e.started&&e.bolts&&e.bolts[l];o.visible=c,o.position.copy(i.sockets[l].finalPos),o.rotation.set(0,0,0),o.scale.setScalar(1)}),this.socketsVisible=!a&&!!e&&e.started&&e.partIdx>=r.parts.length,i.rings.forEach((o,l)=>{o.visible=this.socketsVisible&&!i.bolts[l].visible}),this.fitCamera()}fitCamera(){if(!this.rec)return;const t=this.rec,e=Math.max(.4,this.camera.aspect),n=Math.max(t.halfW*1.02,3.35)+.18,i=Math.max(t.halfH*1.12,1.5)+.12,r=Math.tan(Kc.degToRad(this.camera.fov/2)),a=Math.max(n/(r*e),i/r)+.7,o=t.centerX*.5,l=t.centerY*.5;this.camera.position.set(o+.5,l+1.35,a),this.camera.lookAt(o,l-.02,0),this.camera.updateProjectionMatrix()}startPartAnim(t){const n=Me[this.currentId].parts[t].id,i=this.rec.parts[n];i.group.visible=!0,i.group.position.copy(i.offset),i.group.rotation.set(.2,.25,-.28),this.partAnims.push({index:t,group:i.group,offset:i.offset.clone(),t:0,dur:.52,landed:!1})}startBoltAnim(t){const e=this.rec,n=e.sockets[t],i=e.bolts[t];i.visible=!0,i.scale.setScalar(1),this.boltAnims.push({index:t,bolt:i,final:n.finalPos.clone(),from:new D(n.x+O(-.5,.7),n.y-2.4,n.z+1.7),t:0,dur:.46,spins:2+Math.floor(O(0,2)),landed:!1}),this.sparkBurst(new D(n.x,n.y,n.z+.1),16753226,10,1.4)}hideSocket(t){this.rec&&this.rec.rings[t]&&(this.rec.rings[t].visible=!1)}sparkBurst(t,e,n=24,i=2){const r=new Gt(e);for(let a=0;a<n;a++){const o=this.sparkCursor;this.sparkCursor=(this.sparkCursor+1)%this.particleData.length;const l=this.particleData[o];l.max=O(.32,.8),l.life=l.max;const c=O(Math.PI*2),h=O(.5,1)*i;l.vx=Math.cos(c)*h,l.vy=Math.sin(c)*h*.8+O(0,.8),l.vz=O(.4,1.6)*i,this.sparkPos[o*3]=t.x,this.sparkPos[o*3+1]=t.y,this.sparkPos[o*3+2]=t.z;const u=O(.7,1.4);this.sparkCol[o*3]=r.r*u,this.sparkCol[o*3+1]=r.g*u,this.sparkCol[o*3+2]=r.b*u}}celebrate(){this.celebrateT=1e-4,this.sparkBurst(new D(.2,.2,.4),16756810,46,2.8),this.sparkBurst(new D(-.9,.1,.4),6480639,26,2.2),this.flashes.push({sprite:this.sparkFlash,t:0,dur:.6,base:1,pos:new D(.2,.2,.4)})}resize(){const t=this.canvas.parentElement;if(!t)return;const e=Math.floor(t.clientWidth),n=Math.floor(t.clientHeight);e<2||n<2||e===this.lastW&&n===this.lastH||(this.lastW=e,this.lastH=n,this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.fitCamera())}update(t){if(!this.active)return;t=Math.min(t,.05),this.time+=t,this.resize();const e=this.rec;if(!e)return;const n=this.gunRoot,i=Math.sin(this.time*.55)*.09;this.orbitY+=(this.dragY-this.orbitY)*Math.min(1,t*9),this.orbitX+=(this.dragX-this.orbitX)*Math.min(1,t*9);let r=0;if(this.celebrateT>0){this.celebrateT+=t;const o=Pe(this.celebrateT/1.25,0,1);r=_1(o)*Math.PI*2,o>=1&&(this.celebrateT=0)}n.rotation.y=i+this.orbitY+r,n.rotation.x=this.orbitX+Math.sin(this.time*.8)*.012,n.position.y=Math.sin(this.time*1.15)*.028;for(let o=this.partAnims.length-1;o>=0;o--){const l=this.partAnims[o];l.t+=t;const c=Pe(l.t/l.dur,0,1),h=Na(c);l.group.position.copy(l.offset).multiplyScalar(1-h),l.group.rotation.set(.2*(1-h),.25*(1-h),-.28*(1-h)),!l.landed&&c>.84&&(l.landed=!0,this.sparkBurst(new D(O(-.7,.7),O(-.1,.35),.42),16756838,14,1.6)),c>=1&&(l.group.position.set(0,0,0),l.group.rotation.set(0,0,0),this.partAnims.splice(o,1))}for(let o=this.boltAnims.length-1;o>=0;o--){const l=this.boltAnims[o];l.t+=t;const c=Pe(l.t/l.dur,0,1),h=Na(Pe(c/.72,0,1));l.bolt.position.lerpVectors(l.from,l.final,h),l.bolt.position.z+=Math.sin(h*Math.PI)*.55;const u=Pe((c-.35)/.65,0,1);l.bolt.rotation.z=(1-Na(u))*Math.PI*2*l.spins+(1-h)*2;const f=1+Math.sin(Pe((c-.8)/.2,0,1)*Math.PI)*.1;l.bolt.scale.setScalar(f),!l.landed&&c>.86&&(l.landed=!0,this.sparkBurst(l.final,16756810,26,2.3),this.flashes.push({sprite:this.sparkFlash,t:0,dur:.32,base:.85,pos:l.final.clone().add(new D(0,0,.12))})),c>=1&&(l.bolt.position.copy(l.final),l.bolt.rotation.z=0,l.bolt.scale.setScalar(1),this.boltAnims.splice(o,1))}e.rings.forEach((o,l)=>{const c=this.socketsVisible&&!e.bolts[l].visible;if(o.visible=c,c){const h=1+Math.sin(this.time*5+l*1.3)*.18;o.scale.setScalar(h),o.rotation.z=Math.sin(this.time*1.8+l)*.22}}),e.glows.forEach((o,l)=>{o.material.opacity=(o.userData.baseOpacity??.4)*(.82+Math.sin(this.time*3.1+l*1.7)*.18)});const a=this.sparkPos;for(let o=0;o<this.particleData.length;o++){const l=this.particleData[o];if(l.life<=0){a[o*3+1]>-50&&(a[o*3+1]=-99);continue}l.life-=t,l.vy-=5.2*t,a[o*3]+=l.vx*t,a[o*3+1]+=l.vy*t,a[o*3+2]+=l.vz*t;const c=l.life/l.max;this.sparkCol[o*3]*=.96+.04,l.life<=0?a[o*3+1]=-99:(this.sparkCol[o*3]=Math.min(2,this.sparkCol[o*3]*(.985+c*.01)),this.sparkCol[o*3+1]*=.99,this.sparkCol[o*3+2]*=.99)}this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0,this.sparkFlash.material.opacity=0;for(let o=this.flashes.length-1;o>=0;o--){const l=this.flashes[o];l.t+=t;const c=l.t/l.dur;if(c>=1){this.flashes.splice(o,1);continue}if(o===this.flashes.length-1||l.sprite===this.sparkFlash){this.sparkFlash.position.copy(l.pos),this.sparkFlash.material.opacity=Math.max(this.sparkFlash.material.opacity,(1-c)*l.base);const h=.6+c*2.6;this.sparkFlash.scale.set(h,h,1)}}this.bpGroup.rotation.z=this.time*.035,this.lights.rimCyan.intensity=560+Math.sin(this.time*2.2)*40,this.renderer.render(this.scene,this.camera)}}class b1{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.noiseBuf=null,this.lastGrowl=0,this.lastHit=0,this.lastPickup=0;try{this.muted=localStorage.getItem("deadsteel-muted")==="1"}catch{}}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=this.muted?0:.75;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=7,i.attack.value=.003,i.release.value=.2,n.connect(i),i.connect(e.destination),this.master=n;const r=Math.floor(e.sampleRate*1.2),a=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let l=0;l<r;l++)o[l]=Math.random()*2-1;this.noiseBuf=a,this.startAmbient()}catch(e){console.warn("Audio init failed",e)}}startAmbient(){const t=this.ctx;if(!t)return;const e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.085,t.currentTime+4);for(const[l,c,h]of[[41.2,"sawtooth",.32],[61.8,"triangle",.25],[82.4,"sine",.16]]){const u=t.createOscillator();u.type=c,u.frequency.value=l;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=150,f.Q.value=.8;const d=t.createGain();d.gain.value=h*.35,u.connect(f),f.connect(d),d.connect(e),u.start();const g=t.createOscillator();g.frequency.value=.06+Math.random()*.07;const v=t.createGain();v.gain.value=.012,g.connect(v),v.connect(d.gain),g.start()}const n=t.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=320,i.Q.value=.6;const r=t.createGain();r.gain.value=.05,n.connect(i),i.connect(r),r.connect(e),n.start();const a=t.createOscillator();a.frequency.value=.09;const o=t.createGain();o.gain.value=130,a.connect(o),o.connect(i.frequency),a.start(),this.ambientGain=e}setMuted(t){this.muted=t;try{localStorage.setItem("deadsteel-muted",t?"1":"0")}catch{}if(this.master){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.linearRampToValueAtTime(t?0:.75,e+.08)}}now(){return this.ctx?this.ctx.currentTime:0}tone({type:t="sine",f0:e=220,f1:n=60,dur:i=.15,vol:r=.2,when:a=0,filter:o=null,q:l=1,attack:c=.004,dest:h=null}){const u=this.ctx;if(!u)return;const f=u.currentTime+a,d=u.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(10,e),f),d.frequency.exponentialRampToValueAtTime(Math.max(10,n),f+i);const g=u.createGain();g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(r,f+c),g.gain.exponentialRampToValueAtTime(1e-4,f+i);let v=d;if(o){const m=u.createBiquadFilter();m.type=o.type||"lowpass",m.frequency.setValueAtTime(o.f0||800,f),o.f1&&m.frequency.exponentialRampToValueAtTime(o.f1,f+i),m.Q.value=l,v.connect(m),v=m}v.connect(g),g.connect(h||this.master),d.start(f),d.stop(f+i+.03)}noise({dur:t=.12,vol:e=.2,when:n=0,type:i="lowpass",f0:r=1200,f1:a=300,q:o=1,attack:l=.002}){const c=this.ctx;if(!c||!this.noiseBuf)return;const h=c.currentTime+n,u=c.createBufferSource();u.buffer=this.noiseBuf;const f=c.createBiquadFilter();f.type=i,f.Q.value=o,f.frequency.setValueAtTime(Math.max(30,r),h),f.frequency.exponentialRampToValueAtTime(Math.max(30,a),h+t);const d=c.createGain();d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(e,h+l),d.gain.exponentialRampToValueAtTime(1e-4,h+t),u.connect(f),f.connect(d),d.connect(this.master),u.start(h,Math.random()*.4),u.stop(h+t+.03)}shoot(t){this.ctx&&(t==="rivet"?(this.noise({dur:.075,vol:.26,f0:3200,f1:700,type:"bandpass",q:.7}),this.tone({type:"square",f0:190,f1:62,dur:.085,vol:.16,filter:{type:"lowpass",f0:900,f1:300}})):t==="breacher"?(this.noise({dur:.3,vol:.5,f0:1800,f1:160,type:"lowpass",q:.8}),this.tone({type:"sine",f0:125,f1:38,dur:.28,vol:.45}),this.noise({dur:.05,vol:.2,f0:4200,f1:2e3,type:"highpass"})):t==="arc"?(this.tone({type:"sawtooth",f0:1500,f1:160,dur:.17,vol:.2,filter:{type:"bandpass",f0:2200,f1:600},q:3}),this.tone({type:"sine",f0:2400,f1:1200,dur:.09,vol:.12}),this.noise({dur:.14,vol:.24,f0:5e3,f1:1400,type:"bandpass",q:.9}),this.tone({type:"square",f0:110,f1:55,dur:.1,vol:.1,filter:{type:"lowpass",f0:500,f1:200}})):t==="viper"?(this.noise({dur:.048,vol:.17,f0:2600,f1:800,type:"bandpass",q:.8}),this.tone({type:"square",f0:240,f1:105,dur:.05,vol:.1,filter:{type:"lowpass",f0:1100,f1:400}})):t==="thunder"&&(this.tone({type:"sine",f0:160,f1:28,dur:.65,vol:.62}),this.tone({type:"sawtooth",f0:900,f1:60,dur:.35,vol:.26,filter:{type:"lowpass",f0:2200,f1:200}}),this.noise({dur:.5,vol:.45,f0:3600,f1:120,type:"lowpass",q:.7}),this.noise({dur:.07,vol:.3,f0:6e3,f1:2500,type:"highpass"}),this.tone({type:"sine",f0:70,f1:24,dur:.5,vol:.3,when:.12})))}reload(){this.tone({type:"square",f0:520,f1:300,dur:.04,vol:.09}),this.noise({dur:.08,vol:.14,f0:2200,f1:700,type:"bandpass",when:.12}),this.tone({type:"square",f0:620,f1:420,dur:.045,vol:.1,when:.55}),this.noise({dur:.09,vol:.16,f0:2800,f1:900,type:"bandpass",when:.62}),this.tone({type:"square",f0:380,f1:210,dur:.05,vol:.12,when:.8})}hit(t="flesh"){const e=this.ctx;if(!e)return;const n=e.currentTime;n-this.lastHit<.035||(this.lastHit=n,t==="armor"?(this.tone({type:"triangle",f0:2200,f1:900,dur:.07,vol:.12}),this.noise({dur:.05,vol:.12,f0:5200,f1:1800,type:"highpass"})):(this.noise({dur:.07,vol:.2,f0:900,f1:240,type:"lowpass",q:1.5}),this.tone({type:"sawtooth",f0:240,f1:80,dur:.07,vol:.08,filter:{type:"lowpass",f0:700,f1:200}})))}growl(t="walker"){const e=this.ctx;if(!e)return;const n=e.currentTime;if(n-this.lastGrowl<.38)return;this.lastGrowl=n;const i=t==="boss"?42:t==="brute"?58:t==="runner"?150:86;this.tone({type:"sawtooth",f0:i*1.15,f1:i*.72,dur:.42,vol:t==="boss"?.3:.1,filter:{type:"lowpass",f0:520,f1:180},q:2}),this.noise({dur:.35,vol:.06,f0:420,f1:160,type:"bandpass",q:2})}die(t="walker"){const e=t==="boss"?60:t==="brute"?80:120;this.tone({type:"sawtooth",f0:e,f1:e*.35,dur:.42,vol:.12,filter:{type:"lowpass",f0:500,f1:140},q:1.5}),this.noise({dur:.22,vol:.16,f0:700,f1:180,type:"lowpass"})}pickup(){const t=this.ctx;if(!t)return;const e=t.currentTime;e-this.lastPickup<.04||(this.lastPickup=e,this.tone({type:"triangle",f0:1250,f1:1850,dur:.07,vol:.07}),this.tone({type:"sine",f0:1900,f1:2500,dur:.08,vol:.045,when:.035}))}dash(){this.noise({dur:.28,vol:.26,f0:280,f1:1900,type:"bandpass",q:1.2}),this.tone({type:"sine",f0:120,f1:45,dur:.22,vol:.2})}hurt(){this.tone({type:"square",f0:160,f1:48,dur:.22,vol:.25,filter:{type:"lowpass",f0:600,f1:160}}),this.noise({dur:.16,vol:.22,f0:1400,f1:220,type:"bandpass",q:1.2})}deny(){this.tone({type:"square",f0:140,f1:100,dur:.16,vol:.12,filter:{type:"lowpass",f0:500}})}ui(){this.tone({type:"triangle",f0:880,f1:1320,dur:.05,vol:.07})}evolve(){for(let t=0;t<4;t++)this.tone({type:"sawtooth",f0:90*Math.pow(1.6,t),f1:320*Math.pow(1.5,t),dur:.38,vol:.13,when:t*.16,filter:{type:"lowpass",f0:400,f1:2600},q:2});this.noise({dur:.9,vol:.22,f0:300,f1:3600,type:"bandpass",q:1.1,when:.1}),[.95,1.25,1.5,1.9].forEach((t,e)=>this.tone({type:"triangle",f0:t*330,f1:t*330,dur:1,vol:.07,when:.5+e*.07})),this.tone({type:"sine",f0:55,f1:34,dur:.9,vol:.4,when:.45})}part(t=!1){this.noise({dur:t?.16:.1,vol:t?.3:.2,f0:1700,f1:280,type:"bandpass",q:1.2}),this.tone({type:"triangle",f0:t?150:230,f1:t?70:110,dur:.14,vol:.18}),this.tone({type:"square",f0:2100,f1:1200,dur:.03,vol:.07,when:.03})}bolt(t=6){for(let n=0;n<t;n++)this.noise({dur:.022,vol:.1,f0:4200,f1:2200,type:"bandpass",q:2,when:n*.038}),this.tone({type:"square",f0:1500+n*60,f1:950,dur:.022,vol:.055,when:n*.038});const e=t*.038+.03;this.tone({type:"triangle",f0:190,f1:78,dur:.16,vol:.24,when:e}),this.noise({dur:.12,vol:.22,f0:2400,f1:420,type:"bandpass",q:1.3,when:e})}complete(){this.part(!0),[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone({type:"triangle",f0:t,f1:t,dur:.55,vol:.11,when:.12+e*.08})),this.noise({dur:.5,vol:.16,f0:900,f1:5e3,type:"bandpass",q:1,when:.15})}waveHorn(t=!1){t?(this.tone({type:"sawtooth",f0:58,f1:40,dur:1.6,vol:.34,filter:{type:"lowpass",f0:300,f1:120},q:2}),this.noise({dur:1.4,vol:.25,f0:500,f1:130,type:"lowpass",q:1.8}),this.tone({type:"square",f0:92,f1:61,dur:1.2,vol:.1,filter:{type:"lowpass",f0:400}})):(this.tone({type:"sawtooth",f0:130,f1:132,dur:.5,vol:.13,filter:{type:"lowpass",f0:520},q:1.2}),this.tone({type:"sawtooth",f0:98,f1:96,dur:.7,vol:.16,when:.46,filter:{type:"lowpass",f0:480},q:1.2}))}victory(){[261.6,329.6,392,523.3,659.3,784].forEach((t,e)=>this.tone({type:"triangle",f0:t,f1:t,dur:1.2,vol:.1,when:e*.13})),this.tone({type:"sine",f0:65,f1:40,dur:1,vol:.3})}evolveRoar(){this.tone({type:"square",f0:180,f1:60,dur:.7,vol:.22,filter:{type:"lowpass",f0:900,f1:200}})}}const S1=s=>document.getElementById(s),vn=s=>String(s).padStart(2,"0"),M1={rivet:"RC-09 // RIVET CARBINE",breacher:"BR-12 // BREACHER 12",arc:"AL-40 // ARC LANCE",viper:"VR-65 // VIPER ROTARY",thunder:"TH-95 // THUNDERHEAD"},Tr=23.4,Si=Math.PI*2,E1=["game-canvas","loader","title-screen","btn-start","btn-manual-title","title-record","hud","hud-mk","hud-status","hud-frame-name","hp-fill","hp-text","dash-fill","dash-state","wave-num","threat-text","phase-text","boss-bar","boss-name","boss-hp-text","boss-fill","intermission","intermission-num","scrap-count","scrap-gain","evo-label","evo-cost","evo-fill","btn-evolve","btn-evolve-text","btn-bench-quick","btn-manual-hud","btn-sound-hud","sound-ico","sound-label","btn-pause","hud-weapon-icon","hud-weapon-class","hud-weapon-name","weapon-slots","ammo-count","ammo-max","ammo-state","reload-fill","btn-dash","btn-reload","btn-bench","wave-banner","wb-kicker","wb-title","wb-sub","toast","crosshair","evolve-cine","ec-title","ec-sub","fx-damage","fx-evolve-flash","touch-controls","stick-move","knob-move","stick-aim","knob-aim","tbtn-evolve","tbtn-dash","tbtn-reload","tbtn-armory","touch-weapon","tw-name","tw-ammo","tw-max","tw-state","bench-overlay","bench-head-status","bench-scrap","btn-bench-close","bench-owned","weapon-list","bench-stage-code","bench-stage-mode","bench-canvas","bench-complete","bench-phase-label","part-progress","bp-summary","assembly-title","assembly-step","assembly-steps","bolt-panel","bolt-count","bolt-grid","assembly-note","btn-assembly-main","btn-equip","modal-manual","modal-pause","pause-stats","btn-resume","btn-manual-pause","btn-sound-pause","pause-sound-label","btn-restart-pause","modal-over","over-stats","btn-redeploy","btn-title-over","modal-victory","victory-stats","btn-endless","btn-redeploy-victory","btn-title-victory"];class w1{constructor(){this.el={};for(const e of E1)this.el[e]=S1(e);this.body=document.body;const t=window.matchMedia?.("(pointer: coarse)").matches||!1;this.coarse=t,this.compact=t||window.innerWidth<=820,this.touchUI=t||(navigator.maxTouchPoints||0)>0||window.innerWidth<=820,this.software=!1,this.quality=2,this.bloomEnabled=!0,this.mode="title",this.manualReturn="title",this.time=0,this.last=0,this.audio=new b1,this.scrap=0,this.tier=1,this.wave=0,this.wavePhase="idle",this.endless=!1,this.waveQueue=[],this.spawnTimer=0,this.waveHpScale=1,this.interT=0,this.enemies=[],this.pickups=[],this.globs=[],this.stats={kills:0,score:0,scrapEarned:0,shots:0,hits:0,built:0,time:0,evolved:0},this.benchState={},this.owned={},this.ammoState={},this.currentWeapon="rivet",this.benchSel="rivet",this.reloading=!1,this.reloadT=0,this.reloadDur=1,this.reloadAuto=!1,this.fireTimer=0,this.viperSpin=0,this.semiPending=!1,this.triggerHeld=!1,this.wasTrigger=!1,this.shake=0,this.fxDmg=0,this.gunKick=0,this.lastGrowlT=0,this.lastHitFxT=0,this.heroT=0,this.emberT=0,this.fpsAcc=0,this.fpsFrames=0,this.fpsCheckT=0,this.player=this.freshPlayer(),this.stick={move:{x:0,y:0,mag:0,active:!1},aim:{x:0,y:0,mag:0,active:!1,firing:!1}},this.keys=new Set,this.mouse={x:window.innerWidth/2,y:window.innerHeight/2,nx:0,ny:0,down:!1,seen:!1},this.camT=new D(0,0,0),this.pointerNDC=new at,this.rayc=new Ku,this.aimPlane=new ii(new D(0,1,0),-2),this.aimPoint=new D(0,2,-6),this.v1=new D,this.v2=new D,this.v3=new D,this._toastT=null,this._bannerT=null,this._evolveT=null,this._flashT=null,this._scrapGainT=null,this._hudPrev={}}freshPlayer(){return{x:0,z:0,kx:0,kz:0,hp:100,maxHp:100,radius:.85,aimX:0,aimZ:-1,moveX:0,moveZ:0,yaw:Math.PI,dashT:0,dashCd:0,dashDirX:0,dashDirZ:-1,invuln:0,lastHurt:99,walkT:0,alive:!0,moving:0,speedSm:0}}resetRunState(){this.enemies.length=0,this.pickups.length=0,this.globs.length=0,this.scrap=0,this.tier=1,this.wave=0,this.wavePhase="idle",this.endless=!1,this.waveQueue=[],this.spawnTimer=0,this.interT=0,this.stats={kills:0,score:0,scrapEarned:0,shots:0,hits:0,built:0,time:0,evolved:0},this.owned={rivet:!0},this.ammoState={};for(const t of En){const e=Me[t];this.benchState[t]={started:!1,partIdx:0,bolts:e.bolts.map(()=>!1),complete:!1},t==="rivet"&&(this.benchState[t].started=!0,this.benchState[t].complete=!0,this.benchState[t].partIdx=e.parts.length,this.benchState[t].bolts=e.bolts.map(()=>!0)),this.ammoState[t]={ammo:e.mag,owned:t==="rivet"}}this.currentWeapon="rivet",this.benchSel="rivet",this.reloading=!1,this.reloadT=0,this.fireTimer=0,this.viperSpin=0,this.semiPending=!1,this.triggerHeld=!1,this.wasTrigger=!1,this.shake=0,this.fxDmg=0,this.gunKick=0,clearTimeout(this._victoryT),clearTimeout(this._evolveT),clearTimeout(this._flashT),this.player=this.freshPlayer(),this.particles&&this.particles.clear();for(const t of this.globs)this.scene.remove(t.group);for(const t of this.pickups)this.scene.remove(t.group);this.globs.length=0,this.pickups.length=0;for(const t of this.enemies)t.group?.parent&&this.scene.remove(t.group);this.enemies.length=0,this.el["boss-bar"].classList.add("hidden"),this.el.intermission.classList.add("hidden"),this.el["wave-banner"].classList.remove("show")}async init(){const t=this.el["game-canvas"];let e=!1;try{const o=document.createElement("canvas"),l=o.getContext("webgl2")||o.getContext("webgl"),c=l&&l.getExtension("WEBGL_debug_renderer_info"),h=c?l.getParameter(c.UNMASKED_RENDERER_WEBGL):l?l.getParameter(l.RENDERER):"";e=/swiftshader|llvmpipe|software|basic render/i.test(String(h));const u=l&&l.getExtension("WEBGL_lose_context");u&&u.loseContext()}catch{}const n=new wh({canvas:t,antialias:!e,powerPreference:"high-performance",stencil:!1});this.renderer=n;try{const o=n.getContext(),l=o.getExtension("WEBGL_debug_renderer_info"),c=l?o.getParameter(l.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER)||"";this.rendererName=String(c),this.software=/swiftshader|llvmpipe|software|basic render/i.test(this.rendererName)}catch{this.rendererName="unknown"}n.setClearColor(395788,1),n.outputColorSpace=Ee,n.toneMapping=Gr,n.toneMappingExposure=1.3,n.shadowMap.enabled=!0,n.shadowMap.type=Io,this.software&&(this.quality=1,n.shadowMap.type=Do);const i=new sh;this.scene=i,i.background=new Gt(395531);const r=new $e(44,window.innerWidth/window.innerHeight,.1,260);this.camera=r,this.world=a1(n,i,{lowPerf:this.software||this.compact}),this.canvas=t;const a=new zg(n);a.addPass(new kg(i,r)),this.bloomPass=new as(new at(window.innerWidth,window.innerHeight),this.software?.5:.62,.62,.8),a.addPass(this.bloomPass),a.addPass(new Gg),this.composer=a,this.robot=Yg(this.world.M),i.add(this.robot.group),this.weaponMats=s1(),this.gunModels={};for(const o of En){const l=r1(o,this.weaponMats);l.scale.setScalar(.9),l.visible=!1,this.robot.gunMount.add(l),this.gunModels[o]=l}this.playerLight=new Os(4835566,16,11,2),this.playerLight.position.set(0,2.6,.8),i.add(this.playerLight),this.muzzleLight=new Os(16756832,0,14,2),i.add(this.muzzleLight),this.particles=new o1(i,560),this.tracers=new l1(i,44),this.glowTex=$n(128),this.globGeo=new Jo(.32,1),this.globMat=new Zt({color:7133226,emissive:8257324,emissiveIntensity:2.6,roughness:.3,metalness:.1}),this.muzzleFlash=new Ln(new Pn({map:this.glowTex,color:16760944,blending:Be,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1})),this.muzzleFlash.scale.set(2.4,2.4,1),i.add(this.muzzleFlash),this.muzzleFlashT=0,this.ringFlash=new ft(new Hs(.86,1,48),new Ve({color:16753226,transparent:!0,opacity:0,blending:Be,depthWrite:!1,side:Ke,toneMapped:!1})),this.ringFlash.rotation.x=-Math.PI/2,this.ringFlash.position.y=.08,i.add(this.ringFlash),this.ringFlashT=0,this.ringFlashDur=.5,this.ringFlashMax=8,this.scrapGeo=new Qo(.3,0),this.scrapMat=new Zt({color:16747562,metalness:.7,roughness:.3,emissive:16738834,emissiveIntensity:1.35}),this.scrapGlowMat=new Pn({map:this.glowTex,color:16747050,blending:Be,transparent:!0,opacity:.55,depthWrite:!1}),this.healthMat=new Zt({color:9305928,metalness:.3,roughness:.35,emissive:6160162,emissiveIntensity:1.6}),this.healthGlowMat=new Pn({map:this.glowTex,color:8978250,blending:Be,transparent:!0,opacity:.55,depthWrite:!1}),this.buildHeroZombies(),this.bench=new y1(this.el["bench-canvas"]),this.bench.active=!1,this.bindUI(),this.bindKeyboard(),this.bindMouse(),this.bindSticks(),this.onResize(),window.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clearInputs(),this.mode==="playing"&&this.pauseGame())}),window.addEventListener("blur",()=>this.clearInputs()),this.resetRunState(),this.updateSoundUI(),this.showTitle(),this.last=performance.now(),this.initDebug(),this._readyLoop=!0,requestAnimationFrame(o=>this.loop(o))}buildHeroZombies(){this.heroZombies=[];const t=2.4,e=.8,n=[["walker",4.7,1.9,0],["walker",5.2,-1.3,1],["runner",3.5,-2.9,2],["spitter",5.5,-3.4,3],["brute",4.3,-5,4],["walker",.7,-3.2,5],["walker",1.7,-5.6,6],["walker",3.2,2.9,7]];for(const[i,r,a,o]of n){const l=Mc(i,this.world.M);l.position.set(r,0,a),l.rotation.y=Math.atan2(t-r,e-a)+O(-.15,.15),l.visible=!1,this.scene.add(l),this.heroZombies.push({type:i,group:l,parts:l.userData.parts,cfg:Po[i],phase:O(0,Si),bx:r,bz:a,by:Math.atan2(t-r,e-a)})}}syncVisibility(){const t=this.el,e=this.mode,n=e==="title"||e==="manual"&&this.manualReturn==="title",i=e==="playing"||e==="paused"||e==="over"||e==="victory"||e==="manual"&&this.manualReturn!=="title";t["title-screen"].classList.toggle("hidden",!n),t.hud.classList.toggle("hidden",!i),t["bench-overlay"].classList.toggle("hidden",e!=="bench"),t["modal-manual"].classList.toggle("hidden",e!=="manual"),t["modal-pause"].classList.toggle("hidden",e!=="paused"),t["modal-over"].classList.toggle("hidden",!(e==="over"&&this.overReady)),t["modal-victory"].classList.toggle("hidden",e!=="victory"),t.crosshair.classList.toggle("hidden",!(e==="playing"&&!this.touchUI)),this.body.classList.toggle("playing",e==="playing"),this.body.classList.toggle("bench-open",e==="bench"),this.body.classList.toggle("modal-open",e==="paused"||e==="over"||e==="victory"||e==="manual"),this.body.classList.toggle("title-mode",n),this.body.classList.toggle("title-screen-shown",n)}clearInputs(){this.keys.clear(),this.mouse.down=!1,this.triggerHeld=!1;for(const t of["move","aim"]){const e=this.stick[t];e.x=0,e.y=0,e.mag=0,e.active=!1,e.firing=!1}this.el["knob-move"]&&(this.el["knob-move"].style.transform="translate(0px, 0px)"),this.el["knob-aim"]&&(this.el["knob-aim"].style.transform="translate(0px, 0px)");for(const t of["stick-move","stick-aim"])this.el[t].classList.remove("active")}showTitle(){this.mode="title",this.bench.active=!1,this.resetRunState(),this.robot.group.visible=!0,this.robot.group.position.set(2.4,0,.8),this.robot.group.rotation.set(0,-.38,0),this.robot.body.rotation.set(0,0,0),this.robot.body.position.y=0,this.robot.tier2.visible=!0,this.robot.tier3.visible=!0;for(const t of En)this.gunModels[t].visible=t==="thunder";this.playerLight.position.set(5.2,3,2),this.playerLight.intensity=22,this.playerLight.color.set(5822207);for(const t of this.heroZombies)t.group.visible=!0;this.el["boss-bar"].classList.add("hidden"),this.el["wave-banner"].classList.remove("show"),this.el.toast.classList.remove("show"),this.el.crosshair.classList.remove("firing","reloading","enemy"),this.el["fx-damage"].style.opacity="0",this.updateRecordUI(),this.syncVisibility(),this.camera.fov=this.compact?42:33,this.camera.updateProjectionMatrix()}updateRecordUI(){const t=this.loadBest();this.el["title-record"].textContent=t&&t.score>0?`BEST RUN · WAVE ${vn(t.wave)} · ${t.kills} KILLS · ${t.score.toLocaleString("en-US")} PTS`:"NO PRIOR RUNS LOGGED"}loadBest(){try{return JSON.parse(localStorage.getItem("deadsteel-best")||"null")}catch{return null}}saveBest(){const t=Math.floor(this.stats.score),e=this.loadBest();if(!e||t>e.score)try{localStorage.setItem("deadsteel-best",JSON.stringify({score:t,wave:this.wave,kills:this.stats.kills,tier:this.tier}))}catch{}}startGame(){this.audio.init(),this.audio.ui(),this.clearInputs(),this.mode="playing",this.resetRunState();for(const t of this.heroZombies)t.group.visible=!1;this.robot.group.visible=!0,this.robot.group.position.set(0,0,0),this.robot.group.rotation.set(0,0,0),this.robot.body.rotation.set(0,0,0),this.robot.body.position.y=0,this.robot.tier2.visible=!1,this.robot.tier3.visible=!1,this.overReady=!0,this.overT=0,delete this.debugForceFire,delete this.debugAutoAim,delete this.debugNoSpawn,this._chEnemy=null,this._chFiring=!1,this._chRel=!1,this._chFiringT=0,this.setHeldModel("rivet"),this.playerLight.position.set(0,2.8,.6),this.playerLight.color.set(5822207),this.playerLight.intensity=14,this.camT.set(0,0,-2),this.camera.fov=this.compact?50:44,this.camera.updateProjectionMatrix(),this.placeCamera(1,!0),this.el["boss-bar"].classList.add("hidden"),this.el["wave-banner"].classList.remove("show"),this.el["fx-damage"].style.opacity="0",this.el["fx-damage"].classList.remove("low"),this._hudPrev={},this.syncVisibility(),this.updateWeaponHUD(),this.updateScrapHud(!0),this.updateHUD(!0),this.fpsAcc=0,this.fpsFrames=0,this.fpsCheckT=0,this._perfWindows=0,this.beginWave(1),this.toast("DEFEND SECTOR 09 · HARVEST THE DEAD","good")}bindUI(){const t=this.el;t["btn-start"].addEventListener("click",()=>this.startGame()),t["btn-manual-title"].addEventListener("click",()=>this.openManual("title")),t["btn-manual-hud"].addEventListener("click",()=>{this.mode==="playing"&&this.openManual("playing")}),t["btn-manual-pause"].addEventListener("click",()=>{this.mode==="paused"&&this.openManual("paused")}),document.querySelectorAll('[data-close="manual"]').forEach(e=>e.addEventListener("click",()=>this.closeManual())),t["btn-pause"].addEventListener("click",()=>this.pauseGame()),t["btn-resume"].addEventListener("click",()=>this.resumeGame()),t["btn-sound-hud"].addEventListener("click",()=>this.toggleMute()),t["btn-sound-pause"].addEventListener("click",()=>this.toggleMute()),t["btn-restart-pause"].addEventListener("click",()=>{this.audio.ui(),this.startGame()}),t["btn-redeploy"].addEventListener("click",()=>this.startGame()),t["btn-title-over"].addEventListener("click",()=>{this.audio.ui(),this.showTitle()}),t["btn-endless"].addEventListener("click",()=>this.continueEndless()),t["btn-redeploy-victory"].addEventListener("click",()=>this.startGame()),t["btn-title-victory"].addEventListener("click",()=>{this.audio.ui(),this.showTitle()}),t["btn-evolve"].addEventListener("click",()=>this.tryEvolve()),t["btn-dash"].addEventListener("click",()=>this.tryDash()),t["btn-reload"].addEventListener("click",()=>this.startReload()),t["btn-bench"].addEventListener("click",()=>this.openBench()),t["btn-bench-quick"].addEventListener("click",()=>this.openBench()),t["tbtn-evolve"].addEventListener("pointerdown",e=>{e.preventDefault(),this.tryEvolve()}),t["tbtn-dash"].addEventListener("pointerdown",e=>{e.preventDefault(),this.tryDash()}),t["tbtn-reload"].addEventListener("pointerdown",e=>{e.preventDefault(),this.startReload()}),t["tbtn-armory"].addEventListener("pointerdown",e=>{e.preventDefault(),this.openBench()}),t["touch-weapon"].addEventListener("pointerdown",e=>{e.preventDefault(),this.cycleWeapon()}),t["weapon-slots"].addEventListener("click",e=>{const n=e.target.closest(".wslot");if(!n)return;const i=n.dataset.id;i&&this.owned[i]&&this.equipWeapon(i)}),t["btn-bench-close"].addEventListener("click",()=>this.closeBench()),t["weapon-list"].addEventListener("click",e=>{const n=e.target.closest(".wcard");n&&this.selectBenchWeapon(n.dataset.id)}),t["btn-assembly-main"].addEventListener("click",()=>this.benchPrimary()),t["btn-equip"].addEventListener("click",()=>{this.benchSel&&this.owned[this.benchSel]&&(this.equipWeapon(this.benchSel,!0),this.audio.ui(),this.renderBench(),this.toast(`${Me[this.benchSel].name} EQUIPPED`,"good"))}),t["bolt-grid"].addEventListener("click",e=>{const n=e.target.closest(".bolt-btn");n&&this.torqueBolt(parseInt(n.dataset.bolt,10))})}bindKeyboard(){window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.keys.delete(t.code))}onKeyDown(t){const e=t.code,n=t.target&&t.target.tagName||"";if((e==="Space"||e.startsWith("Arrow"))&&n!=="INPUT"&&t.preventDefault(),this.mode==="bench"){if(t.repeat)return;e==="Escape"||e==="KeyB"?this.closeBench():e==="Space"||e==="Enter"?this.benchPrimary():/^Digit[1-9]$/.test(e)?this.torqueBolt(parseInt(e.slice(5),10)-1):/^Numpad[1-9]$/.test(e)&&this.torqueBolt(parseInt(e.slice(6),10)-1);return}if(this.mode==="manual"){!t.repeat&&e==="Escape"&&this.closeManual();return}if(this.mode==="paused"){!t.repeat&&(e==="Escape"||e==="KeyP")&&this.resumeGame();return}if(this.mode==="title"){!t.repeat&&e==="Enter"&&this.startGame();return}if(this.mode==="playing"&&(this.keys.add(e),!t.repeat)){if(e==="ShiftLeft"||e==="ShiftRight")this.tryDash();else if(e==="KeyR")this.startReload();else if(e==="KeyE")this.tryEvolve();else if(e==="KeyB")this.openBench();else if(e==="KeyP"||e==="Escape")this.pauseGame();else if(e==="KeyM")this.toggleMute();else if(/^Digit[1-5]$/.test(e)){const i=En[parseInt(e.slice(5),10)-1];i&&this.owned[i]&&this.equipWeapon(i)}}}bindMouse(){const t=this.canvas;window.addEventListener("mousemove",e=>{this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.seen=!0,this.mouse.nx=e.clientX/window.innerWidth*2-1,this.mouse.ny=-(e.clientY/window.innerHeight)*2+1}),t.addEventListener("mousedown",e=>{e.button!==0||this.mode!=="playing"||(this.audio.init(),this.mouse.down=!0,Me[this.currentWeapon].auto||(this.semiPending=!0))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouse.down=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this.mode})}bindSticks(){const t=(e,n,i)=>{let r=null,a=0,o=0,l=48;const c=this.stick[i],h=g=>{let v=g.clientX-a,m=g.clientY-o;const p=Math.hypot(v,m);if(p>l&&(v=v/p*l,m=m/p*l),n.style.transform=`translate(${v}px, ${m}px)`,c.x=v/l,c.y=m/l,c.mag=Math.min(1,p/l),c.active=!0,i==="aim"){const M=c.mag>.3;M&&!c.firing&&(this.semiPending=!0),c.firing=M}},u=g=>{if(r!==null||this.mode!=="playing")return;g.preventDefault(),g.stopPropagation(),this.audio.init(),r=g.pointerId;const v=e.getBoundingClientRect();a=v.left+v.width/2,o=v.top+v.height/2,l=Math.max(24,v.width*.34),e.classList.add("active");try{e.setPointerCapture(r)}catch{}h(g)},f=g=>{r===null||g.pointerId!==r||(g.preventDefault(),h(g))},d=g=>{r!==null&&(g&&g.pointerId!==void 0&&g.pointerId!==r||(r=null,e.classList.remove("active"),n.style.transform="translate(0px, 0px)",c.x=0,c.y=0,c.mag=0,c.active=!1,i==="aim"&&(c.firing=!1)))};e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("lostpointercapture",d)};t(this.el["stick-move"],this.el["knob-move"],"move"),t(this.el["stick-aim"],this.el["knob-aim"],"aim")}onResize(){const t=window.innerWidth,e=window.innerHeight,n=window.matchMedia?.("(pointer: coarse)").matches||!1;this.coarse=n,this.compact=n||t<=820,this.touchUI=n||(navigator.maxTouchPoints||0)>0||t<=820,this.body.classList.toggle("compact",this.compact),this.body.classList.toggle("touch-ui",this.touchUI),this.body.classList.toggle("landscape",t>e);const i=Math.min(window.devicePixelRatio||1,this.compact?1.5:2)*(this.quality<=0?this.software?.62:.75:1);this.renderer.setPixelRatio(Math.min(i,this.compact?1.5:2)),this.renderer.setSize(t,e,!1),this.composer&&this.composer.setSize(t,e),this.camera.aspect=t/e,this.mode==="title"||this.mode==="manual"&&this.manualReturn==="title"?this.camera.fov=this.compact?42:33:(this.mode==="playing"||this.mode==="paused")&&(this.camera.fov=this.compact?50:44),this.camera.updateProjectionMatrix(),this.mode==="bench"&&this.bench&&this.bench.resize(),this.syncVisibility(),this._readyLoop&&this.renderFrame()}updateTitle(t){this.heroT+=t;const e=this.heroT,n=this.robot;n.group.position.set(2.4,Math.sin(e*1.1)*.025,.8),n.group.rotation.y=-.38+Math.sin(e*.33)*.07,n.body.position.y=Math.sin(e*1.25)*.03,n.head.rotation.y=Math.sin(e*.45)*.24-.06,n.head.rotation.x=Math.sin(e*.6)*.035,n.armL.rotation.x=Math.sin(e*.8)*.05,n.elbowL.rotation.x=-.12+Math.sin(e*.7)*.03,n.armL.rotation.z=.04,n.legL.hip.rotation.x=0,n.legR.hip.rotation.x=0,n.legL.knee.rotation.x=.06,n.legR.knee.rotation.x=.06,n.gunMount.position.set(n.baseGun.x,n.baseGun.y+Math.sin(e*1.25)*.025,n.baseGun.z),n.gunMount.rotation.x=Math.sin(e*.6)*.02,this.robot.tier2.visible=!0,this.robot.tier3.visible=!0,this.emberT-=t,this.emberT<=0&&(this.emberT=.085,this.particles.spawnBurst(2.4+O(-1,1),.35+O(0,.5),.6+O(-1.3,.6),Vs([16747066,16757322,6480895]),1,1.1,{life:2.6,gravity:-.55,drag:.55,up:1,bright:1.15}));for(const i of this.heroZombies){if(!i.group.visible)continue;const r=i.parts,a=i.phase+e*.9;r.torso.rotation.x=i.cfg.lean+Math.sin(a*.7)*.06,r.torso.rotation.z=Math.sin(a)*.07,r.torso.position.y=.92+Math.abs(Math.sin(a*.6))*.02,r.head.rotation.y=Math.sin(a*.6)*.22,r.head.rotation.x=-i.cfg.lean*.6+Math.sin(a*1.2)*.06,r.armL.arm.rotation.x=i.cfg.armPose-.25+Math.sin(a*1.1)*.12,r.armR.arm.rotation.x=i.cfg.armPose-.38+Math.sin(a*1.1+1.6)*.12,r.legL.rotation.x=Math.sin(a*.6)*.15,r.legR.rotation.x=-Math.sin(a*.6)*.15;const o=this.compact?i.bx-1.5:i.bx,l=this.compact?i.bz-1.6:i.bz;i.group.position.x=o+Math.sin(a*.45)*.2,i.group.position.z=l+Math.cos(a*.5)*.18,i.group.rotation.y=Math.atan2(2.4-o,.8-l)+O(-.02,.02)+Math.sin(a*.5)*.1}this.compact?(this.camera.position.set(2.3+Math.sin(e*.2)*.16,4.5+Math.sin(e*.27)*.06,13.9+Math.cos(e*.18)*.18),this.camera.lookAt(2.15,.55,0)):(this.camera.position.set(2.15+Math.sin(e*.2)*.3,3.35+Math.sin(e*.27)*.07,10.3+Math.cos(e*.18)*.22),this.camera.lookAt(.42,2.3,.5)),this.playerLight.position.set(5.1,3,2.1),this.playerLight.color.set(5822207),this.playerLight.intensity=22+Math.sin(e*4.2)*4,this.world.update(t,e+40),this.particles.update(t),this.tracers.update(t),this.muzzleFlash.material.opacity=0,this.ringFlash.material.opacity=0}setHeldModel(t){for(const e of En)this.gunModels[e].visible=e===t}equipWeapon(t,e=!1){if(!this.owned[t])return;if(this.currentWeapon===t&&this.gunModels[t].visible){e||this.audio.ui();return}this.currentWeapon=t,this.setHeldModel(t),this.reloading=!1,this.reloadT=0,this.fireTimer=0,this.viperSpin=0,this.semiPending=!1,this.gunKick=0;const n=this.ammoState[t];n.ammo===void 0&&(n.ammo=Me[t].mag),this.updateWeaponHUD(),e||this.audio.ui()}cycleWeapon(){if(this.mode!=="playing")return;const t=En.filter(n=>this.owned[n]);if(t.length<2){this.audio.ui();return}const e=t.indexOf(this.currentWeapon);this.equipWeapon(t[(e+1)%t.length])}updateWeaponHUD(){const t=this.el,e=this.currentWeapon,n=Me[e];t["tw-name"].textContent=n.short,t["tw-max"].textContent=n.mag,t["hud-weapon-icon"].innerHTML=Ec[e],t["hud-weapon-icon"].style.setProperty("--accent",n.cssColor),t["hud-weapon-class"].textContent=n.cls,t["hud-weapon-name"].textContent=n.name,t["ammo-max"].textContent=n.mag;let i="";En.forEach((r,a)=>{const o=Me[r],l=["wslot"];this.owned[r]&&l.push("owned"),r===e&&l.push("active"),i+=`<button type="button" class="${l.join(" ")}" data-id="${r}" title="${o.name}"><b>${a+1}</b>${o.short}</button>`}),t["weapon-slots"].innerHTML=i,t["ammo-count"].textContent=this.ammoState[e].ammo,this._hudPrev={}}addScrap(t,e=!1){this.scrap+=t,e||(this.stats.scrapEarned+=t,this.stats.score+=t*2),this.updateScrapHud()}updateScrapHud(t=!1){const e=this.el;e["scrap-count"].textContent=this.scrap,e["bench-scrap"].textContent=this.scrap;const n=He[this.tier+1],i=e["btn-evolve"].closest(".evo-box");if(n){const r=Pe(this.scrap/n.cost,0,1)*100,a=this.scrap>=n.cost;e["evo-label"].textContent=`EVOLVE → ${n.name}`,e["evo-cost"].textContent=`${Math.min(this.scrap,n.cost)} / ${n.cost}`,e["evo-fill"].style.width=r+"%",e["btn-evolve"].disabled=!a,e["tbtn-evolve"].disabled=!a,i.classList.toggle("ready",a),i.classList.remove("max"),e["tbtn-evolve"].classList.toggle("ready",a),e["btn-evolve-text"].textContent="EVOLVE"}else e["evo-label"].textContent="MAX FRAME · TITAN",e["evo-cost"].textContent="MAX TIER",e["evo-fill"].style.width="100%",e["btn-evolve"].disabled=!0,e["tbtn-evolve"].disabled=!0,i.classList.remove("ready"),i.classList.add("max"),e["tbtn-evolve"].classList.remove("ready"),e["btn-evolve-text"].textContent="MAX TIER"}flashScrapGain(t){const e=this.el["scrap-gain"];if(t<=0){e.classList.remove("show");return}e.textContent=`+${t}`,e.classList.add("show"),clearTimeout(this._scrapGainT),this._scrapGainT=setTimeout(()=>e.classList.remove("show"),900);const n=this.el["scrap-count"].closest(".scrap-box");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}tryEvolve(){if(this.mode!=="playing")return;const t=He[this.tier+1];if(!t){this.audio.deny();return}if(this.scrap<t.cost){this.audio.deny(),this.toast(`NEED ${t.cost-this.scrap} MORE SCRAP TO EVOLVE`,"warn");return}this.scrap-=t.cost,this.tier=t.tier,this.stats.evolved++;const e=He[this.tier],n=this.player;n.maxHp=e.hp,n.hp=e.hp,this.robot.tier2.visible=this.tier>=2,this.robot.tier3.visible=this.tier>=3,this.audio.evolve(),this.audio.evolveRoar(),this.shake=Math.max(this.shake,.7);const i=8.4,r=50+this.tier*18;for(const h of this.enemies){if(h.dead)continue;const u=h.x-n.x,f=h.z-n.z,d=Math.hypot(u,f);if(d<i){const g=1-d/i,v=d>.01?u/d:1,m=d>.01?f/d:0;this.hitEnemy(h,r*(.6+.6*g),v,m,(h.type==="boss"?2.6:10)*g+2.4,{stagger:.55})}}this.spawnRing(n.x,n.z,this.tier===2?6480895:16757322,i);const a=[6480895,16757322,16777215];for(let h=0;h<3;h++)this.particles.spawnBurst(n.x,2,n.z,a[h],44,13,{life:.85,up:.5,gravity:2.6,drag:2.1,bright:1.8});clearTimeout(this._evolveT),clearTimeout(this._flashT),this.el["ec-title"].textContent=`${t.mk} ${t.name}`,this.el["ec-sub"].textContent=this.tier===2?"PLATING ONLINE · REACTOR OVERCHARGED · ARC LANCE UNLOCKED":"SIEGE FRAME ONLINE · ROTARY + RAIL CANNON UNLOCKED";const o=this.el["evolve-cine"];o.classList.remove("show"),o.offsetWidth,o.classList.add("show");const l=this.el["fx-evolve-flash"];l.classList.remove("go"),l.offsetWidth,l.classList.add("go"),this._evolveT=setTimeout(()=>o.classList.remove("show"),1750),this._flashT=setTimeout(()=>l.classList.remove("go"),1500);const c=this.tier===2?"ARC LANCE BLUEPRINT UNLOCKED":"VIPER ROTARY + THUNDERHEAD BLUEPRINTS UNLOCKED";this.toast(`${t.mk} ${t.name} ONLINE · ${c}`,"good"),this.updateScrapHud(),this.updateHUD(!0),this.mode==="bench"&&this.renderBench()}startReload(t=!1){if(this.mode!=="playing")return;const e=this.currentWeapon,n=Me[e],i=this.ammoState[e];this.reloading||i.ammo>=n.mag||(this.reloading=!0,this.reloadT=0,this.reloadDur=n.reload,this.reloadAuto=t,this.viperSpin=0,this.audio.reload(),this._hudPrev.ammoState=null)}finishReload(){const t=this.currentWeapon;this.reloading=!1,this.reloadT=0,this.ammoState[t].ammo=Me[t].mag,this._hudPrev.ammoState=null}updateWeapon(t,e){const n=this.currentWeapon,i=Me[n],r=this.ammoState[n];if(this.fireTimer-=t,this.fireTimer<-.05&&(this.fireTimer=-.05),this.reloading&&(this.reloadT+=t,this.reloadT>=this.reloadDur&&this.finishReload()),i.spinUp){e&&!this.reloading&&r.ammo>0?this.viperSpin=Math.min(1,this.viperSpin+t/i.spinUp):this.viperSpin=Math.max(0,this.viperSpin-t*2.6);const a=this.gunModels[n].userData.spinners||[];for(const o of a)o.rotation.z-=t*(2+this.viperSpin*36)}e&&!this.reloading&&r.ammo>0&&!(i.spinUp&&this.viperSpin<1)?i.auto?this.fireTimer<=0&&this.fireShot():this.semiPending&&this.fireTimer<=0&&(this.semiPending=!1,this.fireShot()):!i.auto&&!e&&(this.semiPending=!1),r.ammo<=0&&!this.reloading&&this.startReload(!0)}fireShot(){const t=this.currentWeapon,e=Me[t],n=this.ammoState[t],i=this.player,r=He[this.tier];if(n.ammo<=0||this.reloading)return;n.ammo--,this.stats.shots++,this.fireTimer=60/e.rpm/r.rateMult;const a=e.damage*r.dmgMult;this.gunModels[t].userData.muzzle.getWorldPosition(this.v1);const l=this.v1.x,c=this.v1.y,h=this.v1.z,u=i.aimX,f=i.aimZ,d=Math.atan2(u,f),g=e.pierce>=90?99:1+(e.pierce||0),v=t==="thunder"?.17:t==="breacher"?.032:t==="arc"?.075:t==="viper"?.04:.05,m=t==="thunder"?.2:t==="arc"?.12:.075;for(let M=0;M<e.pellets;M++){const E=e.spread*(i.moving>.2?1.3:1),y=d+(Math.random()+Math.random()+Math.random()-1.5)*E*1.25,w=Math.sin(y),R=Math.cos(y),A=e.range,_=[];for(const N of this.enemies){if(N.dead)continue;const V=i.x-N.x,K=i.z-N.z,W=V*w+K*R,ht=N.radius*(N.type==="boss"?.92:.88),yt=V*V+K*K-ht*ht,Tt=W*W-yt;if(Tt<0)continue;let Wt=-W-Math.sqrt(Tt);Wt<.6&&(Wt=-W+Math.sqrt(Tt)),!(Wt<.6||Wt>A)&&_.push({e:N,t:Wt})}_.sort((N,V)=>N.t-V.t);let x=0,b=0,P=null,I=0,F=0,z=0;for(const N of _){if(x>=g)break;const V=N.e,K=i.x+w*N.t,W=i.z+R*N.t,ht=1.2*V.cfg.scale;this.hitEnemy(V,a,w,R,e.knock,{weapon:t,stagger:e.heavy?.32:.12,hitX:K,hitZ:W}),x++,P={e:V,x:K,z:W},I=K,F=W,z=ht,b=N.t}if(x===0?(b=Math.min(A,46)*.9,I=i.x+w*b,F=i.z+R*b,z=c-(e.pellets>1?.45:.15)-b*.015):e.pierce>=90&&(b=A*.92,I=i.x+w*b,F=i.z+R*b,z=1.45),this.tracers.fire(l,c,h,I,z,F,e.color,v,m,t==="thunder"?1.9:1.25),x>0&&e.chain&&P&&!P.e.dead){const N=P.e;let V=null,K=1e9;for(const W of this.enemies){if(W.dead||W===N)continue;const ht=Math.hypot(W.x-N.x,W.z-N.z);ht<7.5&&ht<K&&(K=ht,V=W)}V&&(this.tracers.fire(P.x,1.2*N.cfg.scale,P.z,V.x,1.2*V.cfg.scale,V.z,9433343,.085,.17,1.9),this.particles.spawnBurst(V.x,1.3*V.cfg.scale,V.z,8382719,12,6,{life:.4}),this.hitEnemy(V,a*.65,w,R,.15,{weapon:t,stagger:.1,hitX:V.x,hitZ:V.z,chain:!0}))}t==="thunder"&&M===0&&(this.particles.spawnBurst(I,.5,F,10479871,26,9,{life:.7,up:1,gravity:5,bright:1.8}),x===0&&this.spawnRing(I,F,10479871,3.2))}this.gunKick=Math.min(.4,this.gunKick+e.recoil*.62),this.shake=Math.max(this.shake,e.shake),this.muzzleFlash.material.color.set(e.color).multiplyScalar(1.65),this.muzzleFlash.position.set(l,c,h),this.muzzleFlash.material.opacity=1,this.muzzleFlashT=t==="thunder"?.1:.055;const p=t==="thunder"?1:t==="breacher"?.6:.36;this.muzzleFlash.scale.set(p*2.2,p*2.2,1),this.muzzleLight.color.set(e.color),this.muzzleLight.intensity=t==="thunder"?120:t==="breacher"?56:26,this.muzzleLight.distance=t==="thunder"?22:12,this.muzzleLight.position.set(l,c,h),this.particles.spawnBurst(l,c,h,e.color,t==="breacher"?8:t==="thunder"?18:3,t==="thunder"?10:4.2,{life:.22,up:.4,gravity:3,dir:{x:u,y:.1,z:f},spread:.5}),(t==="thunder"||t==="breacher")&&this.particles.spawnBurst(l,c,h,9410716,6,1.4,{life:.55,gravity:-.5,drag:2.2,up:1.3,bright:.3}),t==="thunder"&&(this.spawnRing(i.x+u*1.2,i.z+f*1.2,10479871,2),this.shake=Math.max(this.shake,.55)),this.audio.shoot(t),n.ammo<=0&&this.startReload(!0),this._hudPrev.ammoState=null}hitEnemy(t,e,n,i,r,a={}){if(t.dead)return;t.hp-=e,t.flash=.09;const o=t.type==="boss"?.1:t.type==="brute"?.32:t.type==="spitter"?.75:1;t.kx+=n*r*o,t.kz+=i*r*o,t.stagger=Math.max(t.stagger,(a.stagger||.1)*(t.type==="boss"?.2:t.type==="brute"?.45:1)),a.chain||this.stats.hits++;const l=a.hitX??t.x,c=a.hitZ??t.z,h=1.15*t.cfg.scale,u=t.type==="spitter"?10354488:t.type==="boss"?16734762:16742970;this.particles.spawnBurst(l,h,c,u,4,3.4,{life:.32,up:.6,gravity:6,dir:{x:n,y:.1,z:i},spread:.6}),this.audio.hit(t.type==="brute"||t.type==="boss"?"armor":"flesh"),t.hp<=0&&this.killEnemy(t,n,i,a.weapon)}killEnemy(t,e,n,i){if(t.dead)return;t.dead=!0,t.deathT=0,t.kx=e*2.5,t.kz=n*2.5;const r=t.cfg,a=r.scale;this.stats.kills++,this.stats.score+=r.score*(1+.08*(this.wave-1)),this.audio.die(t.type),this.particles.spawnBurst(t.x,1.1*a,t.z,9427034,t.type==="boss"?70:t.type==="brute"?18:8,t.type==="boss"?13:5,{life:.75,up:.9,gravity:8,bright:1.15}),this.particles.spawnBurst(t.x,1*a,t.z,16738858,t.type==="boss"?46:t.type==="brute"?10:5,t.type==="boss"?15:5.5,{life:.55,up:.85,gravity:9,bright:1.55});const[o,l]=r.scrap;if(t.type==="boss"){for(let c=0;c<12;c++)this.spawnPickup("scrap",t.x+O(-1.8,1.8),t.z+O(-1.8,1.8),Math.ceil(O(o,l)/4));for(let c=0;c<3;c++)this.spawnPickup("health",t.x+O(-2.2,2.2),t.z+O(-2.2,2.2),25);this.shake=Math.max(this.shake,.85),this.spawnRing(t.x,t.z,16738858,9)}else{const c=t.type==="brute"?3:1;for(let h=0;h<c;h++)this.spawnPickup("scrap",t.x+O(-.6,.6)*a,t.z+O(-.6,.6)*a,c>1?Math.ceil(O(o,l)/2):Th(o,l));(t.type==="brute"||t.type==="spitter")&&Math.random()<.3?this.spawnPickup("health",t.x+O(-.5,.5),t.z+O(-.5,.5),t.type==="brute"?20:12):(t.type==="walker"||t.type==="runner")&&Math.random()<.055&&this.spawnPickup("health",t.x,t.z,10)}}beginWave(t){const e=this.el;this.wave=t,this.wavePhase="spawning",this.waveQueue=this.buildWaveQueue(t),this.waveHpScale=1+.085*(t-1)+(t>10?.11*(t-10):0),this.waveSpeedScale=Math.min(1.28,1+.012*(t-1)),this.interT=0,this.spawnTimer=.5,e.intermission.classList.add("hidden"),e["wave-num"].textContent=vn(t);const n=document.querySelector(".wave-total");n&&(n.textContent=t>10||this.endless?"/ ∞":"/ 10");const i=t===5||t===10||t>10&&t%5===0,r=i?t===10?"THE ABOMINATION RETURNS — END IT":"APEX THREAT DETECTED — HOLD YOUR GROUND":Ac[(t-1)%Ac.length];this.showBanner({kicker:i?"APEX THREAT // INBOUND":`INCOMING // WAVE ${vn(t)}`,title:i?"ABOMINATION":`WAVE ${vn(t)}`,sub:r,boss:i,dur:i?3200:2200}),this.audio.waveHorn(i);const a=Math.min(this.waveQueue.length,3);for(let o=0;o<a;o++){const l=this.waveQueue.shift();this.spawnEnemy(l,{initial:!0,index:o})}this._hudPrev.wavePhase=null,this._hudPrev.threat=null,this.updateHUD(!0)}buildWaveQueue(t){let e;if(t<=10)e=A1[t];else{const i=t-10;e={walker:8+i,runner:7+Math.floor(i*.8),spitter:4+Math.floor(i*.5),brute:1+Math.floor(i*.35),boss:t%5===0?Math.min(3,Math.floor(t/10)):0}}const n=[];for(const i of["walker","runner","spitter","brute"])for(let r=0;r<(e[i]||0);r++)n.push(i);for(let i=n.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<(e.boss||0);i++){const r=i===0?Math.floor(n.length*.5):n.length-3-i*2;n.splice(Math.max(2,Math.min(n.length,r)),0,"boss")}return n}spawnEnemy(t,e={}){const n=Po[t],i=this.player,r=t==="boss",a=1+.045*(this.wave-1)+(this.wave>10?.1*(this.wave-10):0);let o,l;if(e.x!==void 0)o=e.x,l=e.z;else{let d,g;if(e.initial){const p=[-.46,.2,-.1,.5,-.74,.78];d=-Math.PI/2+p[(e.index??0)%p.length]+O(-.05,.05),g=(r?11.4:9.8+(e.index||0)*1.15)+O(0,.7)}else r?(d=-Math.PI/2+O(-.5,.5),g=O(12.5,14.5)):(d=Math.random()<.6?-Math.PI/2+O(-1.25,1.25):O(0,Si),g=O(13,15.8));o=i.x+Math.cos(d)*g,l=i.z+Math.sin(d)*g;const v=Math.hypot(o,l),m=Tr-1.2;v>m&&(o*=m/v,l*=m/v)}const c=Mc(t,this.world.M);c.position.set(o,0,l);const h=Math.atan2(i.x-o,i.z-l);c.rotation.y=h,this.scene.add(c);const u=r?n.hp*a:n.hp*this.waveHpScale,f={type:t,cfg:n,group:c,parts:c.userData.parts,flashMats:c.userData.flashMats,eyeMat:c.userData.eyeMat,x:o,z:l,kx:0,kz:0,hp:u,maxHp:u,speed:n.speed*this.waveSpeedScale,radius:n.radius,dmg:n.dmg*Math.min(1.9,1+.035*(this.wave-1)),attackCd:O(.3,.85),attackT:0,windup:0,pendingShot:!1,walk:O(0,Si),stagger:0,flash:0,flashing:!1,dead:!1,deathT:0,deathDur:r?1.7:1,yaw:h,shootCd:O(.8,1.9),enraged:!1,growlCd:O(.8,3.5),dirX:1,dirZ:1};return this.enemies.push(f),r&&(this.shake=Math.max(this.shake,.55),this.spawnRing(o,l,16730658,6.5),this.particles.spawnBurst(o,1.6,l,16734762,40,11,{life:.85,up:.8,gravity:5,bright:1.3}),this.audio.growl("boss"),this.toast("ABOMINATION HAS ENTERED THE YARD","warn",3e3),this.showBanner({kicker:"APEX THREAT // ON THE FIELD",title:"ABOMINATION",sub:"BRING EVERYTHING YOU BUILT",boss:!0,dur:2400})),f}updateWaves(t,e){const n=this.el;if(this.wavePhase==="spawning"||this.wavePhase==="clearing"){if(this.waveQueue.length){this.debugNoSpawn||(this.spawnTimer-=t);let r=0;for(const o of this.enemies)o.dead||r++;const a=this.compact?26:38;if(this.spawnTimer<=0&&r<a){const o=this.waveQueue.shift();this.spawnEnemy(o);const l=Math.max(.26,.78-this.wave*.032);this.spawnTimer=o==="boss"?1.6:l*O(.7,1.25)}}else this.wavePhase==="spawning"&&(this.wavePhase="clearing");if(!this.waveQueue.length&&this.wavePhase!=="spawning"){let r=!1;for(const a of this.enemies)if(!a.dead){r=!0;break}r||this.waveCleared()}}else if(this.wavePhase==="intermission"){this.interT-=t;const r=Math.max(0,Math.ceil(this.interT-.001));this._interPrev!==r&&(this._interPrev=r,n["intermission-num"].textContent=r,n.intermission.classList.toggle("hidden",r<=0)),this.interT<=0&&(n.intermission.classList.add("hidden"),this.beginWave(this.wave+1))}let i=null;for(const r of this.enemies)if(!r.dead&&r.type==="boss"){i=r;break}if(i){this.el["boss-bar"].classList.contains("hidden")&&this.el["boss-bar"].classList.remove("hidden");const r=Pe(i.hp/i.maxHp,0,1),a=Math.ceil(r*100)+"%";this._hudPrev.bossHp!==a&&(this._hudPrev.bossHp=a,n["boss-hp-text"].textContent=a),n["boss-fill"].style.width=(r*100).toFixed(1)+"%";const o=i.enraged?"ABOMINATION · ENRAGED":"ABOMINATION";this._hudPrev.bossName!==o&&(this._hudPrev.bossName=o,n["boss-name"].textContent=o)}else this._hudPrev.bossShow&&(n["boss-bar"].classList.add("hidden"),this._hudPrev.bossHp=null);this._hudPrev.bossShow=!!i}waveCleared(){this.wavePhase="cleared";const t=25*this.wave+(this.wave===5||this.wave===10?100:0);if(this.stats.score+=t,this.addScrap(0,!0),this.flashScrapGain(0),this.el["boss-bar"].classList.add("hidden"),this.el.intermission.classList.add("hidden"),this.saveBest(),this.wave>=10&&!this.endless){this.toast("ALL WAVES CLEARED · YARD SECURED","good",2600),clearTimeout(this._victoryT),this._victoryT=setTimeout(()=>{this.mode==="playing"&&this.wave>=10&&this.victory()},1400);return}this.toast(`WAVE ${vn(this.wave)} CLEARED · +${t} PTS · +${this.tier>=3?4:6} HP`,"good",2200),this.interT=5,this._interPrev=null,this.el.intermission.classList.remove("hidden"),this.particles.spawnBurst(this.player.x,1.4,this.player.z,16761418,16,5,{life:.8,up:1.2,gravity:3,bright:1.4})}updateEnemies(t,e){const n=this.player,i=this.enemies;let r=!1;for(let a=i.length-1;a>=0;a--){const o=i[a];if(o.dead){o.deathT+=t;const z=o.deathT,N=o.deathDur,V=o.group;o.x+=o.kx*t,o.z+=o.kz*t,o.kx*=Math.exp(-5.5*t),o.kz*=Math.exp(-5.5*t);const K=Pe((z-.06)/(N*.42),0,1);V.position.set(o.x,0,o.z),V.rotation.x=-K*K*1.42,V.position.y=-K*K*.12*o.cfg.scale;const W=Pe((z-N*.62)/(N*.38),0,1),ht=1-W*W;if(V.scale.setScalar(Math.max(.001,ht)),o.flashing){o.flashing=!1;for(const yt of o.flashMats)yt.emissive.setHex(yt.userData.baseEmissive||0),yt.emissiveIntensity=1}z>=N&&(this.disposeEnemy(o),i.splice(a,1),r=!0);continue}if(o.flash-=t,o.flash>0&&!o.flashing){o.flashing=!0;for(const z of o.flashMats)z.emissive.setHex(16761466),z.emissiveIntensity=1.35}else if(o.flash<=0&&o.flashing){o.flashing=!1;for(const z of o.flashMats)z.emissive.setHex(z.userData.baseEmissive||0),z.emissiveIntensity=1}o.stagger>0&&(o.stagger-=t),o.attackT>0&&(o.attackT-=t),o.attackCd-=t,o.growlCd-=t;const l=n.x-o.x,c=n.z-o.z,h=Math.hypot(l,c)||.001,u=l/h,f=c/h,d=1-Math.exp(-(o.type==="boss"?4.2:9)*t);o.yaw=Tc(o.yaw,Math.atan2(l,c),d);let g=o.speed;o.stagger>0&&(g*=.25),o.enraged&&(g*=1.36);const v=o.cfg.range+n.radius*.55;let m=0,p=0;o.cfg.ranged?(h>7.4+1.3?(m=u,p=f):h<7.4-2.4&&(m=-u,p=-f),o.strafe=o.strafe||(Math.random()<.5?1:-1),m+=-f*o.strafe*.45,p+=u*o.strafe*.45,Math.random()<.004&&(o.strafe*=-1),o.pendingShot?(o.windup-=t,o.windup<=0&&(o.pendingShot=!1,this.spawnGlob(o))):o.shootCd<=0&&h<13&&h>2.2&&(o.pendingShot=!0,o.windup=.3,o.shootCd=o.cfg.attackCd*O(.8,1.2))):(o.attackT<=.12&&(h>v*.94?(m=u,p=f):h<v*.6&&(m=-u*.35,p=-f*.35)),o.attackCd<=0&&h<=v&&o.attackT<=0&&(o.attackCd=o.cfg.attackCd*O(.9,1.12),o.attackT=o.type==="boss"?.48:.34,h<=v+.35&&this.damagePlayer(o.dmg,o.x,o.z),(o.type==="boss"||o.type==="brute")&&(this.shake=Math.max(this.shake,o.type==="boss"?.42:.2),this.particles.spawnBurst(o.x+u*o.radius*.5,.25,o.z+f*o.radius*.5,11576716,8,3.2,{life:.45,up:.7,gravity:5,bright:.45}),o.type==="boss"&&this.spawnRing(o.x+u*.8,o.z+f*.8,16734758,3.4))));const M=Math.exp(-7*t);o.kx*=M,o.kz*=M;const E=Math.hypot(m,p);E>1&&(m/=E,p/=E),o.x+=(m*g+o.kx)*t,o.z+=(p*g+o.kz)*t,o.type==="boss"&&!o.enraged&&o.hp<o.maxHp*.5&&(o.enraged=!0,this.audio.growl("boss"),this.audio.evolveRoar(),this.shake=Math.max(this.shake,.6),this.spawnRing(o.x,o.z,16726552,6),this.particles.spawnBurst(o.x,1.8,o.z,16730658,46,11,{life:.9,up:.9,gravity:4,bright:1.7}),this.toast("ABOMINATION ENRAGED · KEEP MOVING","warn",2600)),o.type==="boss"&&Math.random()<t*16&&this.particles.spawnBurst(o.x+O(-.9,.9),O(1,3),o.z+O(-.9,.9),16734754,1,1,{life:.7,gravity:-1.4,drag:1.2,up:.4,bright:1.5}),o.growlCd<=0&&(o.growlCd=O(4.5,9)*(o.type==="boss"?.4:1),h<20&&this.audio.growl(o.type));const y=Math.hypot(o.x,o.z),w=Tr-.4;y>w&&(o.x*=w/y,o.z*=w/y);const R=Math.abs(m)+Math.abs(p)>.05&&o.attackT<=0;o.walk+=t*(R?(2.2+o.speed*1.15)*(o.enraged?1.25:1):1.2)/(o.type==="boss"?1.7:1);const A=o.walk,_=o.parts,x=o.cfg,b=o.attackT>0?Math.sin(Pe(o.attackT/(o.type==="boss"?.48:.34),0,1)*Math.PI):0,P=o.pendingShot?1-Pe(o.windup/.3,0,1):0,I=R?.5:.1;_.legL.rotation.x=Math.sin(A)*I,_.legR.rotation.x=-Math.sin(A)*I,_.torso.position.y=.92+Math.abs(Math.sin(A))*(R?.045:.015),_.torso.rotation.x=x.lean+b*.32-P*.22+Math.sin(A*2)*.025,_.torso.rotation.z=Math.sin(A)*.065+(o.enraged?Math.sin(e*22+a)*.035:0),_.head.rotation.x=-x.lean*.55-b*.28+Math.sin(A*2+.6)*.04+P*.22,_.head.rotation.y=Math.sin(A*.5+a)*.14,_.head.rotation.z=Math.sin(A*1.3+a)*.05;const F=x.armPose+P*.35;if(_.armL.arm.rotation.x=F-b*.95+Math.sin(A)*.1,_.armR.arm.rotation.x=F-b*.95-Math.sin(A)*.1-(o.pendingShot?.2:0),_.armL.arm.rotation.z=-.16+Math.sin(A*.9)*.05,_.armR.arm.rotation.z=.16-Math.sin(A*.9)*.05,_.armL.elbow.rotation.x=.25+b*.35,_.armR.elbow.rotation.x=.25+b*.35,o.type==="spitter"&&o.eyeMat&&o.eyeMat.color.setHex(P>.1?16777215:x.eye).multiplyScalar(2.9+P*1.2),o.group.position.set(o.x,0,o.z),o.group.rotation.set(0,o.yaw,0),o.group.scale.setScalar(1),h<o.radius*.55+n.radius*.9){const z=o.radius*.55+n.radius*.9-h;o.x-=u*z*.7,o.z-=f*z*.7}}for(let a=0;a<i.length;a++){const o=i[a];if(!o.dead)for(let l=a+1;l<i.length;l++){const c=i[l];if(c.dead)continue;let h=c.x-o.x,u=c.z-o.z;const f=(o.radius+c.radius)*.86,d=h*h+u*u;if(d<f*f&&d>1e-4){const g=Math.sqrt(d),v=(f-g)*.5;h/=g,u/=g;const m=o.type==="boss"?.12:o.type==="brute"?.35:1,p=c.type==="boss"?.12:c.type==="brute"?.35:1;o.x-=h*v*(1+p-m*.5),o.z-=u*v*(1+p-m*.5),c.x+=h*v*(1+m-p*.5),c.z+=u*v*(1+m-p*.5)}}}for(const a of i)a.dead||(a.group.position.x=a.x,a.group.position.z=a.z);r&&(this._hudPrev.threat=null)}disposeEnemy(t){t.group?.parent&&this.scene.remove(t.group),t.group.traverse(e=>{if(e.isMesh&&e.geometry&&Rc&&!Rc.has(e.geometry))try{e.geometry.dispose()}catch{}const n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(const i of n)if(i&&i!==this.globGlowMat)try{i.dispose()}catch{}})}spawnGlob(t){const e=this.player,n=t.x+Math.sin(t.yaw)*.55*t.cfg.scale,i=t.z+Math.cos(t.yaw)*.55*t.cfg.scale,r=1.86*t.cfg.scale,a=e.x+e.moveX*e.moving*1.15,o=e.z+e.moveZ*e.moving*1.15,l=Math.hypot(a-n,o-i),c=Pe(l/13.5,.38,1.5),h=new kt,u=new ft(this.globGeo,this.globMat);h.add(u);const f=new Ln(this.globGlowMat);f.scale.set(1.7,1.7,1),h.add(f),h.position.set(n,r,i),this.scene.add(h),this.globs.push({group:h,mesh:u,x:n,y:r,z:i,vx:(a-n)/c,vy:(1.05-r+.5*17*c*c)/c,vz:(o-i)/c,dmg:t.dmg*1.05,life:3.4,trailT:0,dead:!1}),this.particles.spawnBurst(n,r,i,9305914,5,2.4,{life:.3,gravity:2,dir:{x:(a-n)/l,y:.3,z:(o-i)/l},spread:.4})}updateGlobs(t){const e=this.player;for(let n=this.globs.length-1;n>=0;n--){const i=this.globs[n];i.life-=t,i.vy-=17*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.group.position.set(i.x,i.y,i.z);const r=1+Math.sin(this.time*26+n)*.12;i.group.scale.setScalar(r),i.mesh.rotation.y+=t*6,i.mesh.rotation.x+=t*3.4,i.trailT-=t,i.trailT<=0&&(i.trailT=.045,this.particles.spawnBurst(i.x+O(-.1,.1),i.y+O(-.1,.1),i.z+O(-.1,.1),9305914,1,.5,{life:.42,gravity:1.4,up:.2,drag:1.4,bright:1.25}));let a=!1;const o=i.x-e.x,l=i.z-e.z,c=Math.hypot(o,l);c<1.05&&i.y<2.9?(this.damagePlayer(i.dmg,i.x-i.vx*.1,i.z-i.vz*.1),a=!0):i.y<=.16?(c<1.7&&this.damagePlayer(i.dmg*.55,i.x,i.z),a=!0):(i.life<=0||Math.hypot(i.x,i.z)>40)&&(a=!0),a&&(this.particles.spawnBurst(i.x,Math.max(.25,i.y),i.z,9305914,16,5.2,{life:.55,up:.7,gravity:7,bright:1.45}),this.particles.spawnBurst(i.x,Math.max(.25,i.y),i.z,14155674,6,2.4,{life:.4,up:.6,gravity:5,bright:1.6}),this.scene.remove(i.group),this.globs.splice(n,1))}}spawnPickup(t,e,n,i){const r=new kt,a=t==="health"?this.healthMat:this.scrapMat,o=new ft(this.scrapGeo,a);t==="health"&&o.scale.set(.95,1.15,.95),r.add(o);const l=new Ln(t==="health"?this.healthGlowMat:this.scrapGlowMat);l.scale.set(1.5,1.5,1),r.add(l);const c=Tr-1.2,h=Math.hypot(e,n);h>c&&(e*=c/h,n*=c/h),r.position.set(e,.65,n),this.scene.add(r),this.pickups.push({kind:t,value:i,group:r,mesh:o,x:e,z:n,y:.65,vx:O(-1.8,1.8),vz:O(-1.8,1.8),vy:O(3.4,5.2),age:0,life:30,spin:O(0,Si),magnet:!1})}updatePickups(t){const e=this.player;for(let n=this.pickups.length-1;n>=0;n--){const i=this.pickups[n];i.age+=t,i.life-=t,i.spin+=t*3.2,(i.y>.62||i.vy>0)&&(i.vy-=16*t,i.y+=i.vy*t,i.x+=i.vx*t,i.z+=i.vz*t,i.vx*=Math.exp(-3.2*t),i.vz*=Math.exp(-3.2*t),i.y<.62&&(i.y=.62,i.vy=Math.abs(i.vy)*.32,i.vy<.6&&(i.vy=0)));const r=e.x-i.x,a=e.z-i.z,o=Math.hypot(r,a)||.001,l=i.kind==="scrap"||e.hp<e.maxHp-.5,c=i.kind==="scrap"?4.6:3.2;if(i.age>.28&&i.alive!==!1&&l&&o<c){i.magnet=!0;const u=8+(c-o)*4.2+(e.dashT>0?14:0),f=Math.min(o-.25,u*t);if(f>0&&(i.x+=r/o*f,i.z+=a/o*f,i.y=Hn(i.y,1.25,10,t)),o<1.25){if(i.kind==="scrap")this.addScrap(i.value),this.flashScrapGain(i.value),this.audio.pickup(),this.particles.spawnBurst(i.x,i.y+.2,i.z,16753210,7,3,{life:.36,up:.7,gravity:3.5,bright:1.5});else{const d=Math.min(i.value,e.maxHp-e.hp);e.hp+=d,this.audio.pickup(),this.particles.spawnBurst(i.x,i.y+.2,i.z,9305928,9,3.2,{life:.45,up:.8,gravity:2.5,bright:1.5}),this.toast(`+${Math.round(d)} HP · NANO-REPAIR`,"good",1300)}this.scene.remove(i.group),this.pickups.splice(n,1);continue}}i.group.position.set(i.x,i.y+Math.sin(i.age*3.4+i.spin)*.09,i.z),i.mesh.rotation.y=i.spin,i.mesh.rotation.x=i.spin*.35;const h=i.life<4?.45+.55*Math.abs(Math.sin(i.life*6.5)):1;i.group.scale.setScalar(i.age<.2?.3+i.age*3.5:h),i.life<=0&&(this.scene.remove(i.group),this.pickups.splice(n,1))}}spawnRing(t,e,n,i){this.ringFlash.position.set(t,.09,e),this.ringFlash.material.color.set(n).multiplyScalar(1.9),this.ringFlashT=.52,this.ringFlashDur=.52,this.ringFlashMax=i,this.ringFlash.visible=!0}updateRings(t){if(this.ringFlashT>0){this.ringFlashT-=t;const e=Pe(1-this.ringFlashT/this.ringFlashDur,0,1),n=1-Math.pow(1-e,3),i=.25+(this.ringFlashMax-.25)*n;this.ringFlash.scale.set(i,i,1),this.ringFlash.material.opacity=(1-e)*.95,this.ringFlashT<=0&&(this.ringFlash.material.opacity=0,this.ringFlash.visible=!1)}}nearestEnemy(t,e,n=99,i=-2,r=0,a=0){let o=null,l=-1e9;for(const c of this.enemies){if(c.dead)continue;const h=c.x-t,u=c.z-e,f=Math.hypot(h,u)||.001;if(f>n)continue;const d=(h*r+u*a)/f;if(i>-1.5&&d<i)continue;const g=i>-1.5?d*2.2-f*.045:-f;g>l&&(l=g,o=c)}return o}updatePlayer(t){const e=this.player,n=He[this.tier];let i=0,r=0;const a=this.keys;(a.has("KeyW")||a.has("ArrowUp"))&&(r-=1),(a.has("KeyS")||a.has("ArrowDown"))&&(r+=1),(a.has("KeyA")||a.has("ArrowLeft"))&&(i-=1),(a.has("KeyD")||a.has("ArrowRight"))&&(i+=1);const o=this.stick.move;o.active&&(i+=o.x,r+=o.y);let l=Math.hypot(i,r);l>1&&(i/=l,r/=l,l=1),e.moveX=i,e.moveZ=r,e.moving=l;let c=e.aimX,h=e.aimZ;if(this.touchUI){const v=this.stick.aim;if(v.active&&v.mag>.16){let m=Math.hypot(v.x,v.y)||1;c=v.x/m,h=v.y/m;const p=this.nearestEnemy(e.x,e.z,26,.93,c,h);if(p){const M=p.x-e.x,E=p.z-e.z,y=Math.hypot(M,E)||1,w=.62;c=c*(1-w)+M/y*w,h=h*(1-w)+E/y*w;const R=Math.hypot(c,h)||1;c/=R,h/=R}}else{const m=this.nearestEnemy(e.x,e.z,24);if(m){const p=m.x-e.x,M=m.z-e.z,E=Math.hypot(p,M)||1;c=p/E,h=M/E}else e.moving>.2&&(c=e.moveX/e.moving,h=e.moveZ/e.moving)}}else if(this.pointerNDC.set(this.mouse.nx,this.mouse.ny),this.rayc.setFromCamera(this.pointerNDC,this.camera),this.rayc.ray.intersectPlane(this.aimPlane,this.aimPoint)){const v=this.aimPoint.x-e.x,m=this.aimPoint.z-e.z,p=Math.hypot(v,m);p>.4&&(c=v/p,h=m/p)}if(this.debugAutoAim){const v=this.nearestEnemy(e.x,e.z,42);if(v){const m=v.x-e.x,p=v.z-e.z,M=Math.hypot(m,p)||1;c=m/M,h=p/M}}if(e.aimX=c,e.aimZ=h,e.dashCd>0&&(e.dashCd=Math.max(0,e.dashCd-t)),e.invuln>0&&(e.invuln-=t),e.lastHurt+=t,e.lastHurt>6&&e.hp<e.maxHp&&(e.hp=Math.min(e.maxHp,e.hp+5.2*t)),e.dashT>0){e.dashT-=t;const v=25.5*t;e.x+=e.dashDirX*v,e.z+=e.dashDirZ*v,this.particles.spawnBurst(e.x-e.dashDirX*.4+O(-.3,.3),O(1.2,2.9),e.z-e.dashDirZ*.4+O(-.3,.3),6480895,2,2,{life:.34,up:.25,gravity:0,drag:2.2,bright:1.35})}else e.dashCd<=0?(e.x+=i*n.speed*t,e.z+=r*n.speed*t):(e.x+=i*n.speed*.86*t,e.z+=r*n.speed*.86*t);e.x+=e.kx*t,e.z+=e.kz*t;const u=Math.exp(-9*t);e.kx*=u,e.kz*=u;const f=Math.hypot(e.x,e.z),d=Tr-.55;f>d&&(e.x*=d/f,e.z*=d/f),this.updateRobot(t);const g=this.mouse.down||this.stick.aim.firing||!!this.debugForceFire;if(this.updateWeapon(t,g),!this.touchUI){const v=this.el.crosshair;let m=!1;for(const E of this.enemies){if(E.dead)continue;const y=E.x-e.x,w=E.z-e.z,R=Math.hypot(y,w);if(R<1||R>42)continue;const A=(y*c+w*h)/R;if(A>.985||A>0&&Math.sqrt(Math.max(0,1-A*A))*R<E.radius*1.05){m=!0;break}}this._chEnemy!==m&&(this._chEnemy=m,v.classList.toggle("enemy",m));const p=this._chFiringT>0;this._chFiringT>0&&(this._chFiringT-=t),this._chFiring!==p&&(this._chFiring=p,v.classList.toggle("firing",p));const M=this.reloading;this._chRel!==M&&(this._chRel=M,v.classList.toggle("reloading",M))}}updateRobot(t){const e=this.player,n=this.robot,i=He[this.tier],r=this.time;e.walkT+=t*(e.dashT>0?17:e.moving>.1?5.4+i.speed*.7:0);const a=e.walkT,o=(e.moving>.1?.62:0)*Math.min(1,e.moving+.3);e.yaw=e.yaw===void 0?Math.atan2(e.aimX,e.aimZ):Tc(e.yaw,Math.atan2(e.aimX,e.aimZ),1-Math.exp(-15*t));const l=Pe(e.dashT/.19,0,1);n.group.position.x=e.x,n.group.position.z=e.z,n.group.position.y=0,n.group.rotation.order="YXZ",n.group.rotation.set(Hn(n.group.rotation.x||0,l*.3+e.moving*.04,12,t),e.yaw,0),n.body.position.y=e.moving>.1?Math.abs(Math.sin(a))*.062:Math.sin(r*1.45)*.02;const c=Math.sin(a)*o;n.legL.hip.rotation.x=c,n.legR.hip.rotation.x=-c,n.legL.knee.rotation.x=.08+Math.max(0,-Math.sin(a+.5))*.6*o+l*.2,n.legR.knee.rotation.x=.08+Math.max(0,Math.sin(a+.5))*.6*o+l*.2,n.legL.ankle.rotation.x=-c*.3,n.legR.ankle.rotation.x=c*.3,n.armL.rotation.x=-c*.5-l*.25,n.armL.rotation.z=.04+Math.sin(r*1.25)*.014,n.elbowL.rotation.x=-.14-Math.max(0,-c)*.28,n.shL.rotation.x=-c*.2,n.shR.rotation.x=c*.2,n.head.rotation.y=Math.sin(r*.65)*.07,n.head.rotation.x=Math.sin(r*1.05)*.018+l*.1,this.gunKick=Hn(this.gunKick,0,11,t);const h=n.baseGun;n.gunMount.position.set(h.x,h.y+n.body.position.y*.9-.02,h.z-this.gunKick*.62),n.gunMount.rotation.x=-this.gunKick*.42+Math.sin(r*1.25)*.012;for(let f=0;f<n.glowSprites.length;f++){const d=n.glowSprites[f];d.material.opacity=(.4+Math.sin(r*4.2+f*1.4)*.13)*(e.invuln>0?1.55:1)}this.playerLight.position.set(e.x,3.05,e.z+.75);const u=e.dashT>0?36:this.tier>=2?21:14;if(this.playerLight.intensity=Hn(this.playerLight.intensity,u,8,t),this.playerLight.color.set((this.tier>=3||this.tier===2,5822207)),(e.moving>.2||e.dashT>0)&&(this.emberT-=t,this.emberT<=0)){this.emberT=e.dashT>0?.018:.07;const f=e.x-e.aimX*.74,d=e.z-e.aimZ*.74;this.particles.spawnBurst(f+O(-.24,.24),3.2,d+O(-.24,.24),e.dashT>0?6480895:16747050,1,1.25,{life:.4,gravity:-.9,drag:1.4,up:.35,bright:1.25})}this.tier>=3&&Math.random()<t*5&&this.particles.spawnBurst(e.x+O(-.8,.8),2.6+O(0,1.2),e.z+O(-.8,.8),16757322,1,.7,{life:.5,gravity:-1,drag:1.4,up:.4,bright:1.25})}tryDash(){if(this.mode!=="playing")return;const t=this.player,e=He[this.tier];if(!t.alive||t.dashCd>0||t.dashT>0)return;let n=t.moveX,i=t.moveZ;const r=Math.hypot(n,i);r<.15?(n=t.aimX,i=t.aimZ):(n/=r,i/=r),t.dashDirX=n,t.dashDirZ=i,t.dashT=.19,t.dashCd=e.dashCd+.04,t.invuln=Math.max(t.invuln,.36),this.audio.dash(),this.shake=Math.max(this.shake,.12),this.spawnRing(t.x,t.z,6480895,2.2),this.particles.spawnBurst(t.x,1.4,t.z,6480895,16,7.5,{life:.42,up:.35,gravity:0,drag:2.4,dir:{x:-n,y:.1,z:-i},spread:.5,bright:1.45}),this.mouse.seen,this._hudPrev.dashState=null}damagePlayer(t,e,n){const i=this.player;if(this.mode!=="playing"||!i.alive||i.invuln>0||t<=0)return;i.hp-=t,i.lastHurt=0,this.fxDmg=Math.min(1,this.fxDmg+.32+t/55),this.shake=Math.max(this.shake,Math.min(.62,.14+t/85)),this.audio.hurt();const r=i.x-e,a=i.z-n,o=Math.hypot(r,a)||1;i.kx+=r/o*Math.min(7,2+t*.16),i.kz+=a/o*Math.min(7,2+t*.16),this.fxDmg=Math.min(1,this.fxDmg+.32+t/55),this.particles.spawnBurst(i.x+O(-.3,.3),1.9,i.z+O(-.3,.3),16734762,8,4.6,{life:.4,up:.65,gravity:7,bright:1.6}),this.particles.spawnBurst(i.x,2,i.z,16765066,4,3,{life:.22,up:.5,gravity:5,bright:1.8}),i.hp<=0&&(i.hp=0,this.die())}die(){if(this.mode!=="playing")return;const t=this.player;t.alive=!1,this.mode="over",this.overReady=!1,this.overT=0,this.clearInputs(),this.audio.die("boss"),this.audio.hurt(),this.shake=.85,this.stats.score+=0,this.saveBest(),this.spawnRing(t.x,t.z,16734762,6.5),this.particles.spawnBurst(t.x,2.2,t.z,16747050,54,12,{life:.95,up:.8,gravity:5,bright:1.8}),this.particles.spawnBurst(t.x,2.2,t.z,6480895,34,9.5,{life:.9,up:.8,gravity:3,bright:1.6}),this.particles.spawnBurst(t.x,1.6,t.z,16773312,18,7,{life:.5,up:.6,gravity:2,bright:2}),this.el["wave-banner"].classList.remove("show"),this.el.intermission.classList.add("hidden"),this.fillStats(this.el["over-stats"]),this.syncVisibility()}updateHUD(t=!1){const e=this.el,n=this.player,i=He[this.tier],r=this._hudPrev,a=(_,x,b)=>{(t||r[_]!==b)&&(r[_]=b,x.textContent=b)};a("mk",e["hud-mk"],i.mk),a("fname",e["hud-frame-name"],i.name);const o=Math.max(0,Math.ceil(n.hp));a("hp",e["hp-text"],String(o));const l=e["hp-text"].nextElementSibling;l&&(t||r.hpMax!==n.maxHp)&&(r.hpMax=n.maxHp,l.textContent=`/ ${n.maxHp}`);const c=(Pe(n.hp/n.maxHp,0,1)*100).toFixed(1)+"%";(t||r.hpW!==c)&&(r.hpW=c,e["hp-fill"].style.width=c);const h=n.hp<n.maxHp*.3;(t||r.low!==h)&&(r.low=h,e["hp-fill"].parentElement.classList.toggle("low",h),e["hud-status"].textContent=h?"CRITICAL":"ONLINE",e["hud-status"].style.color=h?"#ff5a42":"");const u=i.dashCd,f=n.dashT>0?1:Pe(1-n.dashCd/u,0,1),d=Math.round(f*100)+"%";(t||r.dashW!==d)&&(r.dashW=d,e["dash-fill"].style.width=d,e["dash-fill"].parentElement.classList.toggle("ready",f>=.999),e["btn-dash"].classList.toggle("cooling",f<.999));const g=n.dashT>0?"DASH":n.dashCd>0?(Math.ceil(n.dashCd*10)/10).toFixed(1)+"s":"READY";(t||r.dashState!==g)&&(r.dashState=g,e["dash-state"].textContent=g,e["dash-state"].style.color=g==="READY"?"#62e3ff":"");const v=this.currentWeapon,m=Me[v],p=this.ammoState[v],M=String(p.ammo);(t||r.ammo!==M)&&(r.ammo=M,e["ammo-count"].textContent=M);const E=this.reloading?"RELOADING":p.ammo<=0?"EMPTY":p.ammo<=Math.ceil(m.mag*.25)?"LOW AMMO":"READY";(t||r.ammoState!==E||r.twAmmo!==M)&&(r.ammoState=E,r.twAmmo=M,e["ammo-state"].textContent=E,e["ammo-state"].classList.toggle("reloading",E==="RELOADING"),e["ammo-state"].classList.toggle("empty",E==="EMPTY"),e["tw-ammo"].textContent=M,e["tw-state"].textContent=E,e["tw-state"].className=E==="RELOADING"?"reloading":E==="EMPTY"?"empty":""),(t||r.ammoMax!==m.mag)&&(r.ammoMax=m.mag,e["ammo-max"].textContent=m.mag);const y=this.reloading?Math.round(Pe(this.reloadT/this.reloadDur,0,1)*100)+"%":"0%";(t||r.reloadFill!==y)&&(r.reloadFill=y,e["reload-fill"].style.width=y);let w=0;for(const _ of this.enemies)_.dead||w++;const R=`HOSTILES ${vn(w+this.waveQueue.length)}`;(t||r.threat!==R)&&(r.threat=R,e["threat-text"].textContent=R);let A="STANDBY";switch(this.wavePhase){case"spawning":A="HOSTILE INBOUND";break;case"clearing":A="CLEAR THE YARD";break;case"intermission":A="REGROUP";break;case"cleared":A="SECURED";break}this.wavePhase==="spawning"&&!this.waveQueue.length&&(A="CLEAR THE YARD"),(t||r.wavePhase!==A)&&(r.wavePhase=A,e["phase-text"].textContent=A)}updateCombatFx(t){const e=this.el,n=this.player;this.shake=Hn(this.shake,0,6.5,t),this.fxDmg=Hn(this.fxDmg,0,3.4,t);const i=n.hp<n.maxHp*.3&&n.alive,r=e["fx-damage"];i?(r.classList.contains("low")||r.classList.add("low"),r.style.opacity=""):(r.classList.contains("low")&&r.classList.remove("low"),r.style.opacity=Math.min(1,this.fxDmg).toFixed(3)),this.muzzleFlashT>0?(this.muzzleFlashT-=t,this.muzzleFlashT<=0?(this.muzzleFlash.material.opacity=0,this.muzzleLight.intensity=0):this.muzzleLight.intensity*=Math.exp(-t*17)):this.muzzleLight.intensity!==0&&(this.muzzleLight.intensity=0)}placeCamera(t,e=!1){const n=this.player,i=n.x*.86+n.aimX*.55,r=n.z*.86+n.aimZ*.55-2.5;e?this.camT.set(i,.6,r):(this.camT.x=Hn(this.camT.x,i,5.5,t),this.camT.z=Hn(this.camT.z,r,5.5,t),this.camT.y=Hn(this.camT.y,.6,5.5,t));const a=this.camera,o=this.compact;o||this.camT.x*.26;const l=o?23.2:15.5,c=o?17.6:11.7,h=this.shake,u=h>.001?(Math.random()-.5)*h*.95:0,f=h>.001?(Math.random()-.5)*h*.75:0,d=h>.001?(Math.random()-.5)*h*.95:0;a.position.set(this.camT.x*(o?.28:.36)+u,l+f,this.camT.z+c+d);const g=o?this.camT.x*.94:this.camT.x*.9,v=this.camT.z-(o?1.2:1),m=Math.hypot(a.position.x-g,a.position.y-.5,a.position.z-v),p=Math.tan(Kc.degToRad(a.fov/2))*m,M=this.compact?.95:1.7;a.lookAt(g,.5-p*0+(this.compact?.3:.15),v-M)}benchLocked(t){return Me[t].tier>this.tier}openBench(){if(this.mode!=="playing")return;this.audio.init(),this.audio.ui(),this.clearInputs(),this.mode="bench",this.bench.active=!0,(!this.benchSel||!Me[this.benchSel])&&(this.benchSel=this.currentWeapon);const t=this.benchSel,e=this.benchState[t];this.bench.prepare(t,e,this.benchLocked(t)),this.syncVisibility(),this.renderBench(),requestAnimationFrame(()=>{this.mode==="bench"&&(this.bench.resize(),this.bench.fitCamera())})}closeBench(){this.mode==="bench"&&(this.audio.ui(),this.mode="playing",this.bench.active=!1,this.clearInputs(),this.syncVisibility(),this.last=performance.now())}selectBenchWeapon(t,e=!1){if(!Me[t]||!this.benchState[t])return;this.benchSel=t;const n=this.benchState[t];this.bench.prepare(t,n,this.benchLocked(t)),e||this.audio.ui(),this.renderBench()}renderBench(){const t=this.el,e=this.benchSel,n=Me[e],i=this.benchState[e];if(!n||!i)return;const r=this.benchLocked(e),a=n.parts.length,o=n.bolts.length,l=i.bolts.filter(Boolean).length,c=i.complete;let h="";for(const A of En){const _=Me[A],x=this.benchState[A],b=this.benchLocked(A),P=this.currentWeapon===A,I=["wcard"];A===e&&I.push("selected"),P&&!b&&I.push("equipped"),b&&I.push("locked");const F=_.tier===1?"MK-I":_.tier===2?"MK-II":"MK-III";let z,N;b?(z=`<b>LOCKED</b>${He[_.tier].mk} ${He[_.tier].name}`,N=`<span class="wc-tier">${F}</span><span class="wc-cost">${_.cost} SCRAP</span>`):x.complete?(z=P?"<b>EQUIPPED</b>ACTIVE":"<b>OWNED</b>READY",N=`<span class="wc-owned">OWNED</span><span class="wc-tier">${F}</span>`):x.started?(z=`<b>IN BUILD</b>${x.partIdx>=_.parts.length?"BOLTS "+x.bolts.filter(Boolean).length+"/"+_.bolts.length:"PARTS "+x.partIdx+"/"+_.parts.length}`,N=`<span class="wc-progress">IN BUILD</span><span class="wc-tier">${F}</span>`):(z=`<b>${_.cost} SCRAP</b>BLUEPRINT`,N=`<span class="wc-cost">${_.cost} SCRAP</span><span class="wc-tier">${F}</span>`),h+=`<button type="button" class="${I.join(" ")}" data-id="${A}" aria-label="${_.name}"><span class="wc-icon" style="display:block;--accent:${_.cssColor}">${Ec[A]}</span><span class="wc-info"><span class="wc-class">${_.cls}</span><span class="wc-name">${_.name}</span><span class="wc-meta">${N}</span></span><span class="wc-state">${z}</span></button>`}t["weapon-list"].innerHTML=h,t["bench-owned"].textContent=`${En.filter(A=>this.owned[A]).length} / ${En.length} OWNED`,t["bench-stage-code"].textContent=M1[e]+(r?" // LOCKED":"");let u,f;r?(u="LOCKED BLUEPRINT",f="BLUEPRINT LOCKED"):c?(u="BUILD COMPLETE",f="BUILD COMPLETE"):i.started?i.partIdx<a?(u="ASSEMBLY IN PROGRESS",f="ASSEMBLY IN PROGRESS"):(u="TORQUE SEQUENCE",f="TORQUE BOLTS"):(u="BLUEPRINT PREVIEW",f="AWAITING BLUEPRINT"),t["bench-stage-mode"].textContent=u,t["bench-head-status"].textContent=f,t["bench-complete"].classList.toggle("hidden",!(c&&!r));const d=n.tier===1?"MK-I":n.tier===2?"MK-II":"MK-III";t["bp-summary"].innerHTML=`<div class="bp-top"><span class="bp-tier">TIER ${d}${r?" · LOCKED":""}</span><span class="bp-cost">${c?"OWNED":r?"LOCKED":"COST "+n.cost+" SCRAP"}</span></div><div class="bp-name">${n.name}</div><div class="bp-class">${n.cls}</div><p class="bp-desc">${n.desc}</p><div class="bp-stats">${Object.entries(n.stats).map(([A,_])=>`<div class="bp-stat"><span>${A}</span><i style="--v:${_}%"></i><b>${_}</b></div>`).join("")}</div>`;let g="";n.parts.forEach((A,_)=>{let x;r?x="locked":c?x="done":i.started?_<i.partIdx?x="done":_===i.partIdx?x="active":x="locked":x="locked",!r&&i.started&&i.partIdx>=a&&!c&&(x="done");const b=x==="done"?"✓":x==="active"?"▸":"";g+=`<div class="step ${x}"><span class="sidx">${vn(_+1)}</span><span class="sbox">${b}</span><span class="sname">${A.name}</span></div>`}),t["assembly-steps"].innerHTML=g;const v=!r&&!c&&i.started&&i.partIdx>=a;t["bolt-panel"].classList.toggle("hidden",!v),v?(t["bolt-count"].textContent=`${l} / ${o}`,t["bolt-grid"].innerHTML=n.bolts.map((A,_)=>{const x=!!i.bolts[_],b=A.split("·"),P=(b[0]||"").trim(),I=(b[1]||"").trim();return`<button type="button" class="bolt-btn ${x?"done":""}" data-bolt="${_}" ${x?"disabled":""}><span class="hex"></span><span class="bl"><b>${P}</b>${I}</span></button>`}).join("")):t["bolt-count"].textContent=`0 / ${o}`,t["assembly-title"].textContent=c?"ASSEMBLY COMPLETE":"ASSEMBLY SEQUENCE";let m;r?m="LOCKED":c?m="DONE":i.started?i.partIdx<a?m=`${i.partIdx} / ${a}`:m=`BOLTS ${l} / ${o}`:m=`0 / ${a}`,t["assembly-step"].textContent=m;let p="";n.parts.forEach((A,_)=>{const x=c||i.started&&_<i.partIdx,b=!c&&i.started&&_===i.partIdx;p+=`<span class="pdot ${x?"done":b?"active":""}"></span>`});let M=-1;if(i.started){for(let A=0;A<o;A++)if(!i.bolts[A]){M=A;break}}n.bolts.forEach((A,_)=>{const x=c||i.started&&!!i.bolts[_];p+=`<span class="pdot bolt ${x?"done":!c&&v&&_===M?"active":""}"></span>`}),t["part-progress"].innerHTML=p;let E;r?E="BLUEPRINT LOCKED":c?E=this.currentWeapon===e?"COMPLETE · EQUIPPED":"ASSEMBLY COMPLETE":i.started?i.partIdx<a?E=`FITTING PART ${i.partIdx+1} / ${a}`:E=`TORQUING BOLTS ${l} / ${o}`:E="AWAITING ASSEMBLY",t["bench-phase-label"].textContent=E;const y=t["assembly-note"],w=t["btn-assembly-main"],R=t["btn-equip"];if(R.classList.add("hidden"),R.disabled=!0,r)y.innerHTML=`<b>TIER LOCKED</b> Requires the ${He[n.tier].mk} ${He[n.tier].name} frame. Evolve with scrap in the field to unlock this blueprint.`,w.disabled=!0,w.textContent=`LOCKED · ${He[n.tier].mk} ${He[n.tier].name} REQUIRED`;else if(c){const A=this.currentWeapon===e;y.innerHTML=`<b>BUILD COMPLETE</b> ${n.name} is in your loadout${A?" and currently equipped":""}. Switch owned weapons on the fly with <b>1–5</b>.`,w.disabled=!0,w.textContent=A?"EQUIPPED · ACTIVE":"ASSEMBLY COMPLETE",A||(R.classList.remove("hidden"),R.disabled=!1)}else if(i.started)if(i.partIdx<a){const A=n.parts[i.partIdx];y.innerHTML=`<b>FIT ${vn(i.partIdx+1)} / ${vn(a)} · ${A.name}</b> ${A.note}`,w.disabled=!1,w.textContent=`INSTALL ${A.name}`}else{let A=i.bolts.findIndex(P=>!P);A<0&&(A=0);const _=n.bolts[A].split("·"),x=(_[0]||"").trim(),b=(_[1]||"").trim();y.innerHTML=`<b>TORQUE ${l} / ${o}</b> Click a glowing socket on the model or a bolt below — or press <b>SPACE</b> / its number key to ratchet it home.`,w.disabled=!1,w.textContent=`TORQUE ${x}${b?" · "+b:""}`}else{const A=this.scrap>=n.cost;y.innerHTML=A?`<b>READY TO BUILD</b> Starting assembly charges <b>${n.cost} scrap</b>. Fit ${a} parts one at a time, then torque ${o} bolts.`:`<b>INSUFFICIENT SCRAP</b> You need <b>${n.cost-this.scrap}</b> more scrap. Kill the dead and harvest the drops.`,w.disabled=!A,w.textContent=A?`BEGIN ASSEMBLY · ${n.cost} SCRAP`:`NEED ${n.cost-this.scrap} MORE SCRAP`}this.pendingBenchAnims=[],t["bench-scrap"].textContent=this.scrap}benchPrimary(){if(this.mode!=="bench")return;const t=this.benchSel,e=Me[t],n=this.benchState[t];if(!e||!n)return;if(this.benchLocked(t)){this.audio.deny(),this.toast(`${e.name} REQUIRES ${He[e.tier].mk} ${He[e.tier].name}`,"warn");return}if(n.complete){this.currentWeapon!==t?(this.equipWeapon(t,!0),this.audio.ui(),this.toast(`${e.name} EQUIPPED`,"good",1500),this.renderBench()):this.audio.ui();return}const i=e.parts.length;if(!n.started){if(this.scrap<e.cost){this.audio.deny(),this.toast(`NEED ${e.cost-this.scrap} MORE SCRAP FOR ${e.name}`,"warn");return}this.scrap-=e.cost,n.started=!0,n.partIdx=0,this.updateScrapHud(),this.installPart(0),this.audio.ui();return}if(n.partIdx<i){this.installPart(n.partIdx);return}let r=n.bolts.findIndex(a=>!a);r>=0&&this.torqueBolt(r)}installPart(t){const e=this.benchSel,n=Me[e],i=this.benchState[e];if(!i.started||i.complete||t<0||t>=n.parts.length||t!==i.partIdx)return;const r=e==="thunder"||e==="breacher"||t===0;i.partIdx=t+1,this.bench.startPartAnim(t),this.audio.part(r),i.partIdx>=n.parts.length&&this.toast(`${n.name} · FRAME COMPLETE · TORQUE ${n.bolts.length} BOLTS`,"good",1600),this.renderBench()}torqueBolt(t){if(this.mode!=="bench")return;const e=this.benchSel,n=Me[e],i=this.benchState[e];if(!i||!i.started||i.complete||i.partIdx<n.parts.length)return;if(this.benchLocked(e)||!Number.isInteger(t)||t<0||t>=n.bolts.length||i.bolts[t]){i.bolts[t]||this.audio.deny();return}if(i.bolts[t]=!0,this.bench.startBoltAnim(t),this.bench.hideSocket(t),this.audio.bolt(6),i.bolts.filter(a=>!a).length===0){this.finishBuild(e);return}this.renderBench()}finishBuild(t){const e=Me[t],n=this.benchState[t];n.complete=!0,this.owned[t]=!0,this.ammoState[t].ammo=e.mag,this.stats.built++,this.bench.celebrate(),this.audio.complete(),this.equipWeapon(t,!0),this.updateWeaponHUD(),this.toast(`${e.name} ASSEMBLED · AUTO-EQUIPPED`,"good",2600);const i=this.el;i["bench-complete"].classList.remove("hidden"),i["bench-complete"].classList.remove("stamp"),i["bench-complete"].offsetWidth,this.renderBench(),i["bench-complete"].classList.remove("hidden"),this.updateScrapHud()}toast(t,e="",n=2200){const i=this.el.toast;i.textContent=t,i.className="toast show"+(e?" "+e:""),clearTimeout(this._toastT),this._toastT=setTimeout(()=>i.classList.remove("show"),n)}showBanner({kicker:t,title:e,sub:n,boss:i=!1,dur:r=2200}){const a=this.el,o=a["wave-banner"];a["wb-kicker"].textContent=t,a["wb-title"].textContent=e,a["wb-sub"].textContent=n,o.classList.remove("show"),o.classList.toggle("boss",i),o.offsetWidth,o.classList.add("show"),clearTimeout(this._bannerT),this._bannerT=setTimeout(()=>o.classList.remove("show"),r)}fillStats(t){const e=this.stats,n=[["WAVE REACHED",vn(this.wave)+(this.endless?" +":""),""],["HOSTILES DOWN",String(e.kills),"c-cyan"],["SCORE",Math.floor(e.score).toLocaleString("en-US"),"c-amber"],["TIME IN YARD",T1(e.time),""],["SCRAP HARVESTED",String(e.scrapEarned),"c-green"],["WEAPONS BUILT",`${e.built} / 4`,""]];t.innerHTML=n.map(([r,a,o])=>`<div class="stat-cell ${o}"><span>${r}</span><b>${a}</b></div>`).join("");const i=this._hudPrev||{};i.hudStats=null}pauseGame(){this.mode==="playing"&&(this.mode="paused",this.clearInputs(),this.audio.ui(),this.fillStats(this.el["pause-stats"]),this.syncVisibility())}resumeGame(){this.mode==="paused"&&(this.mode="playing",this.audio.init(),this.audio.ui(),this.clearInputs(),this.last=performance.now(),this.syncVisibility())}openManual(t){this.manualReturn=t,this.mode="manual",this.clearInputs(),this.audio.ui(),this.syncVisibility()}closeManual(){this.mode==="manual"&&(this.mode=this.manualReturn||"title",this.audio.ui(),this.last=performance.now(),this.syncVisibility())}toggleMute(){this.audio.init();const t=!this.audio.muted;this.audio.setMuted(t),this.updateSoundUI(),t||this.audio.ui()}updateSoundUI(){const t=this.audio.muted,e=this.el;e["sound-ico"].textContent=t?"✕":"♪",e["sound-label"].textContent=t?"MUTED":"SOUND",e["pause-sound-label"].textContent=t?"SOUND: OFF":"SOUND: ON",e["btn-sound-hud"].classList.toggle("muted",t),e["btn-sound-pause"].classList.toggle("muted",t)}victory(){this.mode==="playing"&&(this.stats.score+=500,this.mode="victory",this.clearInputs(),this.saveBest(),this.audio.victory(),this.fillStats(this.el["victory-stats"]),this.el["wave-banner"].classList.remove("show"),this.el["boss-bar"].classList.add("hidden"),this.el["fx-damage"].classList.remove("low"),this.el["fx-damage"].style.opacity="0",this.robot.group.rotation.set(0,.45,0),this.robot.group.position.y=0,this.particles.spawnBurst(this.player.x,1.4,this.player.z,16761418,30,8,{life:.9,up:1.1,gravity:3.5,bright:1.5}),this.syncVisibility(),this.updateRecordUI())}continueEndless(){this.mode==="victory"&&(this.audio.init(),this.audio.ui(),this.endless=!0,this.mode="playing",this.syncVisibility(),this.updateScrapHud(),this.updateHUD(!0),this.last=performance.now(),this.beginWave(this.wave+1),this.toast("ENDLESS PROTOCOL ENGAGED · HOLD THE YARD","good",2600))}renderFrame(){this.quality<=0||!this.composer?(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)):this.composer.render()}applyQuality(){this.bloomEnabled=this.quality>=1,this.bloomPass&&(this.bloomPass.enabled=this.bloomEnabled),this.quality<=0&&!this._shadowsOff&&(this._shadowsOff=!0,this.scene.traverse(t=>{t.isDirectionalLight&&t.castShadow&&(t.castShadow=!1)})),this.onResize()}trackQuality(t){if(t<=0||t>.5)return;this.fpsAcc+=t,this.fpsFrames++,this.fpsCheckT+=t;const e=this._perfWindows?2.6:4.4;if(this.fpsCheckT>=e){const n=this.fpsFrames/this.fpsAcc;this.fpsAcc=0,this.fpsFrames=0,this.fpsCheckT=0,this._perfWindows=(this._perfWindows||0)+1,this.lastFps=Math.round(n),n<27&&this.quality>0&&(this.quality-=1,this.applyQuality(),this.mode==="playing"&&this.toast("RENDER LOAD HIGH · ADAPTIVE QUALITY ENGAGED","",1500))}}initDebug(){const t=this;window.__DEADSTEEL={ready:!0,game:t,state:()=>({mode:t.mode,wave:t.wave,wavePhase:t.wavePhase,tier:t.tier,scrap:t.scrap,hp:Math.round(t.player.hp*10)/10,enemies:t.enemies.filter(e=>!e.dead).length,queue:t.waveQueue.length,weapon:t.currentWeapon,owned:{...t.owned},quality:t.quality,bloom:t.bloomEnabled,renderer:t.rendererName,software:t.software,fps:t.lastFps||0,benchSel:t.benchSel,compact:t.compact,touchUI:t.touchUI}),start:()=>t.startGame(),setScrap:e=>{t.scrap=e,t.updateScrapHud()},addScrap:e=>t.addScrap(e,!0),evolve:()=>t.tryEvolve(),openBench:()=>t.openBench(),closeBench:()=>t.closeBench(),select:e=>t.selectBenchWeapon(e),primary:()=>t.benchPrimary(),torque:e=>t.torqueBolt(e),equip:e=>{Me[e]&&(t.owned[e]=!0,t.ammoState[e].ammo=Me[e].mag,t.equipWeapon(e,!0),t.updateWeaponHUD())},spawn:(e,n,i)=>t.spawnEnemy(e,n!==void 0?{x:n,z:i}:{}),killAll:()=>{for(const e of t.enemies)e.dead||t.killEnemy(e,0,-1,"rivet")},clearWave:()=>{t.waveQueue.length=0;for(const e of t.enemies)e.dead||t.killEnemy(e,0,-1,"rivet")},nextWave:e=>{e?t.beginWave(e):t.beginWave(t.wave+1)},hurt:e=>{t.player.invuln=0,t.damagePlayer(e,t.player.x+1,t.player.z)},autoAim:e=>{t.debugAutoAim=e!==!1},fire:e=>{t.debugForceFire=e!==!1},noSpawn:e=>{t.debugNoSpawn=e!==!1},pause:()=>t.pauseGame(),resume:()=>t.resumeGame(),manual:e=>{e?t.openManual(t.mode==="paused"?"paused":t.mode==="title"?"title":"playing"):t.closeManual()},toggleMute:()=>t.toggleMute()}}loop(t){requestAnimationFrame(r=>this.loop(r));const e=(t-this.last)/1e3;this.last=t;const n=Pe(Number.isFinite(e)?e:.016,1e-4,.05);this.time+=n;const i=this.mode;if(i==="playing")this.stats.time+=n,this.updatePlayer(n),this.updateWaves(n,this.time),this.updateEnemies(n,this.time),this.updateGlobs(n),this.updatePickups(n),this.updateCombatFx(n),this.updateRings(n),this.world.update(n,this.time),this.particles.update(n),this.tracers.update(n),this.placeCamera(n),this.updateHUD(),this.renderFrame(),this.trackQuality(e);else if(i==="title"||i==="manual"&&this.manualReturn==="title")this.updateTitle(n),this.renderFrame();else if(i==="bench")this.bench.update(n);else if(i==="over"&&!this.overReady){this.overT+=n;const r=Pe(this.overT/.55,0,1),a=r*r,o=this.robot;o.group.rotation.order="YXZ",o.group.rotation.x=a*1.25,o.group.rotation.z=a*.18,o.group.position.y=a*.42,this.particles.update(n),this.tracers.update(n),this.updateRings(n),this.updateCombatFx(n),this.world.update(n,this.time),this.overT>=.85&&(this.overReady=!0,this.syncVisibility()),this.renderFrame()}else this.renderFrame()}}function Tc(s,t,e){let n=((t-s+Math.PI)%Si+Si)%Si-Math.PI;return s+n*e}function T1(s){return s=Math.max(0,Math.floor(s)),`${Math.floor(s/60)}:${vn(s%60)}`}const A1=[null,{walker:8},{walker:7,runner:4},{walker:6,runner:5,spitter:3},{walker:7,runner:6,spitter:4,brute:1},{walker:8,runner:5,spitter:3,brute:1,boss:1},{walker:8,runner:8,spitter:5,brute:2},{walker:8,runner:9,spitter:6,brute:3},{walker:10,runner:10,spitter:7,brute:3},{walker:11,runner:12,spitter:8,brute:4},{walker:10,runner:9,spitter:5,brute:2,boss:1}],Ac=["THE DEAD ARE AT THE GATE","RUNNERS INBOUND — KEEP MOVING","SPITTERS ON THE RIDGE — WATCH THE SKY","A BRUTE JOINS THE HORDE","SOMETHING BIG IS COMING","THE HORDE GROWS HUNGRY","NO RESCUE IS COMING","SCRAPE THE BARREL CLEAN","THEY JUST KEEP COMING","END IT — FINAL PUSH"],Rc=new Set(Object.values(xt)),Cc=s=>document.getElementById(s),Pc=()=>new Promise(s=>requestAnimationFrame(()=>s()));async function R1(){const s=Cc("loader"),t=Cc("loader-status");try{t&&(t.textContent="CALIBRATING REACTOR CORE…"),await Pc();const e=new w1;window.__GAME__=e,t&&(t.textContent="SPOOLING TURBINES…"),await Pc(),await e.init(),t&&(t.textContent="FRAME OS READY"),document.body.classList.add("booted"),s.classList.add("done"),setTimeout(()=>{s.style.display="none"},420),window.__READY__=!0}catch(e){console.error("BOOT FAILURE",e),t&&(t.textContent="BOOT FAILURE — "+(e&&e.message?e.message:String(e)),t.style.color="#ff6a4a")}}R1();
