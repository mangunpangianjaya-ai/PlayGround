(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ol="180",Wh=0,Cl=1,Xh=2,Yc=1,jc=2,Xn=3,li=0,$e=1,we=2,ri=0,Ti=1,fe=2,Pl=3,Ll=4,qh=5,wi=100,$h=101,Yh=102,jh=103,Kh=104,Zh=200,Jh=201,Qh=202,td=203,ca=204,ha=205,ed=206,nd=207,id=208,sd=209,od=210,rd=211,ad=212,ld=213,cd=214,da=0,ua=1,fa=2,as=3,pa=4,ma=5,ga=6,xa=7,Kc=0,hd=1,dd=2,ai=0,ud=1,fd=2,pd=3,Zc=4,md=5,gd=6,xd=7,Jc=300,ls=301,cs=302,Qo=303,va=304,rr=306,zs=1e3,bi=1001,_a=1002,hn=1003,vd=1004,so=1005,In=1006,fr=1007,Si=1008,Nn=1009,Qc=1010,th=1011,Bs=1012,rl=1013,Ei=1014,Dn=1015,Zs=1016,al=1017,ll=1018,Hs=1020,eh=35902,nh=35899,ih=1021,sh=1022,bn=1023,Gs=1026,Vs=1027,cl=1028,hl=1029,oh=1030,dl=1031,ul=1033,$o=33776,Yo=33777,jo=33778,Ko=33779,ya=35840,wa=35841,Ma=35842,ba=35843,Sa=36196,Ta=37492,Ea=37496,Aa=37808,Ra=37809,Ca=37810,Pa=37811,La=37812,Ia=37813,Da=37814,Ua=37815,Na=37816,ka=37817,Fa=37818,Oa=37819,za=37820,Ba=37821,Ha=36492,Ga=36494,Va=36495,Wa=36283,Xa=36284,qa=36285,$a=36286,_d=3200,yd=3201,rh=0,wd=1,si="",Ue="srgb",hs="srgb-linear",tr="linear",ve="srgb",Ui=7680,Il=519,Md=512,bd=513,Sd=514,ah=515,Td=516,Ed=517,Ad=518,Rd=519,Ya=35044,Dl="300 es",Un=2e3,er=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pr=Math.PI/180,ja=180/Math.PI;function $n(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Cd(s,t){return(s%t+t)%t}function mr(s,t,e){return(1-e)*s+e*t}function Rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const A=Math.sqrt(_),T=Math.atan2(A,p*b);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}const v=a*b;if(c=c*m+u*v,l=l*m+f*v,h=h*m+g*v,d=d*m+x*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(o/2),u=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-o*c,this._y=i*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ul.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ul.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-o*i),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=i+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gr.copy(this).projectOnVector(t),this.sub(gr)}reflect(t){return this.sub(gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gr=new C,Ul=new Cn;class Zt{constructor(t,e,n,i,o,r,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],_=i[4],v=i[7],A=i[2],T=i[5],E=i[8];return o[0]=r*x+a*b+c*A,o[3]=r*m+a*_+c*T,o[6]=r*p+a*v+c*E,o[1]=l*x+h*b+d*A,o[4]=l*m+h*_+d*T,o[7]=l*p+h*v+d*E,o[2]=u*x+f*b+g*A,o[5]=u*m+f*_+g*T,o[8]=u*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,u=a*c-h*o,f=l*o-r*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new Zt;function lh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pd(){const s=nr("canvas");return s.style.display="block",s}const Nl={};function Ws(s){s in Nl||(Nl[s]=!0,console.warn(s))}function Ld(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const kl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){const s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ve&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return Ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return Ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hs]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:kl,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:kl,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const le=Id();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class Dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=nr("canvas")),Ni.width=t.width,Ni.height=t.height;const i=Ni.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Yn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(vr(i[r].image)):o.push(vr(i[r]))}else o=vr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;const _r=new C;class Ye extends ms{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=bi,i=bi,o=In,r=Si,a=bn,c=Nn,l=Ye.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=$n(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Jc;Ye.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,i=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(f+1)/2,A=(p+1)/2,T=(h+u)/4,E=(d+x)/4,I=(g+m)/4;return _>v&&_>A?_<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(_),i=T/n,o=E/n):v>A?v<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(v),n=T/i,o=I/i):A<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(A),n=E/o,i=I/o),this.set(n,i,o,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kd extends ms{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const i={width:t,height:e,depth:n.depth},o=new Ye(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ch extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,xn):xn.fromBufferAttribute(o,r),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),ro.subVectors(this.max,ws),ki.subVectors(t.a,ws),Fi.subVectors(t.b,ws),Oi.subVectors(t.c,ws),Jn.subVectors(Fi,ki),Qn.subVectors(Oi,Fi),ui.subVectors(ki,Oi);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-ui.y,ui.x,0];return!yr(e,ki,Fi,Oi,ro)||(e=[1,0,0,0,1,0,0,0,1],!yr(e,ki,Fi,Oi,ro))?!1:(ao.crossVectors(Jn,Qn),e=[ao.x,ao.y,ao.z],yr(e,ki,Fi,Oi,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new C,new C,new C,new C,new C,new C,new C,new C],xn=new C,oo=new Ci,ki=new C,Fi=new C,Oi=new C,Jn=new C,Qn=new C,ui=new C,ws=new C,ro=new C,ao=new C,fi=new C;function yr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){fi.fromArray(s,o);const a=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Od=new Ci,Ms=new C,wr=new C;class gs{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(wr)),this.expandByPoint(Ms.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bn=new C,Mr=new C,lo=new C,ti=new C,br=new C,co=new C,Sr=new C;class pl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mr.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Mr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(lo),a=ti.dot(this.direction),c=-ti.dot(lo),l=ti.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*c-a,u=r*a-c,g=o*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,f=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;else u=-o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-c),o),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-c),o),f=-d*d+u*(u+2*c)+l);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mr).addScaledVector(lo,u),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,o){br.subVectors(e,t),co.subVectors(n,t),Sr.crossVectors(br,co);let r=this.direction.dot(Sr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ti.subVectors(this.origin,t);const c=a*this.direction.dot(co.crossVectors(ti,co));if(c<0)return null;const l=a*this.direction.dot(br.cross(ti));if(l<0||c+l>r)return null;const h=-a*ti.dot(Sr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,o,r,a,c,l,h,d,u,f,g,x,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,h,d,u,f,g,x,m)}set(t,e,n,i,o,r,a,c,l,h,d,u,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zi.setFromMatrixColumn(t,0).length(),o=1/zi.setFromMatrixColumn(t,1).length(),r=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,f=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u-x*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){const u=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Bd)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ei.crossVectors(n,an),ei.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ei.crossVectors(n,an)),ei.normalize(),ho.crossVectors(an,ei),i[0]=ei.x,i[4]=ho.x,i[8]=an.x,i[1]=ei.y,i[5]=ho.y,i[9]=an.y,i[2]=ei.z,i[6]=ho.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],_=n[7],v=n[11],A=n[15],T=i[0],E=i[4],I=i[8],M=i[12],y=i[1],L=i[5],k=i[9],V=i[13],R=i[2],D=i[6],z=i[10],q=i[14],G=i[3],ct=i[7],vt=i[11],St=i[15];return o[0]=r*T+a*y+c*R+l*G,o[4]=r*E+a*L+c*D+l*ct,o[8]=r*I+a*k+c*z+l*vt,o[12]=r*M+a*V+c*q+l*St,o[1]=h*T+d*y+u*R+f*G,o[5]=h*E+d*L+u*D+f*ct,o[9]=h*I+d*k+u*z+f*vt,o[13]=h*M+d*V+u*q+f*St,o[2]=g*T+x*y+m*R+p*G,o[6]=g*E+x*L+m*D+p*ct,o[10]=g*I+x*k+m*z+p*vt,o[14]=g*M+x*V+m*q+p*St,o[3]=b*T+_*y+v*R+A*G,o[7]=b*E+_*L+v*D+A*ct,o[11]=b*I+_*k+v*z+A*vt,o[15]=b*M+_*V+v*q+A*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*d-i*l*d-o*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+o*r*u-i*r*f+i*l*h-o*c*h)+m*(+e*l*d-e*a*f-o*r*d+n*r*f+o*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*r*d-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=d*m*l-x*u*l+x*c*f-a*m*f-d*c*p+a*u*p,_=g*u*l-h*m*l-g*c*f+r*m*f+h*c*p-r*u*p,v=h*x*l-g*d*l+g*a*f-r*x*f-h*a*p+r*d*p,A=g*d*c-h*x*c-g*a*u+r*x*u+h*a*m-r*d*m,T=e*b+n*_+i*v+o*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=b*E,t[1]=(x*u*o-d*m*o-x*i*f+n*m*f+d*i*p-n*u*p)*E,t[2]=(a*m*o-x*c*o+x*i*l-n*m*l-a*i*p+n*c*p)*E,t[3]=(d*c*o-a*u*o-d*i*l+n*u*l+a*i*f-n*c*f)*E,t[4]=_*E,t[5]=(h*m*o-g*u*o+g*i*f-e*m*f-h*i*p+e*u*p)*E,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*p-e*c*p)*E,t[7]=(r*u*o-h*c*o+h*i*l-e*u*l-r*i*f+e*c*f)*E,t[8]=v*E,t[9]=(g*d*o-h*x*o-g*n*f+e*x*f+h*n*p-e*d*p)*E,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*E,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*f-e*a*f)*E,t[12]=A*E,t[13]=(h*x*i-g*d*i+g*n*u-e*x*u-h*n*m+e*d*m)*E,t[14]=(g*a*i-r*x*i-g*n*c+e*x*c+r*n*m-e*a*m)*E,t[15]=(r*d*i-h*a*i+h*n*c-e*d*c-r*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,u=o*l,f=o*h,g=o*d,x=r*h,m=r*d,p=a*d,b=c*l,_=c*h,v=c*d,A=n.x,T=n.y,E=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+v)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(u+p))*T,i[6]=(m+b)*T,i[7]=0,i[8]=(g+_)*E,i[9]=(m-b)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=zi.set(i[0],i[1],i[2]).length();const r=zi.set(i[4],i[5],i[6]).length(),a=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],vn.copy(this);const l=1/o,h=1/r,d=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Un,c=!1){const l=this.elements,h=2*o/(e-t),d=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let g,x;if(c)g=o/(r-o),x=r*o/(r-o);else if(a===Un)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===er)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Un,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,x;if(c)g=1/(r-o),x=r/(r-o);else if(a===Un)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===er)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new C,vn=new ie,zd=new C(0,0,0),Bd=new C(1,1,1),ei=new C,ho=new C,an=new C,Ol=new ie,zl=new Cn;class Ge{constructor(t=0,e=0,n=0,i=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ge.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const Bl=new C,Bi=new Cn,Hn=new ie,uo=new C,bs=new C,Gd=new C,Vd=new Cn,Hl=new C(1,0,0),Gl=new C(0,1,0),Vl=new C(0,0,1),Wl={type:"added"},Wd={type:"removed"},Hi={type:"childadded",child:null},Tr={type:"childremoved",child:null};class Ne extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new C,e=new Ge,n=new Cn,i=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(bs,uo,this.up):Hn.lookAt(uo,bs,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new C(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new C,Gn=new C,Er=new C,Vn=new C,Gi=new C,Vi=new C,Xl=new C,Ar=new C,Rr=new C,Cr=new C,Pr=new ye,Lr=new ye,Ir=new ye;class gn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){_n.subVectors(i,e),Gn.subVectors(n,e),Er.subVectors(t,e);const r=_n.dot(_n),a=_n.dot(Gn),c=_n.dot(Er),l=Gn.dot(Gn),h=Gn.dot(Er),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(r*h-a*c)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Vn.x),c.addScaledVector(r,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return Pr.setScalar(0),Lr.setScalar(0),Ir.setScalar(0),Pr.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Ir.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Pr,o.x),r.addScaledVector(Lr,o.y),r.addScaledVector(Ir,o.z),r}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),Gn.subVectors(t,e),_n.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Gi.subVectors(i,n),Vi.subVectors(o,n),Ar.subVectors(t,n);const c=Gi.dot(Ar),l=Vi.dot(Ar);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,i);const h=Gi.dot(Rr),d=Vi.dot(Rr);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Gi,r);Cr.subVectors(t,o);const f=Gi.dot(Cr),g=Vi.dot(Cr);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Xl.subVectors(o,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Xl,a);const p=1/(m+x+u);return r=x*p,a=u*p,e.copy(n).addScaledVector(Gi,r).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Dr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Cd(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Dr(r,o,t+1/3),this.g=Dr(r,o,t),this.b=Dr(r,o,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return le.workingToColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(We.copy(this),e);const n=We.r,i=We.g,o=We.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(i-o)/d+(i<o?6:0);break;case i:c=(o-n)/d+2;break;case o:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ue){le.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(fo);const n=mr(ni.h,fo.h,e),i=mr(ni.s,fo.s,e),o=mr(ni.l,fo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Vt;Vt.NAMES=hh;let Xd=0;class Pi extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ti,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ge extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new C,po=new ut;let qd=0;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ya,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),o=_e(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ya&&(t.usage=this.usage),t}}class dh extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uh extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $d=0;const pn=new ie,Ur=new Ne,Wi=new C,ln=new Ci,Ss=new Ci,Oe=new C;class He extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?uh:dh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Zt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new be(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];ln.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(ln.min,Ss.min),ln.expandByPoint(Oe),Oe.addVectors(ln.max,Ss.max),ln.expandByPoint(Oe)):(ln.expandByPoint(Ss.min),ln.expandByPoint(Ss.max))}ln.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Oe.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(Wi.fromBufferAttribute(t,l),Oe.add(Wi)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new C,c[I]=new C;const l=new C,h=new C,d=new C,u=new ut,f=new ut,g=new ut,x=new C,m=new C;function p(I,M,y){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),u.fromBufferAttribute(o,I),f.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(x),a[M].add(x),a[y].add(x),c[I].add(m),c[M].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,M=b.length;I<M;++I){const y=b[I],L=y.start,k=y.count;for(let V=L,R=L+k;V<R;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const _=new C,v=new C,A=new C,T=new C;function E(I){A.fromBufferAttribute(i,I),T.copy(A);const M=a[I];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(T,M);const L=v.dot(c[I])<0?-1:1;r.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,M=b.length;I<M;++I){const y=b[I],L=y.start,k=y.count;for(let V=L,R=L+k;V<R;V+=3)E(t.getX(V+0)),E(t.getX(V+1)),E(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,o=new C,r=new C,a=new C,c=new C,l=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new ie,pi=new pl,mo=new gs,$l=new C,go=new C,xo=new C,vo=new C,Nr=new C,_o=new C,Yl=new C,yo=new C;class st extends Ne{constructor(t=new He,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){_o.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Nr.fromBufferAttribute(d,t),r?_o.addScaledVector(Nr,h):_o.addScaledVector(Nr.sub(e),h))}e.add(_o)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(o),pi.copy(t.ray).recast(t.near),!(mo.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mo,$l)===null||pi.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(ql.copy(o).invert(),pi.copy(t.ray).applyMatrix4(ql),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,A=_;v<A;v+=3){const T=a.getX(v),E=a.getX(v+1),I=a.getX(v+2);i=wo(this,p,t,n,l,h,d,T,E,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);i=wo(this,r,t,n,l,h,d,b,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,A=_;v<A;v+=3){const T=v,E=v+1,I=v+2;i=wo(this,p,t,n,l,h,d,T,E,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const b=m,_=m+1,v=m+2;i=wo(this,r,t,n,l,h,d,b,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Yd(s,t,e,n,i,o,r,a){let c;if(t.side===$e?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===li,a),c===null)return null;yo.copy(a),yo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:s}}function wo(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,go),s.getVertexPosition(c,xo),s.getVertexPosition(l,vo);const h=Yd(s,t,e,n,go,xo,vo,Yl);if(h){const d=new C;gn.getBarycoord(Yl,go,xo,vo,d),i&&(h.uv=gn.getInterpolatedAttribute(i,a,c,l,d,new ut)),o&&(h.uv1=gn.getInterpolatedAttribute(o,a,c,l,d,new ut)),r&&(h.normal=gn.getInterpolatedAttribute(r,a,c,l,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new C,materialIndex:0};gn.getNormal(go,xo,vo,u.normal),h.face=u,h.barycoord=d}return h}class bt extends He{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function g(x,m,p,b,_,v,A,T,E,I,M){const y=v/E,L=A/I,k=v/2,V=A/2,R=T/2,D=E+1,z=I+1;let q=0,G=0;const ct=new C;for(let vt=0;vt<z;vt++){const St=vt*L-V;for(let qt=0;qt<D;qt++){const se=qt*y-k;ct[x]=se*b,ct[m]=St*_,ct[p]=R,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(qt/E),d.push(1-vt/I),q+=1}}for(let vt=0;vt<I;vt++)for(let St=0;St<E;St++){const qt=u+St+D*vt,se=u+St+D*(vt+1),me=u+(St+1)+D*(vt+1),oe=u+(St+1)+D*vt;c.push(qt,se,oe),c.push(se,me,oe),G+=6}a.addGroup(f,G,M),f+=G,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=ds(s[e]);for(const i in n)t[i]=n[i]}return t}function jd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Kd={clone:ds,merge:Ze};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ph extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new C,jl=new ut,Kl=new ut;class cn extends ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Kl),e.subVectors(Kl,jl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class Qd extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(Xi,qi,t,e);i.layers=this.layers,this.add(i);const o=new cn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const r=new cn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new cn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const c=new cn(Xi,qi,t,e);c.layers=this.layers,this.add(c);const l=new cn(Xi,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mh extends Ye{constructor(t=[],e=ls,n,i,o,r,a,c,l,h){super(t,e,n,i,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tu extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),o=new Kn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ri});o.uniforms.tEquirect.value=e;const r=new st(i,o),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=In),new Qd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class et extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eu={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ar{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new ar(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nu extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class iu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new C;class ir{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),o=_e(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sn extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $i;const Ts=new C,Yi=new C,ji=new C,Ki=new ut,Es=new ut,gh=new ie,Mo=new C,As=new C,bo=new C,Zl=new ut,Fr=new ut,Jl=new ut;class dn extends Ne{constructor(t=new sn){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new iu(e,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new ir(n,3,0,!1)),$i.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=$i,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-ji.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;So(Mo.set(-.5,-.5,0),ji,r,Yi,i,o),So(As.set(.5,-.5,0),ji,r,Yi,i,o),So(bo.set(.5,.5,0),ji,r,Yi,i,o),Zl.set(0,0),Fr.set(1,0),Jl.set(1,1);let a=t.ray.intersectTriangle(Mo,As,bo,!1,Ts);if(a===null&&(So(As.set(-.5,.5,0),ji,r,Yi,i,o),Fr.set(0,1),a=t.ray.intersectTriangle(Mo,bo,As,!1,Ts),a===null))return;const c=t.ray.origin.distanceTo(Ts);c<t.near||c>t.far||e.push({distance:c,point:Ts.clone(),uv:gn.getInterpolation(Ts,Mo,As,bo,Zl,Fr,Jl,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function So(s,t,e,n,i,o){Ki.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Es.x=o*Ki.x-i*Ki.y,Es.y=i*Ki.x+o*Ki.y):Es.copy(Ki),s.copy(t),s.x+=Es.x,s.y+=Es.y,s.applyMatrix4(gh)}class su extends Ye{constructor(t=null,e=1,n=1,i,o,r,a,c,l=hn,h=hn,d,u){super(null,r,a,c,l,h,i,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new ie,tc=new ie,To=[],ec=new Ci,ou=new ie,Rs=new st,Cs=new gs;class Ji extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ou)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),ec.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Cs.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Zi),tc.multiplyMatrices(n,Zi),Rs.matrixWorld=tc,Rs.raycast(t,To);for(let r=0,a=To.length;r<a;r++){const c=To[r];c.instanceId=o,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(i*this.count),i,this.count,cl,Dn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Or=new C,ru=new C,au=new Zt;class _i{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Or.subVectors(n,e).cross(ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||au.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new gs,lu=new ut(.5,.5),Eo=new C;class gl{constructor(t=new _i,e=new _i,n=new _i,i=new _i,o=new _i,r=new _i){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const i=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],d=o[5],u=o[6],f=o[7],g=o[8],x=o[9],m=o[10],p=o[11],b=o[12],_=o[13],v=o[14],A=o[15];if(i[0].setComponents(l-r,f-h,p-g,A-b).normalize(),i[1].setComponents(l+r,f+h,p+g,A+b).normalize(),i[2].setComponents(l+a,f+d,p+x,A+_).normalize(),i[3].setComponents(l-a,f-d,p-x,A-_).normalize(),n)i[4].setComponents(c,u,m,v).normalize(),i[5].setComponents(l-c,f-u,p-m,A-v).normalize();else if(i[4].setComponents(l-c,f-u,p-m,A-v).normalize(),e===Un)i[5].setComponents(l+c,f+u,p+m,A+v).normalize();else if(e===er)i[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);const e=lu.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Eo.x=i.normal.x>0?t.max.x:t.min.x,Eo.y=i.normal.y>0?t.max.y:t.min.y,Eo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xh extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new ie,Ka=new pl,Ao=new gs,Ro=new C;class cu extends Ne{constructor(t=new He,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=o,t.ray.intersectsSphere(Ao)===!1)return;nc.copy(i).invert(),Ka.copy(t.ray).applyMatrix4(nc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=u,x=f;g<x;g++){const m=l.getX(g);Ro.fromBufferAttribute(d,m),ic(Ro,m,c,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,x=f;g<x;g++)Ro.fromBufferAttribute(d,g),ic(Ro,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ic(s,t,e,n,i,o,r){const a=Ka.distanceSqToPoint(s);if(a<e){const c=new C;Ka.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Li extends Ye{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vh extends Ye{constructor(t,e,n=Ei,i,o,r,a=hn,c=hn,l,h=Gs,d=1){if(h!==Gs&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Pn extends He{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new C,h=new ut;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xt extends He{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],d=[],u=[],f=[];let g=0;const x=[],m=n/2;let p=0;b(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function b(){const v=new C,A=new C;let T=0;const E=(e-t)/n;for(let I=0;I<=o;I++){const M=[],y=I/o,L=y*(e-t)+t;for(let k=0;k<=i;k++){const V=k/i,R=V*c+a,D=Math.sin(R),z=Math.cos(R);A.x=L*D,A.y=-y*n+m,A.z=L*z,d.push(A.x,A.y,A.z),v.set(D,E,z).normalize(),u.push(v.x,v.y,v.z),f.push(V,1-y),M.push(g++)}x.push(M)}for(let I=0;I<i;I++)for(let M=0;M<o;M++){const y=x[M][I],L=x[M+1][I],k=x[M+1][I+1],V=x[M][I+1];(t>0||M!==0)&&(h.push(y,L,V),T+=3),(e>0||M!==o-1)&&(h.push(L,k,V),T+=3)}l.addGroup(p,T,0),p+=T}function _(v){const A=g,T=new ut,E=new C;let I=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const R=k/i*c+a,D=Math.cos(R),z=Math.sin(R);E.x=M*z,E.y=m*y,E.z=M*D,d.push(E.x,E.y,E.z),u.push(0,y,0),T.x=D*.5+.5,T.y=z*.5*y+.5,f.push(T.x,T.y),g++}for(let k=0;k<i;k++){const V=A+k,R=L+k;v===!0?h.push(R,R+1,V):h.push(R+1,R,V),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class re extends Xt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new re(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends He{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),h(),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(o.slice(),3)),this.setAttribute("uv",new be(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const _=new C,v=new C,A=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],v),f(e[T+2],A),c(_,v,A,b)}function c(b,_,v,A){const T=A+1,E=[];for(let I=0;I<=T;I++){E[I]=[];const M=b.clone().lerp(v,I/T),y=_.clone().lerp(v,I/T),L=T-I;for(let k=0;k<=L;k++)k===0&&I===T?E[I][k]=M:E[I][k]=M.clone().lerp(y,k/L)}for(let I=0;I<T;I++)for(let M=0;M<2*(T-I)-1;M++){const y=Math.floor(M/2);M%2===0?(u(E[I][y+1]),u(E[I+1][y]),u(E[I][y])):(u(E[I][y+1]),u(E[I+1][y+1]),u(E[I+1][y]))}}function l(b){const _=new C;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(b),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function h(){const b=new C;for(let _=0;_<o.length;_+=3){b.x=o[_+0],b.y=o[_+1],b.z=o[_+2];const v=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;r.push(v,1-A)}g(),d()}function d(){for(let b=0;b<r.length;b+=6){const _=r[b+0],v=r[b+2],A=r[b+4],T=Math.max(_,v,A),E=Math.min(_,v,A);T>.9&&E<.1&&(_<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),A<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,_){const v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const b=new C,_=new C,v=new C,A=new C,T=new ut,E=new ut,I=new ut;for(let M=0,y=0;M<o.length;M+=9,y+=6){b.set(o[M+0],o[M+1],o[M+2]),_.set(o[M+3],o[M+4],o[M+5]),v.set(o[M+6],o[M+7],o[M+8]),T.set(r[y+0],r[y+1]),E.set(r[y+2],r[y+3]),I.set(r[y+4],r[y+5]),A.copy(b).add(_).add(v).divideScalar(3);const L=m(A);x(T,y+0,b,L),x(E,y+2,_,L),x(I,y+4,v,L)}}function x(b,_,v,A){A<0&&b.x===1&&(r[_]=b.x-1),v.x===0&&v.z===0&&(r[_]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.vertices,t.indices,t.radius,t.details)}}class jn extends Js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jn(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new ut:new C);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],o=[],r=[],a=new C,c=new ie;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new C)}o[0]=new C,r[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(te(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xl extends kn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hu extends xl{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function vl(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+d)+(c-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const Co=new C,zr=new vl,Br=new vl,Hr=new vl;class du extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%o]:(Co.subVectors(i[0],i[1]).add(i[0]),l=Co);const d=i[a%o],u=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Co.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),Br.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),Hr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Br.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Hr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(zr.calc(c),Br.calc(c),Hr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function uu(s,t){const e=1-s;return e*e*t}function fu(s,t){return 2*(1-s)*s*t}function pu(s,t){return s*s*t}function Ns(s,t,e,n){return uu(s,t)+fu(s,e)+pu(s,n)}function mu(s,t){const e=1-s;return e*e*e*t}function gu(s,t){const e=1-s;return 3*e*e*s*t}function xu(s,t){return 3*(1-s)*s*s*t}function vu(s,t){return s*s*s*t}function ks(s,t,e,n,i){return mu(s,t)+gu(s,e)+xu(s,n)+vu(s,i)}class yh extends kn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _u extends kn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y),ks(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wh extends kn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends kn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends kn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ns(t,i.x,o.x,r.x),Ns(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends kn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ns(t,i.x,o.x,r.x),Ns(t,i.y,o.y,r.y),Ns(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(sc(a,c.x,l.x,h.x,d.x),sc(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:du,CubicBezierCurve:yh,CubicBezierCurve3:_u,EllipseCurve:xl,LineCurve:wh,LineCurve3:yu,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:wu,SplineCurve:bh});class Mu extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Za[i.type]().fromJSON(i))}return this}}class oc extends Mu{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wh(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Mh(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new yh(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new xl(t,e,n,i,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qs extends oc{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new oc().fromJSON(i))}return this}}function bu(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Sh(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=Ru(s,t,o,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){const f=s[u],g=s[u+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Xs(o,r,e,a,c,l,0),r}function Sh(s,t,e,n,i){let o;if(i===zu(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=rc(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=rc(r/n|0,s[r],s[r+1],o);return o&&us(o,o.next)&&($s(o),o=o.next),o}function Ri(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(us(e,e.next)||Pe(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Du(s,n,i,o);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(o?Tu(s,n,i,o):Su(s)){t.push(c.i,s.i,l.i),$s(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=Eu(Ri(s),t),Xs(s,t,e,n,i,o,2)):r===2&&Au(s,t,e,n,i,o):Xs(Ri(s),t,e,n,i,o,1);break}}}function Su(s){const t=s.prev,e=s,n=s.next;if(Pe(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,o,r),d=Math.min(a,c,l),u=Math.max(i,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ds(i,a,o,c,r,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tu(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Pe(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,h=i.y,d=o.y,u=r.y,f=Math.min(a,c,l),g=Math.min(h,d,u),x=Math.max(a,c,l),m=Math.max(h,d,u),p=Ja(f,g,t,e,n),b=Ja(x,m,t,e,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Ds(a,h,c,d,l,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Ds(a,h,c,d,l,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Ds(a,h,c,d,l,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Ds(a,h,c,d,l,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Eu(s,t){let e=s;do{const n=e.prev,i=e.next.next;!us(n,i)&&Eh(n,e,e.next,i)&&qs(n,i)&&qs(i,n)&&(t.push(n.i,e.i,i.i),$s(e),$s(e.next),e=s=i),e=e.next}while(e!==s);return Ri(e)}function Au(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ku(r,a)){let c=Ah(r,a);r=Ri(r,r.next),c=Ri(c,c.next),Xs(r,t,e,n,i,o,0),Xs(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Ru(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Sh(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Nu(l))}i.sort(Cu);for(let o=0;o<i.length;o++)e=Pu(i[o],e);return e}function Cu(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Pu(s,t){const e=Lu(s,t);if(!e)return t;const n=Ah(e,s);return Ri(n,n.next),Ri(e,e.next)}function Lu(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(us(s,e))return e;do{if(us(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>o&&(o=d,r=e.x<e.next.x?e:e.next,d===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Th(i<l?n:o,i,c,l,i<l?o:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);qs(e,s)&&(d<h||d===h&&(e.x>r.x||e.x===r.x&&Iu(r,e)))&&(r=e,h=d)}e=e.next}while(e!==a);return r}function Iu(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function Du(s,t,e,n){let i=s;do i.z===0&&(i.z=Ja(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Uu(i)}function Uu(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function Ja(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Nu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Th(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Ds(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Th(s,t,e,n,i,o,r,a)}function ku(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Fu(s,t)&&(qs(s,t)&&qs(t,s)&&Ou(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||us(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function us(s,t){return s.x===t.x&&s.y===t.y}function Eh(s,t,e,n){const i=Lo(Pe(s,t,e)),o=Lo(Pe(s,t,n)),r=Lo(Pe(e,n,s)),a=Lo(Pe(e,n,t));return!!(i!==o&&r!==a||i===0&&Po(s,e,t)||o===0&&Po(s,n,t)||r===0&&Po(e,s,n)||a===0&&Po(e,t,n))}function Po(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Lo(s){return s>0?1:s<0?-1:0}function Fu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qs(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function Ou(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ah(s,t){const e=Qa(s.i,s.x,s.y),n=Qa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function rc(s,t,e,n){const i=Qa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $s(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zu(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Bu{static triangulate(t,e,n=2){return bu(t,e,n)}}class ns{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];ac(t),lc(n,t);let r=t.length;e.forEach(ac);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,lc(n,e[c]);const a=Bu.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function ac(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function lc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class xs extends He{constructor(t=new Qs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Hu;let _,v=!1,A,T,E,I;p&&(_=p.getSpacedPoints(h),v=!0,u=!1,A=p.computeFrenetFrames(h,!1),T=new C,E=new C,I=new C),u||(m=0,f=0,g=0,x=0);const M=a.extractPoints(l);let y=M.shape;const L=M.holes;if(!ns.isClockWise(y)){y=y.reverse();for(let it=0,J=L.length;it<J;it++){const Z=L[it];ns.isClockWise(Z)&&(L[it]=Z.reverse())}}function V(it){const Z=10000000000000001e-36;let K=it[0];for(let mt=1;mt<=it.length;mt++){const rt=mt%it.length,gt=it[rt],Yt=gt.x-K.x,Wt=gt.y-K.y,P=Yt*Yt+Wt*Wt,w=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(K.x),Math.abs(K.y)),H=Z*w*w;if(P<=H){it.splice(rt,1),mt--;continue}K=gt}}V(y),L.forEach(V);const R=L.length,D=y;for(let it=0;it<R;it++){const J=L[it];y=y.concat(J)}function z(it,J,Z){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(J,Z)}const q=y.length;function G(it,J,Z){let K,mt,rt;const gt=it.x-J.x,Yt=it.y-J.y,Wt=Z.x-it.x,P=Z.y-it.y,w=gt*gt+Yt*Yt,H=gt*P-Yt*Wt;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(w),nt=Math.sqrt(Wt*Wt+P*P),Y=J.x-Yt/$,Ut=J.y+gt/$,pt=Z.x-P/nt,Lt=Z.y+Wt/nt,It=((pt-Y)*P-(Lt-Ut)*Wt)/(gt*P-Yt*Wt);K=Y+gt*It-it.x,mt=Ut+Yt*It-it.y;const at=K*K+mt*mt;if(at<=2)return new ut(K,mt);rt=Math.sqrt(at/2)}else{let $=!1;gt>Number.EPSILON?Wt>Number.EPSILON&&($=!0):gt<-Number.EPSILON?Wt<-Number.EPSILON&&($=!0):Math.sign(Yt)===Math.sign(P)&&($=!0),$?(K=-Yt,mt=gt,rt=Math.sqrt(w)):(K=gt,mt=Yt,rt=Math.sqrt(w/2))}return new ut(K/rt,mt/rt)}const ct=[];for(let it=0,J=D.length,Z=J-1,K=it+1;it<J;it++,Z++,K++)Z===J&&(Z=0),K===J&&(K=0),ct[it]=G(D[it],D[Z],D[K]);const vt=[];let St,qt=ct.concat();for(let it=0,J=R;it<J;it++){const Z=L[it];St=[];for(let K=0,mt=Z.length,rt=mt-1,gt=K+1;K<mt;K++,rt++,gt++)rt===mt&&(rt=0),gt===mt&&(gt=0),St[K]=G(Z[K],Z[rt],Z[gt]);vt.push(St),qt=qt.concat(St)}let se;if(m===0)se=ns.triangulateShape(D,L);else{const it=[],J=[];for(let Z=0;Z<m;Z++){const K=Z/m,mt=f*Math.cos(K*Math.PI/2),rt=g*Math.sin(K*Math.PI/2)+x;for(let gt=0,Yt=D.length;gt<Yt;gt++){const Wt=z(D[gt],ct[gt],rt);kt(Wt.x,Wt.y,-mt),K===0&&it.push(Wt)}for(let gt=0,Yt=R;gt<Yt;gt++){const Wt=L[gt];St=vt[gt];const P=[];for(let w=0,H=Wt.length;w<H;w++){const $=z(Wt[w],St[w],rt);kt($.x,$.y,-mt),K===0&&P.push($)}K===0&&J.push(P)}}se=ns.triangulateShape(it,J)}const me=se.length,oe=g+x;for(let it=0;it<q;it++){const J=u?z(y[it],qt[it],oe):y[it];v?(E.copy(A.normals[0]).multiplyScalar(J.x),T.copy(A.binormals[0]).multiplyScalar(J.y),I.copy(_[0]).add(E).add(T),kt(I.x,I.y,I.z)):kt(J.x,J.y,0)}for(let it=1;it<=h;it++)for(let J=0;J<q;J++){const Z=u?z(y[J],qt[J],oe):y[J];v?(E.copy(A.normals[it]).multiplyScalar(Z.x),T.copy(A.binormals[it]).multiplyScalar(Z.y),I.copy(_[it]).add(E).add(T),kt(I.x,I.y,I.z)):kt(Z.x,Z.y,d/h*it)}for(let it=m-1;it>=0;it--){const J=it/m,Z=f*Math.cos(J*Math.PI/2),K=g*Math.sin(J*Math.PI/2)+x;for(let mt=0,rt=D.length;mt<rt;mt++){const gt=z(D[mt],ct[mt],K);kt(gt.x,gt.y,d+Z)}for(let mt=0,rt=L.length;mt<rt;mt++){const gt=L[mt];St=vt[mt];for(let Yt=0,Wt=gt.length;Yt<Wt;Yt++){const P=z(gt[Yt],St[Yt],K);v?kt(P.x,P.y+_[h-1].y,_[h-1].x+Z):kt(P.x,P.y,d+Z)}}}j(),ot();function j(){const it=i.length/3;if(u){let J=0,Z=q*J;for(let K=0;K<me;K++){const mt=se[K];Pt(mt[2]+Z,mt[1]+Z,mt[0]+Z)}J=h+m*2,Z=q*J;for(let K=0;K<me;K++){const mt=se[K];Pt(mt[0]+Z,mt[1]+Z,mt[2]+Z)}}else{for(let J=0;J<me;J++){const Z=se[J];Pt(Z[2],Z[1],Z[0])}for(let J=0;J<me;J++){const Z=se[J];Pt(Z[0]+q*h,Z[1]+q*h,Z[2]+q*h)}}n.addGroup(it,i.length/3-it,0)}function ot(){const it=i.length/3;let J=0;Et(D,J),J+=D.length;for(let Z=0,K=L.length;Z<K;Z++){const mt=L[Z];Et(mt,J),J+=mt.length}n.addGroup(it,i.length/3-it,1)}function Et(it,J){let Z=it.length;for(;--Z>=0;){const K=Z;let mt=Z-1;mt<0&&(mt=it.length-1);for(let rt=0,gt=h+m*2;rt<gt;rt++){const Yt=q*rt,Wt=q*(rt+1),P=J+K+Yt,w=J+mt+Yt,H=J+mt+Wt,$=J+K+Wt;ee(P,w,H,$)}}}function kt(it,J,Z){c.push(it),c.push(J),c.push(Z)}function Pt(it,J,Z){Se(it),Se(J),Se(Z);const K=i.length/3,mt=b.generateTopUV(n,i,K-3,K-2,K-1);U(mt[0]),U(mt[1]),U(mt[2])}function ee(it,J,Z,K){Se(it),Se(J),Se(K),Se(J),Se(Z),Se(K);const mt=i.length/3,rt=b.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);U(rt[0]),U(rt[1]),U(rt[3]),U(rt[1]),U(rt[2]),U(rt[3])}function Se(it){i.push(c[it*3+0]),i.push(c[it*3+1]),i.push(c[it*3+2])}function U(it){o.push(it.x),o.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gu(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Za[i.type]().fromJSON(i)),new xs(n,t.options)}}const Hu={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ut(o,r),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ut(r,1-c),new ut(l,1-d),new ut(u,1-g),new ut(x,1-p)]:[new ut(a,1-c),new ut(h,1-d),new ut(f,1-g),new ut(m,1-p)]}};function Gu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ii extends Js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ii(t.radius,t.detail)}}class os extends Js{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new os(t.radius,t.detail)}}class Ae extends He{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const b=p*u-r;for(let _=0;_<l;_++){const v=_*d-o;g.push(v,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const _=b+l*p,v=b+l*(p+1),A=b+1+l*(p+1),T=b+1+l*p;f.push(_,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends He{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,f=new C,g=new ut;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const b=p+m,_=b,v=b+n+1,A=b+n+2,T=b+1;a.push(_,v,T),a.push(v,A,T)}}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ie extends He{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new C,u=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const b=[],_=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const T=A/e;d.x=-t*Math.cos(i+T*o)*Math.sin(r+_*a),d.y=t*Math.cos(r+_*a),d.z=t*Math.sin(i+T*o)*Math.sin(r+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+v,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const _=h[p][b+1],v=h[p][b],A=h[p+1][b],T=h[p+1][b+1];(p!==0||r>0)&&f.push(_,v,T),(p!==n-1||c<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lr extends He{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new C,d=new C,u=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;r.push(x,m,b),r.push(m,p,b)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class he extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vu extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wu extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cr extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xu extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ie,cc=new C,hc=new C;class Rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dc=new ie,Ps=new C,Vr=new C;class qu extends Rh{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),Vr.copy(n.position),Vr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vr),n.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,n.coordinateSystem,n.reversedDepth)}}class Xe extends cr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ch extends ph{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $u extends Rh{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uc extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yu extends cr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ju extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const fc=new ie;class Ku{constructor(t,e,n=0,i=1/0){this.ray=new pl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(t,e=!0,n=[]){return tl(t,this,n,e),n.sort(pc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)tl(t[i],this,n,e);return n.sort(pc),n}}function pc(s,t){return s.distance-t.distance}function tl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)tl(o[r],t,e,!0)}}function mc(s,t,e,n){const i=Zu(n);switch(e){case ih:return s*t;case cl:return s*t/i.components*i.byteLength;case hl:return s*t/i.components*i.byteLength;case oh:return s*t*2/i.components*i.byteLength;case dl:return s*t*2/i.components*i.byteLength;case sh:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case ul:return s*t*4/i.components*i.byteLength;case $o:case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jo:case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wa:case ba:return Math.max(s,16)*Math.max(t,8)/4;case ya:case Ma:return Math.max(s,8)*Math.max(t,8)/2;case Sa:case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Ga:case Va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qa:case $a:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zu(s){switch(s){case Nn:case Qc:return{byteLength:1,components:1};case Bs:case th:case Zs:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case Ei:case rl:case Dn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ph(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Ju(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Jf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,b0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,E0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Qu,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:of,aomap_fragment:rf,aomap_pars_fragment:af,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:df,bsdfs:uf,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:vf,color_fragment:_f,color_pars_fragment:yf,color_pars_vertex:wf,color_vertex:Mf,common:bf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:If,envmap_common_pars_fragment:Df,envmap_pars_fragment:Uf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:qf,envmap_vertex:kf,fog_vertex:Ff,fog_pars_vertex:Of,fog_fragment:zf,fog_pars_fragment:Bf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:$f,lights_toon_pars_fragment:Yf,lights_phong_fragment:jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Jf,lights_fragment_begin:Qf,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:op,map_fragment:rp,map_pars_fragment:ap,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:dp,morphinstance_vertex:up,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:vp,normal_pars_fragment:_p,normal_pars_vertex:yp,normal_vertex:wp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ep,opaque_fragment:Ap,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Ip,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:kp,shadowmap_vertex:Fp,shadowmask_pars_fragment:Op,skinbase_vertex:zp,skinning_pars_vertex:Bp,skinning_vertex:Hp,skinnormal_vertex:Gp,specularmap_fragment:Vp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:$p,transmission_pars_fragment:Yp,uv_pars_fragment:jp,uv_pars_vertex:Kp,uv_vertex:Zp,worldpos_vertex:Jp,background_vert:Qp,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:s0,depth_vert:o0,depth_frag:r0,distanceRGBA_vert:a0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:h0,linedashed_vert:d0,linedashed_frag:u0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:x0,meshmatcap_frag:v0,meshnormal_vert:_0,meshnormal_frag:y0,meshphong_vert:w0,meshphong_frag:M0,meshphysical_vert:b0,meshphysical_frag:S0,meshtoon_vert:T0,meshtoon_frag:E0,points_vert:A0,points_frag:R0,shadow_vert:C0,shadow_frag:P0,sprite_vert:L0,sprite_frag:I0},_t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},An={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Io={r:0,b:0,g:0},gi=new Ge,D0=new ie;function U0(s,t,e,n,i,o,r){const a=new Vt(0);let c=o===!0?0:1,l,h,d=null,u=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1;const A=g(_);A===null?p(a,c):A&&A.isColor&&(p(A,1),v=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===rr)?(h===void 0&&(h=new st(new bt(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ds(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(gi)),h.material.toneMapped=le.getTransfer(A.colorSpace)!==ve,(d!==A||u!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new st(new Ae(2,2),new Kn({name:"BackgroundMaterial",uniforms:ds(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=le.getTransfer(A.colorSpace)!==ve,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Io,fh(s)),n.buffers.color.setClear(Io.r,Io.g,Io.b,v,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:b}}function N0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,r=!1;function a(y,L,k,V,R){let D=!1;const z=d(V,k,L);o!==z&&(o=z,l(o.object)),D=f(y,V,k,R),D&&g(y,V,k,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,v(y,L,k,V),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,L,k){const V=k.wireframe===!0;let R=n[y.id];R===void 0&&(R={},n[y.id]=R);let D=R[L.id];D===void 0&&(D={},R[L.id]=D);let z=D[V];return z===void 0&&(z=u(c()),D[V]=z),z}function u(y){const L=[],k=[],V=[];for(let R=0;R<e;R++)L[R]=0,k[R]=0,V[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:V,object:y,attributes:{},index:null}}function f(y,L,k,V){const R=o.attributes,D=L.attributes;let z=0;const q=k.getAttributes();for(const G in q)if(q[G].location>=0){const vt=R[G];let St=D[G];if(St===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;z++}return o.attributesNum!==z||o.index!==V}function g(y,L,k,V){const R={},D=L.attributes;let z=0;const q=k.getAttributes();for(const G in q)if(q[G].location>=0){let vt=D[G];vt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));const St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),R[G]=St,z++}o.attributes=R,o.attributesNum=z,o.index=V}function x(){const y=o.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=o.newAttributes,V=o.enabledAttributes,R=o.attributeDivisors;k[y]=1,V[y]===0&&(s.enableVertexAttribArray(y),V[y]=1),R[y]!==L&&(s.vertexAttribDivisor(y,L),R[y]=L)}function b(){const y=o.newAttributes,L=o.enabledAttributes;for(let k=0,V=L.length;k<V;k++)L[k]!==y[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function _(y,L,k,V,R,D,z){z===!0?s.vertexAttribIPointer(y,L,k,R,D):s.vertexAttribPointer(y,L,k,V,R,D)}function v(y,L,k,V){x();const R=V.attributes,D=k.getAttributes(),z=L.defaultAttributeValues;for(const q in D){const G=D[q];if(G.location>=0){let ct=R[q];if(ct===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const vt=ct.normalized,St=ct.itemSize,qt=t.get(ct);if(qt===void 0)continue;const se=qt.buffer,me=qt.type,oe=qt.bytesPerElement,j=me===s.INT||me===s.UNSIGNED_INT||ct.gpuType===rl;if(ct.isInterleavedBufferAttribute){const ot=ct.data,Et=ot.stride,kt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Pt=0;Pt<G.locationSize;Pt++)p(G.location+Pt,ot.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)m(G.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Pt=0;Pt<G.locationSize;Pt++)_(G.location+Pt,St/G.locationSize,me,vt,Et*oe,(kt+St/G.locationSize*Pt)*oe,j)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,ct.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);s.bindBuffer(s.ARRAY_BUFFER,se);for(let ot=0;ot<G.locationSize;ot++)_(G.location+ot,St/G.locationSize,me,vt,St*oe,St/G.locationSize*ot*oe,j)}}else if(z!==void 0){const vt=z[q];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(G.location,vt);break;case 3:s.vertexAttrib3fv(G.location,vt);break;case 4:s.vertexAttrib4fv(G.location,vt);break;default:s.vertexAttrib1fv(G.location,vt)}}}}b()}function A(){I();for(const y in n){const L=n[y];for(const k in L){const V=L[k];for(const R in V)h(V[R].object),delete V[R];delete L[k]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const V=L[k];for(const R in V)h(V[R].object),delete V[R];delete L[k]}delete n[y.id]}function E(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const V=k[y.id];for(const R in V)h(V[R].object),delete V[R];delete k[y.id]}}function I(){M(),r=!0,o!==i&&(o=i,l(o.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function k0(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function F0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==bn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const I=E===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Nn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!I)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function O0(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new _i,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||o&&!m)o?h(null):l();else{const b=o?0:n,_=b*4;let v=p.clippingState||null;c.value=v,v=h(g,u,_,f);for(let A=0;A!==_;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)r.copy(d[_]).applyMatrix4(b,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function z0(s){let t=new WeakMap;function e(r,a){return a===Qo?r.mapping=ls:a===va&&(r.mapping=cs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Qo||a===va)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new tu(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const is=4,gc=[.125,.215,.35,.446,.526,.582],Mi=20,Wr=new Ch,xc=new Vt;let Xr=null,qr=0,$r=0,Yr=!1;const yi=(1+Math.sqrt(5))/2,Qi=1/yi,vc=[new C(-yi,Qi,0),new C(yi,Qi,0),new C(-Qi,0,yi),new C(Qi,0,yi),new C(0,yi,-Qi),new C(0,yi,Qi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],B0=new C;class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=B0}=o;Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,qr,$r),this._renderer.xr.enabled=Yr,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Zs,format:bn,colorSpace:hs,depthBuffer:!1},i=_c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(o)),this._blurMaterial=G0(o,t,e)}return i}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,i,o){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(xc),d.toneMapping=ai,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new ge({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new st(new bt,x);let p=!1;const b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(xc),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));const A=this._cubeSize;Do(i,v*A,_>2?A:0,A,A),d.setRenderTarget(i),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new st(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Do(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=vc[(i-o-1)%vc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new st(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):Mi;m>Mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let b=0;for(let E=0;E<Mi;++E){const I=E/x,M=Math.exp(-I*I/2);p.push(M),E===0?b+=M:E<m&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const v=this._sizeLods[i],A=3*v*(i>_-is?i-_+is:0),T=4*(this._cubeSize-v);Do(e,A,T,3*v,2*v),c.setRenderTarget(e),c.render(d,Wr)}}function H0(s){const t=[],e=[],n=[];let i=s;const o=s-is+1+gc.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-is?c=gc[r-s+is-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,I=T>2?0:-1,M=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];b.set(M,x*g*T),_.set(u,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const A=new He;A.setAttribute("position",new nn(b,x)),A.setAttribute("uv",new nn(_,m)),A.setAttribute("faceIndex",new nn(v,p)),t.push(A),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _c(s,t,e){const n=new Ai(s,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function G0(s,t,e){const n=new Float32Array(Mi),i=new C(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_l(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function yc(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function wc(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function V0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Qo||c===va,h=c===ls||c===cs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new el(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new el(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function W0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function X0(s,t,e,n){const i={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete i[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const b=f.array;x=f.version;for(let _=0,v=b.length;_<v;_+=3){const A=b[_+0],T=b[_+1],E=b[_+2];u.push(A,T,T,E,E,A)}}else if(g!==void 0){const b=g.array;x=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){const A=_+0,T=_+1,E=_+2;u.push(A,T,T,E,E,A)}}else return;const m=new(lh(u)?uh:dh)(u,1);m.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function q0(s,t,e){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){s.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,u*r,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Y0(s,t,e){const n=new WeakMap,i=new ye;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*T*4*d),I=new ch(E,A,T,d);I.type=Dn,I.needsUpdate=!0;const M=v*4;for(let L=0;L<d;L++){const k=p[L],V=b[L],R=_[L],D=A*T*4*L;for(let z=0;z<k.count;z++){const q=z*M;g===!0&&(i.fromBufferAttribute(k,z),E[D+q+0]=i.x,E[D+q+1]=i.y,E[D+q+2]=i.z,E[D+q+3]=0),x===!0&&(i.fromBufferAttribute(V,z),E[D+q+4]=i.x,E[D+q+5]=i.y,E[D+q+6]=i.z,E[D+q+7]=0),m===!0&&(i.fromBufferAttribute(R,z),E[D+q+8]=i.x,E[D+q+9]=i.y,E[D+q+10]=i.z,E[D+q+11]=R.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new ut(A,T)},n.set(a,u),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function j0(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Lh=new Ye,Mc=new vh(1,1),Ih=new ch,Dh=new Fd,Uh=new mh,bc=[],Sc=[],Tc=new Float32Array(16),Ec=new Float32Array(9),Ac=new Float32Array(4);function vs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=bc[i];if(o===void 0&&(o=new Float32Array(i),bc[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hr(s,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function K0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Ac.set(n),s.uniformMatrix2fv(this.addr,!1,Ac),Fe(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Ec.set(n),s.uniformMatrix3fv(this.addr,!1,Ec),Fe(e,n)}}function nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Tc.set(n),s.uniformMatrix4fv(this.addr,!1,Tc),Fe(e,n)}}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Mc.compareFunction=ah,o=Mc):o=Lh,e.setTexture2D(t||o,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dh,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uh,i)}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ih,i)}function mm(s){switch(s){case 5126:return K0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return om;case 35669:case 35673:return rm;case 5125:return am;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(s,t){s.uniform1fv(this.addr,t)}function xm(s,t){const e=vs(t,this.size,2);s.uniform2fv(this.addr,e)}function vm(s,t){const e=vs(t,this.size,3);s.uniform3fv(this.addr,e)}function _m(s,t){const e=vs(t,this.size,4);s.uniform4fv(this.addr,e)}function ym(s,t){const e=vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wm(s,t){const e=vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Mm(s,t){const e=vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bm(s,t){s.uniform1iv(this.addr,t)}function Sm(s,t){s.uniform2iv(this.addr,t)}function Tm(s,t){s.uniform3iv(this.addr,t)}function Em(s,t){s.uniform4iv(this.addr,t)}function Am(s,t){s.uniform1uiv(this.addr,t)}function Rm(s,t){s.uniform2uiv(this.addr,t)}function Cm(s,t){s.uniform3uiv(this.addr,t)}function Pm(s,t){s.uniform4uiv(this.addr,t)}function Lm(s,t,e){const n=this.cache,i=t.length,o=hr(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Fe(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Lh,o[r])}function Im(s,t,e){const n=this.cache,i=t.length,o=hr(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Fe(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Dh,o[r])}function Dm(s,t,e){const n=this.cache,i=t.length,o=hr(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Fe(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Uh,o[r])}function Um(s,t,e){const n=this.cache,i=t.length,o=hr(e,i);ke(n,o)||(s.uniform1iv(this.addr,o),Fe(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ih,o[r])}function Nm(s){switch(s){case 5126:return gm;case 35664:return xm;case 35665:return vm;case 35666:return _m;case 35674:return ym;case 35675:return wm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class Om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function Rc(s,t){s.seq.push(t),s.map[t.id]=t}function zm(s,t,e){const n=s.name,i=n.length;for(jr.lastIndex=0;;){const o=jr.exec(n),r=jr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Rc(e,l===void 0?new km(a,s,t):new Fm(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Om(a),Rc(e,d)),e=d}}}class Zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);zm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Cc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Bm=37297;let Hm=0;function Gm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Pc=new Zt;function Vm(s){le._getMatrix(Pc,le.workingColorSpace,s);const t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case tr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Gm(s.getShaderSource(t),a)}else return o}function Wm(s,t){const e=Vm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(s,t){let e;switch(t){case ud:e="Linear";break;case fd:e="Reinhard";break;case pd:e="Cineon";break;case Zc:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Uo=new C;function qm(){le.getLuminanceCoefficients(Uo);const s=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Ym(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Us(s){return s!==""}function Ic(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(s){return s.replace(Km,Jm)}const Zm=new Map;function Jm(s,t){let e=Jt[t];if(e===void 0){const n=Zm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(s){return s.replace(Qm,tg)}function tg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Nc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kc:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function og(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=eg(e),l=ng(e),h=ig(e),d=sg(e),u=og(e),f=$m(e),g=Ym(o),x=i.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),r=nl(r),r=Ic(r,e),r=Dc(r,e),a=nl(a),a=Ic(a,e),a=Dc(a,e),r=Uc(r),a=Uc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+m+r,v=b+p+a,A=Cc(i,i.VERTEX_SHADER,_),T=Cc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(L){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(A)||"",R=i.getShaderInfoLog(T)||"",D=k.trim(),z=V.trim(),q=R.trim();let G=!0,ct=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,T);else{const vt=Lc(i,A,"vertex"),St=Lc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+vt+`
`+St)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||q==="")&&(ct=!1);ct&&(L.diagnostics={runnable:G,programLog:D,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(A),i.deleteShader(T),I=new Zo(i,x),M=jm(i,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,Bm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let ag=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,o,r){const a=new ml,c=new lg,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,L,k,V){const R=k.fog,D=V.geometry,z=M.isMeshStandardMaterial?k.environment:null,q=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),G=q&&q.mapping===rr?q.image.height:null,ct=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const vt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,St=vt!==void 0?vt.length:0;let qt=0;D.morphAttributes.position!==void 0&&(qt=1),D.morphAttributes.normal!==void 0&&(qt=2),D.morphAttributes.color!==void 0&&(qt=3);let se,me,oe,j;if(ct){const ue=An[ct];se=ue.vertexShader,me=ue.fragmentShader}else se=M.vertexShader,me=M.fragmentShader,c.update(M),oe=c.getVertexShaderID(M),j=c.getFragmentShaderID(M);const ot=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),kt=V.isInstancedMesh===!0,Pt=V.isBatchedMesh===!0,ee=!!M.map,Se=!!M.matcap,U=!!q,it=!!M.aoMap,J=!!M.lightMap,Z=!!M.bumpMap,K=!!M.normalMap,mt=!!M.displacementMap,rt=!!M.emissiveMap,gt=!!M.metalnessMap,Yt=!!M.roughnessMap,Wt=M.anisotropy>0,P=M.clearcoat>0,w=M.dispersion>0,H=M.iridescence>0,$=M.sheen>0,nt=M.transmission>0,Y=Wt&&!!M.anisotropyMap,Ut=P&&!!M.clearcoatMap,pt=P&&!!M.clearcoatNormalMap,Lt=P&&!!M.clearcoatRoughnessMap,It=H&&!!M.iridescenceMap,at=H&&!!M.iridescenceThicknessMap,Mt=$&&!!M.sheenColorMap,Ht=$&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,yt=!!M.specularColorMap,Kt=!!M.specularIntensityMap,N=nt&&!!M.transmissionMap,dt=nt&&!!M.thicknessMap,xt=!!M.gradientMap,At=!!M.alphaMap,lt=M.alphaTest>0,Q=!!M.alphaHash,Dt=!!M.extensions;let jt=ai;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(jt=s.toneMapping);const Te={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:me,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&V._colorsTexture!==null,instancing:kt,instancingColor:kt&&V.instanceColor!==null,instancingMorph:kt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:hs,alphaToCoverage:!!M.alphaToCoverage,map:ee,matcap:Se,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:G,aoMap:it,lightMap:J,bumpMap:Z,normalMap:K,displacementMap:u&&mt,emissiveMap:rt,normalMapObjectSpace:K&&M.normalMapType===wd,normalMapTangentSpace:K&&M.normalMapType===rh,metalnessMap:gt,roughnessMap:Yt,anisotropy:Wt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:pt,clearcoatRoughnessMap:Lt,dispersion:w,iridescence:H,iridescenceMap:It,iridescenceThicknessMap:at,sheen:$,sheenColorMap:Mt,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:yt,specularIntensityMap:Kt,transmission:nt,transmissionMap:N,thicknessMap:dt,gradientMap:xt,opaque:M.transparent===!1&&M.blending===Ti&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:Q,combine:M.combine,mapUv:ee&&x(M.map.channel),aoMapUv:it&&x(M.aoMap.channel),lightMapUv:J&&x(M.lightMap.channel),bumpMapUv:Z&&x(M.bumpMap.channel),normalMapUv:K&&x(M.normalMap.channel),displacementMapUv:mt&&x(M.displacementMap.channel),emissiveMapUv:rt&&x(M.emissiveMap.channel),metalnessMapUv:gt&&x(M.metalnessMap.channel),roughnessMapUv:Yt&&x(M.roughnessMap.channel),anisotropyMapUv:Y&&x(M.anisotropyMap.channel),clearcoatMapUv:Ut&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Nt&&x(M.specularMap.channel),specularColorMapUv:yt&&x(M.specularColorMap.channel),specularIntensityMapUv:Kt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:At&&x(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(K||Wt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(ee||At),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:ee&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===ve,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===$e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)y.push(L),y.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(b(y,M),_(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function _(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let L;if(y){const k=An[y];L=Kd.clone(k.uniforms)}else L=M.uniforms;return L}function A(M,y){let L;for(let k=0,V=h.length;k<V;k++){const R=h[k];if(R.cacheKey===y){L=R,++L.usedTimes;break}}return L===void 0&&(L=new rg(s,y,M,o),h.push(L)),L}function T(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:I}}function dg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function ug(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function kc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,g,x,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){const p=r(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,x,m){const p=r(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||ug),n.length>1&&n.sort(u||kc),i.length>1&&i.sort(u||kc)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:h,sort:l}}function fg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Fc,s.set(n,[r])):i>=o.length?(r=new Fc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Vt};break;case"SpotLight":e={position:new C,direction:new C,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gg=0;function xg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function vg(s){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,o=new ie,r=new ie;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,_=0,v=0,A=0,T=0,E=0;l.sort(xg);for(let M=0,y=l.length;M<y;M++){const L=l[M],k=L.color,V=L.intensity,R=L.distance,D=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],V);E++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,G=e.get(L);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=L.shadow.matrix,b++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(k).multiplyScalar(V),z.distance=R,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[x]=z;const q=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=q.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=D,v++}x++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(k).multiplyScalar(V),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const q=L.shadow,G=e.get(L);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(V),z.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[p]=z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=E,n.version=gg++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const _=l[p];if(_.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Oc(s){const t=new vg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function _g(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Oc(s),t.set(i,[a])):o>=r.length?(a=new Oc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`;function Mg(s,t,e){let n=new gl;const i=new ut,o=new ut,r=new ye,a=new Vu({depthPacking:yd}),c=new Wu,l={},h=e.maxTextureSize,d={[li]:$e,[$e]:li,[we]:we},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:yg,fragmentShader:wg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new st(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(ri),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=p!==Xn&&this.type===Xn,R=p===Xn&&this.type!==Xn;for(let D=0,z=T.length;D<z;D++){const q=T[D],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ct=G.getFrameExtents();if(i.multiply(ct),o.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ct.x),i.x=o.x*ct.x,G.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ct.y),i.y=o.y*ct.y,G.mapSize.y=o.y)),G.map===null||V===!0||R===!0){const St=this.type!==Xn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new Ai(i.x,i.y,St),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const vt=G.getViewportCount();for(let St=0;St<vt;St++){const qt=G.getViewport(St);r.set(o.x*qt.x,o.y*qt.y,o.x*qt.z,o.y*qt.w),k.viewport(r),G.updateMatrices(q,St),n=G.getFrustum(),v(E,I,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Xn&&b(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,y,L)};function b(T,E){const I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ai(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,I,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,I,f,x,null)}function _(T,E,I,M){let y=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=I.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const k=y.uuid,V=E.uuid;let R=l[k];R===void 0&&(R={},l[k]=R);let D=R[V];D===void 0&&(D=y.clone(),R[V]=D,E.addEventListener("dispose",A)),y=D}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Xn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=s.properties.get(y);k.light=I}return y}function v(T,E,I,M,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const V=t.update(T),R=T.material;if(Array.isArray(R)){const D=V.groups;for(let z=0,q=D.length;z<q;z++){const G=D[z],ct=R[G.materialIndex];if(ct&&ct.visible){const vt=_(T,ct,M,y);T.onBeforeShadow(s,T,E,I,V,vt,G),s.renderBufferDirect(I,null,V,vt,T,G),T.onAfterShadow(s,T,E,I,V,vt,G)}}}else if(R.visible){const D=_(T,R,M,y);T.onBeforeShadow(s,T,E,I,V,D,null),s.renderBufferDirect(I,null,V,D,T,null),T.onAfterShadow(s,T,E,I,V,D,null)}}const k=T.children;for(let V=0,R=k.length;V<R;V++)v(k[V],E,I,M,y)}function A(T){T.target.removeEventListener("dispose",A);for(const I in l){const M=l[I],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const bg={[da]:ua,[fa]:ga,[pa]:xa,[as]:ma,[ua]:da,[ga]:fa,[xa]:pa,[ma]:as};function Sg(s,t){function e(){let N=!1;const dt=new ye;let xt=null;const At=new ye(0,0,0,0);return{setMask:function(lt){xt!==lt&&!N&&(s.colorMask(lt,lt,lt,lt),xt=lt)},setLocked:function(lt){N=lt},setClear:function(lt,Q,Dt,jt,Te){Te===!0&&(lt*=jt,Q*=jt,Dt*=jt),dt.set(lt,Q,Dt,jt),At.equals(dt)===!1&&(s.clearColor(lt,Q,Dt,jt),At.copy(dt))},reset:function(){N=!1,xt=null,At.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,xt=null,At=null,lt=null;return{setReversed:function(Q){if(dt!==Q){const Dt=t.get("EXT_clip_control");Q?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),dt=Q;const jt=lt;lt=null,this.setClear(jt)}},getReversed:function(){return dt},setTest:function(Q){Q?ot(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(Q){xt!==Q&&!N&&(s.depthMask(Q),xt=Q)},setFunc:function(Q){if(dt&&(Q=bg[Q]),At!==Q){switch(Q){case da:s.depthFunc(s.NEVER);break;case ua:s.depthFunc(s.ALWAYS);break;case fa:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case pa:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Q}},setLocked:function(Q){N=Q},setClear:function(Q){lt!==Q&&(dt&&(Q=1-Q),s.clearDepth(Q),lt=Q)},reset:function(){N=!1,xt=null,At=null,lt=null,dt=!1}}}function i(){let N=!1,dt=null,xt=null,At=null,lt=null,Q=null,Dt=null,jt=null,Te=null;return{setTest:function(ue){N||(ue?ot(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(ue){dt!==ue&&!N&&(s.stencilMask(ue),dt=ue)},setFunc:function(ue,On,En){(xt!==ue||At!==On||lt!==En)&&(s.stencilFunc(ue,On,En),xt=ue,At=On,lt=En)},setOp:function(ue,On,En){(Q!==ue||Dt!==On||jt!==En)&&(s.stencilOp(ue,On,En),Q=ue,Dt=On,jt=En)},setLocked:function(ue){N=ue},setClear:function(ue){Te!==ue&&(s.clearStencil(ue),Te=ue)},reset:function(){N=!1,dt=null,xt=null,At=null,lt=null,Q=null,Dt=null,jt=null,Te=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,A=null,T=null,E=new Vt(0,0,0),I=0,M=!1,y=null,L=null,k=null,V=null,R=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=q>=2);let ct=null,vt={};const St=s.getParameter(s.SCISSOR_BOX),qt=s.getParameter(s.VIEWPORT),se=new ye().fromArray(St),me=new ye().fromArray(qt);function oe(N,dt,xt,At){const lt=new Uint8Array(4),Q=s.createTexture();s.bindTexture(N,Q),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<xt;Dt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(dt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return Q}const j={};j[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),r.setFunc(as),Z(!1),K(Cl),ot(s.CULL_FACE),it(ri);function ot(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function kt(N,dt){return d[N]!==dt?(s.bindFramebuffer(N,dt),d[N]=dt,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Pt(N,dt){let xt=f,At=!1;if(N){xt=u.get(dt),xt===void 0&&(xt=[],u.set(dt,xt));const lt=N.textures;if(xt.length!==lt.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Dt=lt.length;Q<Dt;Q++)xt[Q]=s.COLOR_ATTACHMENT0+Q;xt.length=lt.length,At=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,At=!0);At&&s.drawBuffers(xt)}function ee(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Se={[wi]:s.FUNC_ADD,[$h]:s.FUNC_SUBTRACT,[Yh]:s.FUNC_REVERSE_SUBTRACT};Se[jh]=s.MIN,Se[Kh]=s.MAX;const U={[Zh]:s.ZERO,[Jh]:s.ONE,[Qh]:s.SRC_COLOR,[ca]:s.SRC_ALPHA,[od]:s.SRC_ALPHA_SATURATE,[id]:s.DST_COLOR,[ed]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[ha]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[rd]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function it(N,dt,xt,At,lt,Q,Dt,jt,Te,ue){if(N===ri){x===!0&&(Et(s.BLEND),x=!1);return}if(x===!1&&(ot(s.BLEND),x=!0),N!==qh){if(N!==m||ue!==M){if((p!==wi||v!==wi)&&(s.blendEquation(s.FUNC_ADD),p=wi,v=wi),ue)switch(N){case Ti:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFunc(s.ONE,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,_=null,A=null,T=null,E.set(0,0,0),I=0,m=N,M=ue}return}lt=lt||dt,Q=Q||xt,Dt=Dt||At,(dt!==p||lt!==v)&&(s.blendEquationSeparate(Se[dt],Se[lt]),p=dt,v=lt),(xt!==b||At!==_||Q!==A||Dt!==T)&&(s.blendFuncSeparate(U[xt],U[At],U[Q],U[Dt]),b=xt,_=At,A=Q,T=Dt),(jt.equals(E)===!1||Te!==I)&&(s.blendColor(jt.r,jt.g,jt.b,Te),E.copy(jt),I=Te),m=N,M=!1}function J(N,dt){N.side===we?Et(s.CULL_FACE):ot(s.CULL_FACE);let xt=N.side===$e;dt&&(xt=!xt),Z(xt),N.blending===Ti&&N.transparent===!1?it(ri):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),o.setMask(N.colorWrite);const At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function K(N){N!==Wh?(ot(s.CULL_FACE),N!==L&&(N===Cl?s.cullFace(s.BACK):N===Xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),L=N}function mt(N){N!==k&&(z&&s.lineWidth(N),k=N)}function rt(N,dt,xt){N?(ot(s.POLYGON_OFFSET_FILL),(V!==dt||R!==xt)&&(s.polygonOffset(dt,xt),V=dt,R=xt)):Et(s.POLYGON_OFFSET_FILL)}function gt(N){N?ot(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function Yt(N){N===void 0&&(N=s.TEXTURE0+D-1),ct!==N&&(s.activeTexture(N),ct=N)}function Wt(N,dt,xt){xt===void 0&&(ct===null?xt=s.TEXTURE0+D-1:xt=ct);let At=vt[xt];At===void 0&&(At={type:void 0,texture:void 0},vt[xt]=At),(At.type!==N||At.texture!==dt)&&(ct!==xt&&(s.activeTexture(xt),ct=xt),s.bindTexture(N,dt||j[N]),At.type=N,At.texture=dt)}function P(){const N=vt[ct];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(N){se.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function Ht(N){me.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function Nt(N,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let At=xt.get(N);At===void 0&&(At=s.getUniformBlockIndex(dt,N.name),xt.set(N,At))}function yt(N,dt){const At=l.get(dt).get(N);c.get(dt)!==At&&(s.uniformBlockBinding(dt,At,N.__bindingPointIndex),c.set(dt,At))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,vt={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,A=null,T=null,E=new Vt(0,0,0),I=0,M=!1,y=null,L=null,k=null,V=null,R=null,se.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ot,disable:Et,bindFramebuffer:kt,drawBuffers:Pt,useProgram:ee,setBlending:it,setMaterial:J,setFlipSided:Z,setCullFace:K,setLineWidth:mt,setPolygonOffset:rt,setScissorTest:gt,activeTexture:Yt,bindTexture:Wt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:It,texImage3D:at,updateUBOMapping:Nt,uniformBlockBinding:yt,texStorage2D:pt,texStorage3D:Lt,texSubImage2D:$,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ut,scissor:Mt,viewport:Ht,reset:Kt}}function Tg(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):nr("canvas")}function x(P,w,H){let $=1;const nt=Wt(P);if((nt.width>H||nt.height>H)&&($=H/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor($*nt.width),Ut=Math.floor($*nt.height);d===void 0&&(d=g(Y,Ut));const pt=w?g(Y,Ut):d;return pt.width=Y,pt.height=Ut,pt.getContext("2d").drawImage(P,0,0,Y,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Ut+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,w,H,$,nt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=w;if(w===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),w===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),w===s.RGBA){const Ut=nt?tr:le.getTransfer($);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=Ut===ve?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,w){let H;return P?w===null||w===Ei||w===Hs?H=s.DEPTH24_STENCIL8:w===Dn?H=s.DEPTH32F_STENCIL8:w===Bs&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Hs?H=s.DEPTH_COMPONENT24:w===Dn?H=s.DEPTH_COMPONENT32F:w===Bs&&(H=s.DEPTH_COMPONENT16),H}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){const w=P.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&h.delete(w)}function E(P){const w=P.target;w.removeEventListener("dispose",E),y(w)}function I(P){const w=n.get(P);if(w.__webglInit===void 0)return;const H=P.source,$=u.get(H);if($){const nt=$[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(P),Object.keys($).length===0&&u.delete(H)}n.remove(P)}function M(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const H=P.source,$=u.get(H);delete $[w.__cacheKey],r.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let nt=0;nt<w.__webglFramebuffer[$].length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[$][nt]);else s.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)s.deleteFramebuffer(w.__webglFramebuffer[$]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=P.textures;for(let $=0,nt=H.length;$<nt;$++){const Y=n.get(H[$]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(H[$])}n.remove(P)}let L=0;function k(){L=0}function V(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function R(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function D(P,w){const H=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function z(P,w){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){j(H,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function q(P,w){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){j(H,P,w);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function G(P,w){const H=n.get(P);if(P.version>0&&H.__version!==P.version){ot(H,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}const ct={[zs]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[_a]:s.MIRRORED_REPEAT},vt={[hn]:s.NEAREST,[vd]:s.NEAREST_MIPMAP_NEAREST,[so]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[fr]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},St={[Md]:s.NEVER,[Rd]:s.ALWAYS,[bd]:s.LESS,[ah]:s.LEQUAL,[Sd]:s.EQUAL,[Ad]:s.GEQUAL,[Td]:s.GREATER,[Ed]:s.NOTEQUAL};function qt(P,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===fr||w.magFilter===so||w.magFilter===Si||w.minFilter===In||w.minFilter===fr||w.minFilter===so||w.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ct[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ct[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ct[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,vt[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,vt[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,St[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==so&&w.minFilter!==Si||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function se(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let nt=u.get($);nt===void 0&&(nt={},u.set($,nt));const Y=R(w);if(Y!==P.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),nt[Y].usedTimes++;const Ut=nt[P.__cacheKey];Ut!==void 0&&(nt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&M(w)),P.__cacheKey=Y,P.__webglTexture=nt[Y].texture}return H}function me(P,w,H){return Math.floor(Math.floor(P/H)/w)}function oe(P,w,H,$){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,H,$,w.data);else{Y.sort((at,Mt)=>at.start-Mt.start);let Ut=0;for(let at=1;at<Y.length;at++){const Mt=Y[Ut],Ht=Y[at],Nt=Mt.start+Mt.count,yt=me(Ht.start,w.width,4),Kt=me(Mt.start,w.width,4);Ht.start<=Nt+1&&yt===Kt&&me(Ht.start+Ht.count-1,w.width,4)===yt?Mt.count=Math.max(Mt.count,Ht.start+Ht.count-Mt.start):(++Ut,Y[Ut]=Ht)}Y.length=Ut+1;const pt=s.getParameter(s.UNPACK_ROW_LENGTH),Lt=s.getParameter(s.UNPACK_SKIP_PIXELS),It=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let at=0,Mt=Y.length;at<Mt;at++){const Ht=Y[at],Nt=Math.floor(Ht.start/4),yt=Math.ceil(Ht.count/4),Kt=Nt%w.width,N=Math.floor(Nt/w.width),dt=yt,xt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,Kt,N,dt,xt,H,$,w.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,It)}}function j(P,w,H){let $=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=s.TEXTURE_3D);const nt=se(P,w),Y=w.source;e.bindTexture($,P.__webglTexture,s.TEXTURE0+H);const Ut=n.get(Y);if(Y.version!==Ut.__version||nt===!0){e.activeTexture(s.TEXTURE0+H);const pt=le.getPrimaries(le.workingColorSpace),Lt=w.colorSpace===si?null:le.getPrimaries(w.colorSpace),It=w.colorSpace===si||pt===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let at=x(w.image,!1,i.maxTextureSize);at=Yt(w,at);const Mt=o.convert(w.format,w.colorSpace),Ht=o.convert(w.type);let Nt=_(w.internalFormat,Mt,Ht,w.colorSpace,w.isVideoTexture);qt($,w);let yt;const Kt=w.mipmaps,N=w.isVideoTexture!==!0,dt=Ut.__version===void 0||nt===!0,xt=Y.dataReady,At=A(w,at);if(w.isDepthTexture)Nt=v(w.format===Vs,w.type),dt&&(N?e.texStorage2D(s.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Nt,at.width,at.height,0,Mt,Ht,null));else if(w.isDataTexture)if(Kt.length>0){N&&dt&&e.texStorage2D(s.TEXTURE_2D,At,Nt,Kt[0].width,Kt[0].height);for(let lt=0,Q=Kt.length;lt<Q;lt++)yt=Kt[lt],N?xt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,Ht,yt.data):e.texImage2D(s.TEXTURE_2D,lt,Nt,yt.width,yt.height,0,Mt,Ht,yt.data);w.generateMipmaps=!1}else N?(dt&&e.texStorage2D(s.TEXTURE_2D,At,Nt,at.width,at.height),xt&&oe(w,at,Mt,Ht)):e.texImage2D(s.TEXTURE_2D,0,Nt,at.width,at.height,0,Mt,Ht,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Nt,Kt[0].width,Kt[0].height,at.depth);for(let lt=0,Q=Kt.length;lt<Q;lt++)if(yt=Kt[lt],w.format!==bn)if(Mt!==null)if(N){if(xt)if(w.layerUpdates.size>0){const Dt=mc(yt.width,yt.height,w.format,w.type);for(const jt of w.layerUpdates){const Te=yt.data.subarray(jt*Dt/yt.data.BYTES_PER_ELEMENT,(jt+1)*Dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,jt,yt.width,yt.height,1,Mt,Te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,at.depth,Mt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Nt,yt.width,yt.height,at.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,at.depth,Mt,Ht,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Nt,yt.width,yt.height,at.depth,0,Mt,Ht,yt.data)}else{N&&dt&&e.texStorage2D(s.TEXTURE_2D,At,Nt,Kt[0].width,Kt[0].height);for(let lt=0,Q=Kt.length;lt<Q;lt++)yt=Kt[lt],w.format!==bn?Mt!==null?N?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,yt.width,yt.height,Mt,Ht,yt.data):e.texImage2D(s.TEXTURE_2D,lt,Nt,yt.width,yt.height,0,Mt,Ht,yt.data)}else if(w.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Nt,at.width,at.height,at.depth),xt)if(w.layerUpdates.size>0){const lt=mc(at.width,at.height,w.format,w.type);for(const Q of w.layerUpdates){const Dt=at.data.subarray(Q*lt/at.data.BYTES_PER_ELEMENT,(Q+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,Mt,Ht,Dt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isData3DTexture)N?(dt&&e.texStorage3D(s.TEXTURE_3D,At,Nt,at.width,at.height,at.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Ht,at.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,Mt,Ht,at.data);else if(w.isFramebufferTexture){if(dt)if(N)e.texStorage2D(s.TEXTURE_2D,At,Nt,at.width,at.height);else{let lt=at.width,Q=at.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Nt,lt,Q,0,Mt,Ht,null),lt>>=1,Q>>=1}}else if(Kt.length>0){if(N&&dt){const lt=Wt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,At,Nt,lt.width,lt.height)}for(let lt=0,Q=Kt.length;lt<Q;lt++)yt=Kt[lt],N?xt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Mt,Ht,yt):e.texImage2D(s.TEXTURE_2D,lt,Nt,Mt,Ht,yt);w.generateMipmaps=!1}else if(N){if(dt){const lt=Wt(at);e.texStorage2D(s.TEXTURE_2D,At,Nt,lt.width,lt.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Ht,at)}else e.texImage2D(s.TEXTURE_2D,0,Nt,Mt,Ht,at);m(w)&&p($),Ut.__version=Y.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ot(P,w,H){if(w.image.length!==6)return;const $=se(P,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);const Y=n.get(nt);if(nt.version!==Y.__version||$===!0){e.activeTexture(s.TEXTURE0+H);const Ut=le.getPrimaries(le.workingColorSpace),pt=w.colorSpace===si?null:le.getPrimaries(w.colorSpace),Lt=w.colorSpace===si||Ut===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const It=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!It&&!at?Mt[Q]=x(w.image[Q],!0,i.maxCubemapSize):Mt[Q]=at?w.image[Q].image:w.image[Q],Mt[Q]=Yt(w,Mt[Q]);const Ht=Mt[0],Nt=o.convert(w.format,w.colorSpace),yt=o.convert(w.type),Kt=_(w.internalFormat,Nt,yt,w.colorSpace),N=w.isVideoTexture!==!0,dt=Y.__version===void 0||$===!0,xt=nt.dataReady;let At=A(w,Ht);qt(s.TEXTURE_CUBE_MAP,w);let lt;if(It){N&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Kt,Ht.width,Ht.height);for(let Q=0;Q<6;Q++){lt=Mt[Q].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){const jt=lt[Dt];w.format!==bn?Nt!==null?N?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,jt.width,jt.height,Nt,jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Kt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,jt.width,jt.height,Nt,yt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Kt,jt.width,jt.height,0,Nt,yt,jt.data)}}}else{if(lt=w.mipmaps,N&&dt){lt.length>0&&At++;const Q=Wt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){N?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,yt,Mt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Mt[Q].width,Mt[Q].height,0,Nt,yt,Mt[Q].data);for(let Dt=0;Dt<lt.length;Dt++){const Te=lt[Dt].image[Q].image;N?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Te.width,Te.height,Nt,yt,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Kt,Te.width,Te.height,0,Nt,yt,Te.data)}}else{N?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,yt,Mt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Nt,yt,Mt[Q]);for(let Dt=0;Dt<lt.length;Dt++){const jt=lt[Dt];N?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Nt,yt,jt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Kt,Nt,yt,jt.image[Q])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),Y.__version=nt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Et(P,w,H,$,nt,Y){const Ut=o.convert(H.format,H.colorSpace),pt=o.convert(H.type),Lt=_(H.internalFormat,Ut,pt,H.colorSpace),It=n.get(w),at=n.get(H);if(at.__renderTarget=w,!It.__hasExternalTextures){const Mt=Math.max(1,w.width>>Y),Ht=Math.max(1,w.height>>Y);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Lt,Mt,Ht,w.depth,0,Ut,pt,null):e.texImage2D(nt,Y,Lt,Mt,Ht,0,Ut,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,nt,at.__webglTexture,0,mt(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,nt,at.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(P,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const $=w.depthTexture,nt=$&&$.isDepthTexture?$.type:null,Y=v(w.stencilBuffer,nt),Ut=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=mt(w);rt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,Y,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,P)}else{const $=w.textures;for(let nt=0;nt<$.length;nt++){const Y=$[nt],Ut=o.convert(Y.format,Y.colorSpace),pt=o.convert(Y.type),Lt=_(Y.internalFormat,Ut,pt,Y.colorSpace),It=mt(w);H&&rt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,Lt,w.width,w.height):rt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,Lt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const nt=$.__webglTexture,Y=mt(w);if(w.depthTexture.format===Gs)rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(w.depthTexture.format===Vs)rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ee(P){const w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?Pt(w.__webglFramebuffer[0],P):Pt(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=s.createRenderbuffer(),kt(w.__webglDepthbuffer[$],P,!1);else{const nt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,Y)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),kt(w.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(P,w,H){const $=n.get(P);w!==void 0&&Et($.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ee(P)}function U(P){const w=P.texture,H=n.get(P),$=n.get(w);P.addEventListener("dispose",E);const nt=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Ut=nt.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=w.version,r.memory.textures++),Y){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let Lt=0;Lt<w.mipmaps.length;Lt++)H.__webglFramebuffer[pt][Lt]=s.createFramebuffer()}else H.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)H.__webglFramebuffer[pt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let pt=0,Lt=nt.length;pt<Lt;pt++){const It=n.get(nt[pt]);It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&rt(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const Lt=nt[pt];H.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);const It=o.convert(Lt.format,Lt.colorSpace),at=o.convert(Lt.type),Mt=_(Lt.internalFormat,It,at,Lt.colorSpace,P.isXRRenderTarget===!0),Ht=mt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,Mt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),qt(s.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)Et(H.__webglFramebuffer[pt][Lt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt);else Et(H.__webglFramebuffer[pt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let pt=0,Lt=nt.length;pt<Lt;pt++){const It=nt[pt],at=n.get(It);let Mt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),qt(Mt,It),Et(H.__webglFramebuffer,P,It,s.COLOR_ATTACHMENT0+pt,Mt,0),m(It)&&p(Mt)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),qt(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)Et(H.__webglFramebuffer[Lt],P,w,s.COLOR_ATTACHMENT0,pt,Lt);else Et(H.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,pt,0);m(w)&&p(pt),e.unbindTexture()}P.depthBuffer&&ee(P)}function it(P){const w=P.textures;for(let H=0,$=w.length;H<$;H++){const nt=w[H];if(m(nt)){const Y=b(P),Ut=n.get(nt).__webglTexture;e.bindTexture(Y,Ut),p(Y),e.unbindTexture()}}}const J=[],Z=[];function K(P){if(P.samples>0){if(rt(P)===!1){const w=P.textures,H=P.width,$=P.height;let nt=s.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(P),pt=w.length>1;if(pt)for(let It=0;It<w.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<w.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const at=n.get(w[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,H,$,0,0,H,$,nt,s.NEAREST),c===!0&&(J.length=0,Z.length=0,J.push(s.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(J.push(Y),Z.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let It=0;It<w.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const at=n.get(w[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,at,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function mt(P){return Math.min(i.maxSamples,P.samples)}function rt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Yt(P,w){const H=P.colorSpace,$=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==hs&&H!==si&&(le.getTransfer(H)===ve?($!==bn||nt!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=Se,this.setupRenderTarget=U,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=rt}function Eg(s,t){function e(n,i=si){let o;const r=le.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return s.BYTE;if(n===th)return s.SHORT;if(n===Bs)return s.UNSIGNED_SHORT;if(n===rl)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Zs)return s.HALF_FLOAT;if(n===ih)return s.ALPHA;if(n===sh)return s.RGB;if(n===bn)return s.RGBA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===Vs)return s.DEPTH_STENCIL;if(n===cl)return s.RED;if(n===hl)return s.RED_INTEGER;if(n===oh)return s.RG;if(n===dl)return s.RG_INTEGER;if(n===ul)return s.RGBA_INTEGER;if(n===$o||n===Yo||n===jo||n===Ko)if(r===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===wa||n===Ma||n===ba)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ya)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ta||n===Ea)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Sa||n===Ta)return r===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ea)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Ua||n===Na||n===ka||n===Fa||n===Oa||n===za||n===Ba)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Aa)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return r===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===Ga||n===Va)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ha)return r===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===$a)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Wa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ag=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends ms{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Cg,p={},b=e.getContextAttributes();let _=null,v=null;const A=[],T=[],E=new ut;let I=null;const M=new cn;M.viewport=new ye;const y=new cn;y.viewport=new ye;const L=[M,y],k=new ju;let V=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=A[j];return ot===void 0&&(ot=new kr,A[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=A[j];return ot===void 0&&(ot=new kr,A[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=A[j];return ot===void 0&&(ot=new kr,A[j]=ot),ot.getHandSpace()};function D(j){const ot=T.indexOf(j.inputSource);if(ot===-1)return;const Et=A[ot];Et!==void 0&&(Et.update(j.inputSource,j.frame,l||r),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let j=0;j<A.length;j++){const ot=T[j];ot!==null&&(T[j]=null,A[j].disconnect(ot))}V=null,R=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(_),f=null,u=null,d=null,i=null,v=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,kt=null,Pt=null;b.depth&&(Pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Vs:Gs,kt=b.stencil?Hs:Ei);const ee={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(ee),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ai(u.textureWidth,u.textureHeight,{format:bn,type:Nn,depthTexture:new vh(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ai(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let ot=0;ot<j.removed.length;ot++){const Et=j.removed[ot],kt=T.indexOf(Et);kt>=0&&(T[kt]=null,A[kt].disconnect(Et))}for(let ot=0;ot<j.added.length;ot++){const Et=j.added[ot];let kt=T.indexOf(Et);if(kt===-1){for(let ee=0;ee<A.length;ee++)if(ee>=T.length){T.push(Et),kt=ee;break}else if(T[ee]===null){T[ee]=Et,kt=ee;break}if(kt===-1)break}const Pt=A[kt];Pt&&Pt.connect(Et)}}const G=new C,ct=new C;function vt(j,ot,Et){G.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(Et.matrixWorld);const kt=G.distanceTo(ct),Pt=ot.projectionMatrix.elements,ee=Et.projectionMatrix.elements,Se=Pt[14]/(Pt[10]-1),U=Pt[14]/(Pt[10]+1),it=(Pt[9]+1)/Pt[5],J=(Pt[9]-1)/Pt[5],Z=(Pt[8]-1)/Pt[0],K=(ee[8]+1)/ee[0],mt=Se*Z,rt=Se*K,gt=kt/(-Z+K),Yt=gt*-Z;if(ot.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Yt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Wt=Se+gt,P=U+gt,w=mt-Yt,H=rt+(kt-Yt),$=it*U/P*Wt,nt=J*U/P*Wt;j.projectionMatrix.makePerspective(w,H,$,nt,Wt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function St(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ot=j.near,Et=j.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),k.near=y.near=M.near=ot,k.far=y.far=M.far=Et,(V!==k.near||R!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,R=k.far),k.layers.mask=j.layers.mask|6,M.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;const kt=j.parent,Pt=k.cameras;St(k,kt);for(let ee=0;ee<Pt.length;ee++)St(Pt[ee],kt);Pt.length===2?vt(k,M,y):k.projectionMatrix.copy(M.projectionMatrix),qt(j,k,kt)};function qt(j,ot,Et){Et===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ja*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let se=null;function me(j,ot){if(h=ot.getViewerPose(l||r),g=ot,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let kt=!1;Et.length!==k.cameras.length&&(k.cameras.length=0,kt=!0);for(let U=0;U<Et.length;U++){const it=Et[U];let J=null;if(f!==null)J=f.getViewport(it);else{const K=d.getViewSubImage(u,it);J=K.viewport,U===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let Z=L[U];Z===void 0&&(Z=new cn,Z.layers.enable(U),Z.viewport=new ye,L[U]=Z),Z.matrix.fromArray(it.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(it.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(J.x,J.y,J.width,J.height),U===0&&(k.matrix.copy(Z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kt===!0&&k.cameras.push(Z)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const U=d.getDepthInformation(Et[0]);U&&U.isValid&&U.texture&&m.init(U,i.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<Et.length;U++){const it=Et[U].camera;if(it){let J=p[it];J||(J=new _h,p[it]=J);const Z=d.getCameraImage(it);J.sourceTexture=Z}}}}for(let Et=0;Et<A.length;Et++){const kt=T[Et],Pt=A[Et];kt!==null&&Pt!==void 0&&Pt.update(kt,ot,l||r)}se&&se(j,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const oe=new Ph;oe.setAnimationLoop(me),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}}const xi=new Ge,Lg=new ie;function Ig(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,xi.copy(v),xi.x*=-1,xi.y*=-1,xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(xi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){const v=_.program;n.uniformBlockBinding(b,v)}function l(b,_){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(b,A);const T=t.render.frame;o[b.id]!==T&&(u(b),o[b.id]=T)}function h(b){const _=d();b.__bindingPointIndex=_;const v=s.createBuffer(),A=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function d(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const _=i[b.id],v=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,E=v.length;T<E;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,y=I.length;M<y;M++){const L=I[M];if(f(L,T,M,A)===!0){const k=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let R=0;for(let D=0;D<V.length;D++){const z=V[D],q=x(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,k+R,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,R),R+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,_,v,A){const T=b.value,E=_+"_"+v;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{const I=A[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){const _=b.uniforms;let v=0;const A=16;for(let E=0,I=_.length;E<I;E++){const M=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,L=M.length;y<L;y++){const k=M[y],V=Array.isArray(k.value)?k.value:[k.value];for(let R=0,D=V.length;R<D;R++){const z=V[R],q=x(z),G=v%A,ct=G%q.boundary,vt=G+ct;v+=ct,vt!==0&&A-vt<q.storage&&(v+=A-vt),k.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=q.storage}}}const T=v%A;return T>0&&(v+=A-T),b.__size=v,b.__cache={},this}function x(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const v=r.indexOf(_.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete o[_.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);r=[],i={},o={}}return{bind:c,update:l,dispose:p}}class Ug{constructor(t={}){const{canvas:e=Pd(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ue;let T=0,E=0,I=null,M=-1,y=null;const L=new ye,k=new ye;let V=null;const R=new Vt(0);let D=0,z=e.width,q=e.height,G=1,ct=null,vt=null;const St=new ye(0,0,z,q),qt=new ye(0,0,z,q);let se=!1;const me=new gl;let oe=!1,j=!1;const ot=new ie,Et=new C,kt=new ye,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function Se(){return I===null?G:1}let U=n;function it(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){const F="webgl2";if(U=it(F,S),U===null)throw it(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let J,Z,K,mt,rt,gt,Yt,Wt,P,w,H,$,nt,Y,Ut,pt,Lt,It,at,Mt,Ht,Nt,yt,Kt;function N(){J=new W0(U),J.init(),Nt=new Eg(U,J),Z=new F0(U,J,t,Nt),K=new Sg(U,J),Z.reversedDepthBuffer&&u&&K.buffers.depth.setReversed(!0),mt=new $0(U),rt=new dg,gt=new Tg(U,J,K,rt,Z,Nt,mt),Yt=new z0(v),Wt=new V0(v),P=new Ju(U),yt=new N0(U,P),w=new X0(U,P,mt,yt),H=new j0(U,w,P,mt),at=new Y0(U,Z,gt),pt=new O0(rt),$=new hg(v,Yt,Wt,J,Z,yt,pt),nt=new Ig(v,rt),Y=new fg,Ut=new _g(J),It=new U0(v,Yt,Wt,K,H,f,c),Lt=new Mg(v,H,Z),Kt=new Dg(U,mt,Z,K),Mt=new k0(U,J,mt),Ht=new q0(U,J,mt),mt.programs=$.programs,v.capabilities=Z,v.extensions=J,v.properties=rt,v.renderLists=Y,v.shadowMap=Lt,v.state=K,v.info=mt}N();const dt=new Pg(v,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=J.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=J.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(z,q,!1))},this.getSize=function(S){return S.set(z,q)},this.setSize=function(S,F,W=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,q=F,e.width=Math.floor(S*G),e.height=Math.floor(F*G),W===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(z*G,q*G).floor()},this.setDrawingBufferSize=function(S,F,W){z=S,q=F,G=W,e.width=Math.floor(S*W),e.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(St)},this.setViewport=function(S,F,W,X){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,F,W,X),K.viewport(L.copy(St).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(qt)},this.setScissor=function(S,F,W,X){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,F,W,X),K.scissor(k.copy(qt).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){K.setScissorTest(se=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,W=!0){let X=0;if(S){let O=!1;if(I!==null){const ht=I.texture.format;O=ht===ul||ht===dl||ht===hl}if(O){const ht=I.texture.type,wt=ht===Nn||ht===Ei||ht===Bs||ht===Hs||ht===al||ht===ll,Rt=It.getClearColor(),Tt=It.getClearAlpha(),Bt=Rt.r,Gt=Rt.g,Ft=Rt.b;wt?(g[0]=Bt,g[1]=Gt,g[2]=Ft,g[3]=Tt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Bt,x[1]=Gt,x[2]=Ft,x[3]=Tt,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}F&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),It.dispose(),Y.dispose(),Ut.dispose(),rt.dispose(),Yt.dispose(),Wt.dispose(),H.dispose(),yt.dispose(),Kt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",En),dt.removeEventListener("sessionend",bl),hi.stop()};function xt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=mt.autoReset,F=Lt.enabled,W=Lt.autoUpdate,X=Lt.needsUpdate,O=Lt.type;N(),mt.autoReset=S,Lt.enabled=F,Lt.autoUpdate=W,Lt.needsUpdate=X,Lt.type=O}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const F=S.target;F.removeEventListener("dispose",Q),Dt(F)}function Dt(S){jt(S),rt.remove(S)}function jt(S){const F=rt.get(S).programs;F!==void 0&&(F.forEach(function(W){$.releaseProgram(W)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,X,O,ht){F===null&&(F=Pt);const wt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Oh(S,F,W,X,O);K.setMaterial(X,wt);let Tt=W.index,Bt=1;if(X.wireframe===!0){if(Tt=w.getWireframeAttribute(W),Tt===void 0)return;Bt=2}const Gt=W.drawRange,Ft=W.attributes.position;let ne=Gt.start*Bt,xe=(Gt.start+Gt.count)*Bt;ht!==null&&(ne=Math.max(ne,ht.start*Bt),xe=Math.min(xe,(ht.start+ht.count)*Bt)),Tt!==null?(ne=Math.max(ne,0),xe=Math.min(xe,Tt.count)):Ft!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Ft.count));const Le=xe-ne;if(Le<0||Le===1/0)return;yt.setup(O,X,Rt,W,Tt);let Ee,Me=Mt;if(Tt!==null&&(Ee=P.get(Tt),Me=Ht,Me.setIndex(Ee)),O.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*Se()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(O.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),K.setLineWidth(Ot*Se()),O.isLineSegments?Me.setMode(U.LINES):O.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else O.isPoints?Me.setMode(U.POINTS):O.isSprite&&Me.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,Re=O._multiDrawCounts,ae=O._multiDrawCount,on=Tt?P.get(Tt).bytesPerElement:1,Di=rt.get(X).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)Di.setValue(U,"_gl_DrawID",rn),Me.render(Ot[rn]/on,Re[rn])}else if(O.isInstancedMesh)Me.renderInstances(ne,Le,O.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Ot);Me.renderInstances(ne,Le,Re)}else Me.render(ne,Le)};function Te(S,F,W){S.transparent===!0&&S.side===we&&S.forceSinglePass===!1?(S.side=$e,S.needsUpdate=!0,io(S,F,W),S.side=li,S.needsUpdate=!0,io(S,F,W),S.side=we):io(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),p=Ut.get(W),p.init(F),_.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){const Rt=ht[wt];Te(Rt,W,O),X.add(Rt)}else Te(ht,W,O),X.add(ht)}),p=_.pop(),X},this.compileAsync=function(S,F,W=null){const X=this.compile(S,F,W);return new Promise(O=>{function ht(){if(X.forEach(function(wt){rt.get(wt).currentProgram.isReady()&&X.delete(wt)}),X.size===0){O(S);return}setTimeout(ht,10)}J.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ue=null;function On(S){ue&&ue(S)}function En(){hi.stop()}function bl(){hi.start()}const hi=new Ph;hi.setAnimationLoop(On),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(S){ue=S,dt.setAnimationLoop(S),S===null?hi.stop():hi.start()},dt.addEventListener("sessionstart",En),dt.addEventListener("sessionend",bl),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,I),p=Ut.get(S,_.length),p.init(F),_.push(p),ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),me.setFromProjectionMatrix(ot,Un,F.reversedDepth),j=this.localClippingEnabled,oe=pt.init(this.clippingPlanes,j),m=Y.get(S,b.length),m.init(),b.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&dr(ht,F,-1/0,v.sortObjects)}dr(S,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,vt),ee=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ee&&It.addToRenderList(m,S),this.info.render.frame++,oe===!0&&pt.beginShadows();const W=p.state.shadowsArray;Lt.render(W,S,F),oe===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(O.length>0)for(let wt=0,Rt=ht.length;wt<Rt;wt++){const Tt=ht[wt];Tl(X,O,S,Tt)}ee&&It.render(S);for(let wt=0,Rt=ht.length;wt<Rt;wt++){const Tt=ht[wt];Sl(m,S,Tt,Tt.viewport)}}else O.length>0&&Tl(X,O,S,F),ee&&It.render(S),Sl(m,S,F);I!==null&&E===0&&(gt.updateMultisampleRenderTarget(I),gt.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,F),yt.resetDefaultState(),M=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],oe===!0&&pt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function dr(S,F,W,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||me.intersectsSprite(S)){X&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ot);const wt=H.update(S),Rt=S.material;Rt.visible&&m.push(S,wt,Rt,W,kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||me.intersectsObject(S))){const wt=H.update(S),Rt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),kt.copy(wt.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(ot)),Array.isArray(Rt)){const Tt=wt.groups;for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){const Ft=Tt[Bt],ne=Rt[Ft.materialIndex];ne&&ne.visible&&m.push(S,wt,ne,W,kt.z,Ft)}}else Rt.visible&&m.push(S,wt,Rt,W,kt.z,null)}}const ht=S.children;for(let wt=0,Rt=ht.length;wt<Rt;wt++)dr(ht[wt],F,W,X)}function Sl(S,F,W,X){const O=S.opaque,ht=S.transmissive,wt=S.transparent;p.setupLightsView(W),oe===!0&&pt.setGlobalState(v.clippingPlanes,W),X&&K.viewport(L.copy(X)),O.length>0&&no(O,F,W),ht.length>0&&no(ht,F,W),wt.length>0&&no(wt,F,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Tl(S,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ai(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Zs:Nn,minFilter:Si,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],wt=X.viewport||L;ht.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const Rt=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Bt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(R),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),ee&&It.render(W);const Gt=v.toneMapping;v.toneMapping=ai;const Ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),oe===!0&&pt.setGlobalState(v.clippingPlanes,X),no(S,W,X),gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht),J.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let xe=0,Le=F.length;xe<Le;xe++){const Ee=F[xe],Me=Ee.object,Ot=Ee.geometry,Re=Ee.material,ae=Ee.group;if(Re.side===we&&Me.layers.test(X.layers)){const on=Re.side;Re.side=$e,Re.needsUpdate=!0,El(Me,W,X,Ot,Re,ae),Re.side=on,Re.needsUpdate=!0,ne=!0}}ne===!0&&(gt.updateMultisampleRenderTarget(ht),gt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Rt,Tt,Bt),v.setClearColor(R,D),Ft!==void 0&&(X.viewport=Ft),v.toneMapping=Gt}function no(S,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=S.length;O<ht;O++){const wt=S[O],Rt=wt.object,Tt=wt.geometry,Bt=wt.group;let Gt=wt.material;Gt.allowOverride===!0&&X!==null&&(Gt=X),Rt.layers.test(W.layers)&&El(Rt,F,W,Tt,Gt,Bt)}}function El(S,F,W,X,O,ht){S.onBeforeRender(v,F,W,X,O,ht),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(v,F,W,X,S,ht),O.transparent===!0&&O.side===we&&O.forceSinglePass===!1?(O.side=$e,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,S,ht),O.side=li,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,S,ht),O.side=we):v.renderBufferDirect(W,F,X,O,S,ht),S.onAfterRender(v,F,W,X,O,ht)}function io(S,F,W){F.isScene!==!0&&(F=Pt);const X=rt.get(S),O=p.state.lights,ht=p.state.shadowsArray,wt=O.state.version,Rt=$.getParameters(S,O.state,ht,F,W),Tt=$.getProgramCacheKey(Rt);let Bt=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?Wt:Yt).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",Q),Bt=new Map,X.programs=Bt);let Gt=Bt.get(Tt);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===wt)return Rl(S,Rt),Gt}else Rt.uniforms=$.getUniforms(S),S.onBeforeCompile(Rt,v),Gt=$.acquireProgram(Rt,Tt),Bt.set(Tt,Gt),X.uniforms=Rt.uniforms;const Ft=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=pt.uniform),Rl(S,Rt),X.needsLights=Bh(S),X.lightsStateVersion=wt,X.needsLights&&(Ft.ambientLightColor.value=O.state.ambient,Ft.lightProbe.value=O.state.probe,Ft.directionalLights.value=O.state.directional,Ft.directionalLightShadows.value=O.state.directionalShadow,Ft.spotLights.value=O.state.spot,Ft.spotLightShadows.value=O.state.spotShadow,Ft.rectAreaLights.value=O.state.rectArea,Ft.ltc_1.value=O.state.rectAreaLTC1,Ft.ltc_2.value=O.state.rectAreaLTC2,Ft.pointLights.value=O.state.point,Ft.pointLightShadows.value=O.state.pointShadow,Ft.hemisphereLights.value=O.state.hemi,Ft.directionalShadowMap.value=O.state.directionalShadowMap,Ft.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ft.spotShadowMap.value=O.state.spotShadowMap,Ft.spotLightMatrix.value=O.state.spotLightMatrix,Ft.spotLightMap.value=O.state.spotLightMap,Ft.pointShadowMap.value=O.state.pointShadowMap,Ft.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function Al(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Zo.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Rl(S,F){const W=rt.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Oh(S,F,W,X,O){F.isScene!==!0&&(F=Pt),gt.resetTextureUnits();const ht=F.fog,wt=X.isMeshStandardMaterial?F.environment:null,Rt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hs,Tt=(X.isMeshStandardMaterial?Wt:Yt).get(X.envMap||wt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color;let Le=ai;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Le=v.toneMapping);const Ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=Ee!==void 0?Ee.length:0,Ot=rt.get(X),Re=p.state.lights;if(oe===!0&&(j===!0||S!==y)){const je=S===y&&X.id===M;pt.setState(X,S,je)}let ae=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Re.state.version||Ot.outputColorSpace!==Rt||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Tt||X.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==pt.numPlanes||Ot.numIntersection!==pt.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Gt||Ot.morphTargets!==Ft||Ot.morphNormals!==ne||Ot.morphColors!==xe||Ot.toneMapping!==Le||Ot.morphTargetsCount!==Me)&&(ae=!0):(ae=!0,Ot.__version=X.version);let on=Ot.currentProgram;ae===!0&&(on=io(X,F,O));let Di=!1,rn=!1,ys=!1;const Ce=on.getUniforms(),un=Ot.uniforms;if(K.useProgram(on.program)&&(Di=!0,rn=!0,ys=!0),X.id!==M&&(M=X.id,rn=!0),Di||y!==S){K.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ce.setValue(U,"projectionMatrix",S.projectionMatrix),Ce.setValue(U,"viewMatrix",S.matrixWorldInverse);const Je=Ce.map.cameraPosition;Je!==void 0&&Je.setValue(U,Et.setFromMatrixPosition(S.matrixWorld)),Z.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,rn=!0,ys=!0)}if(O.isSkinnedMesh){Ce.setOptional(U,O,"bindMatrix"),Ce.setOptional(U,O,"bindMatrixInverse");const je=O.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ce.setValue(U,"boneTexture",je.boneTexture,gt))}O.isBatchedMesh&&(Ce.setOptional(U,O,"batchingTexture"),Ce.setValue(U,"batchingTexture",O._matricesTexture,gt),Ce.setOptional(U,O,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",O._indirectTexture,gt),Ce.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",O._colorsTexture,gt));const fn=W.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&at.update(O,W,on),(rn||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Ce.setValue(U,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=Tt,un.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),rn&&(Ce.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&zh(un,ys),ht&&X.fog===!0&&nt.refreshFogUniforms(un,ht),nt.refreshMaterialUniforms(un,X,G,q,p.state.transmissionRenderTarget[S.id]),Zo.upload(U,Al(Ot),un,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zo.upload(U,Al(Ot),un,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ce.setValue(U,"center",O.center),Ce.setValue(U,"modelViewMatrix",O.modelViewMatrix),Ce.setValue(U,"normalMatrix",O.normalMatrix),Ce.setValue(U,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const je=X.uniformsGroups;for(let Je=0,ur=je.length;Je<ur;Je++){const di=je[Je];Kt.update(di,on),Kt.bind(di,on)}}return on}function zh(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Bh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,W){const X=rt.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),rt.get(S.texture).__webglTexture=F,rt.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const W=rt.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Hh=U.createFramebuffer();this.setRenderTarget=function(S,F=0,W=0){I=S,T=F,E=W;let X=!0,O=null,ht=!1,wt=!1;if(S){const Tt=rt.get(S);if(Tt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)gt.setupRenderTarget(S);else if(Tt.__hasExternalTextures)gt.rebindTextures(S,rt.get(S.texture).__webglTexture,rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ft=S.depthTexture;if(Tt.__boundDepthTexture!==Ft){if(Ft!==null&&rt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(S)}}const Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(wt=!0);const Gt=rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][W]:O=Gt[F],ht=!0):S.samples>0&&gt.useMultisampledRTT(S)===!1?O=rt.get(S).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[W]:O=Gt,L.copy(S.viewport),k.copy(S.scissor),V=S.scissorTest}else L.copy(St).multiplyScalar(G).floor(),k.copy(qt).multiplyScalar(G).floor(),V=se;if(W!==0&&(O=Hh),K.bindFramebuffer(U.FRAMEBUFFER,O)&&X&&K.drawBuffers(S,O),K.viewport(L),K.scissor(k),K.setScissorTest(V),ht){const Tt=rt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,W)}else if(wt){const Tt=F;for(let Bt=0;Bt<S.textures.length;Bt++){const Gt=rt.get(S.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,Gt.__webglTexture,W,Tt)}}else if(S!==null&&W!==0){const Tt=rt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(S,F,W,X,O,ht,wt,Rt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt]),Tt){K.bindFramebuffer(U.FRAMEBUFFER,Tt);try{const Bt=S.textures[Rt],Gt=Bt.format,Ft=Bt.type;if(!Z.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&W>=0&&W<=S.height-O&&(S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),U.readPixels(F,W,X,O,Nt.convert(Gt),Nt.convert(Ft),ht))}finally{const Bt=I!==null?rt.get(I).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,F,W,X,O,ht,wt,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt]),Tt)if(F>=0&&F<=S.width-X&&W>=0&&W<=S.height-O){K.bindFramebuffer(U.FRAMEBUFFER,Tt);const Bt=S.textures[Rt],Gt=Bt.format,Ft=Bt.type;if(!Z.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),U.readPixels(F,W,X,O,Nt.convert(Gt),Nt.convert(Ft),0);const xe=I!==null?rt.get(I).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,xe);const Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ld(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(ne),U.deleteSync(Le),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,W=0){const X=Math.pow(2,-W),O=Math.floor(S.image.width*X),ht=Math.floor(S.image.height*X),wt=F!==null?F.x:0,Rt=F!==null?F.y:0;gt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,wt,Rt,O,ht),K.unbindTexture()};const Gh=U.createFramebuffer(),Vh=U.createFramebuffer();this.copyTextureToTexture=function(S,F,W=null,X=null,O=0,ht=null){ht===null&&(O!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let wt,Rt,Tt,Bt,Gt,Ft,ne,xe,Le;const Ee=S.isCompressedTexture?S.mipmaps[ht]:S.image;if(W!==null)wt=W.max.x-W.min.x,Rt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Gt=W.min.y,Ft=W.isBox3?W.min.z:0;else{const fn=Math.pow(2,-O);wt=Math.floor(Ee.width*fn),Rt=Math.floor(Ee.height*fn),S.isDataArrayTexture?Tt=Ee.depth:S.isData3DTexture?Tt=Math.floor(Ee.depth*fn):Tt=1,Bt=0,Gt=0,Ft=0}X!==null?(ne=X.x,xe=X.y,Le=X.z):(ne=0,xe=0,Le=0);const Me=Nt.convert(F.format),Ot=Nt.convert(F.type);let Re;F.isData3DTexture?(gt.setTexture3D(F,0),Re=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(gt.setTexture2DArray(F,0),Re=U.TEXTURE_2D_ARRAY):(gt.setTexture2D(F,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const ae=U.getParameter(U.UNPACK_ROW_LENGTH),on=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Di=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),ys=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ft);const Ce=S.isDataArrayTexture||S.isData3DTexture,un=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const fn=rt.get(S),je=rt.get(F),Je=rt.get(fn.__renderTarget),ur=rt.get(je.__renderTarget);K.bindFramebuffer(U.READ_FRAMEBUFFER,Je.__webglFramebuffer),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let di=0;di<Tt;di++)Ce&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(S).__webglTexture,O,Ft+di),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,ht,Le+di)),U.blitFramebuffer(Bt,Gt,wt,Rt,ne,xe,wt,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||rt.has(S)){const fn=rt.get(S),je=rt.get(F);K.bindFramebuffer(U.READ_FRAMEBUFFER,Gh),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vh);for(let Je=0;Je<Tt;Je++)Ce?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,O,Ft+Je):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,O),un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,ht,Le+Je):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,ht),O!==0?U.blitFramebuffer(Bt,Gt,wt,Rt,ne,xe,wt,Rt,U.COLOR_BUFFER_BIT,U.NEAREST):un?U.copyTexSubImage3D(Re,ht,ne,xe,Le+Je,Bt,Gt,wt,Rt):U.copyTexSubImage2D(Re,ht,ne,xe,Bt,Gt,wt,Rt);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else un?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Re,ht,ne,xe,Le,wt,Rt,Tt,Me,Ot,Ee.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,ht,ne,xe,Le,wt,Rt,Tt,Me,Ee.data):U.texSubImage3D(Re,ht,ne,xe,Le,wt,Rt,Tt,Me,Ot,Ee):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,ne,xe,wt,Rt,Me,Ot,Ee.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,ne,xe,Ee.width,Ee.height,Me,Ee.data):U.texSubImage2D(U.TEXTURE_2D,ht,ne,xe,wt,Rt,Me,Ot,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,on),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Di),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ys),ht===0&&F.generateMipmaps&&U.generateMipmap(Re),K.unbindTexture()},this.initRenderTarget=function(S){rt.get(S).__webglFramebuffer===void 0&&gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?gt.setTextureCube(S,0):S.isData3DTexture?gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?gt.setTexture2DArray(S,0):gt.setTexture2D(S,0),K.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,K.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const $t=(s,t,e)=>Math.min(e,Math.max(t,s)),de=(s,t,e)=>s+(t-s)*e,Ng=s=>(s=$t(s,0,1),s*s*(3-2*s)),ze=(s,t,e,n)=>de(s,t,1-Math.exp(-e*n)),Ys=(s,t,e,n)=>{let i=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),s+i*(1-Math.exp(-e*n))},Ct=(s=0,t=1)=>s+Math.random()*(t-s),kg=(s,t,e,n)=>{const i=e-s,o=n-t;return i*i+o*o},Be=(s,t,e,n)=>Math.sqrt(kg(s,t,e,n)),zt=Math.PI*2;function Fn(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Kr(s){const t=Fn(s),e=()=>t();return e.range=(n,i)=>n+t()*(i-n),e.int=(n,i)=>Math.floor(n+t()*(i-n+1)),e.pick=n=>n[Math.floor(t()*n.length)],e.chance=n=>t()<n,e.sign=()=>t()<.5?-1:1,e}function No(s,t){let e=s*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967296}function Jo(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),c=No(e,n),l=No(e+1,n),h=No(e,n+1),d=No(e+1,n+1);return de(de(c,l,r),de(h,d,r),a)}function Fg(s,t,e=4){let n=0,i=.5,o=1;for(let r=0;r<e;r++)n+=i*Jo(s*o,t*o),o*=2.03,i*=.5;return n}function mn(s){return Math.round(s).toLocaleString("en-US")}const yl="abyssbound.save.v1";function Zr(){try{return JSON.parse(localStorage.getItem(yl)||"null")}catch{return null}}function Og(s){try{localStorage.setItem(yl,JSON.stringify(s))}catch{}}function zg(){try{localStorage.removeItem(yl)}catch{}}const pe=new Map;function Zn(s){const t=document.createElement("canvas");return t.width=t.height=s,t}function js(s,t,e,n=.16,i=6e3,o=!0){for(let r=0;r<i;r++){const a=e()*t,c=e()*t,l=e()*n;s.fillStyle=o?`rgba(255,240,215,${l})`:`rgba(0,0,0,${l})`,s.fillRect(a,c,1+e()*2,1+e()*2)}}function _s(s,{repeat:t=1,srgb:e=!0}={}){const n=new Li(s);return n.wrapS=n.wrapT=zs,n.repeat.set(t,t),e&&(n.colorSpace=Ue),n.anisotropy=8,n.needsUpdate=!0,n}function ko(s=1,t="#77746c"){const e=`stone-${s}-${t}`;if(pe.has(e))return pe.get(e);const n=512,i=Zn(n),o=i.getContext("2d"),r=Fn(7);o.fillStyle="#3a3833",o.fillRect(0,0,n,n);const a=9,c=n/a;for(let h=0;h<a;h++){const d=h%2*(c*1.1);for(let u=-c*2;u<n+c;u+=c*2.2){const f=.78+r()*.32,g=new Vt(t).multiplyScalar(f);o.fillStyle="#"+g.getHexString();const x=u+d+3+r()*3,m=h*c+3+r()*2,p=c*2.2-6-r()*4,b=c-5;if(o.beginPath(),o.roundRect(x,m,p,b,2+r()*2),o.fill(),o.fillStyle=`rgba(255,240,210,${.05+r()*.05})`,o.fillRect(x+3,m+2,p-6,2),r()<.35){o.strokeStyle="rgba(20,18,15,.45)",o.lineWidth=1,o.beginPath();let _=x+r()*p,v=m+r()*b;o.moveTo(_,v);for(let A=0;A<3;A++)_+=(r()-.5)*20,v+=r()*8,o.lineTo(_,v);o.stroke()}}}js(o,n,r,.13,5e3),js(o,n,r,.12,4e3,!1);const l=_s(i,{repeat:s});return pe.set(e,l),l}function Bg(s=1){const t=`cobble-${s}`;if(pe.has(t))return pe.get(t);const e=512,n=Zn(e),i=n.getContext("2d"),o=Fn(21);i.fillStyle="#2c2a25",i.fillRect(0,0,e,e);for(let a=0;a<900;a++){const c=o()*e,l=o()*e,h=5+o()*11,d=.7+o()*.5,u=new Vt("#6b685f").multiplyScalar(d);i.fillStyle="#"+u.getHexString(),i.beginPath(),i.ellipse(c,l,h,h*(.6+o()*.4),o()*Math.PI,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(255,240,215,${.04+o()*.05})`,i.beginPath(),i.ellipse(c-h*.2,l-h*.25,h*.5,h*.3,0,0,Math.PI*2),i.fill()}js(i,e,o,.12,5e3);const r=_s(n,{repeat:s});return pe.set(t,r),r}function Jr(s=1,t=!0,e="#5a4630"){const n=`wood-${s}-${t}-${e}`;if(pe.has(n))return pe.get(n);const i=512,o=Zn(i),r=o.getContext("2d"),a=Fn(33);r.fillStyle=e,r.fillRect(0,0,i,i);const c=6,l=i/c;for(let d=0;d<c;d++){const u=.8+a()*.35;r.fillStyle="#"+new Vt(e).multiplyScalar(u).getHexString(),t?r.fillRect(d*l+2,0,l-4,i):r.fillRect(0,d*l+2,i,l-4);for(let f=0;f<26;f++){if(r.strokeStyle=`rgba(20,12,6,${.08+a()*.16})`,r.lineWidth=.7+a(),r.beginPath(),t){const g=d*l+4+a()*(l-8);r.moveTo(g,0);for(let x=0;x<i;x+=26)r.lineTo(g+Math.sin(x*.02+f)*2+(a()-.5)*1.5,x)}else{const g=d*l+4+a()*(l-8);r.moveTo(0,g);for(let x=0;x<i;x+=26)r.lineTo(x,g+Math.sin(x*.02+f)*2+(a()-.5)*1.5)}r.stroke()}r.fillStyle="rgba(20,18,16,.8)",t&&(r.beginPath(),r.arc(d*l+l*.5,30,2.3,0,7),r.fill(),r.beginPath(),r.arc(d*l+l*.5,i-30,2.3,0,7),r.fill())}js(r,i,a,.09,3e3);const h=_s(o,{repeat:s});return pe.set(n,h),h}function Hg(s=1){const t=`slate-${s}`;if(pe.has(t))return pe.get(t);const e=512,n=Zn(e),i=n.getContext("2d"),o=Fn(55);i.fillStyle="#232529",i.fillRect(0,0,e,e);const r=12,a=e/r;for(let l=0;l<r;l++){const d=l%2*(e/12/2);for(let u=-1;u<13;u++){const f=u*(e/12)+d,g=.6+o()*.5;i.fillStyle="#"+new Vt("#4d5158").multiplyScalar(g).getHexString(),i.beginPath(),i.roundRect(f+1,l*a+1,e/12-2,a-1,3),i.fill(),i.fillStyle="rgba(255,255,255,.035)",i.fillRect(f+3,l*a+2,e/12-8,2)}}js(i,e,o,.1,3e3);const c=_s(n,{repeat:s});return pe.set(t,c),c}function Fo(s=1,t="forest"){const e=`ground-${s}-${t}`;if(pe.has(e))return pe.get(e);const n=512,i=Zn(n),o=i.getContext("2d"),r=o.createImageData(n,n);for(let l=0;l<n;l++)for(let h=0;h<n;h++){const d=Jo(h*.03,l*.03)*.5+Jo(h*.11,l*.11)*.3+Jo(h*.4,l*.4)*.2;let u,f,g;t==="forest"?(u=38+d*32,f=40+d*30,g=28+d*18):t==="mud"?(u=41+d*30,f=35+d*24,g=28+d*18):t==="ruin"?(u=45+d*32,f=43+d*30,g=40+d*26):(u=48+d*28,f=43+d*24,g=34+d*18);const x=(l*n+h)*4;r.data[x]=u,r.data[x+1]=f,r.data[x+2]=g,r.data[x+3]=255}o.putImageData(r,0,0);const a=Fn(77);for(let l=0;l<500;l++){const h=a()*n,d=a()*n,u=a()*3+.5;o.fillStyle=t==="ruin"?`rgba(90,85,90,${a()*.4})`:`rgba(${a()<.5?"60,70,45":"90,80,55"},${a()*.4})`,o.beginPath(),o.arc(h,d,u,0,7),o.fill()}o.strokeStyle="rgba(10,8,6,.35)";for(let l=0;l<20;l++){o.beginPath();let h=a()*n,d=a()*n;o.moveTo(h,d);for(let u=0;u<5;u++)h+=(a()-.5)*40,d+=(a()-.5)*40,o.lineTo(h,d);o.stroke()}const c=_s(i,{repeat:s});return pe.set(e,c),c}function zc(s=1,t="#8a8a90"){const e=`metal-${s}-${t}`;if(pe.has(e))return pe.get(e);const n=256,i=Zn(n),o=i.getContext("2d"),r=Fn(91);o.fillStyle=t,o.fillRect(0,0,n,n);for(let c=0;c<1400;c++){o.strokeStyle=`rgba(${r()<.5?"255,255,255":"0,0,0"},${r()*.06})`;const l=r()*n;o.beginPath(),o.moveTo(0,l),o.lineTo(n,l+(r()-.5)*6),o.stroke()}for(let c=0;c<60;c++){o.strokeStyle=`rgba(255,245,230,${r()*.12})`;const l=r()*n,h=r()*n;o.beginPath(),o.moveTo(l,h),o.lineTo(l+(r()-.5)*30,h+(r()-.5)*8),o.stroke()}const a=_s(i,{repeat:s});return pe.set(e,a),a}function Tn(s="rgba(255,220,160,1)",t=!1){const e=`radial-${s}-${t}`;if(pe.has(e))return pe.get(e);const n=128,i=Zn(n),o=i.getContext("2d"),r=o.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);r.addColorStop(0,s),r.addColorStop(t?.35:.18,s),r.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=r,o.fillRect(0,0,n,n);const a=new Li(i);return a.colorSpace=Ue,pe.set(e,a),a}function wl(s="160,160,175"){const t=`smoke-${s}`;if(pe.has(t))return pe.get(t);const e=128,n=Zn(e),i=n.getContext("2d"),o=Fn(12);for(let a=0;a<16;a++){const c=e*.5+(o()-.5)*e*.4,l=e*.5+(o()-.5)*e*.4,h=e*(.16+o()*.24),d=i.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,`rgba(${s},${.16+o()*.12})`),d.addColorStop(1,`rgba(${s},0)`),i.fillStyle=d,i.beginPath(),i.arc(c,l,h,0,7),i.fill()}const r=new Li(n);return r.colorSpace=Ue,pe.set(t,r),r}function Fs(s=0,t="#c9a6ff"){const e=`rune-${s}-${t}`;if(pe.has(e))return pe.get(e);const n=256,i=Zn(n),o=i.getContext("2d");o.clearRect(0,0,n,n),o.strokeStyle=t,o.lineWidth=3,o.lineCap="round",o.shadowColor=t,o.shadowBlur=12,o.translate(n/2,n/2);const r=Fn(100+s*13);o.beginPath(),o.arc(0,0,74,0,7),o.stroke(),o.beginPath(),o.arc(0,0,60,.3,2.4),o.stroke(),o.beginPath(),o.arc(0,0,60,3.6,5.7),o.stroke();for(let c=0;c<7;c++){const l=r()*Math.PI*2,h=10+r()*38,d=Math.cos(l)*h,u=Math.sin(l)*h;o.beginPath(),o.moveTo(d,u),o.lineTo(d+(r()-.5)*46,u+(r()-.5)*46),o.stroke()}o.beginPath();for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=Math.cos(l)*30,d=Math.sin(l)*30;c?o.lineTo(h,d):o.moveTo(h,d)}o.closePath(),o.stroke();const a=new Li(i);return a.colorSpace=Ue,pe.set(e,a),a}function Os(s="#5a1717",t="#c9a35c",e="✠"){const n=`banner-${s}-${e}`;if(pe.has(n))return pe.get(n);const i=128,o=256,r=document.createElement("canvas");r.width=i,r.height=o;const a=r.getContext("2d");a.fillStyle=s,a.fillRect(0,0,i,o);const c=a.createLinearGradient(0,0,i,0);c.addColorStop(0,"rgba(0,0,0,.5)"),c.addColorStop(.4,"rgba(255,255,255,.05)"),c.addColorStop(1,"rgba(0,0,0,.5)"),a.fillStyle=c,a.fillRect(0,0,i,o),a.strokeStyle=t,a.lineWidth=2,a.strokeRect(9,9,i-18,o-22),a.fillStyle=t,a.font="78px serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=t,a.shadowBlur=8,a.fillText(e,i/2,o*.42),a.font="12px serif",a.fillText("ABYSSBOUND",i/2,o*.68),a.globalCompositeOperation="destination-out";const l=Fn(3);a.beginPath(),a.moveTo(0,o);for(let d=0;d<=i;d+=8)a.lineTo(d,o-8-l()*22);a.lineTo(i,o),a.closePath(),a.fill();const h=new Li(r);return h.colorSpace=Ue,pe.set(n,h),h}function Gg(s,{color:t="#e8dcc0",size:e=36,glow:n=null}={}){const i=document.createElement("canvas"),o=i.getContext("2d"),r=`${e}px Cinzel, serif`;o.font=r;const a=Math.ceil(o.measureText(s).width)+40;i.width=a,i.height=e*2;const c=i.getContext("2d");c.font=r,c.textAlign="center",c.textBaseline="middle",n&&(c.shadowColor=n,c.shadowBlur=18),c.fillStyle=t,c.fillText(s,a/2,e);const l=new Li(i);return l.colorSpace=Ue,l}const Qr=new Map,rs=new Map;function Vg(s,t=1,e=t){const n=`${s}-${t}-${e}`;if(Qr.has(n))return Qr.get(n);let i;switch(s){case"stone":i=ko(1,"#7b786f");break;case"stoneDark":i=ko(1,"#5a5853");break;case"stoneWarm":i=ko(1,"#8a8173");break;case"cobble":i=Bg(1);break;case"wood":i=Jr(1,!0,"#5b4630");break;case"woodHoriz":i=Jr(1,!1,"#4a3826");break;case"woodDark":i=Jr(1,!0,"#392b1e");break;case"roof":i=Hg(1);break;case"groundForest":i=Fo(1,"forest");break;case"groundMud":i=Fo(1,"mud");break;case"groundRuin":i=Fo(1,"ruin");break;case"groundHub":i=Fo(1,"hub");break;case"metal":i=zc(1,"#85878c");break;case"metalDark":i=zc(1,"#4b4d52");break;case"banner":i=Os("#5a1717","#c9a35c","✠");break;case"bannerBlue":i=Os("#1d2b3a","#c9a35c","✦");break;case"rune":i=Fs(0);break;default:i=ko(1)}let o;return t===1&&e===1?o=i:(o=i.clone(),o.needsUpdate=!0,o.wrapS=o.wrapT=zs,o.repeat.set(t,e)),Qr.set(n,o),o}const Wg={stone:{map:["stone",2,2],color:12104874,roughness:.92,bump:.12},stoneDark:{map:["stoneDark",2,2],color:9078655,roughness:.95,bump:.14},stoneWarm:{map:["stoneWarm",2,2],color:11774360,roughness:.9,bump:.1},stoneBig:{map:["stone",5,3],color:11117978,roughness:.93,bump:.16},cobble:{map:["cobble",6,6],color:10262928,roughness:.94,bump:.18},cobbleSmall:{map:["cobble",2,2],color:11052186,roughness:.93,bump:.14},wood:{map:["wood",1,2],color:10521196,roughness:.9,bump:.08},woodBeam:{map:["woodDark",1,3],color:9072726,roughness:.92,bump:.06},woodDark:{map:["woodDark",1,2],color:6968381,roughness:.94,bump:.06},woodHoriz:{map:["woodHoriz",2,1],color:10125667,roughness:.9},roof:{map:["roof",4,2],color:8159368,roughness:.82,metalness:.15},metal:{map:["metal",1,1],color:12172224,metalness:.92,roughness:.34},metalDark:{map:["metalDark",1,1],color:5987683,metalness:.88,roughness:.48},iron:{color:3947840,metalness:.85,roughness:.55},steel:{color:11975102,metalness:.95,roughness:.26},steelDark:{color:7632766,metalness:.9,roughness:.36},gold:{color:13083486,metalness:.95,roughness:.28},brass:{color:10189375,metalness:.9,roughness:.4},leather:{color:4863269,roughness:.88},leatherDark:{color:2891800,roughness:.9},clothRed:{color:6036504,roughness:.95},clothBlue:{color:1845821,roughness:.95},clothCream:{color:11969922,roughness:.95},bone:{color:12892576,roughness:.75},boneDark:{color:8221534,roughness:.85},bark:{map:["woodDark",2,4],color:7297604,roughness:.98},barkDark:{color:3813930,roughness:.98},foliage:{color:2832938,roughness:.95},foliageDark:{color:1713180,roughness:.96},pine:{color:1911846,roughness:.95},crystal:{color:9400253,emissive:5975430,emissiveIntensity:1.5,roughness:.25,metalness:.3,transparent:!0,opacity:.9},crystalRed:{color:12610162,emissive:9379115,emissiveIntensity:1.7,roughness:.3,metalness:.2},obsidian:{color:1775392,roughness:.35,metalness:.4},water:{color:1451050,roughness:.12,metalness:.65,transparent:!0,opacity:.88},groundHub:{map:["groundHub",16,16],color:10722186,roughness:1},groundForest:{map:["groundForest",18,18],color:9409924,roughness:1},groundMud:{map:["groundMud",18,18],color:9866362,roughness:1},groundRuin:{map:["groundRuin",18,18],color:10131087,roughness:1},banner:{map:["banner",1,1],color:16777215,roughness:.9,side:we},bannerBlue:{map:["bannerBlue",1,1],color:16777215,roughness:.9,side:we},rune:{map:["rune",1,1],color:13215487,emissive:13215487,emissiveIntensity:2,transparent:!0,blending:fe,depthWrite:!1,side:we}};function B(s,t={}){const e=s+JSON.stringify(t);if(rs.has(e))return rs.get(e);const n=Wg[s];if(!n)throw new Error("Unknown material "+s);const i=new he({color:n.color,roughness:n.roughness??.9,metalness:n.metalness??0});if(n.map){const[o,r,a]=n.map;i.map=Vg(o,r,a)}return n.emissive!==void 0&&(i.emissive=new Vt(n.emissive)),n.emissiveIntensity!==void 0&&(i.emissiveIntensity=n.emissiveIntensity),n.transparent&&(i.transparent=!0),n.opacity!==void 0&&(i.opacity=n.opacity),n.side!==void 0&&(i.side=n.side),n.blending!==void 0&&(i.blending=n.blending),n.depthWrite!==void 0&&(i.depthWrite=n.depthWrite),i.envMapIntensity=.6,Object.assign(i,t),rs.set(e,i),i}function qe(s,t=2,{transparent:e=!1,opacity:n=1,blending:i}={}){const o=`em-${s}-${t}-${n}-${i}`;if(rs.has(o))return rs.get(o);const r=new he({color:1118481,emissive:s,emissiveIntensity:t,roughness:.4,metalness:0,transparent:e,opacity:n});return i&&(r.blending=i),rs.set(o,r),r}function tt(s,t,e,n,i=0,o=0,r=0){const a=new st(new bt(s,t,e),n);return a.position.set(i,o,r),a.castShadow=!0,a.receiveShadow=!0,a}function ce(s,t,e,n,i,o=0,r=0,a=0){const c=new st(new Xt(s,t,e,n),i);return c.position.set(o,r,a),c.castShadow=!0,c.receiveShadow=!0,c}function Ks(s,t,e=0,n=0,i=0,o=12){const r=new st(new Ie(s,o,Math.max(6,o*.6)),t);return r.position.set(e,n,i),r.castShadow=!0,r.receiveShadow=!0,r}function Nh(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,c=new He;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in o){const d=Bc(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][u]);const g=Bc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bc(s){let t,e,n,i=-1,o=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new nn(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);a.setComponent(u+d,g,x)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const to=[],Ml=[],eo=[];function Xg(s,t,e){for(const n of to){const i=Math.sin(t*n.speed+n.phase)*.5+Math.sin(t*n.speed*2.7+n.phase*1.7)*.3+Math.sin(t*n.speed*7.3+n.phase)*.2;n.light.intensity=n.base*(.82+i*.18),n.flame&&n.flame.scale.setScalar(n.scale*(.9+i*.12)),n.flame2&&n.flame2.scale.setScalar(n.scale2*(.9+i*.16))}for(const n of Ml){n.points.rotation.y=t*n.spin;const i=n.points.geometry.attributes.position;n.base||(n.base=i.array.slice());for(let o=0;o<i.count;o++){const r=o*3;i.array[r+1]=n.base[r+1]+Math.sin(t*n.speed+o*1.3)*.7,i.array[r]=n.base[r]+Math.sin(t*n.speed*.7+o)*.5}i.needsUpdate=!0}for(const n of eo)n.obj.position.x=n.x+Math.sin(t*n.speed+n.phase)*n.amp,n.obj.position.z=n.z+Math.cos(t*n.speed*.7+n.phase)*n.amp*.6}function Qe(s,t,e,n,{intensity:i=22,distance:o=15,color:r=16751178,scale:a=1,light:c=!0,bracket:l=!0}={}){const h=new et;if(h.position.set(t,e,n),l){const p=tt(.08,.08,.7,B("iron"),0,0,.32);p.rotation.x=-.35,h.add(p);const b=tt(.18,.3,.06,B("iron"),0,-.12,0);h.add(b)}const d=ce(.045,.06,.8,6,B("woodDark"),0,-.18,.6);d.rotation.x=.18,h.add(d);const u=ce(.16,.08,.16,8,B("iron"),0,.2,.72);h.add(u);const f=new sn({map:Tn("rgba(255,170,70,1)"),color:16756821,transparent:!0,blending:fe,depthWrite:!1}),g=new dn(f);g.position.set(0,.38,.72),g.scale.setScalar(.8*a),h.add(g);const x=new dn(new sn({map:Tn("rgba(255,240,190,1)"),color:16773312,transparent:!0,blending:fe,depthWrite:!1}));x.position.set(0,.34,.74),x.scale.setScalar(.34*a),h.add(x);let m=null;return c&&(m=new Xe(r,i,o,2),m.position.set(0,.4,.7),h.add(m),to.push({light:m,base:i,flame:g,flame2:x,scale:.8*a,scale2:.34*a,speed:Ct(4,7),phase:Ct(0,zt)})),s.add(h),h}function vi(s,t,e,n,i={}){const o=new et;o.position.set(t,e,n),o.add(ce(.5,.62,.24,10,B("iron"),0,.2,0)),o.add(ce(.12,.2,.7,6,B("iron"),0,-.15,0)),o.add(ce(.3,.5,.16,8,B("iron"),0,-.48,0));const r=new st(new Pn(.4,12),qe(16734750,2.2));r.rotation.x=-Math.PI/2,r.position.y=.33,o.add(r);const a=new dn(new sn({map:Tn("rgba(255,150,60,1)"),color:16752714,transparent:!0,blending:fe,depthWrite:!1}));a.position.y=.75,a.scale.set(1.6,2.2,1),o.add(a);const c=new dn(new sn({map:Tn("rgba(255,240,190,1)"),color:16773312,transparent:!0,blending:fe,depthWrite:!1}));c.position.y=.65,c.scale.setScalar(.7),o.add(c);const l=i.light===!1?null:new Xe(16747066,i.intensity||32,i.distance||18,2);return l&&(l.position.y=1,o.add(l)),l&&to.push({light:l,base:i.intensity||32,flame:a,flame2:c,scale:1.6,scale2:.7,speed:Ct(5,8),phase:Ct(0,zt)}),s.add(o),o}function ta(s,t,e,n,{w:i=1.2,h:o=3.2,rotation:r=0,blue:a=!1}={}){const c=new et;c.position.set(t,e,n),c.rotation.y=r;const l=ce(.04,.04,i+.4,5,B("iron"),0,0,0);l.rotation.z=Math.PI/2,c.add(l);const h=new st(new Ae(i,o,4,8),B(a?"bannerBlue":"banner"));return h.position.y=-o/2-.05,h.castShadow=!0,c.add(h),c.userData.cloth=h,eo.push({obj:c,x:t,z:n,speed:.4,phase:Ct(0,zt),amp:.01}),s.add(c),c}function Oo(s,{count:t=220,area:e=40,height:n=14,color:i=12568280,size:o=.09,speed:r=.5,spin:a=.02,y:c=4}={}){const l=new He,h=new Float32Array(t*3);for(let f=0;f<t;f++)h[f*3]=(Math.random()-.5)*e,h[f*3+1]=Math.random()*n+c,h[f*3+2]=(Math.random()-.5)*e;l.setAttribute("position",new nn(h,3));const d=new xh({size:o,map:Tn("rgba(255,255,255,0.9)"),color:i,transparent:!0,opacity:.55,depthWrite:!1,blending:fe,sizeAttenuation:!0}),u=new cu(l,d);return s.add(u),Ml.push({points:u,speed:r,spin:a}),u}function Hc(s,t,e=12,n=70,i=10135469){const o=new et,r=wl("180,190,200");for(let a=0;a<e;a++){const c=new dn(new sn({map:r,color:i,transparent:!0,opacity:.12+t()*.12,depthWrite:!1}));c.position.set((t()-.5)*n,.7+t()*2.5,(t()-.5)*n),c.scale.set(12+t()*18,5+t()*7,1),o.add(c),eo.push({obj:c,x:c.position.x,z:c.position.z,speed:.05+t()*.05,phase:t()*zt,amp:2+t()*2})}return s.add(o),o}function zo(s,t,e,n,i=1,o=!0){const r=new et;r.position.set(s,t,e);const a=3+Math.floor(n()*5);for(let c=0;c<a;c++){const l=(.5+n()*1.8)*i,h=new st(new re((.08+n()*.22)*i,l,5),B(n()>.5?"crystal":"crystalRed"));h.position.set((n()-.5)*1.4*i,l/2-.1,(n()-.5)*1.4*i),h.rotation.set((n()-.5)*.5,n()*zt,(n()-.5)*.5),h.castShadow=!0,r.add(h)}if(o){const c=new Xe(10120191,4*i,7*i,2);c.position.y=.8,r.add(c)}return r}function il(s=3,t=13215487,e=.8){const n=new et,i=new st(new Pn(s,48),new ge({color:t,transparent:!0,opacity:.06,blending:fe,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.03,n.add(i);for(let r=0;r<2;r++){const a=new st(new ci(s*(.7+r*.28),s*(.72+r*.28),64),new ge({color:t,transparent:!0,opacity:e*(.7-r*.3),blending:fe,depthWrite:!1,side:we}));a.rotation.x=-Math.PI/2,a.position.y=.04+r*.005,n.add(a)}const o=new st(new Ae(s*1.4,s*1.4),new ge({map:B("rune").map,color:t,transparent:!0,opacity:e*.55,blending:fe,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.05,n.add(o),n.userData.runePlane=o,n}function qg(s,t,e,n,i=7830146,o=8,r=1){const a=wl("140,140,150"),c=[];for(let l=0;l<6;l++){const h=new dn(new sn({map:a,color:i,transparent:!0,opacity:.18,depthWrite:!1}));h.position.set(t+Ct(-1,1),e+l*o/6,n+Ct(-1,1)),h.scale.setScalar((1.4+l*.8)*r),s.add(h),c.push(h),eo.push({obj:h,x:h.position.x,z:h.position.z,speed:.15+l*.02,phase:Ct(0,zt),amp:.8})}return c}function $g(s,t=6){const e=[],n=new Xt(.12,.42,t,7,3);n.translate(0,t/2,0),e.push(n);const i=4+Math.floor(s()*4);for(let o=0;o<i;o++){const r=t*(.25+s()*.35),a=new Xt(.03,.13,r,5);a.translate(0,r/2,0);const c=new ie,l=new Ge((s()<.5?.4:-.4)+s()*.3,s()*zt,.7+s()*.7,"YXZ");if(c.makeRotationFromEuler(l),c.setPosition((s()-.5)*.3,t*(.45+s()*.45),(s()-.5)*.3),a.applyMatrix4(c),e.push(a),s()<.6){const h=new Xt(.015,.05,r*.6,4);h.translate(0,r*.3,0);const d=new ie;d.makeRotationFromEuler(new Ge(l.x+(s()-.5),l.y+(s()-.5),l.z+.5,"YXZ")),d.setPosition(Math.sin(l.y)*r*.5,t*(.6+s()*.3),Math.cos(l.y)*r*.5),h.applyMatrix4(d),e.push(h)}}return Nh(e)}function ea(s,t=9){const e=new Xt(.14,.34,t*.9,6);e.translate(0,t*.45,0);const n=[],i=4+Math.floor(s()*2);for(let o=0;o<i;o++){const r=t*(.2+o*.16),a=t*(.28-o*.045),c=new re(Math.max(.35,a),t*.28,8,1);c.translate(0,r,0),n.push(c)}return{trunk:e,foliage:Nh(n)}}function Gc(s){const t=new jn(1,0),e=t.attributes.position;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)*(.7+s()*.6),e.getY(n)*(.5+s()*.5),e.getZ(n)*(.7+s()*.6));return t.computeVertexNormals(),t}function Yg(s,t,e,n,i=0,o=Math.random){const r=new et;r.position.set(t,e,n),r.rotation.y=i;const a=tt(.5,.8+o()*.3,.16,s,0,.4,0);a.rotation.z=(o()-.5)*.2,r.add(a);const c=tt(.36,.07,.18,s,0,.72,0);return r.add(c),r.rotation.z=(o()-.5)*.06,r}function Vc(s,t,e){const n=new et;for(let i=-s/2;i<=s/2;i+=1.1){const o=tt(.09,1.1+e()*.2,.09,t,i,.5,0);o.rotation.z=(e()-.5)*.18,n.add(o)}for(let i=0;i<2;i++){const o=tt(s,.08,.06,t,0,.35+i*.45,0);o.rotation.z=(e()-.5)*.03,n.add(o)}return n}function Bo(s,t,e,n){const i=new et;i.position.set(t,e,n);const o=ce(.28,.32,.8,10,s,0,.4,0);i.add(o);for(const r of[.16,.64])i.add(ce(.33,.33,.06,10,B("iron"),0,r,0));return i}function na(s,t,e,n,i,o=0){const r=new et;r.position.set(e,n,i),r.rotation.y=o,r.add(tt(t,t,t,s,0,t/2,0));const a=B("woodBeam");return r.add(tt(t+.03,.06,.06,a,0,t*.9,t/2)),r.add(tt(t+.03,.06,.06,a,0,t*.9,-t/2)),r.add(tt(.06,.06,t+.03,a,t/2,t*.9,0)),r}function Ls(s,t,e,n,i){const o=new et,r=5+Math.floor(i()*5);for(let a=0;a<r;a++){const c=t*(.2+i()*.25),l=e*(.1+i()*.2),h=tt(c,l,n*(.7+i()*.5),s,(i()-.5)*t,l/2+i()*e*.6,(i()-.5)*n*.4);h.rotation.y=(i()-.5)*.12,o.add(h)}return o}function Ho(s,t=5,e=7,n=1.2){const i=new et,o=tt(1.1,e,n,s,-t/2,e/2,0),r=tt(1.1,e,n,s,t/2,e/2,0);i.add(o,r);const a=9;for(let c=0;c<a;c++){const l=Math.PI*(c/(a-1)),h=Math.cos(l)*(t/2),d=e+Math.sin(l)*(t*.42),u=tt(.75,.9,n,s,h,d,0);u.rotation.z=l-Math.PI/2,i.add(u)}return i}function ia(s,t=7){const e=new et;return e.add(tt(1.5,.4,1.5,s,0,.2,0)),e.add(ce(.45,.55,t,10,s,0,t/2+.3,0)),e.add(tt(1.3,.35,1.3,s,0,t+.45,0)),e}function jg(s=11898111,t=1){const e=new et,n=il(2.4*t,s,.9);e.add(n);const i=new st(new Xt(.18*t,.7*t,7*t,12,1,!0),new ge({color:s,transparent:!0,opacity:.25,blending:fe,depthWrite:!1,side:we}));i.position.y=3.5*t,e.add(i);const o=new st(new Ii(.5*t,1),qe(s,2.5,{transparent:!0,opacity:.8}));o.position.y=1.4*t,e.add(o);const r=new Xe(s,18,14,2);return r.position.y=2,e.add(r),e.userData.core=o,e.userData.rune=n,e.userData.beam=i,e}function Kg(s,t,e,n,i=5,o=16757866){const r=new et;r.position.set(t,e,n);for(let a=0;a<i;a++){const c=.16+Math.random()*.3,l=ce(.035,.04,c,5,B("bone"),(Math.random()-.5)*.7,c/2,(Math.random()-.5)*.7);r.add(l);const h=new dn(new sn({map:Tn("rgba(255,200,120,1)"),color:o,transparent:!0,blending:fe,depthWrite:!1}));h.position.set(l.position.x,c+.08,l.position.z),h.scale.setScalar(.12),r.add(h)}return s.add(r),r}function Zg(s=16757866){const t=new et;t.add(ce(.02,.02,.4,4,B("iron"),0,.55,0));const e=tt(.2,.28,.2,B("iron"),0,.3,0);t.add(e);const n=new st(new bt(.14,.2,.14),new ge({color:s,transparent:!0,opacity:.85}));t.add(n);const i=new Xe(s,5,7,2);return i.position.y=.3,t.add(i),to.push({light:i,base:5,speed:3,phase:Ct(0,zt)}),t}function Jg(s,t,e){const n=new et;n.position.set(s,t,e);const i=Ks(.12,B("obsidian"),0,0,0,6);i.scale.set(1,.8,1.7),n.add(i);const o=Ks(.08,B("obsidian"),0,.08,.18,6);n.add(o);const r=new st(new re(.03,.12,4),B("bone"));return r.rotation.x=Math.PI/2,r.position.set(0,.08,.3),n.add(r),n}function Qg(){to.length=0,Ml.length=0,eo.length=0}const Sn={longsword:{id:"longsword",name:"Vigil Longsword",glyph:"⚔",type:"Sword & Shield",style:"Balanced",damage:17,heavy:34,range:2.7,arc:1.55,speed:1,reach:1,specialName:"Oathbreaker",specialDesc:"A full turn of steel that carves everything nearby.",specialDamage:62,specialRadius:4.2,specialColor:16764794,stagger:22,desc:"The blade every knight of the Vigil is given at the wall. Worn smooth by generations of hands.",cost:0,shards:0},greatsword:{id:"greatsword",name:"Grave Warden",glyph:"🗡",type:"Two-Handed",style:"Heavy",damage:29,heavy:58,range:3.2,arc:2.1,speed:.72,reach:1.2,specialName:"Earthsunder",specialDesc:"Slam the blade down, sending a shockwave through the earth.",specialDamage:85,specialRadius:5.4,specialColor:16751194,stagger:46,desc:"A slab of blackened steel bearing the names of forty dead knights along its fuller.",cost:380,shards:3},spear:{id:"spear",name:"Silverpin",glyph:"‸",type:"Spear & Polearm",style:"Reach",damage:16,heavy:28,range:3.8,arc:.62,speed:1.28,reach:1.6,specialName:"Impale",specialDesc:"Lunge through the air and skewer whatever waits beyond the point.",specialDamage:74,specialRadius:1.3,specialColor:11067647,stagger:30,desc:"Forged from a bell-spire's lightning rod. Its point still hums before a storm.",cost:320,shards:2}},Wn={crowns:{name:"Crowns",glyph:"◉",color:"#e3c57b"},shard:{name:"Abyss Shard",glyph:"♦",color:"#b58cff"},hide:{name:"Beast Hide",glyph:"❧",color:"#c58a5b"},relic:{name:"Ancient Relic",glyph:"⚱",color:"#8fd1c3"},ember:{name:"Warden Ember",glyph:"✹",color:"#ff9b57"},soul:{name:"Pale Soul",glyph:"✧",color:"#d8f0ff"}},Ln=[{name:"Recruit Harness",defense:0,hp:0},{name:"Knight Harness",defense:.08,hp:18},{name:"Warden Plate",defense:.16,hp:38},{name:"Vigil Aegis",defense:.24,hp:62},{name:"Abyssal Bulwark",defense:.32,hp:90}],oi=["Weathered","Honed","Silvered","Runed","Abyssforged"],tx={crawler:{id:"crawler",name:"Abyss Crawler",short:"Crawler",hp:42,damage:9,speed:3.5,aggro:17,radius:.55,height:.9,range:1.7,attackWindup:.42,attackRecover:.75,attackCooldown:1.1,staggerHp:16,material:"shard",dropChance:.75,dropCount:[1,2],focusHit:7,category:"Abyss Crawler",lore:"Born from the first rot. They move in tides, and their chittering means the dark has noticed you."},beast:{id:"beast",name:"Corrupted Beast",short:"Beast",hp:150,damage:19,speed:2.7,aggro:25,radius:1.15,height:1.9,range:3.2,attackWindup:.72,attackRecover:1.1,attackCooldown:1.8,staggerHp:42,material:"hide",dropChance:1,dropCount:[1,2],focusHit:9,category:"Corrupted Beast",lore:"A stag or hound once. Now its ribs open like a cage and something violet burns where the heart was."},knight:{id:"knight",name:"Fallen Knight",short:"Fallen",hp:230,damage:25,speed:2.1,aggro:27,radius:.7,height:2.1,range:2.9,attackWindup:.64,attackRecover:1.2,attackCooldown:1.5,staggerHp:55,material:"relic",dropChance:1,dropCount:[1,1],focusHit:10,category:"Fallen Knight",lore:"Their oaths outlived them. The Abyss did not need to break these men; it only needed to remind them of the wall."},guardian:{id:"guardian",name:"Abyss Guardian",short:"Guardian",hp:330,damage:27,speed:1.5,aggro:32,radius:1.25,height:3,range:3.6,attackWindup:.95,attackRecover:1.5,attackCooldown:2.4,staggerHp:80,material:"relic",dropChance:1,dropCount:[2,3],focusHit:11,category:"Abyss Guardian",ranged:!0,lore:"Older than the Sept. It was a guardian before the corruption had a name, and it still remembers its duty — wrongly."},lord:{id:"lord",name:"Vharn, the Hollow Crown",short:"Vharn",hp:1200,damage:34,speed:1.9,aggro:40,radius:2,height:4.6,range:4.6,attackWindup:1,attackRecover:1.4,attackCooldown:2,staggerHp:150,material:"soul",dropChance:1,dropCount:[4,6],focusHit:14,category:"Abyss Lord",boss:!0,lore:"A king who refused the grave, then refused the Abyss, then refused refusal itself. The crown is hollow because he is."}},wn={ashenwood:{id:"ashenwood",name:"The Ashen Wood",kicker:"HUNTING GROUND I",level:1,contractName:"Ashes of the Faithful",contractBrief:"Crawlers have nested in the ruined chapel. Burn out the swarm before they reach the eastern road.",objectives:[{type:"kill",target:"crawler",count:8,label:"Purge Abyss Crawlers"}],rewards:{crowns:160,shard:6,hide:2},unlock:null,type:"forest",spawns:{crawler:12,beast:2},lore:"The first trees died in a single night. The chapel bell still rings when no one is there to pull it.",fog:"#252a2b",sky:{top:"#11141a",bottom:"#3c4144",moon:"#bfd4df"},recommended:"Recommended: Rank I armor"},hollowmere:{id:"hollowmere",name:"Hollowmere",kicker:"HUNTING GROUND II",level:2,contractName:"The Drowned Oath",contractBrief:"Fallen knights hold the flooded village. Put them down and recover the relics they guard.",objectives:[{type:"kill",target:"knight",count:3,label:"Put fallen knights to rest"},{type:"collect",target:"relic",count:3,label:"Recover ancient relics"}],rewards:{crowns:300,shard:8,relic:2,ember:1},unlock:"ashenwood",type:"village",spawns:{crawler:6,beast:4,knight:4},lore:"Hollowmere drowned when the river changed its mind. The villagers stayed, and the water made room for them.",fog:"#1d2427",sky:{top:"#0d1115",bottom:"#2c373a",moon:"#a9c3c9"},recommended:"Recommended: Forged +1 weapon"},sept:{id:"sept",name:"The Broken Sept",kicker:"HUNTING GROUND III",level:3,contractName:"What the Stones Remember",contractBrief:"Guardians wake among the ruins. Break them and learn what the ancients sealed beneath the altar.",objectives:[{type:"kill",target:"guardian",count:3,label:"Destroy the Abyss Guardians"},{type:"collect",target:"relic",count:4,label:"Gather the Sept's relics"}],rewards:{crowns:480,shard:12,relic:4,ember:1},unlock:"hollowmere",type:"ruins",spawns:{guardian:3,knight:3,beast:2},lore:"The Sept was built to keep something in, not out. Its doors face inward.",fog:"#26242b",sky:{top:"#120f17",bottom:"#3a3440",moon:"#d8c3e8"},recommended:"Recommended: Warden Plate"},throne:{id:"throne",name:"The Throne of Ash",kicker:"THE HOLLOW CROWN",level:4,contractName:"The Hollow Crown",contractBrief:"The source of the corruption waits in the dead king's court. End the vigil, or end with it.",objectives:[{type:"kill",target:"lord",count:1,label:"Defeat Vharn, the Hollow Crown"}],rewards:{crowns:1200,shard:20,relic:6,ember:3,soul:2},unlock:"sept",type:"throne",spawns:{lord:1,crawler:4},lore:"Under the throne there is no abyss. There is only a man who has been falling for a very long time.",fog:"#1c131a",sky:{top:"#0c070d",bottom:"#3b1f2a",moon:"#e2a4b2"},recommended:"Recommended: Vigil Aegis"}},Go=["ashenwood","hollowmere","sept","throne"],sr=[{id:"wall",title:"The Last Wall",icon:"▮",text:"Greystone Keep has stood for four hundred years. Its walls are not the tallest ever raised, but they are the last ones still held by living hands. Every stone was carried by someone who believed the world could be saved. The Vigil remembers their names in the gatehouse, one for each course of stone."},{id:"vigil",title:"The Order of the Vigil",icon:"✠",text:"Knights of the Vigil do not swear to a king. They swear to the wall. Their oath is short: I will go beyond. I will return, or I will be the reason another does. A knight's sword is forged in the keep's lowest furnace and quenched in snowmelt from the north tower."},{id:"abyss",title:"The Abyss",icon:"◈",text:"It is not a place. It is a patience. The Abyss spreads where memory thins — through abandoned roads, unburied dead, and names no one speaks anymore. It does not eat flesh. It eats the meaning of things, and what remains grows hungry to mean something again."},{id:"fallen",title:"The Fallen",icon:"☩",text:"A corrupted knight does not forget honor. It performs honor, endlessly, in an empty courtyard, for an audience of bones. The first sign is the sword held too perfectly still. The second is the eyes behind the visor, which glow like coals that have been waiting to be fed."},{id:"sept",title:"The Broken Sept",icon:"⌂",text:"The ruins predate every surviving record. The oldest stones are not carved — they are grown, like bone. Whatever the ancients sealed within, they built their guardians facing the door. The Abyss did not open it. I fear something inside was already listening."},{id:"vharn",title:"Vharn, the Hollow Crown",icon:"♛",text:"A king who would not die, a crown that would not tarnish, a court that would not stop bowing. Vharn sits at the center of the Abysslands because the corruption learned kingship from him. He is not the Abyss's master. He is its first and most devoted subject."},{id:"tithe",title:"The Tithe of Ash",icon:"✹",text:"When an Abyss creature dies, it leaves a shard of everything it used to be. Smiths grind these shards into steel. The blade remembers a little — a jaw, a hand, a cry. That is why Abyssforged weapons sometimes hum before a kill. They are greeting an old acquaintance."}],Is=new he({color:2169382,metalness:.35,roughness:.55}),ex=qe(8796088,2.2),Vo=new he({color:2366498,roughness:.92}),ts=new he({color:3548204,roughness:.92}),en=B("bone"),Mn=new he({color:2762542,metalness:.7,roughness:.5}),tn=new he({color:3814717,metalness:.85,roughness:.42}),fs=qe(13662975,3.2),or=qe(16734794,3.2),nx=new he({color:3806744,roughness:.98,side:we}),ix=new ge({map:Fs(1,"#c9a6ff"),color:13215487,transparent:!0,blending:fe,depthWrite:!1,side:we}),qn=new he({color:4801868,roughness:.85,metalness:.1});function ft(s,t,e,n=0,i=0,o=0){const r=new st(t,e);return r.position.set(n,i,o),r.castShadow=!0,r.receiveShadow=!0,s.add(r),r}function ps(s,t,e,n=0,i=.6){const o=new dn(new sn({map:Tn(`rgba(${t},1)`),color:16777215,transparent:!0,opacity:i,blending:fe,depthWrite:!1}));return o.position.y=n,o.scale.set(e,e,1),s.add(o),o}function sx(){const s=new et,t=new et;t.position.y=.48,s.add(t),ft(t,new Ie(.48,10,8),Is,0,.08,0).scale.set(1,.58,1.5);for(let c=0;c<4;c++){const l=ft(t,new bt(.5-c*.06,.12,.18),Is,0,.28-c*.03,-.4+c*.22);l.rotation.x=-.1}for(let c=0;c<7;c++){const l=ft(t,new re(.055,.3+Math.random()*.2,4),ex,(Math.random()-.5)*.3,.38,-.45+c*.14);l.rotation.z=(Math.random()-.5)*.4}const n=new et;n.position.set(0,.03,.62),t.add(n),ft(n,new Ie(.24,9,7),Is,0,0,0).scale.set(1,.8,1.2),ft(n,new bt(.08,.05,.02),fs,-.09,.05,.25),ft(n,new bt(.08,.05,.02),fs,.09,.05,.25);for(const c of[-1,1]){const l=ft(n,new re(.045,.34,4),en,c*.13,-.06,.24);l.rotation.x=Math.PI*.58,l.rotation.z=c*.35}const o=ft(n,new re(.1,.26,5),en,0,-.1,.24);o.rotation.x=Math.PI*.62;const r=[];for(const c of[-1,1])for(let l=0;l<3;l++){const h=new et;h.position.set(c*.32,.02,.32-l*.34),t.add(h),h.rotation.z=c*-.85,h.rotation.y=c*(.4+l*.2);const d=ft(h,new Xt(.035,.05,.46,5),Is,c*.23,0,0);d.rotation.z=Math.PI/2;const u=new et;u.position.set(c*.46,0,0),h.add(u),u.rotation.z=c*1.3,ft(u,new Xt(.02,.034,.55,5),Is,0,-.26,0),ft(u,new re(.03,.12,4),en,0,-.53,0),r.push({hip:h,knee:u,side:c,phase:l*1.7+(c>0?Math.PI:0)})}ps(s,"150,80,255",2.4,.6,.22);function a(c,l){const h=l.time,d=l.speed||0,u=$t(d/3.4,0,1.2);for(const f of r){const g=Math.sin(h*11+f.phase)*.35*(.3+u);f.hip.rotation.y=f.side*(.4+Math.abs(Math.sin(h*11+f.phase))*.4),f.hip.rotation.x=g,f.knee.rotation.z=f.side*(1.3+Math.max(0,Math.sin(h*11+f.phase))*.5)}t.position.y=.48+Math.sin(h*9)*.025*(.3+u),n.rotation.x=Math.sin(h*3.1)*.08+(l.mode==="windup"?-.5:0),l.mode==="windup"?(t.position.z=-.12*l.phase,t.rotation.x=-.18*l.phase):l.mode==="strike"?(t.position.z=.35*Math.sin(l.phase*Math.PI),t.rotation.x=.25*Math.sin(l.phase*Math.PI)):(t.position.z=0,t.rotation.x=de(t.rotation.x,0,c*8)),l.mode==="stagger"?(t.rotation.z=Math.sin(l.phase*20)*.2,t.position.x=(Math.random()-.5)*.08):(t.rotation.z=de(t.rotation.z,0,c*8),t.position.x=0),l.mode==="dead"&&(s.rotation.z=-Math.min(1,l.phase*1.4)*Math.PI*.5,s.position.y=-l.phase*.5,s.scale.setScalar(Math.max(.001,1-l.phase*.9)))}return{root:s,update:a,chestY:.7}}function ox(){const s=new et,t=new et;t.position.y=1.15,s.add(t),ft(t,new Ie(.85,12,10),Vo,0,0,0).scale.set(.9,.82,1.6),ft(t,new Ie(.6,10,8),ts,0,.32,-.55).scale.set(1.05,.7,.9);for(let x=0;x<9;x++){const m=.18+Math.random()*.32,p=ft(t,new re(.07,m,4),en,0,.55-Math.abs(x-4)*.03,-1+x*.26);p.rotation.x=-.12}const i=ft(t,new Ii(.24,1),qe(11619327,2.4),0,-.22,.85);ps(s,"150,70,255",2,1.15,.25);const o=new et;o.position.set(0,.32,1),t.add(o);const r=ft(o,new Xt(.3,.42,.75,7),ts,0,.08,.2);r.rotation.x=Math.PI*.36;const a=new et;a.position.set(0,.35,.55),o.add(a);const c=ft(a,new bt(.5,.4,.65),ts,0,0,.1);c.rotation.x=.1,ft(a,new bt(.28,.24,.48),Vo,0,-.08,.46),ft(a,new bt(.06,.04,.06),or,-.12,.09,.4),ft(a,new bt(.06,.04,.06),or,.12,.09,.4);for(let x=0;x<4;x++){const m=ft(a,new re(.025,.11,4),en,-.1+x*.068,-.16,.6);m.rotation.x=Math.PI}for(const x of[-1,1])ft(a,new re(.07,.75,5),en,x*.22,.24,-.02).rotation.set(-.9,0,x*.55),ft(a,new re(.045,.4,4),en,x*.1,.34,.12).rotation.set(-.5,0,x*.2);const l=ft(a,new bt(.26,.1,.42),Vo,0,-.2,.38);l.rotation.x=.12;const h=[];for(const x of[-1,1])for(const m of[1,-1]){const p=new et;p.position.set(x*.55,-.35,m*.7),t.add(p),ft(p,new Xt(.13,.1,.7,6),ts,0,-.32,0);const b=new et;b.position.y=-.66,p.add(b),ft(b,new Xt(.09,.06,.55,6),Vo,0,-.25,0),ft(b,new bt(.22,.14,.32),ts,0,-.5,.07);for(let _=0;_<3;_++){const v=ft(b,new re(.028,.16,4),en,-.07+_*.07,-.56,.22);v.rotation.x=Math.PI/2}h.push({hip:p,knee:b,front:m,side:x,phase:(m>0?0:Math.PI)+(x>0?Math.PI:0)})}const d=new et;d.position.set(0,.1,-1.15),t.add(d);let u=d;const f=[];for(let x=0;x<4;x++){const m=new et;m.position.z=x===0?0:-.32,u.add(m),ft(m,new Xt(.09-x*.015,.12-x*.015,.34,5),ts,0,0,-.16).rotation.x=Math.PI/2,f.push(m),u=m}function g(x,m){const p=m.time,b=m.speed||0,_=$t(b/2.7,0,1.1);for(const v of h){const A=Math.sin(p*6.5+v.phase)*.55*(.25+_);v.hip.rotation.x=A,v.knee.rotation.x=Math.max(0,-Math.sin(p*6.5+v.phase))*.6*(.4+_)}if(t.position.y=1.15+Math.abs(Math.sin(p*6.5))*.04*_,o.rotation.x=Math.sin(p*2.2)*.06-.05,a.rotation.y=Math.sin(p*1.3)*.12,f.forEach((v,A)=>{v.rotation.y=Math.sin(p*2+A*.8)*.18,v.rotation.x=Math.sin(p*1.4+A)*.1}),i.scale.setScalar(1+Math.sin(p*4)*.08),m.mode==="windup")t.rotation.x=-.22*m.phase,t.position.y=1.15+.15*m.phase,o.rotation.x=-.4*m.phase;else if(m.mode==="strike"){const v=Math.sin(m.phase*Math.PI);t.rotation.x=.3*v,t.position.z=.7*v,o.rotation.x=.45*v}else t.rotation.x=de(t.rotation.x,0,x*6),t.position.z=de(t.position.z,0,x*6);m.mode==="stagger"?t.rotation.z=Math.sin(m.phase*25)*.12:t.rotation.z=de(t.rotation.z,0,x*6),m.mode==="dead"&&(s.rotation.z=-Math.min(1,m.phase*1.3)*Math.PI*.45,s.position.y=-m.phase*.7,s.scale.setScalar(Math.max(.001,1-m.phase*.85)))}return{root:s,update:g,chestY:1.4}}function rx(){const s=new et,t=new et;s.add(t);const e=new et;e.position.y=1,t.add(e);const n=new et;n.position.y=.06,e.add(n),ft(n,new bt(.5,.52,.3),Mn,0,.36,0),ft(n,new bt(.4,.2,.26),tn,0,.1,0),ft(n,new bt(.5,.05,.32),qe(9059071,2.2),0,.28,.06),ft(n,new bt(.36,.06,.06),B("brass"),0,.52,.14);const i=new et;i.position.y=.72,n.add(i),ft(i,new Xt(.09,.1,.1,6),tn,0,0,0),ft(i,new Ie(.18,10,8),Mn,0,.14,0).scale.set(.95,1.1,1.05),ft(i,new bt(.28,.12,.1),tn,0,.12,.12),ft(i,new bt(.05,.035,.02),fs,-.07,.15,.18),ft(i,new bt(.05,.035,.02),fs,.07,.15,.18);for(const g of[-1,1]){const x=ft(i,new re(.045,.42,5),en,g*.14,.32,0);x.rotation.z=g*-.5,x.rotation.x=-.3}const r={};for(const g of[-1,1]){const x=new et;x.position.set(g*.34,.48,0),n.add(x),ft(x,new Ie(.16,8,6),Mn,g*.02,0,0),ft(x,new re(.08,.3,5),en,g*.1,.15,-.05).rotation.z=g*.5,ft(x,new Xt(.07,.055,.34,6),tn,0,-.18,0);const m=new et;m.position.y=-.34,x.add(m),ft(m,new Xt(.06,.05,.32,6),tn,0,-.16,0);const p=new et;p.position.y=-.34,m.add(p),ft(p,new bt(.1,.1,.1),Mn,0,0,0),r[g]={sh:x,el:m,hand:p}}const a={};for(const g of[-1,1]){const x=new et;x.position.set(g*.15,0,0),e.add(x),ft(x,new Xt(.08,.07,.44,6),tn,0,-.22,0);const m=new et;m.position.y=-.46,x.add(m),ft(m,new Xt(.065,.055,.4,6),tn,0,-.2,0),ft(m,new bt(.14,.1,.3),Mn,0,-.43,.06),a[g]={hip:x,knee:m}}const c=new Ae(.8,1.3,3,7);c.translate(0,-.65,0);const l=ft(n,c,nx,0,.5,-.2);l.castShadow=!0;const h=new et;ft(h,new Xt(.035,.045,1.7,6),B("woodDark"),0,.55,0);const d=new Qs;d.moveTo(0,0),d.lineTo(.42,.18),d.lineTo(.5,.55),d.lineTo(.1,.72),d.lineTo(0,.6),d.closePath();const u=new st(new xs(d,{depth:.06,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1}),tn);u.position.set(.02,1.2,-.03),h.add(u),u.castShadow=!0,ft(h,new re(.05,.3,4),en,0,1.38,0),h.position.y=.02,r[-1].hand.add(h),h.rotation.set(Math.PI*.85,0,.2),ps(s,"150,70,255",2.6,1.4,.15);function f(g,x){const m=x.time,p=x.speed||0,b=$t(p/2.1,0,1),_=Math.sin(m*5.5)*.5*(.25+b);a[-1].hip.rotation.x=_,a[1].hip.rotation.x=-_,a[-1].knee.rotation.x=Math.max(0,-_)*.8,a[1].knee.rotation.x=Math.max(0,_)*.8,r[-1].sh.rotation.x=-.1-_*.2,r[1].sh.rotation.x=_*.2,n.rotation.y=_*.1,n.position.y=.06+Math.abs(Math.sin(m*5.5))*.02,i.rotation.y=Math.sin(m*1.1)*.15;let v=0;if(x.mode==="windup"){const A=x.phase;n.rotation.x=-.15*A,n.rotation.y=.55*A,r[-1].sh.rotation.x=-2.3*A,r[-1].sh.rotation.z=.3*A,r[-1].el.rotation.x=-.5*A,h.rotation.set(Math.PI*.8,0,.2+.3*A)}else if(x.mode==="strike"){const A=x.phase;v=Math.sin(A*Math.PI),n.rotation.x=.3*v,n.rotation.y=-.5*v,r[-1].sh.rotation.x=-1.1+1.2*v,r[-1].sh.rotation.z=-.2+.4*v,h.rotation.set(Math.PI*.9,0,.2)}else n.rotation.x=de(n.rotation.x,0,g*6),n.rotation.y=de(n.rotation.y,0,g*6),r[-1].sh.rotation.z=de(r[-1].sh.rotation.z,0,g*6),r[-1].el.rotation.x=de(r[-1].el.rotation.x,-.2,g*6),h.rotation.x=de(h.rotation.x,Math.PI*.85,g*6);x.mode==="stagger"?(t.rotation.x=-.12*Math.sin(x.phase*14),n.rotation.y=Math.sin(x.phase*20)*.15):t.rotation.x=de(t.rotation.x,0,g*6),x.mode==="dead"&&(s.rotation.z=-Math.min(1,x.phase*1.3)*Math.PI*.5,s.position.y=-x.phase*.5,s.scale.setScalar(Math.max(.001,1-x.phase*.9)))}return{root:s,update:f,chestY:1.5}}function ax(){const s=new et,t=new et;s.add(t);const e=new et;e.position.y=1.9,t.add(e),ft(e,new Ii(.55,1),qn,0,0,0).scale.set(1,1.35,.85);const i=new st(new Ae(.9,.9),ix);i.position.set(0,.05,.56),e.add(i);const o=new et;o.position.y=.85,e.add(o),ft(o,new bt(.36,.35,.34),qn,0,0,0),ft(o,new bt(.09,.04,.03),fs,-.08,.04,.18),ft(o,new bt(.09,.04,.03),fs,.08,.04,.18);for(let d=0;d<3;d++){const u=ft(o,new re(.04,.28+d*.08,4),qn,0,.25,-.05+d*.1);u.rotation.x=-.2-d*.2}const r=[];for(const d of[-1,1]){const u=new et;u.position.set(d*.7,.35,0),e.add(u),ft(u,new jn(.26,0),qn,0,0,0),ft(u,new Xt(.16,.12,.9,5),qn,0,-.5,0),ft(u,new jn(.3,0),qn,0,-1,0).scale.set(1,.8,1),r.push({sh:u,side:d})}const a=[];for(let d=0;d<3;d++){const u=new st(new lr(1+d*.32,.028,4,40),new ge({color:13215487,transparent:!0,opacity:.5-d*.1,blending:fe,depthWrite:!1}));u.position.y=1.9+(d-1)*.4,u.rotation.x=Math.PI/2+(d-1)*.5,u.rotation.y=d*.6,s.add(u),a.push(u)}const c=[];for(let d=0;d<5;d++){const u=ft(s,new jn(.16+Math.random()*.12,0),qn,0,2,0);c.push({mesh:u,a:d/5*zt,r:1.35+Math.random()*.4,y:1.3+Math.random()*1.4,sp:.4+Math.random()*.4})}ps(s,"160,100,255",3.6,2,.2);const l=new Xe(10574591,8,11,2);l.position.y=2.1,s.add(l);for(const d of[-1,1]){const u=ft(s,new re(.3,1.2,5),qn,d*.4,.55,0);u.rotation.z=d*.2}function h(d,u){const f=u.time,g=Math.sin(f*1.6)*.12;if(t.position.y=g,a.forEach((x,m)=>{x.rotation.z=f*(.3+m*.15)*(u.mode==="cast"?4:1),x.rotation.x=Math.PI/2+(m-1)*.5+Math.sin(f*.7+m)*.1}),c.forEach(x=>{x.a+=d*x.sp*(u.mode==="cast"?3:1),x.mesh.position.set(Math.cos(x.a)*x.r,x.y+Math.sin(f*1.3+x.a)*.15+g,Math.sin(x.a)*x.r),x.mesh.rotation.y=f}),i.material.opacity=.5+Math.sin(f*2)*.2,e.rotation.y=Math.sin(f*.3)*.2,o.rotation.y=Math.sin(f*.5)*.3,u.mode==="windup")e.rotation.x=-.1*u.phase,e.position.y=1.9+.25*u.phase,r.forEach((x,m)=>{x.sh.rotation.x=-1.6*u.phase,x.sh.rotation.z=(m?-1:1)*.3*u.phase});else if(u.mode==="strike"){const x=Math.sin(u.phase*Math.PI);e.rotation.x=.2*x,e.position.y=1.9-.25*x,r.forEach(m=>{m.sh.rotation.x=-1.5+2.4*x})}else u.mode==="cast"?r.forEach((x,m)=>{x.sh.rotation.x=-1,x.sh.rotation.z=(m?-1:1)*.8}):(e.rotation.x=de(e.rotation.x,0,d*4),e.position.y=de(e.position.y,1.9,d*4),r.forEach(x=>{x.sh.rotation.x=de(x.sh.rotation.x,0,d*4),x.sh.rotation.z=de(x.sh.rotation.z,0,d*4)}));if(u.mode==="stagger"?(e.position.x=Math.sin(u.phase*30)*.12,e.rotation.z=Math.sin(u.phase*20)*.1):(e.position.x=de(e.position.x,0,d*4),e.rotation.z=de(e.rotation.z,0,d*4)),u.mode==="dead"){const x=u.phase;t.position.y=-x*2.4,t.rotation.z=x*.8,t.scale.setScalar(Math.max(.001,1-x*.8))}}return{root:s,update:h,chestY:2}}function lx(){const s=new et,t=new et;t.position.y=.2,s.add(t);const e=new et;e.position.y=2.1,t.add(e);const n=new et;n.position.y=.15,e.add(n),ft(n,new bt(1.5,1.1,.9),Mn,0,.6,0),ft(n,new bt(1.2,.5,.75),tn,0,.1,0);const i=ft(n,new Ii(.3,1),qe(16734842,2.6),0,.55,.5);for(let A=0;A<4;A++)ft(n,new bt(.9-A*.12,.07,.06),qe(11619327,1.8),0,.25+A*.18,.48);for(const A of[-1,1]){ft(n,new Ie(.5,9,7),Mn,A*.95,.95,0).scale.set(1.25,.8,1.1);for(let E=0;E<2;E++){const I=ft(n,new re(.12,.6+E*.2,5),en,A*(1.05+E*.2),1.15+E*.15,-.15);I.rotation.z=A*-.6,I.rotation.x=-.35}}const o=new et;o.position.y=1.5,n.add(o),ft(o,new Xt(.2,.26,.3,7),tn,0,.05,0),ft(o,new Ie(.36,10,8),Mn,0,.35,0).scale.set(1,1.05,.95),ft(o,new bt(.52,.16,.2),B("obsidian"),0,.33,.22),ft(o,new bt(.1,.05,.03),or,-.13,.36,.33),ft(o,new bt(.1,.05,.03),or,.13,.36,.33);const a=new et;a.position.y=.62,o.add(a);for(let A=0;A<7;A++){const T=A/7*Math.PI-Math.PI/2,E=ft(a,new re(.06,.7+A%2*.3,5),en,Math.sin(T)*.35,.18,Math.cos(T)*.25);E.rotation.x=-.35+A%2*.3,E.rotation.z=Math.sin(T)*.5}const c=ft(a,new lr(.32,.035,4,20),B("gold"),0,0,0);c.rotation.x=Math.PI/2+.2;const l={};for(const A of[-1,1]){const T=new et;T.position.set(A*1,.9,0),n.add(T),ft(T,new Xt(.2,.16,.95,6),tn,0,-.45,0);const E=new et;E.position.y=-.95,T.add(E),ft(E,new Xt(.17,.13,.85,6),Mn,0,-.4,0);const I=new et;I.position.y=-.85,E.add(I),ft(I,new bt(.3,.3,.3),Mn,0,0,0);for(let M=0;M<3;M++){const y=ft(I,new re(.04,.32,4),en,-.1+M*.1,-.18,.1);y.rotation.x=.5}l[A]={sh:T,el:E,hand:I}}const h={};for(const A of[-1,1]){const T=new et;T.position.set(A*.42,0,0),e.add(T),ft(T,new Xt(.24,.2,1,6),tn,0,-.5,0);const E=new et;E.position.y=-1.05,T.add(E),ft(E,new Xt(.2,.16,.9,6),Mn,0,-.45,0),ft(E,new bt(.42,.25,.8),tn,0,-.95,.16),h[A]={hip:T,knee:E}}const d=new et,u=new Qs;u.moveTo(-.11,0),u.lineTo(.11,0),u.lineTo(.07,2.2),u.lineTo(0,2.4),u.lineTo(-.07,2.2),u.closePath();const f=new st(new xs(u,{depth:.08,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:1}),tn);f.castShadow=!0,d.add(f),ft(d,new bt(.7,.1,.16),B("brass"),0,.02,0),ft(d,new Xt(.05,.06,.5,6),B("leatherDark"),0,-.28,0),ft(d,new Ie(.09,8,6),qe(16734842,2),0,-.56,0),l[1].hand.add(d),d.rotation.set(Math.PI*.92,0,.1);const g=new Ae(1.8,3.4,5,10);g.translate(0,-1.7,0);const x=ft(n,g,new he({color:1314072,roughness:1,side:we}),0,1.3,-.5),m=ps(s,"140,40,90",7,2.4,.3),p=ps(s,"120,50,255",4.5,2.4,.35),b=new Xe(13652080,14,16,2);b.position.set(0,3,0),s.add(b);const _=[];for(let A=0;A<10;A++){const T=ft(s,new jn(.1+Math.random()*.2,0),qn,0,2,0);_.push({mesh:T,a:Math.random()*zt,r:2.2+Math.random()*2,y:.5+Math.random()*4,sp:.15+Math.random()*.3})}function v(A,T){const E=T.time,I=T.speed||0,M=$t(I/1.9,0,1),y=Math.sin(E*3.2)*.4*(.3+M);if(h[-1].hip.rotation.x=y,h[1].hip.rotation.x=-y,h[-1].knee.rotation.x=Math.max(0,-y)*.5,h[1].knee.rotation.x=Math.max(0,y)*.5,l[-1].sh.rotation.x=y*.3,n.rotation.y=y*.06,n.position.y=.15+Math.abs(Math.sin(E*3.2))*.02,o.rotation.y=Math.sin(E*.7)*.2,i.scale.setScalar(1+Math.sin(E*3)*.1),m.material.opacity=.26+Math.sin(E*2.3)*.06,p.material.opacity=.2+Math.sin(E*1.7+1)*.06,_.forEach(L=>{L.a+=A*L.sp,L.mesh.position.set(Math.cos(L.a)*L.r,L.y+Math.sin(E*.8+L.a)*.3,Math.sin(L.a)*L.r),L.mesh.rotation.set(E*.5,E*.3,0)}),1-Math.min(1,T.phase*1.4),x.position.z=-.5-Math.sin(E*1.1)*.1,T.mode==="windup"){const L=T.phase;n.rotation.x=-.2*L,n.rotation.y=.6*L,l[1].sh.rotation.x=-2.3*L,l[1].sh.rotation.z=.4*L,l[1].el.rotation.x=-.4*L,d.rotation.set(Math.PI*.7,0,.3)}else if(T.mode==="strike"){const L=Math.sin(T.phase*Math.PI);n.rotation.x=.4*L,n.rotation.y=-.6*L,l[1].sh.rotation.x=-1.2+1.6*L,l[1].sh.rotation.z=-.2*L,d.rotation.set(Math.PI*.95,0,.1)}else T.mode==="roar"?(o.rotation.x=-.5,n.rotation.x=-.2,l[1].sh.rotation.z=-1,l[-1].sh.rotation.z=1):(n.rotation.x=de(n.rotation.x,0,A*3),n.rotation.y=de(n.rotation.y,0,A*3),l[1].sh.rotation.z=de(l[1].sh.rotation.z,0,A*3),l[1].el.rotation.x=de(l[1].el.rotation.x,0,A*3),d.rotation.x=de(d.rotation.x,Math.PI*.92,A*3));if(T.mode==="stagger"?n.rotation.z=Math.sin(T.phase*20)*.08:n.rotation.z=de(n.rotation.z,0,A*4),T.mode==="dead"){const L=T.phase;n.rotation.x=Math.min(1.2,L*2),s.position.y=-L*1.6,s.scale.setScalar(Math.max(.001,1-L*.6)),m.material.opacity*=1-L,p.material.opacity*=1-L}}return{root:s,update:v,chestY:3.2}}const cx={crawler:sx,beast:ox,knight:rx,guardian:ax,lord:lx};class hx{constructor(t,e,n,i,o={}){this.typeId=t,this.def=tx[t],this.world=e,this.game=e.game;const r=o.level||1;this.maxHp=Math.round(this.def.hp*(1+(r-1)*.14)),this.hp=this.maxHp,this.damage=this.def.damage*(1+(r-1)*.1),this.speed=this.def.speed*(1+(r-1)*.03),this.radius=this.def.radius,this.name=this.def.name,this.isBoss=!!this.def.boss,this.dead=!1,this.deathTimer=0,this.state="idle",this.stateTime=0,this.phase=0,this.cooldown=Ct(.4,1.6),this.poise=0,this.poiseMax=this.def.staggerHp,this.yaw=Ct(0,zt),this.attackKind=null,this.hitDealt=!1,this.model=cx[t](),this.root=this.model.root,this.root.position.set(n,e.getHeight(n,i),i),this.root.rotation.y=this.yaw,this.root.userData.enemy=this,this.baseY=this.root.position.y,this.home=new ut(n,i),this.wanderAngle=Ct(0,zt),this.wanderTimer=Ct(1,4),this.phaseStage=1,this.summoned=!1,this.enraged=!1,this.glow=0,this.windupRing=this._makeRing(this.isBoss?3.2:this.radius+.9),this.root.add(this.windupRing),this.healthReveal=0,this.hitFlash=0,this.orb=null,this.isBoss&&this._addBossDetails(),o.patrol!==!1&&(this.state="idle"),e.scene.add(this.root)}_addBossDetails(){const t=new st(new ci(2.6,3.4,48),new ge({color:12600426,transparent:!0,opacity:.35,blending:fe,depthWrite:!1,side:we}));t.rotation.x=-Math.PI/2,t.position.y=.06,this.root.add(t),this.bossRing=t}_makeRing(t){const e=new et,n=new st(new ci(t*.82,t,40),new ge({color:16738890,transparent:!0,opacity:0,blending:fe,depthWrite:!1,side:we}));n.rotation.x=-Math.PI/2,n.position.y=.07,e.add(n);const i=new st(new Pn(t*.82,32),new ge({color:9051946,transparent:!0,opacity:0,blending:fe,depthWrite:!1,side:we}));return i.rotation.x=-Math.PI/2,i.position.y=.065,e.add(i),e.userData.outer=n,e.userData.inner=i,e.visible=!1,e}get position(){return this.root.position}get chest(){return new C(this.root.position.x,this.root.position.y+this.model.chestY,this.root.position.z)}get alive(){return!this.dead}startle(){this.dead||this.state==="idle"&&(this.state="chase",this.stateTime=0,this.cooldown=Ct(.2,.9),this.world.alertEnemies(this.position,this.isBoss?30:12))}takeDamage(t,{heavy:e=!1,source:n="player",crit:i=!1}={}){if(this.dead)return{killed:!1};this.hp-=t,this.healthReveal=4,this.hitFlash=.12,this.state=this.state==="idle"?"chase":this.state,this.poise+=t*(e?1.6:1);const o=this.chest,r=e?.5:.22;return this.isBoss||(this.root.position.x+=Math.sin(this.yaw+Math.PI)*r*4*.1,this.root.position.z+=Math.cos(this.yaw+Math.PI)*r*4*.1),this.game.fx.hit(o,i?16765034:16758138,e),this.game.audio.hit(e),this.game.ui.damageNumber(this.chest,t,{crit:i,player:!1}),this.hp<=0?(this.die(),{killed:!0}):(this.poise>=this.poiseMax&&!this.isBoss?(this.poise=0,this.setStagger(e?1:.65),this.game.ui.hitmark()):e&&this.isBoss&&(this.hitFlash=.1),{killed:!1})}setStagger(t){var e,n;this.dead||(this.state="stagger",this.stateTime=0,this.staggerDuration=t,this.attackKind=null,this.windupRing.visible=!1,this.game.audio.hit(!0),(n=(e=this.world).spawnImpact)==null||n.call(e,this.position))}die(){if(this.dead)return;this.dead=!0,this.state="dead",this.stateTime=0,this.deathTimer=0,this.windupRing.visible=!1;const t=this.position.clone();this.game.fx.death(t,this.isBoss?16738970:11898111,this.isBoss),this.game.audio.roar(this.isBoss),this.game.ui.enemySlain(this),this.world.onEnemyKilled(this),this.isBoss&&this.game.onBossKilled(this)}update(t){var l,h;this.stateTime+=t;const e=this.world.player;if(!e)return;if(this.dead){this.deathTimer+=t,this.phase=$t(this.deathTimer/1.6,0,1),this.model.update(t,{time:this.game.elapsed,mode:"dead",phase:this.phase,speed:0}),this.root.position.y=this.baseY,this.deathTimer>2.2&&this.world.removeEnemy(this);return}const n=e.position.x,i=e.position.z,o=n-this.root.position.x,r=i-this.root.position.z,a=Math.hypot(o,r),c=Math.atan2(o,r);if(this.healthReveal=Math.max(0,this.healthReveal-t),this.hitFlash=Math.max(0,this.hitFlash-t),this.isBoss){const d=this.hp/this.maxHp;this.phaseStage===1&&d<.66?(this.phaseStage=2,this.enraged=!0,this.speed*=1.18,this._roarAndSummon(2)):this.phaseStage===2&&d<.33&&(this.phaseStage=3,this.speed*=1.2,this._roarAndSummon(3),this.game.audio.roar(!0)),this.bossRing&&(this.bossRing.rotation.z+=t*.3)}if(this.state==="idle"){this.wanderTimer-=t,this.wanderTimer<=0&&(this.wanderTimer=Ct(2,6),this.wanderAngle=Ct(0,zt));const d=Math.sin(this.game.elapsed*.3+this.wanderAngle)*.25,u=this.root.position.x+Math.cos(this.wanderAngle)*t*d,f=this.root.position.z+Math.sin(this.wanderAngle)*t*d;this.world.inBounds(u,f)&&(this.root.position.x=u,this.root.position.z=f),this.yaw=Ys(this.yaw,this.wanderAngle,1.2,t),this.model.update(t,{time:this.game.elapsed,mode:"idle",phase:0,speed:Math.abs(d)}),a<this.def.aggro&&!e.dead&&(this.startle(),this.isBoss&&this.game.audio.roar(!0)),this._finish(t);return}if(this.state!=="stagger"&&!e.dead&&(this.yaw=Ys(this.yaw,c,this.state==="chase"?5:3.4,t)),this.state==="chase"){const d=this.def.range*.72;let u=0;const f=this.cooldown<=0&&a<Math.max(this.def.range+1.4,3.4);if(a>d&&!f){const g=this.speed,x=this.root.position.x+o/(a||1)*g*t,m=this.root.position.z+r/(a||1)*g*t;this.world.inBounds(x,m)&&(this.root.position.x=x,this.root.position.z=m,u=g)}else if(this.typeId==="crawler"&&a<d+2){const g=Math.sin(this.game.elapsed*.5+this.home.x)>0?1:-1,x=this.root.position.x+r/(a||1)*g*this.speed*.5*t,m=this.root.position.z-o/(a||1)*g*this.speed*.5*t;this.world.inBounds(x,m)&&(this.root.position.x=x,this.root.position.z=m)}this.cooldown-=t,f&&this.startAttack(a),this.model.update(t,{time:this.game.elapsed,mode:"chase",phase:0,speed:u})}else if(this.state==="windup"){this.phase=$t(this.stateTime/this.attackWindup,0,1),this.windupRing.visible=!0;const d=this.windupRing.userData;d.outer.material.opacity=.25+this.phase*.55,d.inner.material.opacity=.05+this.phase*.22,this.windupRing.scale.setScalar(.8+this.phase*.25),this.model.update(t,{time:this.game.elapsed,mode:"windup",phase:this.phase,speed:0}),this.stateTime>=this.attackWindup&&(this.state="strike",this.stateTime=0,this.hitDealt=!1,this.strikeDuration=this.attackStrike||.22,(this.attackKind==="cast"||this.attackKind==="volley")&&this._fireProjectiles(),this.attackKind==="slam"&&((h=(l=this.world).telegraphSlam)==null||h.call(l,this.position,this.slamRadius||6)))}else if(this.state==="strike"){if(this.phase=$t(this.stateTime/this.strikeDuration,0,1),this.attackKind==="charge"?1:this.attackKind==="lunge"?.55:0){const u=this.speed*(this.attackKind==="charge"?4.4:3.2),f=this.root.position.x+Math.sin(this.yaw)*u*t,g=this.root.position.z+Math.cos(this.yaw)*u*t;this.world.inBounds(f,g)&&(this.root.position.x=f,this.root.position.z=g)}this.model.update(t,{time:this.game.elapsed,mode:"strike",phase:this.phase,speed:0}),!this.hitDealt&&this.phase>=(this.attackKind==="charge"?.05:.3)&&(this.hitDealt=!0,this._tryHitPlayer()),this.phase>=1&&(this.state="recover",this.stateTime=0,this.windupRing.visible=!1)}else this.state==="recover"?(this.model.update(t,{time:this.game.elapsed,mode:"recover",phase:$t(this.stateTime/this.attackRecover,0,1),speed:0}),this.stateTime>=this.attackRecover&&(this.state="chase",this.stateTime=0,this.cooldown=(this.def.attackCooldown||1.6)*Ct(.85,1.3)*(this.enraged?.7:1),this.windupRing.visible=!1)):this.state==="stagger"?(this.model.update(t,{time:this.game.elapsed,mode:"stagger",phase:$t(this.stateTime/this.staggerDuration,0,1),speed:0}),this.stateTime>=this.staggerDuration&&(this.state="chase",this.stateTime=0,this.cooldown=.35)):this.state==="roar"&&(this.model.update(t,{time:this.game.elapsed,mode:"roar",phase:$t(this.stateTime/1.6,0,1),speed:0}),this.stateTime>=1.6&&(this.state="chase",this.stateTime=0,this.cooldown=.4));this._finish(t)}_finish(t){const e=this.world.enemies;for(const n of e){if(n===this||n.dead)continue;const i=this.root.position.x-n.root.position.x,o=this.root.position.z-n.root.position.z,r=Math.hypot(i,o),a=this.radius+n.radius;if(r<a&&r>.001){const c=(a-r)*.4;this.root.position.x+=i/r*c,this.root.position.z+=o/r*c}}this.world.resolveCircle(this.root.position,this.radius),this.root.position.y=this.world.getHeight(this.root.position.x,this.root.position.z),this.baseY=this.root.position.y,this.root.rotation.y=this.yaw,this.windupRing.visible&&this.state!=="windup"&&(this.windupRing.visible=!1),(this.state==="chase"||this.state==="idle"&&Be(this.root.position.x,this.root.position.z,this.world.player.position.x,this.world.player.position.z)<this.def.aggro*.6)&&this.world.alertEnemies(this.position,8,this)}startAttack(t){this.attackKind=this.chooseAttack(t);const e={lunge:{windup:.42,strike:.26,recover:.55},swipe:{windup:.6,strike:.24,recover:.85},charge:{windup:.75,strike:.42,recover:1},cleave:{windup:.66,strike:.24,recover:.95},cast:{windup:.95,strike:.32,recover:1.2},slam:{windup:1.05,strike:.3,recover:1.25},volley:{windup:.8,strike:.3,recover:1},sweep:{windup:.85,strike:.28,recover:1.15},summon:{windup:1.2,strike:.2,recover:1}},n=e[this.attackKind]||e.swipe;this.attackWindup=n.windup*(this.enraged?.82:1),this.attackStrike=n.strike,this.attackRecover=n.recover,this.state="windup",this.stateTime=0,this.phase=0,this.cooldown=999,this.game.audio.noiseHit({dur:.4,freq:this.isBoss?180:300,q:1,gain:this.isBoss?.18:.08,type:"lowpass"}),this.isBoss&&this.game.audio.roar(!1)}chooseAttack(t){if(this.typeId==="crawler")return"lunge";if(this.typeId==="beast")return t>5.5||Math.random()<.4?"charge":"swipe";if(this.typeId==="knight")return"cleave";if(this.typeId==="guardian")return t>6?"cast":"slam";if(this.typeId==="lord"){const e=(this.phaseStage>=2,Math.random());return t>7?e<.6?"volley":"slam":e<.42?"sweep":e<.78?"slam":"volley"}return"swipe"}_tryHitPlayer(){const t=this.world.player;if(!t||t.dead)return;const e=Be(this.root.position.x,this.root.position.z,t.position.x,t.position.z),n=this.attackKind==="sweep"||this.attackKind==="slam"?this.def.range+1.4:this.def.range+.4;if(e>n)return;const i=Math.atan2(t.position.x-this.root.position.x,t.position.z-this.root.position.z);if(!(Math.abs((i-this.yaw+Math.PI)%zt-Math.PI)>1.5)){if(this.attackKind==="slam"){this.world.spawnShockwave(this.position,this.slamRadius||5.8,this.damage*.9,this),this.isBoss?this.game.fx.shockwave(this.position,16738970,(this.slamRadius||6)*1.2):this.game.fx.shockwave(this.position,12614399,this.slamRadius||5.8),this.game.audio.hit(!0),e<3.2&&t.takeDamage(this.damage,this);return}t.takeDamage(this.damage,this)}}_fireProjectiles(){const t=this.world.player,e=this.chest,n=this.typeId==="lord"?5:3,i=Math.atan2(t.position.x-e.x,t.position.z-e.z);for(let o=0;o<n;o++){const r=i+(o-(n-1)/2)*(this.typeId==="lord"?.18:.22),a=new C(Math.sin(r),.06,Math.cos(r)).normalize();this.world.spawnProjectile(e,a,{color:this.typeId==="lord"?16738970:12160255,speed:this.typeId==="lord"?14:11,damage:this.damage*.72,owner:this,radius:.42})}this.game.audio.special()}_roarAndSummon(t){this.state="roar",this.stateTime=0,this.windupRing.visible=!1,this.game.audio.roar(!0),this.game.ui.toast(this.phaseStage===2?"The Hollow Crown stirs…":"Vharn calls the deep.","✦");for(let e=0;e<t;e++){const n=Ct(0,zt),i=Ct(4,8);this.world.spawnEnemy("crawler",this.position.x+Math.cos(n)*i,this.position.z+Math.sin(n)*i)}this.game.fx.shockwave(this.position,11619327,12)}}function yn(s,t,e,n,i,o=1){const r=Gg(t,{color:"#e2d3b2",size:48,glow:"rgba(0,0,0,0.9)"}),a=new sn({map:r,transparent:!0,opacity:.9,depthWrite:!1}),c=new dn(a);c.position.set(e,n,i);const l=r.image.width/r.image.height;return c.scale.set(.55*o*l,.55*o,1),s.add(c),c}function sa(s,t,e,n){const i=new et;i.position.set(s,0,t),i.add(ce(e*.94,e*1.08,n,12,B("stoneBig"),0,n/2,0)),i.add(ce(e*1.16,e*1.1,.8,12,B("stoneDark"),0,n*.5,0)),i.add(ce(e*1.18,e*1.18,.9,12,B("stoneDark"),0,n-.5,0));const o=10;for(let r=0;r<o;r++){const a=r/o*zt;i.add(tt(1.1,1.4,1.1,B("stoneBig"),Math.cos(a)*e*.94,n+.6,Math.sin(a)*e*.94))}for(let r=0;r<4;r++){const a=r/4*zt+.4,c=tt(.16,.9,.1,B("obsidian"),Math.cos(a)*e*1.02,n*.62,Math.sin(a)*e*1.02);c.rotation.y=-a,i.add(c)}return i}function Wc({robe:s=2763315,hood:t=1776160,accent:e=10189375,height:n=1.7,staff:i=!1,helm:o=!1,cape:r=3937814}={}){const a=new et,c=new he({color:s,roughness:.95}),l=new he({color:t,roughness:.98}),h=B("leatherDark");a.add(ce(.2,.36,n*.62,9,c,0,n*.31,0));const d=tt(.44,n*.28,.3,c,0,n*.7,0);a.add(d),a.add(ce(.24,.26,.09,8,h,0,n*.56,0));const u=Ks(.17,new he({color:9269596,roughness:.9}),0,n*.9,.02,8);if(a.add(u),o){const f=tt(.3,.28,.3,B("metalDark"),0,n*.92,0);a.add(f),a.add(tt(.24,.03,.02,new ge({color:1708556}),0,n*.93,.16))}else{const f=new st(new re(.28,.38,8),l);f.position.set(0,n*.94,0),a.add(f);const g=tt(.5,.3,.36,l,0,n*.84,-.02);a.add(g)}for(const f of[-1,1]){const g=ce(.055,.07,n*.34,6,c,f*.27,n*.68,.02);g.rotation.z=f*.16,a.add(g)}if(i){const f=ce(.03,.04,2.1,6,B("woodDark"),.36,1,.1);a.add(f);const g=new st(new os(.1,0),qe(10124031,2));g.position.set(.36,2.05,.1),a.add(g)}if(r){const f=new st(new Ae(.5,1.1),new he({color:r,side:we,roughness:1}));f.position.set(0,n*.5,-.24),a.add(f)}return a.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),a}function dx(s=1){const t=new et,e=B("metalDark"),n=B("gold");t.add(tt(.5,.55,.34,e,0,1.35,0)),t.add(tt(.4,.3,.3,e,0,.95,0));const i=Ks(.16,e,0,1.78,0,8);t.add(i),t.add(ce(.16,.2,.2,8,B("steelDark"),0,1.6,0));for(const a of[-1,1])t.add(ce(.08,.1,.7,6,e,a*.35,1.3,0)),t.add(ce(.09,.11,.7,6,e,a*.16,.45,0)),t.add(tt(.14,.1,.32,e,a*.16,.12,.08));const o=tt(.1,1.3,.05,B("metal"),.36,.9,.25);o.rotation.x=.2,t.add(o),t.add(tt(.3,.05,.14,n,.36,1.55,.25));const r=tt(.55,.7,.08,e,-.4,1.25,.2);return t.add(r),t.scale.setScalar(s),t.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),t}class ux{constructor(t,e){this.game=t,this.scene=e,this.group=null,this.zoneId="hub",this.zone=null,this.enemies=[],this.projectiles=[],this.shockwaves=[],this.pickups=[],this.interactables=[],this.obstacles=[],this.blockers=[],this.npcs=[],this.loreSprites=[],this.heightFn=()=>0,this.player=null,this.rift=null,this.bossTriggered=!1,this.boss=null,this.noGoWarned=0,this.labels=[],this.rng=Kr(1),this.elapsed=0,this.markers=[],this.waterMat=null}clear(){this.group&&(this.scene.remove(this.group),this.group.traverse(t=>{var e,n;t.geometry&&((n=(e=t.geometry).dispose)==null||n.call(e))})),this.group=null,this.enemies.length=0,this.projectiles.length=0,this.shockwaves.length=0,this.pickups.length=0,this.interactables.length=0,this.obstacles.length=0,this.blockers.length=0,this.npcs.length=0,this.labels.length=0,this.rift=null,this.boss=null,this.bossTriggered=!1,this.markers.length=0,Qg(),this.game.fx.clear()}addObstacle(t,e,n){this.obstacles.push({x:t,z:e,r:n})}addBlocker(t){this.blockers.push(t)}addInteractable(t){return this.interactables.push(t),t}inBounds(t,e){return this.zoneId==="hub"?Math.abs(t)<34.5&&Math.abs(e)<34.5:Math.hypot(t,e)<72}getHeight(t,e){return this.heightFn(t,e)}resolveCircle(t,e){for(const n of this.obstacles){const i=t.x-n.x,o=t.z-n.z,r=Math.hypot(i,o),a=e+n.r;if(r<a&&r>1e-4){const c=a-r;t.x+=i/r*c,t.z+=o/r*c}}if(this.zoneId==="hub"){const n=33.2-e;t.x=$t(t.x,-n,n),t.z=$t(t.z,-n,n)}else{const n=Math.hypot(t.x,t.z),i=71-e;n>i&&(t.x=t.x/n*i,t.z=t.z/n*i,this.noGoWarned<=0&&(this.noGoWarned=4,this.game.ui.toast("The fog refuses you. Turn back.","◈"))),this.noGoWarned-=.016}}buildHub(){this.clear(),this.zoneId="hub",this.zone=null,this.rng=Kr(913);const t=this.rng;this.heightFn=()=>0;const e=new et;this.group=e,this.scene.add(e);const n=new st(new Ae(120,120,1,1),B("cobble"));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n);const i=new st(new Pn(16,48),B("cobbleSmall"));i.rotation.x=-Math.PI/2,i.position.y=.012,i.receiveShadow=!0,e.add(i);for(let R=0;R<3;R++){const D=new st(new ci(15.2+R*.18,15.35+R*.18,64),B("stoneDark"));D.rotation.x=-Math.PI/2,D.position.y=.022,e.add(D)}const o=B("stoneBig"),r=14,a=[{x:0,z:-40,w:86,d:3},{x:0,z:40,w:86,d:3},{x:-40,z:0,w:3,d:80},{x:40,z:0,w:3,d:80}];for(const R of a){const D=tt(R.w,r,R.d,o,R.x,r/2,R.z);e.add(D),this.addBlocker(D);const z=R.w>R.d?"x":"z",q=Math.max(R.w,R.d);for(let G=-q/2+2;G<=q/2-2;G+=3.2){z==="x"||R.x+(G%3.2===0?1:-1)*0,z==="z"||R.z;const ct=tt(1.4,1.6,1.4,o,z==="x"?R.x+G:R.x,r+.7,z==="z"?R.z+G:R.z);e.add(ct)}for(let G=-2;G<=2;G++){if(G===0&&R.z<0)continue;const ct=z==="x"?R.x+G*13:R.x+(R.x>0?-2:2),vt=z==="z"?R.z+G*13:R.z+(R.z<0?2:-2);Qe(e,ct,6.2,vt,{intensity:G===0?16:10,distance:10,scale:1.1,light:G===0&&(R.x===40||R.z===40)})}}for(const R of[-1,1])for(const D of[-1,1]){const z=sa(R*40,D*40,5.2,19);e.add(z),this.addBlocker(z),this.addObstacle(R*40,D*40,5.4)}for(const R of[-1,1]){const D=sa(R*8,-39,4.3,17.5);e.add(D),this.addBlocker(D),this.addObstacle(R*8,-39,4.5),Qe(e,R*6.2,5.4,-36.4,{intensity:20,distance:13,scale:1.2,light:R===1}),ta(e,R*5.6,10.5,-36.4,{w:1.2,h:3.4})}const c=10;e.add(tt(c,9.5,.7,B("woodDark"),0,4.75,-37.6));for(let R=0;R<14;R++)e.add(tt(.18,8.6,.2,B("iron"),-c/2+.6+R*(c-1.2)/13,4.6,-37.2));for(let R=0;R<6;R++)e.add(tt(c-.6,.18,.25,B("iron"),0,1.2+R*1.4,-37.2));e.add(tt(c+2.5,2.2,1.6,B("stoneDark"),0,10.6,-37.8)),Qe(e,0,4.6,-35.8,{intensity:12,distance:10,scale:1.3,bracket:!1,light:!1});for(let R=0;R<3;R++)e.add(tt(14-R,.22,1.4,B("stoneDark"),0,.11+R*.22,-34.4+R*1.1));const l=new et;l.position.set(0,0,28),l.add(tt(30,17,16,B("stoneBig"),0,8.5,0)),l.add(tt(32,1.4,18,B("stoneDark"),0,1,0));for(const R of[-1,1]){for(const z of[-1,1]){const q=sa(R*14,z*8,4.2,23);l.add(q),this.addObstacle(R*14,28+z*8,4.4)}l.add(tt(9,11,12,B("stone"),R*17,5.5,0));const D=new st(new re(6.4,6,4),B("roof"));D.position.set(R*17,14,0),D.rotation.y=Math.PI/4,l.add(D);for(let z=0;z<3;z++)l.add(tt(1.2,2.2,.1,new ge({color:16757866,transparent:!0,opacity:.6}),R*6,6+z*3.2,8.05)),l.add(tt(1.7,2.7,.12,B("woodBeam"),R*6,6+z*3.2,8.02))}const h=new st(new re(12,9,4),B("roof"));h.position.set(0,21.5,0),h.rotation.y=Math.PI/4,l.add(h);const d=ce(.15,.5,8,6,B("stoneDark"),0,29,0);l.add(d),ta(l,0,13,8.4,{w:2.2,h:7.5});const u=tt(4.6,6.4,.3,B("woodDark"),0,3.2,8.2);l.add(u),l.add(tt(6,.6,.8,B("stoneDark"),0,6.7,8.3)),Qe(l,-3.5,5,8.7,{intensity:18,distance:13,scale:1.2}),Qe(l,3.5,5,8.7,{intensity:18,distance:13,scale:1.2,light:!1}),vi(l,0,.3,11,{intensity:18,distance:12,light:!1}),e.add(l),this.addBlocker(l),this.addObstacle(0,28,16);const f=new et;f.position.set(-19,0,8),f.rotation.y=.5;for(const R of[-1,1])for(const D of[-1,1])f.add(tt(.35,4.2,.35,B("woodBeam"),R*4.5,2.1,D*3.2));f.add(tt(10,.35,7,B("woodBeam"),0,4.3,0));for(const R of[-1,1]){const D=tt(6.2,.25,8,B("roof"),R*2.7,5.4,0);D.rotation.z=R*.5,f.add(D)}f.add(tt(3.4,1.4,2.2,B("stoneDark"),0,.7,0));const g=new st(new bt(2.1,.2,1.2),qe(16734750,2.6));g.position.set(0,1.45,0),f.add(g),vi(f,0,1.4,0,{intensity:30,distance:12});const x=tt(1.6,6.5,1.6,B("stoneDark"),2.6,3.2,-2.4);f.add(x),qg(f,2.6,7,-2.4,6117974,7,.5),f.add(tt(1,.25,.5,B("iron"),-2.6,1.05,1.6)),f.add(tt(.35,.85,.35,B("iron"),-2.6,.5,1.6)),f.add(tt(.8,.2,.9,B("woodDark"),-2.6,.1,1.6));const m=new et;m.position.set(3.2,0,1.4),m.add(tt(.1,2.2,.1,B("woodBeam"),0,1.1,0)),m.add(tt(2.4,.1,.1,B("woodBeam"),0,2,0));for(let R=0;R<3;R++){const D=tt(.07,1.4+R*.15,.03,B("steel"),-.8+R*.8,1.2,.12);m.add(D)}f.add(m),f.add(tt(1.2,.8,.8,B("woodDark"),-3.6,.4,-2.2)),e.add(f),this.addBlocker(f),this.addObstacle(-19,8,5.6),yn(e,"THE FORGE",-19,6.4,8,.9);const p=new et;p.position.set(15,0,7),p.rotation.y=-.6;for(const R of[-1,1])for(const D of[-1,1])p.add(tt(.18,2.8,.18,B("woodBeam"),R*3,1.4,D*2));const b=new he({color:6955808,roughness:.95,side:we});for(const R of[-1,1]){const D=new st(new Ae(6.6,3.4),b);D.position.set(0,3.4,R*.05),D.rotation.x=R*.3,D.rotation.y=Math.PI/2,p.add(D)}p.add(tt(6,.3,4,B("woodHoriz"),0,1.1,0)),p.add(tt(5.4,.08,3.4,new he({color:8003355,roughness:1}),0,1.28,0));for(let R=0;R<5;R++)p.add(ce(.1,.12,.3,6,R%2?B("brass"):B("bone"),-2+R*.9,1.5,-.6));p.add(Bo(B("woodDark"),-3.6,0,1.5)),p.add(Bo(B("woodDark"),-3.1,0,1.9)),p.add(na(B("wood"),.8,3.2,0,-1.1,.3)),Zg(p).position.set(2.8,2.4,1.8),Qe(p,0,3.2,2.2,{intensity:12,distance:9,scale:.9,bracket:!1,light:!1}),e.add(p),this.addBlocker(p),this.addObstacle(15,7,4),yn(e,"MARKET",15,6.2,7,.8);const _=new et;_.position.set(21,0,-14),_.rotation.y=-.5,_.add(tt(12,10,8,B("stoneBig"),0,5,0)),_.add(tt(12.6,1,8.6,B("stoneDark"),0,.5,0));for(const R of[-1,1]){const D=tt(7.4,.3,9.4,B("roof"),R*3.1,12.2,0);D.rotation.z=R*.56,_.add(D)}const v=new et;v.position.set(0,10,-5),v.add(tt(4,11,4,B("stone"),0,5.5,0));const A=new st(new re(3,9,4),B("roof"));A.position.y=15.5,A.rotation.y=Math.PI/4,v.add(A),_.add(v);for(const R of[-1,1])for(let D=0;D<2;D++){const z=new st(new Ae(1.6,4.2),new ge({color:D?10120447:7051977,transparent:!0,opacity:.55}));z.position.set(R*6.05,6,-1.6+D*2.6),z.rotation.y=R*Math.PI/2,_.add(z);const q=tt(.1,5,2,B("stoneDark"),R*6.02,6,-1.6+D*2.6);_.add(q)}const T=tt(2.2,4,.2,B("woodDark"),0,2,4.05);_.add(T),_.add(tt(3,.4,.7,B("stoneDark"),0,4.2,4.1)),Qe(_,-1.8,4.3,4.5,{intensity:14,distance:10,scale:1,light:!1}),Qe(_,1.8,4.3,4.5,{intensity:14,distance:10,scale:1,light:!1}),e.add(_),this.addBlocker(_),this.addObstacle(21,-14,8),yn(e,"CHAPEL OF THE VIGIL",21,17,-14,.9);const E=new et;E.position.set(-21,0,-14),E.rotation.y=.5,E.add(tt(14,8,9,B("stone"),0,4,0));for(const R of[-1,1]){const D=tt(8,.3,10.4,B("roof"),R*3.6,10,0);D.rotation.z=R*.5,E.add(D)}E.add(tt(2.4,4.2,.2,B("woodDark"),0,2.1,4.6)),ta(E,-6.4,7.2,4.7,{w:1.1,h:3.2}),Qe(E,2.4,3.6,4.8,{intensity:10,distance:8,scale:.9,light:!1});for(let R=0;R<3;R++){const D=new et;D.position.set(-9+R*2.4,0,7.5),D.add(ce(.07,.09,2,6,B("woodDark"),0,1,0)),D.add(tt(.7,1,.4,B("wood"),0,1.4,0)),D.add(Ks(.25,B("clothCream"),0,2.1,0,8)),D.add(tt(1.6,.12,.12,B("woodBeam"),0,1.6,0)),E.add(D)}e.add(E),this.addBlocker(E),this.addObstacle(-21,-14,8);const I=new et;I.position.set(0,0,2);for(let R=0;R<12;R++){const D=R/12*zt,z=new jn(.42+t()*.2,0),q=new st(z,B("stoneDark"));q.position.set(Math.cos(D)*2.6,.2,Math.sin(D)*2.6),q.scale.y=.6,q.castShadow=!0,q.receiveShadow=!0,I.add(q)}for(let R=0;R<6;R++){const D=ce(.14,.18,2.2,6,B("woodDark"),0,.3+R*.06,0);D.rotation.z=Math.PI/2-.2+R*.1,D.rotation.y=R*1.1,I.add(D)}vi(I,0,.1,0,{intensity:45,distance:22});for(let R=0;R<4;R++){const D=R/4*zt+.4,z=tt(2.4,.18,.6,B("wood"),Math.cos(D)*5.6,.6,Math.sin(D)*5.6);z.rotation.y=-D+Math.PI/2,e.add(z);for(const q of[-1,1])e.add(tt(.18,.55,.5,B("woodBeam"),Math.cos(D)*5.6+Math.cos(D+Math.PI/2)*q,.28,Math.sin(D)*5.6+Math.sin(D+Math.PI/2)*q))}e.add(I),this.addObstacle(0,2,3.2),this.addInteractable({id:"fire",kind:"bonfire",name:"The Last Fire",pos:new C(0,0,2),radius:4.2,prompt:"Rest at the Last Fire"});const M=new et;M.position.set(4,0,-27),M.rotation.y=-.3,M.add(tt(.2,2.6,.2,B("woodBeam"),-1.4,1.3,0)),M.add(tt(.2,2.6,.2,B("woodBeam"),1.4,1.3,0)),M.add(tt(3.4,2,.14,B("woodDark"),0,2,0));for(let R=0;R<4;R++){const D=new st(new Ae(.7,.95),new he({color:14207397,roughness:1}));D.position.set(-1.1+R*.72,2+R%2*.15,.09),D.rotation.z=(t()-.5)*.12,M.add(D)}Qe(M,-2.2,2.6,.6,{intensity:9,distance:7,scale:.8,light:!1}),e.add(M),this.addObstacle(4,-27,2),yn(e,"CONTRACTS",4,3.6,-27,.8),this.addInteractable({id:"board",kind:"expedition",name:"Contract Board",pos:new C(4,0,-27),radius:3.2,prompt:"Study the hunting contracts"}),this.addInteractable({id:"gate",kind:"expedition",name:"Vigil Gate",pos:new C(0,0,-35.4),radius:4.5,prompt:"Open the Vigil Gate"});const y=[{id:"orin",kind:"smith",name:"Orin the Smith",pos:[-15.6,0,6.2],robe:3878952,hood:2366486,scale:1.02,staff:!1,prompt:"Speak with Orin"},{id:"lysa",kind:"merchant",name:"Lysa the Merchant",pos:[12.6,0,6.2],robe:4272172,hood:2760478,scale:.98,prompt:"Trade with Lysa"},{id:"mirelle",kind:"sister",name:"Sister Mirelle",pos:[17.2,0,-8.4],robe:2763832,hood:1776676,scale:.98,staff:!0,prompt:"Speak with Sister Mirelle"},{id:"aldric",kind:"captain",name:"Captain Aldric",pos:[-1.5,0,-27.4],robe:2829621,hood:1513504,accent:13214556,scale:1.12,helm:!1,cape:4856344,prompt:"Speak with Captain Aldric"}];for(const R of y){const D=Wc({robe:R.robe,hood:R.hood,scale:R.scale,staff:R.staff,cape:R.cape});D.position.set(...R.pos),D.rotation.y=Math.atan2(-R.pos[0],-R.pos[2])+Math.PI,e.add(D);const z=yn(e,R.name,R.pos[0],R.pos[1]+2.5*R.scale,R.pos[2],.8);z.material.opacity=.55,this.labels.push(z),this.addObstacle(R.pos[0],R.pos[2],.7),this.addInteractable({id:R.id,kind:R.kind,name:R.name,pos:new C(...R.pos),radius:3,prompt:R.prompt})}const L=[{name:"Wren, Wall-Watcher",pos:[9,0,-21],robe:2896176,hood:1777695},{name:"Old Tam",pos:[-5.5,0,8.5],robe:3814184,hood:2432792},{name:"Squire Hal",pos:[-16.5,0,-7.2],robe:3290172,hood:1842467}];for(const R of L){const D=Wc({robe:R.robe,hood:R.hood,cape:null});D.position.set(...R.pos),D.rotation.y=Math.atan2(-R.pos[0],-R.pos[2])+Math.PI,e.add(D),this.addObstacle(R.pos[0],R.pos[2],.6),this.addInteractable({id:R.name,kind:"flavor",name:R.name,pos:new C(...R.pos),radius:2.6,prompt:"Speak"})}for(const R of[-1,1]){const D=dx(.92);D.position.set(R*3.6,0,-32.4),D.rotation.y=Math.PI,e.add(D),this.addObstacle(R*3.6,-32.4,.6)}const k=new et;k.position.set(-8,0,16),k.add(ce(1.5,1.7,1.2,12,B("stoneDark"),0,.6,0)),k.add(ce(1.25,1.25,.1,12,new he({color:1055260,roughness:.15,metalness:.6}),0,1.1,0));for(const R of[-1,1])k.add(tt(.18,2.2,.18,B("woodBeam"),R*1.4,1.8,0));k.add(tt(3.2,.2,.25,B("woodBeam"),0,3,0)),e.add(k),this.addObstacle(-8,16,1.8);for(let R=0;R<4;R++)e.add(Bo(B("wood"),11+R*.8,0,11+R%2*.7)),e.add(na(B("wood"),.8,10.4,0,13,t()*.6));for(let R=0;R<5;R++){const D=new et;D.position.set(-24+R*2.2,0,23-R*1.4);const z=ce(.45,.45,.12,10,B("woodDark"),0,.45,.8);z.rotation.x=Math.PI/2,D.add(z);const q=z.clone();q.position.z=-.8,D.add(q),D.add(tt(1.6,.16,2,B("wood"),0,.8,0));const G=new st(new Ie(.6,7,5),new he({color:9403205,roughness:1}));G.position.set(0,1.2,0),G.scale.set(1.2,.7,1.4),D.add(G),e.add(D)}this.addObstacle(-21,22,3);const V=il(6,13214556,.25);V.position.set(8,.03,20),e.add(V);for(let R=0;R<10;R++){const D=t()*zt,z=30+t()*6,q=Math.cos(D)*z,G=Math.sin(D)*z;if(Math.abs(q)<18&&G>12)continue;const ct=new st(ea(t,7+t()*4).trunk,B("bark")),vt=new st(ea(t,7).foliage,B("pine"));ct.position.set(q,0,G),vt.position.copy(ct.position),e.add(ct,vt),this.addObstacle(q,G,.5)}Oo(e,{count:80,area:60,height:10,color:16764826,size:.06,speed:.3,spin:.02,y:1}),Hc(e,t,4,50,10133669);for(let R=0;R<6;R++){const D=new st(new Pn(2+t()*4,16),B("groundMud"));D.rotation.x=-Math.PI/2,D.position.set((t()-.5)*50,.015,(t()-.5)*50),D.material=D.material.clone(),D.material.transparent=!0,D.material.opacity=.5,e.add(D)}this.applyLighting("hub"),this.spawnPoint=new C(0,0,8.5),this.spawnYaw=0}buildZone(t){this.clear();const e=wn[t];this.zoneId=t,this.zone=e,this.rng=Kr(t.split("").reduce((T,E)=>T+E.charCodeAt(0),7)*31);const n=this.rng;this.noGoWarned=0;const i=new et;this.group=i,this.scene.add(i);const o=n()*100;let r=1.6,a=.028;t==="sept"&&(r=.8,a=.045),t==="village"&&(r=1.2,a=.035),t==="throne"&&(r=.9,a=.05),this.heightFn=(T,E)=>{const I=Math.hypot(T,E),M=Ng((I-20)/46);return(Fg(T*a+o,E*a+o*.7)-.5)*r*M};const c=160,l=96,h=new Ae(c,c,l,l);h.rotateX(-Math.PI/2);const d=h.attributes.position;for(let T=0;T<d.count;T++){const E=d.getX(T),I=d.getZ(T);d.setY(T,this.heightFn(E,I))}h.computeVertexNormals();const u={forest:"groundForest",village:"groundMud",sept:"groundRuin",throne:"groundRuin"}[e.type]||"groundForest",f=new st(h,B(u));f.receiveShadow=!0,i.add(f),this.game.applyZoneAtmosphere(e);const g=jg(13215487,1.15);g.position.set(0,this.heightFn(0,46),46),i.add(g),this.rift=g,this.addInteractable({id:"rift",kind:"rift",name:"Rift Sigil",pos:new C(0,0,46),radius:3.8,prompt:"Return to Greystone Keep"});for(let T=0;T<7;T++){const E=tt(1.5,.18,1.2,B("stoneDark"),(n()-.5)*3,this.heightFn(0,38-T*4)+.06,38-T*4);E.rotation.y=n()*.4,i.add(E)}const x=[{x:0,z:46,r:8},{x:0,z:30,r:6}],m=(T=8,E=62)=>{for(let I=0;I<40;I++){const M=n()*zt,y=T+n()*(E-T),L=Math.cos(M)*y,k=Math.sin(M)*y;if(!x.some(V=>Be(L,k,V.x,V.z)<V.r))return[L,k]}return[n()*40-20,n()*40-20]};e.type==="forest"&&this._buildForest(i,n,m,x),e.type==="village"&&this._buildVillage(i,n,m,x),e.type==="ruins"&&this._buildRuins(i,n,m,x),e.type==="throne"&&this._buildThrone(i,n,m,x),this._buildBoundary(i,n,e),Oo(i,{count:e.type==="throne"?260:180,area:90,height:16,color:e.type==="throne"?16751242:12174543,size:.07,speed:.35,spin:.015,y:2}),Hc(i,n,16,95,e.type==="throne"?10975878:11121592);const p=e.spawns||{},b=e.level;for(const[T,E]of Object.entries(p))if(T!=="lord")for(let I=0;I<E;I++){const[M,y]=m(T==="crawler"?18:12,60);this.spawnEnemy(T,M,y,{level:b})}const _=(e.objectives||[]).find(T=>T.type==="collect");if(_)for(let T=0;T<_.count+1;T++){const[E,I]=m(18,55);this.spawnPickup(new C(E,this.heightFn(E,I)+.6,I),"relic",1,{big:!0})}const A={ashenwood:"fallen",hollowmere:"abyss",sept:"sept",throne:"vharn"}[t];if(A&&!this.game.state.codex.includes(A)){const[T,E]=m(20,45),[I,M]=this._findLoreSpot(t,T,E),y=new et;y.position.set(I,this.heightFn(I,M),M);const L=tt(1.4,2.6,.7,B("stoneDark"),0,1.3,0);y.add(L);const k=new st(new Ae(1.1,1.8),new ge({map:Fs(2),color:13215487,transparent:!0,opacity:.7,blending:fe,depthWrite:!1,side:we}));k.position.set(0,1.5,.37),y.add(k);const V=new Xe(10124031,5,6,2);V.position.y=1.7,y.add(V),i.add(y),this.addObstacle(I,M,.9),this.addInteractable({id:"lore-"+t,kind:"lore",name:"Weathered Stone",pos:new C(I,0,M),radius:2.8,prompt:"Read the weathered runes",codexId:A}),yn(i,"ANCIENT STONE",I,3.6,M,.7)}this.applyLighting(e.type),this.spawnPoint=new C(6,this.heightFn(6,42),42),this.spawnYaw=Math.PI}_findLoreSpot(t,e,n){return t==="ashenwood"?[18,-18]:t==="hollowmere"?[-20,12]:t==="sept"?[16,-8]:[0,-14]}_buildBoundary(t,e,n){const i=Gc(e),o=B(n.type==="throne"?"obsidian":"stoneDark"),r=new Ji(i,o,52),a=new ie,c=new Cn;for(let d=0;d<52;d++){const u=d/52*zt+e()*.08,f=72+e()*8,g=2+e()*6;c.setFromEuler(new Ge(e()*.3,e()*zt,e()*.3)),a.compose(new C(Math.cos(u)*f,this.heightFn(Math.cos(u)*f,Math.sin(u)*f)+g*.25,Math.sin(u)*f),c,new C(g,g*(.8+e()*1.2),g)),r.setMatrixAt(d,a)}r.castShadow=!0,r.receiveShadow=!0,t.add(r);const l=new ge({color:789776,transparent:!0,opacity:.35,side:$e,depthWrite:!1}),h=new st(new Xt(88,88,40,48,1,!0),l);h.position.y=20,t.add(h)}_buildForest(t,e,n,i){const o=B("groundMud");for(let p=0;p<12;p++){const b=42-p*5.6,_=new st(new Ae(7+e()*2,6),o);_.rotation.x=-Math.PI/2,_.rotation.z=(e()-.5)*.25,_.position.set((e()-.5)*3.2,this.heightFn(0,b)+.03,b),_.receiveShadow=!0,t.add(_)}this._addTrees(t,e,62,12,66,i,"dead"),this._addTrees(t,e,26,20,66,i,"pine"),this._addRocks(t,e,34,10,67,i);const r=new et;r.position.set(0,this.heightFn(0,-24),-24),r.rotation.y=.12;const a=B("stoneDark");r.add(Ls(a,18,7,1.1,e));const c=Ls(a,14,5,1.1,e);c.position.set(0,0,-9),r.add(c);const l=Ls(a,9,5,1,e);l.position.set(-9,0,-4.5),l.rotation.y=Math.PI/2,r.add(l);const h=Ls(a,9,4,1,e);h.position.set(9,0,-4.5),h.rotation.y=Math.PI/2,r.add(h);const d=Ho(a,5.5,6.5,1);d.position.set(0,0,.5),r.add(d);const u=tt(3,1.1,1.6,B("stone"),0,.55,-7);r.add(u),r.add(tt(3.4,.18,2,B("stoneDark"),0,1.12,-7));for(let p=0;p<5;p++){const b=new st(new re(.06,.3,4),qe(16761466,2));b.position.set(-1.8+p*.9,1.3,-7),r.add(b)}Kg(r,0,1.1,-6.2,5);const f=new Xe(16751194,8,9,2);f.position.set(0,2,-6.5),r.add(f);const g=new st(new Xt(.5,1,1.4,10,1,!0),B("brass"));g.position.set(-4,1.2,-3),g.rotation.z=1.2,r.add(g),t.add(r),this.addObstacle(0,-24,9),yn(t,"THE ASHEN CHAPEL",0,9,-24,1),Qe(r,-3,3.6,.4,{intensity:14,distance:10,scale:1,light:!0});for(let p=0;p<12;p++)t.add(Yg(B("stoneDark"),15+(e()-.5)*8,this.heightFn(15,-16),-16+(e()-.5)*10,e()*.4,e));t.add(Vc(12,B("woodDark"),e).translateX(18).translateZ(-6).translateY(this.heightFn(18,-6))),this.addObstacle(18,-14,5);const x=new et;x.position.set(28,this.heightFn(28,26),26);const m=new st(new re(2.6,3.2,4),new he({color:4864556,roughness:1,side:we}));m.rotation.y=Math.PI/4,m.position.y=1.4,x.add(m);for(let p=0;p<3;p++)x.add(tt(.16,1.6,.16,B("woodDark"),Math.cos(p/3*zt)*1.8,.8,Math.sin(p/3*zt)*1.8));t.add(x),vi(t,31,this.heightFn(31,31),31,{intensity:18,distance:12});for(let p=0;p<4;p++)t.add(na(B("wood"),.7,26+p*.9,this.heightFn(26,22),22,e()));for(const[p,b,_]of[[32,-8,1.4],[-30,28,1.3],[-24,-32,1],[36,30,.9]]){const v=zo(p,this.heightFn(p,b),b,e,_,p===32);t.add(v),this.addObstacle(p,b,1.2+_)}for(let p=0;p<5;p++){const[b,_]=n(15,45),v=ce(.5,.7,6,7,B("bark"),b,this.heightFn(b,_)+.5,_);v.rotation.z=Math.PI/2,v.rotation.y=e()*zt,t.add(v),this.addObstacle(b,_,2.6)}this.spawnPickup(new C(20,this.heightFn(20,-8)+.7,-8),"relic",1,{big:!0})}_buildVillage(t,e,n,i){const o=new st(new Pn(26,36),B("water"));o.rotation.x=-Math.PI/2,o.position.set(0,this.heightFn(0,0)+.06,2),t.add(o),this.waterMat=o.material;for(let d=0;d<5;d++){const u=new et;u.position.set(-14+d*7,this.heightFn(0,0)+.16,4+d%2*6),u.rotation.y=d*.4;for(let f=0;f<4;f++)u.add(tt(6,.12,.7,B("wood"),0,0,-1.2+f*.8));u.add(tt(.2,.4,3.6,B("woodBeam"),-2.8,-.2,0)),u.add(tt(.2,.4,3.6,B("woodBeam"),2.8,-.2,0)),t.add(u)}const r=[[-24,10,.4],[-28,-8,-.3],[24,18,.8],[30,2,-.5],[-16,-26,.2],[16,-28,.7],[30,-20,.1],[-32,26,1.2]];for(const[d,u,f]of r){const g=this.heightFn(d,u),x=new et;x.position.set(d,g,u),x.rotation.y=f;const m=7+e()*4,p=6+e()*3,b=5+e()*2;x.add(tt(m,b,p,B("stone"),0,b/2,0));for(const _ of[-1,1])x.add(tt(.25,b,.25,B("woodBeam"),_*(m/2-.1),b/2,p/2));for(const _ of[-1,1]){if(e()<.4&&_===1)continue;const v=tt(Math.hypot(m/2,2)+.6,.22,p+.6,B("roof"),_*m/4,b+1,0);v.rotation.z=_*.55*(e()<.3?.5:1),x.add(v)}x.add(tt(1.6,2,.1,B("obsidian"),m*.18,b*.5,p/2+.05)),x.add(tt(1.1,1.5,.1,B("woodDark"),-m*.25,1.4,p/2+.06));for(let _=0;_<2;_++)x.add(tt(.8,1,.08,new ge({color:9071359,transparent:!0,opacity:.25}),-m*.2+_*m*.35,b*.65,p/2+.06));if(t.add(x),this.addObstacle(d,u,Math.max(m,p)*.5),this.addBlocker(x),e()<.6){const _=Vc(5,B("woodDark"),e);_.position.set(d+(e()-.5)*10,g,u+p/2+2),_.rotation.y=f,t.add(_)}}const a=new et;a.position.set(-4,this.heightFn(-4,-36),-36),a.add(Ho(B("stoneDark"),7,9,1.4));const c=tt(6,14,6,B("stone"),-8,7,0);a.add(c);const l=new st(new re(4.4,5,4),B("roof"));l.position.set(-8,16.5,0),l.rotation.y=Math.PI/4,a.add(l);for(let d=0;d<4;d++){const u=ia(B("stoneDark"),6+e()*3);u.position.set(7+d*2.2,0,-2-d*2.5),u.rotation.z=(e()-.5)*.2,a.add(u)}a.add(tt(2.2,4,.3,B("woodDark"),8,2,3)),Qe(a,5,4.4,3.4,{intensity:14,distance:10,scale:1,light:!0}),t.add(a),this.addObstacle(-4,-36,5),yn(t,"HOLLOWMERE ABBEY",-4,14,-36,1);const h=new et;h.position.set(14,0,12),h.add(ce(1.2,1.4,1,12,B("stoneDark"),0,.5,0)),h.add(ce(1,1,.12,12,new he({color:857110,roughness:.2}),0,.95,0)),t.add(h),this.addObstacle(14,12,1.4);for(let d=0;d<5;d++){const[u,f]=n(16,48);t.add(Bo(B("woodDark"),u,this.heightFn(u,f),f))}this._addReeds(t,e,60);for(let d=0;d<6;d++){const[u,f]=n(15,40);t.add(Jg(u,this.heightFn(u,f)+2.4+e(),f))}this._addTrees(t,e,24,30,64,i,"dead"),this._addRocks(t,e,20,15,65,i);for(const[d,u,f]of[[22,-10,1.1],[-26,34,1.2]])t.add(zo(d,this.heightFn(d,u),u,e,f,d===22)),this.addObstacle(d,u,1.4);this.spawnPickup(new C(-24,this.heightFn(-24,10)+.8,10),"relic",1,{big:!0}),this.spawnPickup(new C(24,this.heightFn(24,18)+.8,18),"relic",1,{big:!0})}_buildRuins(t,e,n,i){const o=new et;o.position.set(0,0,-18);const r=B("stone"),a=B("stoneDark");o.add(tt(34,1.2,30,r,0,.6,0)),o.add(tt(36,.5,32,a,0,1.35,0));for(let d=0;d<4;d++)o.add(tt(20+d*2,.5,1.2,a,0,.25+d*.25,16+(3-d)*1.2));for(let d=0;d<12;d++){const u=d/12*zt,f=Math.cos(u)*13,g=Math.sin(u)*11;if(d%4===0){const x=Ho(r,5.5,6,1.2);x.position.set(f,1.5,g),x.rotation.y=-u,o.add(x)}else{const x=ia(r,6+e()*2.5);x.position.set(f,1.5,g),e()<.3&&(x.rotation.z=(e()-.5)*.35),o.add(x)}}o.add(tt(7,1.6,4,a,0,1.55,-6)),o.add(tt(8,.3,5,r,0,2.45,-6));const c=new st(new Ae(5,5),new ge({map:Fs(3),color:13215487,transparent:!0,opacity:.6,blending:fe,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(0,1.42,-16),o.add(c);const l=new st(new os(.7,0),qe(13215487,2.5,{transparent:!0,opacity:.9}));l.position.set(0,4.2,-6),o.add(l);const h=new Xe(10582783,16,18,2);h.position.set(0,4,-6),o.add(h);for(let d=0;d<8;d++){const u=new st(new jn(.4+e()*.8,0),a),f=d/8*zt;u.position.set(Math.cos(f)*(5+e()*6),3+e()*6,-18+Math.sin(f)*(5+e()*6)),u.rotation.set(e(),e(),e()),o.add(u)}Oo(o,{count:90,area:34,height:8,color:13215487,size:.09,speed:.5,spin:.05,y:2.5}),Qe(o,-15,3,12,{intensity:18,distance:12,scale:1.2}),Qe(o,15,3,12,{intensity:18,distance:12,scale:1.2}),vi(o,0,1.8,12,{intensity:22,distance:15}),t.add(o),this.addObstacle(0,-18,17),yn(t,"THE BROKEN SEPT",0,16,-18,1.1);for(let d=0;d<10;d++){const[u,f]=n(24,62),g=ia(r,4+e()*4);if(g.position.set(u,this.heightFn(u,f),f),g.rotation.z=(e()-.5)*.5,t.add(g),this.addObstacle(u,f,1.2),e()<.5){const x=Ho(r,4+e()*3,5,1);x.position.set(u+5,this.heightFn(u,f),f+3),x.rotation.y=e()*zt,t.add(x)}}for(let d=0;d<7;d++){const[u,f]=n(22,60),g=Ls(r,8+e()*6,4+e()*3,1,e);g.position.set(u,this.heightFn(u,f),f),g.rotation.y=e()*zt,t.add(g),this.addObstacle(u,f,4)}for(let d=0;d<6;d++){const u=d/6*zt+.3,f=Math.cos(u)*42,g=Math.sin(u)*42,x=tt(2.4,9+e()*5,2.4,a,f,this.heightFn(f,g)+(9+e()*5)/2,g);x.rotation.y=e()*.4,t.add(x);const m=new st(new Ae(1.8,3),new ge({map:Fs(d%3),color:13215487,transparent:!0,opacity:.5,blending:fe,depthWrite:!1}));m.position.set(f,this.heightFn(f,g)+4,g+1.3),t.add(m),this.addObstacle(f,g,2)}this._addTrees(t,e,20,30,65,i,"dead"),this._addRocks(t,e,28,12,66,i);for(const[d,u]of[[18,26],[-22,20],[26,-38],[-26,-34]])t.add(zo(d,this.heightFn(d,u),u,e,1.2,d===18)),this.addObstacle(d,u,1.6);this.spawnPickup(new C(0,3.6,-36),"relic",1,{big:!0}),this.spawnPickup(new C(30,this.heightFn(30,20)+.8,20),"relic",1,{big:!0})}_buildThrone(t,e,n,i){for(let c=0;c<10;c++){const l=new st(new Pn(4+e()*8,12),B("obsidian"));l.rotation.x=-Math.PI/2,l.position.set((e()-.5)*100,this.heightFn(0,0)+.02,(e()-.5)*100),t.add(l)}for(let c=0;c<7;c++){const l=c%2?1:-1,h=30-c*11,d=new et;d.position.set(l*30,this.heightFn(l*30,h),h);for(let u=0;u<6;u++){const f=tt(1.4,1.2,4.2,B("boneDark"),0,8+u*1.5,0);f.rotation.z=-l*(.55+u*.12),f.position.x=-l*u*2,d.add(f)}d.rotation.y=l*.2,t.add(d)}const o=new et;o.position.set(0,0,-34);for(let c=0;c<5;c++)o.add(tt(24-c*3,.8,4,B("obsidian"),0,.4+c*.8,6+c*2));o.add(tt(18,1.2,14,B("obsidian"),0,4.6,-2)),o.add(tt(8,1,6,B("obsidian"),0,5.6,-5)),o.add(tt(8,10,1.2,B("obsidian"),0,10.5,-8)),o.add(tt(1.2,7,6,B("obsidian"),-4,8.5,-5)),o.add(tt(1.2,7,6,B("obsidian"),4,8.5,-5));for(let c=0;c<9;c++){const l=new st(new re(.32,3+e()*3,5),B("bone"));l.position.set(-4+c,15.5+e()*1.5,-8.4),l.rotation.z=(c-4)*.13,o.add(l)}const r=new Xe(16730730,22,30,2);r.position.set(0,12,-8),o.add(r);const a=new st(new Pn(9,36),new ge({color:12600426,transparent:!0,opacity:.15,blending:fe,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,4.3,-6),o.add(a),t.add(o),this.addObstacle(0,-34,12),yn(t,"THE THRONE OF ASH",0,21,-34,1.2);for(let c=0;c<14;c++){const l=c/14*zt+e()*.1,h=44+e()*20,d=Math.cos(l)*h,u=Math.sin(l)*h,f=8+e()*22,g=new st(new re(1.2+e()*2,f,5),B("obsidian"));g.position.set(d,this.heightFn(d,u)+f/2,u),g.rotation.z=(e()-.5)*.2,t.add(g),this.addObstacle(d,u,2.6)}for(let c=0;c<24;c++){const[l,h]=n(15,60),d=new st(new Ie(1.5+e()*3,7,5),B("groundRuin"));d.position.set(l,this.heightFn(l,h)-.3,h),d.scale.y=.3,d.receiveShadow=!0,t.add(d)}this._addTrees(t,e,18,34,66,i,"dead");for(const[c,l]of[[-22,18],[24,22],[18,-10],[-26,-6]])t.add(zo(c,this.heightFn(c,l),l,e,1.5,c===-22)),this.addObstacle(c,l,1.8);this.boss=this.spawnEnemy("lord",0,-26,{level:4,patrol:!1}),this.boss.root.rotation.y=0;for(let c=0;c<4;c++){const[l,h]=n(20,40);this.spawnEnemy("crawler",l,h,{level:4})}vi(t,-12,0,40,{intensity:22,distance:14}),vi(t,12,0,40,{intensity:22,distance:14}),Oo(t,{count:120,area:50,height:12,color:16743018,size:.09,speed:.8,spin:.03,y:1})}_buildThroneExtra(){}_addTrees(t,e,n,i,o,r,a){const c=[];if(a==="pine"){for(let d=0;d<3;d++)c.push(ea(e,8+d*2));const l=B("bark"),h=B("pine");c.forEach((d,u)=>{const f=new Ji(d.trunk,l,Math.ceil(n/3)),g=new Ji(d.foliage,h,Math.ceil(n/3));let x=0;const m=new ie;for(let p=u;p<n;p+=3){let b,_,v=!1;for(let T=0;T<30&&!v;T++){const E=e()*zt,I=i+e()*(o-i);b=Math.cos(E)*I,_=Math.sin(E)*I,v=!r.some(M=>Be(b,_,M.x,M.z)<M.r)}if(!v)continue;const A=.7+e()*.8;m.compose(new C(b,this.heightFn(b,_),_),new Cn().setFromEuler(new Ge(0,e()*zt,(e()-.5)*.06)),new C(A,A,A)),f.setMatrixAt(x,m),g.setMatrixAt(x,m),x++,this.addObstacle(b,_,.6*A)}f.count=x,g.count=x,f.castShadow=!0,g.castShadow=!0,g.receiveShadow=!0,t.add(f,g)})}else{for(let h=0;h<3;h++)c.push($g(e,6+h*2.5));const l=B("barkDark");c.forEach((h,d)=>{const u=new Ji(h,l,Math.ceil(n/3));let f=0;const g=new ie;for(let x=d;x<n;x+=3){let m,p,b=!1;for(let v=0;v<30&&!b;v++){const A=e()*zt,T=i+e()*(o-i);m=Math.cos(A)*T,p=Math.sin(A)*T,b=!r.some(E=>Be(m,p,E.x,E.z)<E.r)}if(!b)continue;const _=.8+e()*.9;g.compose(new C(m,this.heightFn(m,p),p),new Cn().setFromEuler(new Ge(0,e()*zt,(e()-.5)*.08)),new C(_,_,_)),u.setMatrixAt(f,g),f++,this.addObstacle(m,p,.45*_)}u.count=f,u.castShadow=!0,u.receiveShadow=!0,t.add(u)})}}_addRocks(t,e,n,i,o,r){const a=[];for(let l=0;l<3;l++)a.push(Gc(e));const c=B("stoneDark");a.forEach((l,h)=>{const d=new Ji(l,c,Math.ceil(n/3));let u=0;const f=new ie;for(let g=h;g<n;g+=3){let x,m,p=!1;for(let _=0;_<25&&!p;_++){const v=e()*zt,A=i+e()*(o-i);x=Math.cos(v)*A,m=Math.sin(v)*A,p=!r.some(T=>Be(x,m,T.x,T.z)<T.r)}if(!p)continue;const b=.5+e()*1.8;f.compose(new C(x,this.heightFn(x,m)+b*.25,m),new Cn().setFromEuler(new Ge(e()*.4,e()*zt,e()*.4)),new C(b,b*(.5+e()*.7),b)),d.setMatrixAt(u,f),u++,b>1.1&&this.addObstacle(x,m,b*.65)}d.count=u,d.castShadow=!0,d.receiveShadow=!0,t.add(d)})}_addReeds(t,e,n){const i=new re(.05,1.2,4);i.translate(0,.6,0);const o=new Ji(i,B("foliage"),n),r=new ie;for(let a=0;a<n;a++){const c=e()*zt,l=12+e()*18,h=Math.cos(c)*l,d=Math.sin(c)*l+2;r.compose(new C(h,this.heightFn(h,d)+.05,d),new Cn().setFromEuler(new Ge((e()-.5)*.2,e()*zt,(e()-.5)*.2)),new C(1,.7+e()*.8,1)),o.setMatrixAt(a,r)}t.add(o)}applyLighting(t){const e=this.game,n={hub:{hemi:4868698,ground:2760728,hemiInt:.55,sun:11124960,sunInt:1.35,fog:.0055,sunPos:[-40,55,30]},forest:{hemi:3753042,ground:1578770,hemiInt:.5,sun:10467530,sunInt:.9,fog:.016,sunPos:[-35,50,-40]},village:{hemi:3621706,ground:1382168,hemiInt:.45,sun:8955060,sunInt:.7,fog:.02,sunPos:[-30,45,-40]},ruins:{hemi:3880272,ground:1446684,hemiInt:.5,sun:12428502,sunInt:.85,fog:.014,sunPos:[35,50,-30]},throne:{hemi:4860470,ground:1708052,hemiInt:.55,sun:13666970,sunInt:.95,fog:.018,sunPos:[0,35,30]}},i=n[t]||n.hub;e.hemi&&(e.hemi.color.set(i.hemi),e.hemi.groundColor.set(i.ground),e.hemi.intensity=i.hemiInt),e.sun&&(e.sun.color.set(i.sun),e.sun.intensity=i.sunInt,e.sun.position.set(...i.sunPos)),this.scene.fog&&(this.scene.fog.density=i.fog,this.scene.fog.color.set(t==="throne"?"#2a171f":t==="ruins"?"#1f1c26":t==="forest"?"#20272a":t==="village"?"#1a2225":"#22252b")),e.applySkyFor(t)}spawnEnemy(t,e,n,i={}){const o=new hx(t,this,e,n,i);return this.enemies.push(o),o}removeEnemy(t){const e=this.enemies.indexOf(t);e>=0&&this.enemies.splice(e,1),this.scene.remove(t.root),t.root.traverse(n=>{var i,o;n.geometry&&((o=(i=n.geometry).dispose)==null||o.call(i))})}alertEnemies(t,e,n=null){for(const i of this.enemies)i===n||i.dead||Be(t.x,t.z,i.position.x,i.position.z)<e&&i.state==="idle"&&(i.state="chase",i.cooldown=Ct(.2,1.2))}spawnProjectile(t,e,{color:n=12160255,speed:i=11,damage:o=20,owner:r=null,radius:a=.4}={}){const c=new et,l=new st(new Ii(a*.6,1),qe(n,2.5));c.add(l);const h=new dn(new sn({map:Tn("rgba(255,255,255,1)"),color:n,transparent:!0,opacity:.8,blending:fe,depthWrite:!1}));h.scale.setScalar(a*6),c.add(h),c.position.copy(t),this.scene.add(c),this.projectiles.push({obj:c,vel:e.clone().multiplyScalar(i),life:4,damage:o,radius:a,owner:r,color:n})}spawnShockwave(t,e,n,i){this.shockwaves.push({pos:t.clone(),radius:e,damage:n,owner:i,time:.42,hit:!1,max:.42})}spawnPickup(t,e,n=1,i={}){const o={shard:11898111,hide:12946011,relic:9425347,ember:16751447,soul:14217471}[e]||16777215,r=new et;r.position.copy(t);const a=new st(i.big?new os(.32,0):new os(.16,0),qe(o,i.big?3:2.2));r.add(a);const c=new dn(new sn({map:Tn("rgba(255,255,255,1)"),color:o,transparent:!0,opacity:.7,blending:fe,depthWrite:!1}));if(c.scale.setScalar(i.big?2.6:1.2),r.add(c),i.big){const h=il(1.4,o,.5);h.position.y=-t.y+this.getHeight(t.x,t.z)+.05,r.add(h);const d=new Xe(o,6,7,2);d.position.y=.5,r.add(d),yn(this.group,"RELIC",t.x,t.y+1.6,t.z,.6)}this.scene.add(r);const l={obj:r,type:e,count:n,core:a,glow:c,big:!!i.big,baseY:t.y,t:0,mode:"idle",vel:null,settled:!0,life:0};return this.pickups.push(l),l}dropMaterial(t,e,n=1,{spread:i=1.2}={}){for(let o=0;o<n;o++){const r=Ct(0,zt),a=Ct(.2,i),c=new C(t.x+Math.cos(r)*a,t.y+.8,t.z+Math.sin(r)*a),l=this.spawnPickup(c,e,1,{});l.mode="drop",l.vel=new C(Math.cos(r)*Ct(1,3),Ct(3,5),Math.sin(r)*Ct(1,3)),l.settled=!1}}onEnemyKilled(t){var e;this.game.onEnemyKilled(t),t.isBoss?this.dropMaterial(t.position,"soul",3,{}):(this.dropMaterial(t.position,t.def.material,fx(1,((e=t.def.dropCount)==null?void 0:e[1])||2)),Math.random()<.3&&this.dropMaterial(t.position,"ember",1)),this.alertEnemies(t.position,10)}update(t,e){this.player=e,this.elapsed+=t,Xg(t,this.elapsed,e==null?void 0:e.position);for(const n of[...this.enemies])n.update(t);for(let n=this.projectiles.length-1;n>=0;n--){const i=this.projectiles[n];i.life-=t,i.obj.position.addScaledVector(i.vel,t),i.obj.rotation.x+=t*6,i.obj.rotation.y+=t*5;const o=e&&!e.dead&&i.obj.position.distanceTo(e.position.clone().add(new C(0,1,0)))<i.radius+.65,r=this.getHeight(i.obj.position.x,i.obj.position.z);o&&(e.takeDamage(i.damage,i.owner),this.game.fx.hit(i.obj.position,i.color,!1)),(i.life<=0||o||i.obj.position.y<r+.1||!this.inBounds(i.obj.position.x,i.obj.position.z))&&(o||this.game.fx.burst(i.obj.position,i.color,8,2.5,.2),this.scene.remove(i.obj),i.obj.traverse(a=>{var c,l;(l=(c=a.geometry)==null?void 0:c.dispose)==null||l.call(c)}),this.projectiles.splice(n,1))}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];i.time-=t,i.time<=0&&(e&&!e.dead&&Be(i.pos.x,i.pos.z,e.position.x,e.position.z)<i.radius&&e.takeDamage(i.damage,i.owner),this.shockwaves.splice(n,1))}for(let n=this.pickups.length-1;n>=0;n--){const i=this.pickups[n];if(i.t+=t,!i.settled){i.vel.y-=14*t,i.obj.position.addScaledVector(i.vel,t);const r=this.getHeight(i.obj.position.x,i.obj.position.z)+.18;i.obj.position.y<r&&(i.obj.position.y=r,i.settled=!0,i.t=0)}i.obj.position.y=(i.settled,i.obj.position.y),i.core.rotation.y+=t*2.2,i.core.rotation.x=Math.sin(i.t*1.5)*.3;const o=i.settled?Math.sin(i.t*2.4)*.12:0;if(i.core.position.y=o,i.glow.position.y=o,e&&!e.dead){const r=i.obj.position;if(Be(r.x,r.z,e.position.x,e.position.z)<3.6&&i.t>.35){const c=new C(e.position.x-r.x,e.position.y+1.2-r.y,e.position.z-r.z),l=c.length();if(c.normalize(),i.obj.position.addScaledVector(c,Math.min(l,t*9)),l<.9){this.game.addMaterial(i.type,i.count),this.game.audio.pickup(),this.game.fx.soul(r,{shard:11898111,relic:9425347,ember:16751447,hide:12946011,soul:14217471}[i.type]||16777215),this.scene.remove(i.obj),this.pickups.splice(n,1);continue}}}i.big&&(i.glow.material.opacity=.5+Math.sin(this.elapsed*2+i.baseY)*.15)}if(this.rift){const n=this.elapsed;this.rift.children.forEach((a,c)=>{var l;a.isMesh&&((l=a.geometry)==null?void 0:l.type)==="IcosahedronGeometry"&&(a.rotation.y=n*.8,a.rotation.x=n*.3,a.position.y=1.4+Math.sin(n*1.3)*.15)});const i=this.rift.userData.core;i&&(i.rotation.y+=t*1.2);const o=this.rift.userData.rune;o!=null&&o.userData.runePlane&&(o.userData.runePlane.rotation.z+=t*.2);const r=this.rift.userData.beam;r&&(r.material.opacity=.2+Math.sin(n*2)*.06)}for(const n of this.labels){if(!n)continue;const i=e?Be(n.position.x,n.position.z,e.position.x,e.position.z):0;n.material.opacity=$t(1.2-i/26,0,.8)}this.zoneId==="throne"&&this.boss&&!this.bossTriggered&&!this.boss.dead&&e&&Be(e.position.x,e.position.z,this.boss.position.x,this.boss.position.z)<26&&(this.bossTriggered=!0,this.boss.state="roar",this.boss.stateTime=0,this.game.audio.roar(!0),this.game.onBossIntro(this.boss)),this.waterMat&&(this.waterMat.opacity=.82+Math.sin(this.elapsed*.7)*.04);for(const n of this.npcs);}}function fx(s,t){return Math.floor(Ct(s,t+1))}const px=s=>s*s,oa=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2;function mx(){return new he({color:11120052,metalness:.9,roughness:.34})}function gx(){return new he({color:6251627,metalness:.9,roughness:.42})}function Wo(){return new he({color:12886366,metalness:.95,roughness:.3})}function Qt(s,t,e,n=0,i=0,o=0){const r=new st(t,e);return r.position.set(n,i,o),r.castShadow=!0,r.receiveShadow=!0,s.add(r),r}function Xc(s,t,e){const n=new Qs,i=t/2;n.moveTo(-i,.14),n.lineTo(i,.14),n.lineTo(i*.72,s*.86),n.lineTo(0,s),n.lineTo(-i*.72,s*.86),n.lineTo(-i,.14);const o=new xs(n,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.008,bevelSegments:1});return o.translate(0,0,-e/2),o}class xx{constructor(){this.root=new et,this.root.name="knight",this.rollPivot=new et,this.rollPivot.position.y=.95,this.root.add(this.rollPivot),this.visual=new et,this.visual.position.y=-.95,this.rollPivot.add(this.visual),this.hips=new et,this.hips.position.y=.95,this.visual.add(this.hips),this.torso=new et,this.torso.position.y=.06,this.hips.add(this.torso),this.joints={hips:this.hips,torso:this.torso,shoulderR:null,elbowR:null,shoulderL:null,elbowL:null,hipR:null,kneeR:null,hipL:null,kneeL:null},this.baseY=.95,this.weapon=null,this.weaponId="longsword",this.weaponTier=0,this.focusGlow=0,this.time=0,this.walkPhase=0,this.build(),this.setWeapon("longsword")}build(){const t=mx(),e=gx(),n=Wo(),i=B("leather"),o=B("metalDark");B("clothRed"),B("leatherDark"),Qt(this.hips,new bt(.4,.2,.28),i,0,.02,0),Qt(this.hips,new bt(.34,.08,.3),n,0,.12,0),Qt(this.hips,new bt(.44,.07,.32),B("leatherDark"),0,.05,0),Qt(this.hips,new bt(.1,.1,.05),n,0,.05,.17);for(const M of[-1,1]){const y=Qt(this.hips,new bt(.17,.26,.05),t,M*.13,-.12,.13);y.rotation.x=.12,Qt(this.hips,new bt(.18,.04,.06),n,M*.13,-.25,.13)}Qt(this.hips,new Xt(.24,.29,.24,8,1,!0),o,0,-.1,0),Qt(this.torso,new bt(.5,.42,.3),t,0,.36,0).scale.set(1,1,1),Qt(this.torso,new bt(.36,.2,.24),o,0,.13,0),Qt(this.torso,new bt(.2,.3,.03),e,0,.38,.16),Qt(this.torso,new bt(.06,.32,.03),n,0,.38,.18),Qt(this.torso,new Xt(.14,.19,.13,8),e,0,.59,0);const a=new he({color:6035991,roughness:.95}),c=new st(new Ae(.44,.72),a);c.position.set(0,.18,.19),c.castShadow=!0,this.torso.add(c);const l=new st(new Ae(.2,.2),new ge({map:Os("#5c1a17","#d2ae68","✠"),transparent:!0}));l.position.set(0,.33,.2),this.torso.add(l),Qt(this.torso,new bt(.44,.38,.06),e,0,.36,-.16),this.head=new et,this.head.position.set(0,.68,0),this.torso.add(this.head),this.joints.head=this.head,Qt(this.head,new Xt(.08,.09,.12,7),o,0,.02,0),Qt(this.head,new Ie(.17,12,10),t,0,.17,0).scale.set(.92,1.08,1.02),Qt(this.head,new bt(.03,.08,.28),n,0,.3,-.01);const d=Qt(this.head,new bt(.26,.11,.08),e,0,.15,.14);d.rotation.x=.12,Qt(this.head,new bt(.2,.024,.03),new ge({color:657932}),0,.165,.19);const u=new ge({color:16769456});Qt(this.head,new bt(.022,.012,.01),u,-.055,.175,.2),Qt(this.head,new bt(.022,.012,.01),u,.055,.175,.2);for(const M of[-1,1]){const y=Qt(this.head,new bt(.06,.16,.15),t,M*.145,.12,.02);y.rotation.z=M*.1}const f=new he({color:5903892,roughness:.95});for(let M=0;M<4;M++){const y=Qt(this.head,new bt(.05,.07,.2+M*.01),f,0,.31-M*.015,-.06-M*.05);y.rotation.x=-.25-M*.18}const g=M=>{const y=M,L=new et;L.position.set(y*.32,.48,0),this.torso.add(L),Qt(L,new Ie(.19,10,8),t,y*.02,.03,0).scale.set(1.1,.72,1.05);for(let z=0;z<2;z++){const q=Qt(L,new bt(.24-z*.035,.05,.26-z*.035),e,y*.03,-.08-z*.06,0);q.rotation.z=y*-.08}Qt(L,new bt(.26,.022,.26),n,y*.02,-.02,0),Qt(L,new Xt(.065,.055,.32,6),o,0,-.17,0);const V=new et;V.position.y=-.32,L.add(V),Qt(V,new Ie(.075,8,6),t,0,0,.01).scale.set(.9,.9,1),Qt(V,new Xt(.055,.05,.3,6),o,0,-.15,0),Qt(V,new Xt(.062,.048,.18,6),t,0,-.23,0);const D=new et;return D.position.y=-.31,V.add(D),Qt(D,new bt(.09,.1,.09),e,0,0,0),{shoulder:L,elbow:V,hand:D}},x=g(-1),m=g(1);this.joints.shoulderR=x.shoulder,this.joints.elbowR=x.elbow,this.joints.shoulderL=m.shoulder,this.joints.elbowL=m.elbow,this.handR=x.hand,this.handL=m.hand,this.shield=this.buildShield(),m.elbow.add(this.shield),this.shield.position.set(.1,-.26,.05),this.shield.rotation.set(.1,.25,.1);const p=M=>{const y=new et;y.position.set(M*.15,-.02,0),this.hips.add(y),Qt(y,new Xt(.085,.07,.42,6),o,0,-.21,0),Qt(y,new bt(.16,.28,.17),t,0,-.17,.02),Qt(y,new bt(.17,.04,.18),n,0,-.03,.02);const L=new et;L.position.y=-.44,y.add(L),Qt(L,new Ie(.085,8,6),t,0,0,.02).scale.set(.9,.95,1),Qt(L,new Xt(.07,.055,.4,6),o,0,-.2,0),Qt(L,new Xt(.075,.06,.2,6),t,0,-.28,0);const V=Qt(L,new bt(.13,.09,.29),e,0,-.44,.07);return V.rotation.x=.02,Qt(L,new bt(.14,.03,.3),n,0,-.4,.07),{hip:y,knee:L}},b=p(-1),_=p(1);this.joints.hipR=b.hip,this.joints.kneeR=b.knee,this.joints.hipL=_.hip,this.joints.kneeL=_.knee;const v=new Ae(.72,1.25,5,10);v.translate(0,-.625,0);const A=new he({color:5904149,roughness:.96,side:we});this.cape=new st(v,A),this.cape.position.set(0,.52,-.18),this.cape.castShadow=!0,this.torso.add(this.cape),this.capeBase=v.attributes.position.array.slice();const T=new st(new Ae(.22,.3),new ge({map:Os("#5a1715","#c9a35c","✠"),transparent:!0,side:we}));T.position.set(0,-.42,-.012),T.rotation.y=Math.PI,this.cape.add(T);const E=new ge({color:16757866});Qt(this.hips,new bt(.09,.12,.09),B("iron"),.2,-.02,.12);const I=new st(new bt(.05,.07,.05),E);I.position.set(.2,-.02,.17),this.hips.add(I),this.hipLight=new Xe(16752720,3.2,7,2),this.hipLight.position.set(.25,.2,.4),this.hips.add(this.hipLight),this.aura=new dn(new sn({map:Tn("rgba(255,215,140,0.9)"),color:16765578,transparent:!0,opacity:0,blending:fe,depthWrite:!1})),this.aura.position.y=1,this.aura.scale.set(2.6,2.9,1),this.root.add(this.aura),this.root.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)})}buildShield(){const t=new Qs,e=.3,n=.42;t.moveTo(-e,n),t.quadraticCurveTo(0,n+.12,e,n),t.lineTo(e,-n*.45),t.quadraticCurveTo(e*.7,-n*.95,0,-n-.12),t.quadraticCurveTo(-e*.7,-n*.95,-e,-n*.45),t.closePath();const i=new xs(t,{depth:.035,bevelEnabled:!0,bevelSize:.018,bevelThickness:.015,bevelSegments:2}),o=new et,r=new st(i,new he({color:7238266,metalness:.9,roughness:.4}));r.castShadow=!0,r.receiveShadow=!0,o.add(r);const a=new st(new Ae(.34,.46),new he({color:6035991,roughness:.85,map:Os("#5c1a17","#d2ae68","✠")}));a.position.z=.045,o.add(a);const c=new st(new Ie(.07,8,6),Wo());c.position.z=.075,c.scale.z=.6,o.add(c);const l=new st(i,Wo());return l.scale.set(1.06,1.06,.9),l.position.z=-.02,o.add(l),o.scale.setScalar(1),o}setWeapon(t,e=this.weaponTier){this.weaponId=t,this.weaponTier=e,this.weapon&&this.handR.remove(this.weapon);const n=new et,i=new he({color:12830670,metalness:.98,roughness:.18,emissive:0}),o=new he({color:4079943,metalness:.9,roughness:.4}),r=B("leatherDark"),a=Wo();let c;if(t==="greatsword"){c=new st(Xc(1.55,.17,.045),i),c.position.y=.22,n.add(c);for(const u of[-1,1]){const f=new st(new bt(.018,1.1,.012),o);f.position.set(u*.035,.82,.026),n.add(f)}const l=new st(new bt(.44,.055,.08),o);l.position.y=.2,n.add(l);const h=new st(new Xt(.036,.04,.34,8),r);h.position.y=.02,n.add(h);const d=new st(new Ie(.065,8,6),a);d.position.y=-.16,n.add(d),n.scale.setScalar(1.06)}else if(t==="spear"){const l=new st(new Xt(.026,.03,2.5,8),B("woodDark"));l.position.y=.95,n.add(l);const h=new st(new re(.06,.36,4),i);h.position.y=2.36,h.scale.z=.45,n.add(h);const d=new st(new Xt(.055,.04,.12,8),a);d.position.y=2.16,n.add(d);const u=new st(new Xt(.1,.1,.04,8),o);u.position.y=2.2,n.add(u);for(let f=0;f<3;f++){const g=new st(new bt(.02,.18,.02),B("clothCream"));g.position.set(.05*(f-1),2.06,-.05),n.add(g)}}else{c=new st(Xc(1.05,.105,.03),i),c.position.y=.16,n.add(c);const l=new st(new bt(.012,.76,.01),o);l.position.set(0,.6,.022),n.add(l);const h=new st(new bt(.3,.045,.06),a);h.position.y=.15,n.add(h);const d=new st(new bt(.32,.025,.03),o);d.position.y=.13,n.add(d);const u=new st(new Xt(.028,.031,.22,8),r);u.position.y=.03,n.add(u);const f=new st(new Ie(.045,8,6),a);f.position.y=-.09,n.add(f)}this.bladeMaterial=i,this.weapon=n,this.weaponMount=new et,this.weaponMount.add(n),this.handR.add(this.weaponMount),this.weaponMount.rotation.x=Math.PI*.92,this.weaponMount.position.z=.02,this.tierGlow=0}setTier(t){if(this.weaponTier=t,this.bladeMaterial){const e=new Vt(16777215).lerp(new Vt(10473727),t*.18);this.bladeMaterial.color.copy(e)}}setFocusReady(t){this.focusGlow=t?1:0}resetPose(){const t=this.joints;t.torso.rotation.set(0,0,0),t.head.rotation.set(0,0,0),t.shoulderR.rotation.set(0,0,0),t.elbowR.rotation.set(0,0,0),t.shoulderL.rotation.set(0,0,0),t.elbowL.rotation.set(0,0,0),t.hipR.rotation.set(0,0,0),t.kneeR.rotation.set(0,0,0),t.hipL.rotation.set(0,0,0),t.kneeL.rotation.set(0,0,0),this.rollPivot.rotation.set(0,0,0),this.visual.rotation.set(0,0,0),this.visual.position.y=-.95,this.weaponMount.rotation.set(Math.PI*.92,0,0)}poseTargets(t,e){const n={torso:[0,0,0],head:[0,0,0],shoulderR:[0,0,0],elbowR:[0,0,0],shoulderL:[0,0,0],elbowL:[0,0,0],hipR:[0,0,0],kneeR:[0,0,0],hipL:[0,0,0],kneeL:[0,0,0],mount:[Math.PI*.92,0,0],roll:[0,0,0],lift:0},i=t.type;if(i==="idle"||i==="move"){const r=t.speed>.2,a=$t(t.speed/5,0,1.3);this.walkPhase+=e*(4.6+a*3.4)*(r?1:0);const c=Math.sin(this.walkPhase)*(r?.58*$t(a,.35,1.1):0),l=Math.cos(this.walkPhase)*(r?.48*$t(a,.35,1.1):0);n.hipR=[c,0,-.03],n.hipL=[-c,0,.03],n.kneeR=[r?Math.max(.06,-l*.9+.2):.06,0,0],n.kneeL=[r?Math.max(.06,l*.9+.2):.06,0,0],n.shoulderR=[-c*.45-.04,0,-.09],n.shoulderL=[c*.45-.02,0,.09],n.elbowR=[-.18-Math.max(0,c)*.2,0,0],n.elbowL=[-.35,0,0],n.torso=[r?.09+Math.sin(this.walkPhase*2)*.02:.015+Math.sin(this.time*1.6)*.012,r?-c*.12:0,0],n.head=[r?-.05:.02,Math.sin(this.time*.35)*.08,0],n.lift=r?Math.abs(Math.sin(this.walkPhase))*.035:Math.sin(this.time*1.6)*.006,n.mount=[Math.PI*.94,0,.06]}else if(i==="block")n.torso=[.06,.18,0],n.shoulderL=[-1.45,.2,.55],n.elbowL=[-1.35,0,0],n.shoulderR=[-.35,0,-.45],n.elbowR=[-1.1,0,0],n.hipR=[-.12,0,-.06],n.hipL=[.18,0,.08],n.kneeR=[.3,0,0],n.kneeL=[.18,0,0],n.head=[.04,-.1,0],n.mount=[Math.PI*.55,0,.7];else if(i==="attack"){const r=t.progress,a=this.attackPose(t.heavy,t.combo,r);Object.assign(n,a)}else if(i==="special"){const r=t.progress;Object.assign(n,this.specialPose(r,t.weaponId))}else if(i==="dodge"){const r=t.progress,a=oa($t(r/.82,0,1));n.roll=[-a*zt,0,0],n.lift=Math.sin(a*Math.PI)*.42,n.shoulderR=[-.8,0,-.5],n.elbowR=[-1.5,0,0],n.shoulderL=[-1.1,0,.6],n.elbowL=[-1.6,0,0],n.hipR=[.8,0,0],n.hipL=[.8,0,0],n.kneeR=[1.2,0,0],n.kneeL=[1.2,0,0],n.torso=[.3,0,0],n.mount=[Math.PI*.7,0,.4]}else if(i==="hurt"){const r=t.progress,a=Math.sin(r*Math.PI);n.torso=[-.18*a,.3*a,0],n.head=[-.2*a,-.3*a,0],n.shoulderR=[-.3,0,-.4],n.elbowR=[-.5,0,0],n.shoulderL=[.2,0,.4],n.elbowL=[-.6,0,0],n.lift=-.04*a,n.mount=[Math.PI,0,.2]}else if(i==="drink")n.shoulderL=[-1.9,0,.9],n.elbowL=[-2.1,0,0],n.head=[-.25,0,0],n.torso=[.02,0,0],n.mount=[Math.PI*.94,0,.06];else if(i==="death"){const r=t.progress;n.roll=[-Math.min(1,px(r)*1.25)*Math.PI*.52,0,0],n.lift=-Math.min(.55,r*.8),n.shoulderR=[.4,0,-.6],n.shoulderL=[.3,0,.7],n.hipR=[-.4,0,0],n.hipL=[.2,0,0],n.torso=[.1,.2,0],n.mount=[Math.PI*.7,0,.3]}const o=this.joints;for(const r of["torso","head","shoulderR","elbowR","shoulderL","elbowL","hipR","kneeR","hipL","kneeL"]){const a=n[r];o[r].rotation.x=ze(o[r].rotation.x,a[0],18,e),o[r].rotation.y=ze(o[r].rotation.y,a[1],18,e),o[r].rotation.z=ze(o[r].rotation.z,a[2],18,e)}this.rollPivot.rotation.x=ze(this.rollPivot.rotation.x,n.roll[0],22,e),this.rollPivot.rotation.y=ze(this.rollPivot.rotation.y,n.roll[1],22,e),this.rollPivot.rotation.z=ze(this.rollPivot.rotation.z,n.roll[2],22,e),this.visual.position.y=ze(this.visual.position.y,-.95+n.lift,14,e),this.weaponMount&&(this.weaponMount.rotation.x=ze(this.weaponMount.rotation.x,n.mount[0],22,e),this.weaponMount.rotation.y=ze(this.weaponMount.rotation.y,n.mount[1],22,e),this.weaponMount.rotation.z=ze(this.weaponMount.rotation.z,n.mount[2],22,e))}attackPose(t,e,n){if(this.weaponId==="spear"){const r={torso:[.02,.55,0],shoulderR:[-.6,.4,-.8],elbowR:[-1.5,0,0],shoulderL:[-1,.4,.6],elbowL:[-1.3,0,0],mount:[Math.PI*.42,0,.1],hipR:[-.15,0,0],hipL:[.2,0,0],mountY:0},a={torso:[.12,-.45,0],shoulderR:[-1.55,-.2,-.15],elbowR:[-.15,0,0],shoulderL:[.2,0,.5],elbowL:[-.7,0,0],mount:[Math.PI*.56,0,0],hipR:[.25,0,0],hipL:[-.3,0,0],kneeR:[.4,0,0],kneeL:[.25,0,0]},c={torso:[0,0,0],shoulderR:[-.1,0,-.1],elbowR:[-.2,0,0],shoulderL:[-.05,0,.1],elbowL:[-.35,0,0],mount:[Math.PI*.92,0,.06]},l=t?.5:.38,h=t?.62:.58;return this.blendPose([r,a,c],[0,l,h,1],n)}if(t){const r={torso:[-.22,.15,0],shoulderR:[-2.7,0,.1],elbowR:[-.7,0,0],shoulderL:[-.5,0,.4],elbowL:[-1,0,0],mount:[Math.PI*.15,0,0],hipR:[-.2,0,-.05],hipL:[.25,0,.05],kneeR:[.4,0,0],kneeL:[.2,0,0],lift:.03},a={torso:[.55,-.1,0],shoulderR:[-.7,0,.1],elbowR:[-.2,0,0],shoulderL:[-.9,0,.5],elbowL:[-1.2,0,0],mount:[Math.PI*.95,0,0],hipR:[.4,0,0],hipL:[-.35,0,0],kneeR:[.7,0,0],kneeL:[.5,0,0],lift:-.12};return this.blendPose([r,a,{...a,torso:[.3,-.1,0]}],[0,.52,.66,1],n)}const i=[{wind:{torso:[-.06,.55,.06],shoulderR:[-1.6,0,-.9],elbowR:[-.5,0,0],shoulderL:[.2,0,.5],elbowL:[-.8,0,0],mount:[Math.PI*.3,.2,.2],lift:.02},strike:{torso:[.12,-.7,-.08],shoulderR:[-.8,.2,.85],elbowR:[-.1,0,0],shoulderL:[-.4,0,.4],elbowL:[-.9,0,0],mount:[Math.PI*.75,0,0]},rest:{torso:[.05,-.1,0],shoulderR:[-.25,0,-.2],elbowR:[-.35,0,0],shoulderL:[-.1,0,.15],elbowL:[-.4,0,0],mount:[Math.PI*.92,0,.06]}},{wind:{torso:[-.04,-.5,-.08],shoulderR:[-.9,0,.9],elbowR:[-.9,0,0],shoulderL:[.1,0,.4],elbowL:[-.7,0,0],mount:[Math.PI*.7,0,.3],lift:.02},strike:{torso:[.15,.65,.1],shoulderR:[-1.9,-.1,-.8],elbowR:[-.15,0,0],shoulderL:[.5,0,.5],elbowL:[-.8,0,0],mount:[Math.PI*.2,.4,0]},rest:{torso:[.05,.1,0],shoulderR:[-.25,0,-.2],elbowR:[-.35,0,0],shoulderL:[-.1,0,.15],elbowL:[-.4,0,0],mount:[Math.PI*.92,0,.06]}},{wind:{torso:[-.16,.1,0],shoulderR:[-2.5,0,.1],elbowR:[-.7,0,0],shoulderL:[-.4,0,.3],elbowL:[-1,0,0],mount:[Math.PI*.2,0,0],lift:.03},strike:{torso:[.55,0,0],shoulderR:[-.85,0,0],elbowR:[-.15,0,0],shoulderL:[-.6,0,.4],elbowL:[-1,0,0],mount:[Math.PI*.93,0,0],lift:-.08},rest:{torso:[.1,0,0],shoulderR:[-.3,0,-.2],elbowR:[-.4,0,0],shoulderL:[-.1,0,.15],elbowL:[-.4,0,0],mount:[Math.PI*.92,0,.06]}}],o=i[e%i.length];return this.blendPose([o.wind,o.strike,o.rest],[0,.4,.56,1],n)}specialPose(t,e){if(e==="longsword"){const o=$t(t/.7,0,1);return{torso:[.05,0,0],shoulderR:[-1.5,0,.9],elbowR:[-.1,0,0],shoulderL:[-1.4,0,-.9],elbowL:[-.1,0,0],mount:[Math.PI*.55,0,0],hipR:[-.1,0,0],hipL:[.1,0,0],roll:[0,oa(o)*zt*1,0]}}if(e==="greatsword"){const o={torso:[-.3,0,0],shoulderR:[-2.8,0,0],elbowR:[-1.2,0,0],shoulderL:[-2.6,0,0],elbowL:[-1.2,0,0],mount:[Math.PI*.1,0,0],lift:.04},r={torso:[.7,0,0],shoulderR:[-.4,0,0],elbowR:[-.1,0,0],shoulderL:[-.5,0,0],elbowL:[-.6,0,0],mount:[Math.PI*1,0,0],lift:-.16,kneeR:[.8,0,0],kneeL:[.6,0,0]};return this.blendPose([o,r,r],[0,.55,.7,1],t)}const n={torso:[.04,.6,0],shoulderR:[-.4,.6,-.6],elbowR:[-1.6,0,0],mount:[Math.PI*.4,0,0],hipR:[-.3,0,0],hipL:[.3,0,0]},i={torso:[.2,-.3,0],shoulderR:[-1.65,0,-.1],elbowR:[-.05,0,0],mount:[Math.PI*.56,0,0],hipR:[.4,0,0],hipL:[-.4,0,0],kneeR:[.5,0,0],kneeL:[.3,0,0]};return this.blendPose([n,i,i],[0,.35,.6,1],t)}blendPose(t,e,n){const i={torso:[0,0,0],head:[0,0,0],shoulderR:[-.1,0,-.1],elbowR:[-.2,0,0],shoulderL:[-.05,0,.1],elbowL:[-.35,0,0],hipR:[0,0,0],kneeR:[.06,0,0],hipL:[0,0,0],kneeL:[.06,0,0],mount:[Math.PI*.94,0,.06],roll:[0,0,0],lift:0};let o=0;for(;o<e.length-2&&n>e[o+1];)o++;const r=e[o],a=e[o+1]??1;let c=$t((n-r)/Math.max(1e-4,a-r),0,1);c=oa(c);const l=t[Math.min(o,t.length-1)],h=t[Math.min(o+1,t.length-1)],d={...i};for(const u of["torso","head","shoulderR","elbowR","shoulderL","elbowL","hipR","kneeR","hipL","kneeL","mount","roll"]){const f=l[u]||i[u],g=h[u]||i[u];d[u]=[de(f[0],g[0],c),de(f[1],g[1],c),de(f[2],g[2],c)]}return d.lift=de(l.lift||0,h.lift||0,c),d}update(t,e,n=0){this.time+=t;const i={...e,speed:n};if(this.poseTargets(i,t),this.cape){const r=this.cape.geometry.attributes.position,a=this.capeBase,c=Math.sin(this.time*2.1)*.035+Math.sin(this.time*3.7)*.015,l=$t(n/5,0,1.4)*.35,h=Math.sin(this.walkPhase)*$t(n/5,0,1)*.05;for(let d=0;d<r.count;d++){const u=d*3,f=a[u+1],g=a[u],x=$t(-f/1.25,0,1),m=Math.sin(this.time*4.2+f*5+g*4)*.05*x;r.array[u]=g+h*x+Math.sin(this.time*2.3+f*3)*.02*x,r.array[u+1]=f+Math.abs(m)*.2,r.array[u+2]=-.16-x*(.18+l)+c*x*2+m}r.needsUpdate=!0,this.cape.geometry.computeVertexNormals()}const o=this.focusGlow?.3+Math.sin(this.time*4)*.06:0;if(this.aura.material.opacity=ze(this.aura.material.opacity,o,6,t),this.hipLight.intensity=2.8+Math.sin(this.time*5)*.4+Math.sin(this.time*11)*.2,this.bladeMaterial){const r=this.weaponTier>=3?.18+this.focusGlow*.5:this.focusGlow*.35;this.bladeMaterial.emissive.setRGB(.45*r,.62*r,.95*r),this.bladeMaterial.emissiveIntensity=1.2}}}class vx{constructor(t){this.game=t,this.world=t.world,this.model=new xx,this.scene=t.scene,this.scene.add(this.model.root),this.position=this.model.root.position,this.velocity=new C,this.yaw=0,this.targetYaw=0,this.startYaw=0,this.radius=.42,this.maxStamina=100,this.stamina=100,this.focus=0,this.flasks=3,this.maxFlasks=3,this.dead=!1,this.deathTimer=0,this.state="idle",this.stateTime=0,this.attack=null,this.attackCooldown=0,this.comboStep=0,this.comboTimer=0,this.blocking=!1,this.blockStart=0,this.guardBroken=!1,this.dodgeTimer=0,this.dodgeDir=new C,this.invuln=0,this.hurtTimer=0,this.drinkTimer=0,this.drinkApplied=!1,this.special=null,this.specialCooldown=0,this.sprinting=!1,this.lockTarget=null,this.staminaRegenDelay=0,this.footTimer=0,this.lastInput=0,this.stepCount=0,this.hitStop=0,this.shieldHidden=!1,this.maxHealth=100,this.health=100,this.setWeapon(t.state.weapon,{silent:!0}),this.refreshStats(!0),this.spawn(0,8.5)}refreshStats(t=!1){const e=Ln[this.game.state.upgrades.armor]||Ln[0],n=this.maxHealth;this.maxHealth=100+e.hp+this.game.state.bonusHealth,t||this.health<=0?this.health=this.maxHealth:this.health=Math.min(this.maxHealth,this.health+Math.max(0,this.maxHealth-n)),this.maxFlasks=this.game.state.maxFlasks,this.flasks=Math.min(this.flasks,this.maxFlasks)}get armor(){return Ln[this.game.state.upgrades.armor]||Ln[0]}get weapon(){return Sn[this.game.state.weapon]||Sn.longsword}get weaponTier(){return this.game.state.upgrades.weapon}get dmgMult(){return 1+this.weaponTier*.18}spawn(t,e){var n;this.position.set(t,(n=this.world)!=null&&n.getHeight?this.world.getHeight(t,e):0,e),this.model.root.position.copy(this.position),this.velocity.set(0,0,0),this.health=this.maxHealth,this.stamina=this.maxStamina,this.focus=0,this.dead=!1,this.deathTimer=0,this.state="idle",this.attack=null,this.special=null,this.hurtTimer=0,this.dodgeTimer=0,this.lockTarget=null,this.model.resetPose()}setWeapon(t,{silent:e=!1}={}){Sn[t]&&(this.game.state.weapon=t,this.model.setWeapon(t,this.weaponTier),this.model.shield&&(this.model.shield.visible=t==="longsword"),e||this.game.ui.weaponCard())}lockOn(){if(this.lockTarget&&this.lockTarget.alive){const e=this.findTarget(this.lockTarget);if(e){this.lockTarget=e;return}this.lockTarget=null,this.game.ui.toast("Lock released.","◌");return}const t=this.findTarget();t?(this.lockTarget=t,this.game.audio.ui(),this.game.ui.toast(`Locked: ${t.name}`,"◎")):this.game.ui.toast("No quarry in sight.","◌")}findTarget(t=null){const e=this.game.camera.yaw;let n=null,i=1/0;for(const o of this.world.enemies){if(o.dead||o===t)continue;const r=Be(this.position.x,this.position.z,o.position.x,o.position.z);if(r>28)continue;const a=Math.atan2(o.position.x-this.position.x,o.position.z-this.position.z),c=Math.abs((a-e+Math.PI)%zt-Math.PI),l=r+c*9;l<i&&(i=l,n=o)}return n}update(t){const e=this.game,n=e.ui,i=e.input;if(this.game.elapsed=e.elapsed,this.stateTime+=t,this.attackCooldown=Math.max(0,this.attackCooldown-t),this.comboTimer=Math.max(0,this.comboTimer-t),this.invuln=Math.max(0,this.invuln-t),this.hurtTimer=Math.max(0,this.hurtTimer-t),this.specialCooldown=Math.max(0,this.specialCooldown-t),this.staminaRegenDelay=Math.max(0,this.staminaRegenDelay-t),this.hitStop>0){this.hitStop-=t;return}if(this.dead){this.deathTimer+=t,this.updateModel(t,"death",$t(this.deathTimer/2,0,1)),this.position.y=this.world.getHeight(this.position.x,this.position.z),this.deathTimer>1.7&&!this.game.deathScreenShown&&(this.game.deathScreenShown=!0,this.game.onPlayerDeath());return}if(e.controlsBlocked()){this.blocking=!1,this.updateModel(t,"idle",0),this.regen(t,!0);return}this.lockTarget&&(!this.lockTarget.alive||this.lockTarget.dead||Be(this.position.x,this.position.z,this.lockTarget.position.x,this.lockTarget.position.z)>36)&&(this.lockTarget=null),this.game.camera.lockTarget=this.lockTarget,n.setLockReticle(!!this.lockTarget),i.consume("lock")&&this.lockOn(),i.consume("special")&&this.trySpecial(),i.consume("flask")&&this.drinkFlask(),i.consume("weapon1")&&this.trySwitch("longsword"),i.consume("weapon2")&&this.trySwitch("greatsword"),i.consume("weapon3")&&this.trySwitch("spear");const o=e.controlsBlocked()?{x:0,z:0}:i.getMove(),r=e.camera.yaw,a=new C(Math.sin(r),0,Math.cos(r)),c=new C(-Math.cos(r),0,Math.sin(r)),l=new C().addScaledVector(a,o.z).addScaledVector(c,o.x),h=l.length();h>.001&&l.normalize();const d=!["attack","dodge","special","hurt","drink"].includes(this.state),u=i.isHeld("block")&&d;u&&!this.blocking?(this.blocking=!0,this.blockStart=0,this.state="block",this.attack=null):this.blocking&&(this.blockStart+=t,u?this.state="block":(this.blocking=!1,this.state==="block"&&(this.state="idle"))),this.blocking&&(this.staminaRegenDelay=Math.max(this.staminaRegenDelay,.25)),i.consume("dodge")&&d&&this.stamina>18&&this.startDodge(l,h),i.consume("light")&&(d&&this.stamina>8&&!this.blocking?this.startAttack(!1):this.state==="attack"&&this.attack.progress>.34&&(this.attack.buffered="light")),i.consume("heavy")&&(d&&this.stamina>20?this.startAttack(!0):this.state==="attack"&&this.attack.progress>.4&&(this.attack.buffered="heavy")),this.dodgeTimer>0?this.updateDodge(t):this.state==="attack"?this.updateAttack(t,l,h):this.state==="special"?this.updateSpecial(t):this.drinkTimer>0?this.updateDrink(t):this.hurtTimer>0?this.state="hurt":this.state==="block"||(this.state=h>.08?"move":"idle");let f=0;this.sprinting=!1;const g=this.state==="attack";if(["dodge","hurt","drink","special","dead"].includes(this.state))this.state==="attack"||this.state;else{if(g?f=.6:this.blocking?f=h>.05?1.6:0:i.isHeld("sprint")&&h>.1&&this.stamina>1?(f=6.4,this.sprinting=!0,this.stamina=Math.max(0,this.stamina-10*t),this.staminaRegenDelay=.35):f=h>.05?4.2:0,h>.05){const m=f;this.velocity.x=ze(this.velocity.x,l.x*m,11,t),this.velocity.z=ze(this.velocity.z,l.z*m,11,t)}else this.velocity.x=ze(this.velocity.x,0,14,t),this.velocity.z=ze(this.velocity.z,0,14,t);this.position.x+=this.velocity.x*t,this.position.z+=this.velocity.z*t,this.lockTarget&&this.lockTarget.alive?this.targetYaw=Math.atan2(this.lockTarget.position.x-this.position.x,this.lockTarget.position.z-this.position.z):h>.08&&(this.targetYaw=Math.atan2(l.x,l.z)),g||(this.yaw=Ys(this.yaw,this.targetYaw,this.blocking?8:12,t))}this.updateFootsteps(t),this.regen(t,!1),this.world.resolveCircle(this.position,this.radius),this.position.y=this.world.getHeight(this.position.x,this.position.z),this.model.root.position.copy(this.position),this.model.root.rotation.y=this.yaw,this.updateModelFromState(t)}updateFootsteps(t){Math.hypot(this.velocity.x,this.velocity.z)>1.2&&!this.dead&&(this.footTimer-=t,this.footTimer<=0&&(this.footTimer=this.sprinting?.27:.38,this.game.audio.step(!0)))}updateModelFromState(t){const e=this.state==="attack"&&this.attack?this.attack.progress:0;if(this.state==="attack"&&this.attack)this.updateModel(t,"attack",e,this.attack.heavy,this.attack.combo);else if(this.state==="special"&&this.special)this.updateModel(t,"special",this.special.progress,!1,0,this.state);else if(this.state==="dodge")this.updateModel(t,"dodge",this.dodgeProgress||0);else if(this.state==="hurt")this.updateModel(t,"hurt",$t(1-this.hurtTimer/.4,0,1));else if(this.state==="drink")this.updateModel(t,"drink",0);else if(this.state==="block")this.updateModel(t,"block",0);else{const n=Math.hypot(this.velocity.x,this.velocity.z);this.updateModel(t,n>.25?"move":"idle",0,!1,0,null,n)}this.model.setFocusReady(this.focus>=100)}updateModel(t,e,n,i=!1,o=0,r=null,a=0){this.model.update(t,{type:e,progress:n,heavy:i,combo:o,weaponId:this.game.state.weapon},a)}startAttack(t){if(this.dead)return;const e=this.weapon,n=t;this.comboStep=!t&&this.comboTimer>0&&this.state!=="attack"?(this.comboStep+1)%3:t?this.comboStep:this.comboStep,this.state!=="attack"&&(this.comboStep=!t&&this.comboTimer>0?(this.comboStep+1)%3:0);const i=(n?1.08:.66)/e.speed;this.stamina=Math.max(0,this.stamina-(n?27:13)),this.staminaRegenDelay=.65,this.attack={heavy:n,combo:this.comboStep,time:0,duration:i,progress:0,hitDone:!1,buffered:null,hitAt:n?.56:.4},this.state="attack",this.stateTime=0,this.blocking=!1;let o=this.yaw;if(this.lockTarget&&this.lockTarget.alive)o=Math.atan2(this.lockTarget.position.x-this.position.x,this.lockTarget.position.z-this.position.z);else{let r=null,a=4.2;for(const c of this.world.enemies){if(c.dead)continue;const l=Be(this.position.x,this.position.z,c.position.x,c.position.z);if(l>a+c.radius)continue;const h=Math.atan2(c.position.x-this.position.x,c.position.z-this.position.z);Math.abs((h-this.yaw+Math.PI)%zt-Math.PI)<.9&&l<a&&(a=l,r=c)}r&&(o=Math.atan2(r.position.x-this.position.x,r.position.z-this.position.z))}this.yaw=o,this.game.audio.slash(n),n&&this.game.camera.shake(.02)}updateAttack(t,e,n){var o,r;const i=this.attack;if(i.time+=t,i.progress=$t(i.time/i.duration,0,1),this.stateTime=i.time,i.progress>.28&&i.progress<.72){const a=i.heavy?2.3:2.8,c=Math.sin($t((i.progress-.28)/.44,0,1)*Math.PI)*a*t;this.position.x+=Math.sin(this.yaw)*c,this.position.z+=Math.cos(this.yaw)*c}if(!i.hitDone&&i.progress>=i.hitAt&&(i.hitDone=!0,this.resolveHit(i)),i.buffered&&i.progress>.58){const a=i.buffered;i.buffered=null,this.comboTimer=.9,this.startAttack(a==="heavy");return}i.progress>=1&&(this.comboTimer=.9,this.state="idle",this.attack=null,this.stateTime=0,(r=(o=this.model).resetPose)==null||r.call(o)),this.yaw=Ys(this.yaw,this.lockTarget&&this.lockTarget.alive?Math.atan2(this.lockTarget.position.x-this.position.x,this.lockTarget.position.z-this.position.z):this.yaw,18,t),this.model.root.rotation.y=this.yaw}resolveHit(t){const e=this.weapon,n=t.heavy,i=(n?e.heavy:e.damage)*this.dmgMult,o=e.range*(n?1.08:1),r=e.arc*(n?1.05:1),a=Math.random()<.14+this.weaponTier*.01;let c=0;for(const l of this.world.enemies){if(l.dead||Be(this.position.x,this.position.z,l.position.x,l.position.z)>o+l.radius)continue;const d=Math.atan2(l.position.x-this.position.x,l.position.z-this.position.z);if(Math.abs((d-this.yaw+Math.PI)%zt-Math.PI)>r/2+l.radius*.25||Math.abs(l.position.y-this.position.y)>2.8)continue;const f=i*Ct(.92,1.08)*(a?1.65:1),g=l.takeDamage(f,{heavy:n,crit:a});c++,this.focus=Math.min(100,this.focus+(l.def.focusHit||8)*(a?1.3:1)*(n?1.25:1)),this.game.camera.shake(n?.09:.035),(n||g.killed)&&(this.hitStop=.035)}c>0?(this.game.ui.hitmark(),this.game.fx.slash(this.position.clone(),this.yaw,o,n?16751194:16769184,r,n,n?.45:.05),n&&this.game.fx.ring(this.position,16758138,1.6,.3,.1,.4)):this.game.fx.slash(this.position.clone(),this.yaw,o,14274488,r,n,.2);for(let l=this.world.projectiles.length-1;l>=0;l--){const h=this.world.projectiles[l];h.obj.position.distanceTo(this.position.clone().add(new C(0,1.2,0)))<o+.6&&(this.game.fx.burst(h.obj.position,h.color,10,3,.25),this.world.scene.remove(h.obj),this.world.projectiles.splice(l,1))}}startDodge(t,e){const n=new C(t.x,0,t.z);e<.05&&n.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.dodgeDir.copy(n).normalize(),this.dodgeTimer=.62,this.dodgeProgress=0,this.iframes=.38,this.invuln=Math.max(this.invuln,.38),this.stamina=Math.max(0,this.stamina-21),this.staminaRegenDelay=.55,this.state="dodge",this.stateTime=0,this.blocking=!1,this.attack=null,this.yaw=Math.atan2(n.x,n.z),this.game.audio.dodge()}updateDodge(t){this.dodgeTimer-=t,this.dodgeProgress=$t(1-this.dodgeTimer/.62,0,1);const n=9*(1-this.dodgeProgress*.55);this.position.x+=this.dodgeDir.x*n*t,this.position.z+=this.dodgeDir.z*n*t,this.velocity.set(this.dodgeDir.x*2,0,this.dodgeDir.z*2),this.state="dodge",this.dodgeTimer<=0&&(this.state="idle",this.dodgeProgress=0,this.velocity.set(0,0,0),this.model.rollPivot.rotation.x=0,this.model.visual.position.y=-.95)}trySpecial(){if(this.dead||this.focus<100||this.specialCooldown>0){this.focus<100&&this.game.ui.toast("Focus is not yet full.","◈");return}if(["dodge","hurt","special"].includes(this.state))return;const t=this.weapon;this.focus=0,this.blocking=!1,this.state="special",this.stateTime=0,this.specialCooldown=.6,this.special={time:0,duration:1.15,progress:0,hit:!1,weaponId:t.id},this.game.audio.special(),this.game.camera.shake(.08),this.game.ui.objectiveToast(`${t.specialName}`),this.game.fx.ring(this.position,t.specialColor,3,.5,.1,.6),this.lockTarget&&this.lockTarget.alive&&(this.yaw=Math.atan2(this.lockTarget.position.x-this.position.x,this.lockTarget.position.z-this.position.z)),t.id==="greatsword"&&(this.model.weaponMount.rotation.x=Math.PI*.1),t.id==="longsword"&&this.game.fx.slash(this.position.clone(),this.yaw,4,16765578,5.8,!0,0)}updateSpecial(t){const e=this.special;e.time+=t,e.progress=$t(e.time/e.duration,0,1);const n=this.weapon;this.stateTime=e.time,n.id==="spear"&&e.progress>.2&&e.progress<.6&&(this.position.x+=Math.sin(this.yaw)*15*t,this.position.z+=Math.cos(this.yaw)*15*t,this.invuln=Math.max(this.invuln,.1),Math.random()<.5&&this.game.fx.hit(this.position.clone().add(new C(0,1.1,0)),11067647,!1)),!e.hit&&e.progress>=(n.id==="longsword"?.34:n.id==="greatsword"?.58:.36)&&(e.hit=!0,this.doSpecialHit()),e.progress>=1&&(this.state="idle",this.special=null,this.specialCooldown=.4),this.model.root.rotation.y=this.yaw}doSpecialHit(){const t=this.weapon,e=t.specialDamage*this.dmgMult;if(t.id==="longsword"){for(const n of this.world.enemies){if(n.dead)continue;Be(this.position.x,this.position.z,n.position.x,n.position.z)<=t.specialRadius+n.radius&&n.takeDamage(e,{heavy:!0,crit:!1})}this.game.fx.ring(this.position,16765578,t.specialRadius,.6,.08,.9);for(let n=0;n<3;n++)this.game.fx.slash(this.position.clone(),this.yaw+n*zt/3,4.2,16765578,5.9,!0,0);this.game.camera.shake(.12)}else if(t.id==="greatsword"){for(const n of this.world.enemies){if(n.dead)continue;Be(this.position.x,this.position.z,n.position.x,n.position.z)<=t.specialRadius+n.radius&&n.takeDamage(e,{heavy:!0,crit:!1})}this.game.fx.shockwave(this.position,16751194,t.specialRadius),this.game.fx.dustRing(this.position,t.specialRadius),this.game.camera.shake(.22)}else{for(const n of this.world.enemies){if(n.dead)continue;const i=Be(this.position.x,this.position.z,n.position.x,n.position.z),o=Math.atan2(n.position.x-this.position.x,n.position.z-this.position.z),r=Math.abs((o-this.yaw+Math.PI)%zt-Math.PI);i<=6&&r<.55&&(n.takeDamage(e,{heavy:!0,crit:!1}),this.game.fx.hit(n.chest,11067647,!0))}this.game.fx.beam(this.position.clone().add(new C(0,1.1,0)),this.position.clone().add(new C(Math.sin(this.yaw)*6,1.1,Math.cos(this.yaw)*6)),11067647),this.game.camera.shake(.1)}this.game.audio.hit(!0),this.game.ui.hitmark()}drinkFlask(){if(!(this.dead||this.flaskAnimating)){if(this.flasks<=0){this.game.ui.toast("No flask charges remain.","✹");return}if(this.health>=this.maxHealth){this.game.ui.toast("You are already whole.","✹");return}["idle","move","block"].includes(this.state)&&(this.flasks--,this.state="drink",this.drinkTimer=.9,this.drinkApplied=!1,this.attack=null,this.blocking=!1,this.game.audio.heal(),this.game.ui.toast("Ember draught","✹"))}}updateDrink(t){this.drinkTimer-=t;const e=1-this.drinkTimer/.9;if(!this.drinkApplied&&e>.45){this.drinkApplied=!0;const n=Math.min(60,this.maxHealth-this.health);this.health=Math.min(this.maxHealth,this.health+60),this.game.ui.damageNumber(this.position.clone().add(new C(0,1.9,0)),n,{heal:!0}),this.game.fx.heal(this.position)}this.drinkTimer<=0&&(this.state="idle",this.drinkTimer=0)}regen(t,e){(this.staminaRegenDelay<=0||e)&&(this.stamina=Math.min(this.maxStamina,this.stamina+24*t))}takeDamage(t,e=null){var i,o;if(this.dead||this.invuln>0)return this.invuln>0&&(this.game.ui.damageNumber(this.position.clone().add(new C(0,1.8,0)),0,{}),this.game.ui.toast("Dodged","➤")),"dodged";if(this.blocking){let r=!0;if(e&&e.position){const a=Math.atan2(e.position.x-this.position.x,e.position.z-this.position.z);Math.abs((a-this.yaw+Math.PI)%zt-Math.PI)>1.25&&(r=!1)}if(r){if(this.blockStart<.26&&this.stamina>12)return this.focus=Math.min(100,this.focus+24),this.stamina=Math.max(0,this.stamina-6),this.game.audio.parry(),this.game.fx.hit(this.position.clone().add(new C(0,1.4,0)),16774344,!0),this.game.ui.parryText(),this.game.camera.shake(.1),e!=null&&e.setStagger&&e.setStagger(e.isBoss?.7:1.4),"parried";const a=t*1.1;if(this.stamina>=a){this.stamina-=a;const c=t*(this.game.state.weapon==="longsword"?.16:.38)*(1-this.armor.defense);return this.health-=c,this.game.audio.block(),this.game.fx.hit(this.position.clone().add(new C(0,1.35,0)),13222056,!1),this.game.ui.damageNumber(this.position.clone().add(new C(0,1.9,0)),c,{player:!0}),this.game.camera.shake(.07),this.staminaRegenDelay=.7,this.focus=Math.min(100,this.focus+5),this.health<=0&&this.die(),"blocked"}else this.stamina=0,this.blocking=!1,this.state="hurt",this.hurtTimer=.6,this.staminaRegenDelay=1.2,this.game.audio.block(),this.game.ui.toast("Guard broken!","!"),t*=.7}}this.invuln=.6;const n=t*(1-this.armor.defense);return this.health-=n,this.focus=Math.min(100,this.focus+9),this.staminaRegenDelay=.8,this.hurtTimer=.42,this.state="hurt",this.blocking=!1,this.attack=null,this.game.audio.hurt(),this.game.camera.shake(.16),this.game.ui.damageNumber(this.position.clone().add(new C(0,1.9,0)),n,{player:!0}),this.game.fx.hit(this.position.clone().add(new C(0,1.2,0)),16738906,!1),(o=(i=this.game).onPlayerHurt)==null||o.call(i,n),this.health<=0&&this.die(),"hit"}die(){this.dead||(this.dead=!0,this.health=0,this.state="dead",this.deathTimer=0,this.lockTarget=null,this.game.camera.lockTarget=null,this.game.audio.hurt(),this.game.fx.death(this.position,16738906,!1))}trySwitch(t){if(!this.game.state.weapons.includes(t)){this.game.ui.toast("You have not forged this weapon.","⚒");return}t!==this.game.state.weapon&&["idle","move","block"].includes(this.state)&&(this.setWeapon(t),this.attack=null,this.blocking=!1)}addFocus(t){this.focus=$t(this.focus+t,0,100)}}class _x{constructor(t,e){this.camera=t,this.world=e,this.yaw=0,this.pitch=.18,this.distance=5.2,this.targetDistance=5.2,this.target=new C(0,1.5,0),this.smoothTarget=new C(0,1.5,0),this.lockTarget=null,this.shakeAmt=0,this.shakeTime=0,this.baseFov=58,this.mode="follow",this.titleAngle=.6,this.transition=0,this.raycaster=new Ku,this.raycaster.camera=t,this.currentPos=new C(8,6,8)}reset(t,e=0){this.yaw=e,this.pitch=.18,this.smoothTarget.set(t.x,t.y+1.5,t.z),this.lockTarget=null}shake(t){this.shakeAmt=Math.max(this.shakeAmt,t),this.shakeTime=Math.max(this.shakeTime,.35)}update(t,e,{allowLook:n=!0}={}){var b,_,v,A,T;const i=this.camera;if(this.mode==="title"){this.titleAngle+=t*.035;const E=30,I=Math.sin(this.titleAngle)*E,M=Math.cos(this.titleAngle)*E,y=10+Math.sin(this.titleAngle*.7)*2.2,L=new C(0,4.5,0);i.position.lerp(new C(I,y,M+8),1-Math.exp(-1.2*t)),i.lookAt(L),this._setFov(52,t);return}if(!e)return;const o=e.position;if(this.target.set(o.x,o.y+1.42,o.z),this.smoothTarget.lerp(this.target,1-Math.exp(-14*t)),this.lockTarget&&(!this.lockTarget.alive||this.lockTarget.dead)&&(this.lockTarget=null),this.lockTarget){const E=this.lockTarget,I=Math.atan2(E.position.x-o.x,E.position.z-o.z);this.yaw=Ys(this.yaw,I,4.5,t),this.pitch=ze(this.pitch,.16,2,t)}this.distance=ze(this.distance,this.targetDistance,8,t);const r=new C(Math.sin(this.yaw),0,Math.cos(this.yaw));new C(-Math.cos(this.yaw),0,Math.sin(this.yaw));const a=this.distance,c=a*Math.sin(this.pitch),l=a*Math.cos(this.pitch),h=this.smoothTarget.clone().addScaledVector(r,-l).add(new C(0,c+.25,0));let d=h.distanceTo(this.smoothTarget);if((_=(b=this.world)==null?void 0:b.blockers)!=null&&_.length){const E=this.smoothTarget.clone(),I=h.clone().sub(E),M=I.length();I.normalize(),this.raycaster.set(E,I),this.raycaster.far=M;const y=this.raycaster.intersectObjects(this.world.blockers,!0);y.length&&(d=Math.min(d,Math.max(.9,y[0].distance-.35)))}if((A=(v=this.world)==null?void 0:v.obstacles)!=null&&A.length){const E=this.smoothTarget.x,I=this.smoothTarget.z,M=h.x-E,y=h.z-I,L=Math.hypot(M,y);if(L>.001){const k=M/L,V=y/L;for(const R of this.world.obstacles){const D=E-R.x,z=I-R.z,q=R.r+.3,G=2*(D*k+z*V),ct=D*D+z*z-q*q;if(ct<=0)continue;const vt=G*G-4*ct;if(vt<0)continue;const St=(-G-Math.sqrt(vt))/2;if(St>.5&&St<L){const qt=Math.max(.9,(St-.12)*(h.distanceTo(this.smoothTarget)/L));d=Math.min(d,qt)}}}}const u=h.distanceTo(this.smoothTarget),f=$t(d/Math.max(.001,u),.08,1),g=this.smoothTarget.clone().lerp(h,f),x=(T=this.world)!=null&&T.getHeight?this.world.getHeight(g.x,g.z):0;if(g.y=Math.max(g.y,x+.6),this.currentPos.lengthSq()===0&&this.currentPos.copy(g),this.currentPos.lerp(g,1-Math.exp(-18*t)),i.position.copy(this.currentPos),this.shakeTime>0){this.shakeTime-=t;const E=this.shakeAmt*$t(this.shakeTime/.35,0,1);i.position.x+=Ct(-E,E),i.position.y+=Ct(-E,E),i.position.z+=Ct(-E,E),this.shakeTime<=0&&(this.shakeAmt=0)}const m=this.smoothTarget.clone();if(this.lockTarget){const E=this.lockTarget.chest;m.lerp(E,.3)}i.lookAt(m);const p=e.sprinting?4:0;this._setFov(this.baseFov+p+(this.lockTarget?-1:0),t)}_setFov(t,e){Math.abs(this.camera.fov-t)<.01||(this.camera.fov=ze(this.camera.fov,t,4,e),this.camera.updateProjectionMatrix())}onLook(t,e){if(!t&&!e)return;const n=.0024;this.yaw-=t*n,this.pitch=$t(this.pitch+e*n,-.12,.85)}zoom(t){this.targetDistance=$t(this.targetDistance+t*.7,2.4,9.5)}}const qc={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"sprint",ShiftRight:"sprint",Space:"dodge",KeyE:"interact",KeyF:"heavy",KeyQ:"lock",KeyR:"flask",KeyV:"special",KeyM:"mute",Escape:"pause",Tab:"lock",Digit1:"weapon1",Digit2:"weapon2",Digit3:"weapon3"};class yx{constructor(t){this.canvas=t,this.keys=new Set,this.held=new Set,this.edges=new Set,this.look={x:0,y:0},this.wheel=0,this.mouseLeft=!1,this.mouseRight=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.stick={x:0,y:0,active:!1},this.pointerLocked=!1,this.enabled=!0,this.onEscape=null,this.onMouseDown=null,this._bindKeyboard(),this._bindMouse(),this.touch&&this._bindTouch()}_bindKeyboard(){window.addEventListener("keydown",t=>{if(t.target.matches("input, textarea"))return;const e=qc[t.code];e&&(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(this.edges.add(e),this.held.add(e)),this.keys.add(t.code),t.code==="Escape"&&this.onEscape&&this.onEscape())}),window.addEventListener("keyup",t=>{const e=qc[t.code];e&&this.held.delete(e),this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.held.clear(),this.mouseLeft=this.mouseRight=!1})}_bindMouse(){this.canvas.addEventListener("mousedown",t=>{var e;t.button===0&&(this.mouseLeft=!0,this.held.add("light"),this.edges.add("light"),(e=this.onMouseDown)==null||e.call(this)),t.button===2&&(this.mouseRight=!0,this.held.add("block"),this.edges.add("block"))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeft=!1,this.held.delete("light")),t.button===2&&(this.mouseRight=!1,this.held.delete("block"))}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("mousemove",t=>{this.pointerLocked&&(this.look.x+=t.movementX,this.look.y+=t.movementY)}),window.addEventListener("wheel",t=>{this.pointerLocked&&(this.wheel+=Math.sign(t.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas})}_bindTouch(){const t=document.getElementById("stick-zone"),e=document.getElementById("stick-base"),n=document.getElementById("stick-knob"),i=document.getElementById("touch-look");let o=null,r=null,a=null;const c=d=>{const u=e.getBoundingClientRect(),f=u.left+u.width/2,g=u.top+u.height/2;let x=(d.clientX-f)/(u.width/2),m=(d.clientY-g)/(u.height/2);const p=Math.hypot(x,m);p>1&&(x/=p,m/=p),this.stick.x=x,this.stick.y=m,this.stick.active=!0,n.style.transform=`translate(${x*u.width*.32}px, ${m*u.height*.32}px)`};t.addEventListener("pointerdown",d=>{o=d.pointerId,t.setPointerCapture(d.pointerId),c(d)}),t.addEventListener("pointermove",d=>{d.pointerId===o&&c(d)});const l=d=>{d.pointerId===o&&(o=null,this.stick.active=!1,this.stick.x=this.stick.y=0,n.style.transform="translate(0,0)")};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),i.addEventListener("pointerdown",d=>{r=d.pointerId,a={x:d.clientX,y:d.clientY},i.setPointerCapture(d.pointerId)}),i.addEventListener("pointermove",d=>{d.pointerId!==r||!a||(this.look.x+=(d.clientX-a.x)*1.5,this.look.y+=(d.clientY-a.y)*1.5,a={x:d.clientX,y:d.clientY})});const h=d=>{d.pointerId===r&&(r=null,a=null)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),document.querySelectorAll("#touch-buttons .tbtn").forEach(d=>{const u=d.dataset.action;d.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),d.classList.add("on"),this.edges.add(u),this.held.add(u),u==="light"&&this.held.add("light")});const f=g=>{g.preventDefault(),d.classList.remove("on"),this.held.delete(u),u==="light"&&this.held.delete("light")};d.addEventListener("pointerup",f),d.addEventListener("pointercancel",f),d.addEventListener("pointerleave",f)})}press(t){this.edges.add(t),this.held.add(t)}release(t){this.held.delete(t)}consume(t){return this.edges.has(t)?(this.edges.delete(t),!0):!1}isHeld(t){return this.held.has(t)||this.keys.has(t)}getMove(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),this.stick.active&&(t+=this.stick.x,e+=-this.stick.y);const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,z:e}}consumeLook(){const t={x:this.look.x,y:this.look.y};return this.look.x=this.look.y=0,t}consumeWheel(){const t=this.wheel;return this.wheel=0,t}endFrame(){this.edges.clear(),this.look.x=this.look.y=0}requestLock(){if(!this.touch&&this.canvas.requestPointerLock)try{this.canvas.requestPointerLock()}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}}class wx{constructor(){this.ctx=null,this.muted=localStorage.getItem("abyssbound.muted")==="1",this.started=!1,this.mood="hub",this.intensity=0}init(){if(this.started)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination),this.reverb=this.ctx.createConvolver();const e=this.ctx.sampleRate*2.6,n=this.ctx.createBuffer(2,e,this.ctx.sampleRate);for(let i=0;i<2;i++){const o=n.getChannelData(i);for(let r=0;r<e;r++)o[r]=(Math.random()*2-1)*Math.pow(1-r/e,3.2)}this.reverb.buffer=n,this.reverbGain=this.ctx.createGain(),this.reverbGain.gain.value=.28,this.reverb.connect(this.reverbGain),this.reverbGain.connect(this.master),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.7,this.sfx.connect(this.master),this.sfx.connect(this.reverb),this.music=this.ctx.createGain(),this.music.gain.value=0,this.music.connect(this.master),this.music.connect(this.reverb),this._buildAmbience(),this.started=!0,this.ctx.state==="suspended"&&this.ctx.resume()}_noiseBuffer(t=2,e="white"){const n=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),o=i.getChannelData(0);let r=0;for(let a=0;a<n;a++){const c=Math.random()*2-1;e==="brown"?(r=(r+.02*c)/1.02,o[a]=r*3.5):o[a]=c}return i}_buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this._noiseBuffer(4,"brown"),e.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windFilter.Q.value=.8,this.windGain=t.createGain(),this.windGain.gain.value=.1,e.connect(this.windFilter).connect(this.windGain).connect(this.master),e.start();const n=t.createOscillator();n.frequency.value=.08;const i=t.createGain();i.gain.value=.05,n.connect(i).connect(this.windGain.gain),n.start(),this.droneGain=t.createGain(),this.droneGain.gain.value=.05,this.droneGain.connect(this.music),this.droneOscs=[],[55,82.4,110,164.8].forEach((r,a)=>{const c=t.createOscillator();c.type=a===3?"triangle":"sine",c.frequency.value=r,c.detune.value=Ct(-8,8);const l=t.createGain();l.gain.value=.22/(a+1),c.connect(l).connect(this.droneGain),c.start(),this.droneOscs.push({o:c,g:l})}),this.music.gain.setTargetAtTime(.55,t.currentTime,3),this._scheduleBell()}_scheduleBell(){if(!this.started)return;const t=Ct(18,42)*1e3;setTimeout(()=>{this.started&&!this.muted&&this.bell(this.mood==="boss"?73:110),this._scheduleBell()},t)}setMood(t){if(!this.started){this.mood=t;return}this.mood=t;const e=this.ctx.currentTime,n={hub:{drone:.045,wind:.06,filter:420,root:1},forest:{drone:.07,wind:.15,filter:620,root:.944},village:{drone:.06,wind:.12,filter:500,root:.891},ruins:{drone:.08,wind:.08,filter:700,root:1.06},boss:{drone:.12,wind:.06,filter:300,root:.75}},i=n[t]||n.hub;this.droneGain.gain.setTargetAtTime(i.drone,e,1.5),this.windGain.gain.setTargetAtTime(i.wind,e,1.5),this.windFilter.frequency.setTargetAtTime(i.filter,e,2);const o=[55,82.4,110,164.8];this.droneOscs.forEach(({o:r},a)=>r.frequency.setTargetAtTime(o[a]*i.root,e,2.2))}setMuted(t){this.muted=t,localStorage.setItem("abyssbound.muted",t?"1":"0"),this.master&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.1)}toggleMute(){return this.setMuted(!this.muted),this.muted}_env(t,e,n,i,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(o,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}noiseHit({dur:t=.18,freq:e=800,q:n=1,gain:i=.4,type:o="lowpass",slide:r=0,delay:a=0}={}){if(!this.started||this.muted)return;const c=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this._noiseBuffer(Math.max(.3,t+.1));const h=this.ctx.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(e,c),h.Q.value=n,r&&h.frequency.exponentialRampToValueAtTime(Math.max(40,e+r),c+t);const d=this.ctx.createGain();this._env(d,c,.005,t,i),l.connect(h).connect(d).connect(this.sfx),l.start(c),l.stop(c+t+.15)}tone({freq:t=220,dur:e=.3,gain:n=.2,type:i="sine",slide:o=0,delay:r=0,attack:a=.005}={}){if(!this.started||this.muted)return;const c=this.ctx.currentTime+r,l=this.ctx.createOscillator();l.type=i,l.frequency.setValueAtTime(t,c),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,t+o),c+e);const h=this.ctx.createGain();this._env(h,c,a,e,n),l.connect(h).connect(this.sfx),l.start(c),l.stop(c+e+.2)}bell(t=110){[1,2.01,2.98,4.2].forEach((e,n)=>this.tone({freq:t*e,dur:2.6-n*.4,gain:.06/(n+1),type:"sine",delay:n*.01}))}slash(t=!1){this.noiseHit({dur:t?.32:.16,freq:t?900:1600,slide:-700,q:2,gain:t?.28:.18,type:"bandpass"}),t&&this.tone({freq:90,dur:.2,gain:.12,type:"sine",slide:-40})}hit(t=!1){this.noiseHit({dur:.14,freq:420,q:.8,gain:t?.5:.32}),this.tone({freq:t?70:110,dur:.16,gain:t?.32:.18,type:"triangle",slide:-30}),t&&this.noiseHit({dur:.28,freq:220,gain:.2,delay:.02})}parry(){this.tone({freq:1320,dur:.6,gain:.16,type:"sine",slide:-300}),this.tone({freq:1980,dur:.4,gain:.08,type:"sine",delay:.01}),this.noiseHit({dur:.12,freq:3e3,q:3,gain:.22,type:"bandpass"})}block(){this.noiseHit({dur:.18,freq:700,q:2,gain:.24,type:"bandpass"}),this.tone({freq:180,dur:.15,gain:.14,type:"square",slide:-60})}dodge(){this.noiseHit({dur:.3,freq:600,slide:-320,q:.8,gain:.13,type:"lowpass"})}hurt(){this.tone({freq:130,dur:.25,gain:.22,type:"sawtooth",slide:-60}),this.noiseHit({dur:.16,freq:500,gain:.2})}heal(){[523,659,784,1046].forEach((t,e)=>this.tone({freq:t,dur:1.2,gain:.07,type:"sine",delay:e*.09}))}pickup(){this.tone({freq:880,dur:.22,gain:.08,type:"sine"}),this.tone({freq:1320,dur:.35,gain:.06,type:"sine",delay:.06})}ui(){this.noiseHit({dur:.04,freq:1800,q:2,gain:.08,type:"highpass"})}step(t=!1){this.noiseHit({dur:.05,freq:t?600:250,gain:.035,q:.7})}roar(t=!1){this.tone({freq:t?48:70,dur:t?1.8:1,gain:t?.3:.18,type:"sawtooth",slide:t?-22:-30}),this.noiseHit({dur:t?1.6:.8,freq:260,slide:-160,q:1.5,gain:t?.25:.13}),this.tone({freq:t?96:140,dur:t?1.2:.7,gain:.08,type:"square",slide:-40,delay:.1})}special(){this.tone({freq:220,dur:.6,gain:.16,type:"sawtooth",slide:660}),this.noiseHit({dur:.6,freq:400,slide:2400,q:3,gain:.2,type:"bandpass"}),this.bell(220)}soul(){this.tone({freq:330,dur:1.4,gain:.06,type:"sine",slide:220})}}const Mx={orin:"⚒",lysa:"⚖",mirelle:"✝",aldric:"✠",fire:"✹",board:"✎",gate:"⛩",rift:"◈",lore:"⌘",flavor:"❖",boss:"♛"};class bx{constructor(t){this.game=t,this.camera=null,this.el={};for(const e of["hud","health-fill","health-text","stamina-fill","focus-fill","flask-count","crowns-count","armor-pip","zone-kicker","zone-name","contract-line","contract-fill","minimap","lock-reticle","enemy-plate","enemy-name","enemy-fill","prompt","prompt-text","toast-wrap","objective-toast","objective-text","damage-layer","hitmark","weapon-glyph","weapon-name","weapon-sub","modal-root","modal","modal-content","modal-close","dialogue","dialogue-name","dialogue-text","dialogue-portrait","dialogue-next","screen-title","screen-loading","screen-death","screen-victory","death-sub","victory-text","victory-stats","fade","touch-ui","loading-fill","loading-text","btn-continue","btn-start","btn-controls","rotate-hint","cinematic-bars"])this.el[e]=document.getElementById(e);this.minimap=this.el.minimap,this.ctx=this.minimap.getContext("2d"),this.lastPrompt=null,this.dialogueLines=[],this.onDialogueDone=null,this.onModalAction=null,this.dmgPool=[],this.objTimeout=null,this._bind(),this.touch=matchMedia("(pointer: coarse)").matches}_bind(){this.el["modal-close"].addEventListener("click",()=>this.closeModal()),this.el["dialogue-next"].addEventListener("click",()=>this.advanceDialogue()),this.el["modal-content"].addEventListener("click",t=>{var o;const e=t.target.closest("[data-action]");if(!e)return;const n=e.dataset.action,i=e.dataset.id;if(this.game.audio.ui(),n==="close"){this.closeModal();return}(o=this.onModalAction)==null||o.call(this,n,i,e)})}setLoading(t,e){this.el["loading-fill"].style.width=`${t}%`,e&&(this.el["loading-text"].textContent=e)}hideLoading(){this.el["screen-loading"].classList.add("hidden")}showTitle(t){this.el["screen-title"].classList.remove("hidden"),this.el["screen-loading"].classList.add("hidden"),this.el.hud.classList.add("hidden"),this.el["btn-continue"].classList.toggle("hidden",!t),this.el["btn-start"].textContent=t?"New Vigil":"Start Game"}hideTitle(){this.el["screen-title"].classList.add("hidden")}showHud(t){this.el.hud.classList.toggle("hidden",!t),this.el["touch-ui"].classList.toggle("hidden",!(t&&this.touch))}showDeath(t){this.el["death-sub"].textContent=t||"The Abyss claims another knight.",this.el["screen-death"].classList.remove("hidden"),this.setCinematic(!1)}hideDeath(){this.el["screen-death"].classList.add("hidden")}showVictory(t){this.el["screen-victory"].classList.remove("hidden"),this.el.hud.classList.add("hidden"),this.el["victory-text"].innerHTML="The crown is broken. The Hollow King is unmade, and for the first time in four hundred years the Abysslands are <em>quiet</em>. Beyond the wall, the fog withdraws a little. In Greystone Keep, the bells ring until dawn, and the Vigil adds a new name to the gatehouse — yours.<br><br>The Abyss is not gone. It is only waiting. But humanity has learned, again, that it can wait too.",this.el["victory-stats"].innerHTML=t}hideVictory(){this.el["screen-victory"].classList.add("hidden")}setCinematic(t){this.el["cinematic-bars"].classList.toggle("on",t)}updateHUD(t,e,n,i){if(!t)return;const o=$t(t.health/t.maxHealth,0,1)*100;this.el["health-fill"].style.width=o+"%",this.el["health-text"].textContent=`${Math.max(0,Math.ceil(t.health))} / ${Math.round(t.maxHealth)}`,this.el["stamina-fill"].style.width=$t(t.stamina/t.maxStamina,0,1)*100+"%",this.el["focus-fill"].style.width=$t(t.focus/100,0,1)*100+"%",this.el["flask-count"].textContent=t.flasks,this.el["crowns-count"].textContent=mn(this.game.state.crowns),this.el["armor-pip"].innerHTML=`ARMOR <b>${Sx(this.game.state.upgrades.armor+1)}</b>`;const r=Sn[this.game.state.weapon]||Sn.longsword;this.el["weapon-glyph"].textContent=r.glyph,this.el["weapon-name"].textContent=r.name,this.el["weapon-sub"].textContent=`${r.type} · ${oi[this.game.state.upgrades.weapon]} · ${Math.round(this.game.state.upgrades.weapon*18)}% forged`}setZone(t,e){e?(this.el["zone-kicker"].textContent="THE LAST BASTION",this.el["zone-name"].textContent="Greystone Keep",this.el["contract-line"].textContent="A moment of peace behind the walls.",this.el["contract-fill"].style.width="0%"):(this.el["zone-kicker"].textContent=t.kicker,this.el["zone-name"].textContent=t.name,this.el["contract-line"].textContent=t.contractName,this.el["contract-fill"].style.width="0%")}setContract(t){if(!t){this.el["contract-line"].textContent="No contract taken.",this.el["contract-fill"].style.width="0%";return}const e=t.objectives;if(t.complete)this.el["contract-line"].textContent="Contract complete — return through the rift.",this.el["contract-fill"].style.width="100%";else{const n=e.find(r=>!r.done)||e[0];this.el["contract-line"].textContent=`${n.label}  ${n.progress}/${n.count}`;const i=e.reduce((r,a)=>r+a.progress,0),o=e.reduce((r,a)=>r+a.count,0);this.el["contract-fill"].style.width=$t(i/o,0,1)*100+"%"}}toast(t,e="✦"){const n=document.createElement("div");for(n.className="toast",n.innerHTML=`${e?`<span style="color:var(--gold);margin-right:8px">${e}</span>`:""}${t}`,this.el["toast-wrap"].appendChild(n);this.el["toast-wrap"].children.length>3;)this.el["toast-wrap"].firstChild.remove();setTimeout(()=>{n.classList.add("fade"),setTimeout(()=>n.remove(),520)},2400)}objectiveToast(t){this.el["objective-text"].textContent=t;const e=this.el["objective-toast"];e.classList.remove("hidden"),clearTimeout(this.objTimeout),this.objTimeout=setTimeout(()=>e.classList.add("hidden"),3200)}zoneTitle(t,e){const n=document.createElement("div");n.style.cssText="position:absolute;top:32%;left:50%;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:22;animation:objIn .8s ease both;",n.innerHTML=`
      <div style="font-family:var(--serif);font-size:10px;letter-spacing:.5em;color:var(--gold)">${e?"THE LAST BASTION":t.kicker}</div>
      <div style="font-family:var(--serif);font-size:clamp(28px,4vw,48px);letter-spacing:.14em;color:#efe1c2;text-shadow:0 4px 40px #000;margin:8px 0">${e?"Greystone Keep":t.name}</div>
      <div style="font-family:var(--body);font-style:italic;font-size:15px;color:#b8aa8c;max-width:560px">${e?"Home, for as long as the walls hold.":t.recommended}</div>`,document.getElementById("app").appendChild(n),setTimeout(()=>{n.style.transition="opacity 1.2s",n.style.opacity="0",setTimeout(()=>n.remove(),1300)},2600)}bossCard(t,e){const n=document.createElement("div");n.style.cssText="position:absolute;left:50%;top:26%;transform:translateX(-50%);text-align:center;z-index:23;pointer-events:none;animation:objIn .9s ease both;",n.innerHTML=`<div style="font-family:var(--serif);font-size:9px;letter-spacing:.5em;color:#c0446a">ABYSS LORD</div>
      <div style="font-family:var(--serif);font-size:clamp(24px,4vw,44px);letter-spacing:.12em;color:#f0d7c4;text-shadow:0 0 40px rgba(192,68,106,.5),0 4px 30px #000;margin:8px 0">${t}</div>
      <div style="font-family:var(--body);font-style:italic;color:#b99da4;font-size:14px">${e||""}</div>`,document.getElementById("app").appendChild(n),setTimeout(()=>{n.style.transition="opacity 1.2s",n.style.opacity="0",setTimeout(()=>n.remove(),1400)},3e3)}weaponCard(){const t=Sn[this.game.state.weapon];this.toast(`${t.name} equipped · ${oi[this.game.state.upgrades.weapon]}`,t.glyph)}damageNumber(t,e,{crit:n=!1,player:i=!1,heal:o=!1}={}){if(!this.camera)return;const r=t.clone();if(r.y+=.4,r.project(this.camera),r.z>1||r.z<-1)return;const a=(r.x*.5+.5)*window.innerWidth,c=(-r.y*.5+.5)*window.innerHeight;if(a<-80||a>window.innerWidth+80||c<-80||c>window.innerHeight+80)return;const l=document.createElement("div");l.className="dmg-num "+(i?"player":n?"crit":o?"heal":""),l.style.left=a+"px",l.style.top=c+"px",l.textContent=o?"+"+Math.round(e):Math.round(e),l.style.setProperty("--dx",(Math.random()-.5)*40+"px"),this.el["damage-layer"].appendChild(l),setTimeout(()=>l.remove(),1150)}parryText(){const t=document.createElement("div");t.className="dmg-num parry",t.style.left="50%",t.style.top="44%",t.textContent="PARRY",this.el["damage-layer"].appendChild(t),setTimeout(()=>t.remove(),1e3)}hitmark(){const t=this.el.hitmark;t.classList.remove("hidden"),t.style.animation="none",t.offsetWidth,t.style.animation="hitPop .18s ease-out",clearTimeout(this._hitTimeout),this._hitTimeout=setTimeout(()=>t.classList.add("hidden"),180)}showPrompt(t,e=null){if(this.lastPrompt!==t){if(this.lastPrompt=t,!t){this.el.prompt.classList.add("hidden");return}this.el["prompt-text"].textContent=t,this.el.prompt.querySelector("kbd").textContent=e||(this.touch?"TAP E":"E"),this.el.prompt.classList.remove("hidden")}}setLockReticle(t){this.el["lock-reticle"].classList.toggle("hidden",!t)}setEnemyPlate(t,e){if(!t){this.el["enemy-plate"].classList.add("hidden");return}this.el["enemy-plate"].classList.remove("hidden"),this.el["enemy-name"].textContent=t,this.el["enemy-fill"].style.width=$t(e,0,1)*100+"%"}enemySlain(t){t.isBoss||this.toast(`${t.name} slain`,"☠")}openModal(t,e=null,{wide:n=!1}={}){var i,o;this.onModalAction=e,this.el["modal-content"].innerHTML=t,this.el["modal-root"].classList.remove("hidden"),this.el.modal.style.width=n?"min(1020px, 96vw)":"min(880px, 96vw)",this.el["modal-content"].scrollTop=0,(o=(i=this.game).onModalOpen)==null||o.call(i)}closeModal(t=!1){var e,n;this.el["modal-root"].classList.contains("hidden")||(this.el["modal-root"].classList.add("hidden"),this.onModalAction=null,(n=(e=this.game).onModalClose)==null||n.call(e,t))}isModalOpen(){return!this.el["modal-root"].classList.contains("hidden")}dialogueSequence(t,e,n,i="flavor"){var o,r;this.dialogueLines=e.slice(),this.dialogueName=t,this.onDialogueDone=n,this.el["dialogue-name"].textContent=t,this.el["dialogue-portrait"].textContent=Mx[i]||"✠",this.el.dialogue.classList.remove("hidden"),this._showLine(),(r=(o=this.game).onDialogueOpen)==null||r.call(o)}_showLine(){const t=this.dialogueLines[0];this.el["dialogue-text"].innerHTML=t||"",this.el["dialogue-next"].textContent=this.dialogueLines.length>1?"Continue":"Close"}advanceDialogue(){var t,e;if(this.game.audio.ui(),this.dialogueLines.shift(),this.dialogueLines.length)this._showLine();else{this.el.dialogue.classList.add("hidden");const n=this.onDialogueDone;this.onDialogueDone=null,(e=(t=this.game).onDialogueClose)==null||e.call(t),n==null||n()}}isDialogueOpen(){return!this.el.dialogue.classList.contains("hidden")}controlsModal(){this.openModal(`
      <div class="kicker">THE KNIGHT'S CREED</div>
      <h2>How to Play</h2>
      <div class="subtitle">Hunt beyond the wall. Return with something worth keeping.</div>
      <div class="controls-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:22px 36px">
        <div>
          <h3>ON FOOT</h3>
          <p style="line-height:2"><b>W A S D</b> — Move<br><b>Shift</b> — Sprint<br><b>Mouse</b> — Look<br><b>Space</b> — Dodge roll<br><b>Q / Tab</b> — Lock on<br><b>E</b> — Interact</p>
        </div>
        <div>
          <h3>IN BATTLE</h3>
          <p style="line-height:2"><b>Left Mouse</b> — Light attack (chain 3)<br><b>F</b> — Heavy attack<br><b>Right Mouse</b> — Guard / parry<br><b>V</b> — Vigil Art (full focus)<br><b>R</b> — Drink flask<br><b>1 2 3</b> — Switch weapons</p>
        </div>
      </div>
      <div class="divider"></div>
      <p><b>Stamina</b> governs every action. <b>Guard</b> drains it, and a guard raised at the last instant becomes a <span style="color:var(--gold-bright)">parry</span> that staggers your enemy. <b>Focus</b> builds as you land and take blows; at full focus, unleash your weapon's Vigil Art.</p>
      <p><b>Contracts</b> are taken at the gate. Complete the objective, then return through the rift to claim your reward. Death sends you back to Greystone Keep — your materials remain, your pride may not.</p>
      <p class="footnote">Touch controls appear automatically on phones and tablets. Drag the right side of the screen to look.</p>
      <div style="text-align:right;margin-top:18px"><button class="btn" data-action="close">Return</button></div>
    `)}codexModal(){const t=sr.map(e=>`
      <div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid rgba(201,163,92,.12)">
        <div style="font-family:var(--serif);font-size:12px;letter-spacing:.16em;color:var(--gold);margin-bottom:4px">${e.icon} ${e.title.toUpperCase()}</div>
        <p style="margin:0;font-size:14px">${e.text}</p>
      </div>`).join("");this.openModal(`
      <div class="kicker">FRAGMENTS RECOVERED</div>
      <h2>The Codex of the Vigil</h2>
      <div class="subtitle">${this.game.state.codex.length} of ${sr.length} fragments recovered</div>
      <div style="max-height:52vh;overflow:auto;padding-right:12px">${t}</div>
      <div style="text-align:right;margin-top:14px"><button class="btn" data-action="close">Close</button></div>
    `,null,{wide:!0})}pauseModal(){const t=this.game.zoneId!=="hub";this.openModal(`
      <div class="kicker">THE VIGIL WAITS</div>
      <h2>Paused</h2>
      <div class="subtitle">${t?"The wilds hold their breath.":"The fires of Greystone burn low."}</div>
      <div style="display:flex;flex-direction:column;gap:10px;max-width:340px">
        <button class="btn" data-action="resume">Resume the Vigil</button>
        <button class="btn" data-action="controls">How to Play</button>
        <button class="btn" data-action="codex">Open the Codex</button>
        <button class="btn" data-action="mute">${this.game.audio.muted?"Unmute Sound":"Mute Sound"}</button>
        ${t?'<button class="btn danger" data-action="abandon">Abandon Expedition</button>':""}
        <button class="btn ghost" data-action="title">Return to Title</button>
      </div>
      <div class="divider"></div>
      <p class="footnote">Progress is saved whenever you rest, trade, or return to the Keep.</p>
    `,e=>{e==="resume"?this.closeModal():e==="controls"?this.controlsModal():e==="codex"?this.codexModal():e==="mute"?(this.game.audio.toggleMute(),this.pauseModal()):e==="abandon"?this.game.confirmAbandon():e==="title"&&this.game.returnToTitle()})}confirmAbandon(){this.openModal(`
      <div class="kicker">THE RIFT IS OPEN</div>
      <h2>Abandon the Hunt?</h2>
      <p>You will return to Greystone Keep. Materials you have gathered are kept, but this contract will be lost and must be taken again.</p>
      <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:24px">
        <button class="btn ghost" data-action="close">Remain</button>
        <button class="btn danger" data-action="confirm">Abandon Expedition</button>
      </div>
    `,t=>{t==="confirm"&&(this.closeModal(!0),this.game.returnToHub(!1))})}drawMinimap(t,e){if(!this.ctx||!t||!e)return;const n=this.ctx,i=this.minimap.width,o=this.minimap.height;n.clearRect(0,0,i,o),n.save();const r=i/2,a=o/2,c=t.zoneId==="hub",l=c?i*.42/42:i*.44/72;n.fillStyle="rgba(8,8,7,.72)",n.beginPath(),n.arc(r,a,i/2-1,0,7),n.fill(),n.fillStyle=c?"rgba(70,62,48,.5)":"rgba(38,40,42,.55)",n.beginPath(),n.arc(r,a,c?34*l:71*l,0,7),n.fill(),n.strokeStyle="rgba(201,163,92,.3)",n.lineWidth=1,n.beginPath(),n.arc(r,a,c?34*l:71*l,0,7),n.stroke(),n.fillStyle="rgba(12,11,9,.55)";for(const f of t.obstacles){const g=r+f.x*l,x=a+f.z*l,m=Math.max(1,f.r*l);n.beginPath(),n.arc(g,x,m,0,7),n.fill()}if(t.rift){n.fillStyle="#c9a6ff",n.beginPath();const f=r+0*l,g=a+46*l;n.moveTo(f,g-5),n.lineTo(f+4,g),n.lineTo(f,g+5),n.lineTo(f-4,g),n.closePath(),n.fill()}if(c){n.fillStyle="rgba(201,163,92,.75)";for(const f of t.interactables)["smith","merchant","sister","captain","expedition","bonfire"].includes(f.kind)&&(n.beginPath(),n.arc(r+f.pos.x*l,a+f.pos.z*l,2,0,7),n.fill());n.fillStyle="#d9c9a3",n.fillRect(r-4,a-34*l-3,8,4)}else{for(const f of t.enemies){if(f.dead)continue;const g=Math.hypot(f.position.x-e.position.x,f.position.z-e.position.z);f.isBoss?(n.fillStyle="#e2586e",n.beginPath(),n.arc(r+f.position.x*l,a+f.position.z*l,4.5,0,7),n.fill(),n.strokeStyle="rgba(226,88,110,.5)",n.beginPath(),n.arc(r+f.position.x*l,a+f.position.z*l,7+Math.sin(performance.now()/300)*1.5,0,7),n.stroke()):g<34&&(n.fillStyle=f.state==="idle"?"rgba(190,100,100,.55)":"#d05050",n.beginPath(),n.arc(r+f.position.x*l,a+f.position.z*l,2,0,7),n.fill())}for(const f of t.pickups)f.big&&(n.fillStyle="#8fd1c3",n.beginPath(),n.arc(r+f.obj.position.x*l,a+f.obj.position.z*l,2.5,0,7),n.fill())}const h=r+e.position.x*l,d=a+e.position.z*l,u=e.yaw;n.save(),n.translate(h,d),n.rotate(-u+Math.PI),n.fillStyle="#f0d49a",n.shadowColor="#f0d49a",n.shadowBlur=8,n.beginPath(),n.moveTo(0,-6),n.lineTo(4.5,5),n.lineTo(0,2.5),n.lineTo(-4.5,5),n.closePath(),n.fill(),n.restore(),n.strokeStyle="rgba(201,163,92,.4)",n.lineWidth=1,n.beginPath(),n.arc(r,a,i/2-2,0,7),n.stroke(),n.fillStyle="rgba(201,163,92,.65)",n.font="8px Cinzel, serif",n.textAlign="center",n.fillText("N",r,12),n.restore()}fadeOut(t=!1){this.el.fade.classList.toggle("instant",t),this.el.fade.classList.add("on")}fadeIn(){this.el.fade.classList.remove("instant"),this.el.fade.classList.remove("on")}}function Sx(s){const t=["I","II","III","IV","V","VI"];return t[Math.min(t.length-1,Math.max(0,s-1))]}const ra=Tn("rgba(255,255,255,1)",!1),aa=wl("120,110,140");class Tx{constructor(t,e){this.scene=t,this.camera=e,this.effects=[],this.trails=[],this.sprites=[]}_sprite(t,e,n,i=.9,o=!0,r=ra){const a=new sn({map:r,color:n,transparent:!0,opacity:i,depthWrite:!1,blending:o?fe:Ti}),c=new dn(a);return c.position.copy(t),c.scale.setScalar(e),this.scene.add(c),c}hit(t,e=16764794,n=!1){const i=n?14:8;for(let a=0;a<i;a++){const c=this._sprite(t,Ct(.15,.35)*(n?1.5:1),e,.9),l=new C(Ct(-1,1),Ct(-.4,1.1),Ct(-1,1)).normalize().multiplyScalar(Ct(2,6)*(n?1.5:1));this.effects.push({obj:c,v:l,life:.35,max:.35,type:"spark"})}const o=this._sprite(t,n?1.6:.9,e,.8);this.effects.push({obj:o,life:.18,max:.18,type:"flash"});const r=new Xe(e,n?20:9,6,2);r.position.copy(t),r.userData.base=n?20:9,this.scene.add(r),this.effects.push({obj:r,light:!0,life:.12,max:.12,type:"light"})}slash(t,e,n,i=16769184,o=1.5,r=!1,a=0){const c=n*.35,l=n*1.05,h=new ci(c,l,24,1,0,o),d=new ge({color:i,transparent:!0,opacity:.7,side:we,blending:fe,depthWrite:!1}),u=new st(h,d);u.position.set(t.x,t.y+1.1,t.z),u.rotation.set(-Math.PI/2+a,0,0);const f=new et;f.position.copy(u.position),f.rotation.y=e-o/2,u.position.set(0,0,0),u.rotation.set(-Math.PI/2,0,0),f.add(u),f.rotation.x=a,this.scene.add(f),this.effects.push({obj:f,mesh:u,life:r?.32:.22,max:r?.32:.22,type:"slash",heavy:r,spin:o>2?1:0})}ring(t,e=16764794,n=2,i=.45,o=.06,r=.8){const a=new ci(n*.82,n,48),c=new ge({color:e,transparent:!0,opacity:r,side:we,blending:fe,depthWrite:!1}),l=new st(a,c);l.position.set(t.x,o,t.z),l.rotation.x=-Math.PI/2,this.scene.add(l),this.effects.push({obj:l,life:i,max:i,type:"ring",radius:n})}shockwave(t,e=16761466,n=7){this.ring(t,e,n,.6,.1,.9);for(let o=0;o<16;o++){const r=Ct(0,zt),a=Ct(.5,3),c=new C(t.x+Math.cos(r)*a,.2,t.z+Math.sin(r)*a),l=this._sprite(c,Ct(.4,1.1),14207152,.3,!1,aa);this.effects.push({obj:l,v:new C(Math.cos(r)*Ct(1,3),Ct(.6,2),Math.sin(r)*Ct(1,3)),life:.8,max:.8,type:"smoke",grow:2})}const i=new Xe(e,30,12,2);i.position.set(t.x,1.2,t.z),i.userData.base=30,this.scene.add(i),this.effects.push({obj:i,light:!0,life:.35,max:.35,type:"light"})}burst(t,e=11898111,n=20,i=5,o=.4,r=ra,a=.8){for(let c=0;c<n;c++){const l=this._sprite(t,Ct(o*.5,o),e,.9,!0,r),h=new C(Ct(-1,1),Ct(-.2,1)*a+.2,Ct(-1,1)).normalize().multiplyScalar(Ct(i*.4,i));this.effects.push({obj:l,v:h,life:Ct(.4,1),max:1,type:"spark",gravity:2})}}death(t,e=11898111,n=!1){this.burst(new C(t.x,t.y+.8,t.z),e,n?60:28,n?10:6,n?.8:.4,ra,1.4),this.ring(t,e,n?8:3.5,.9,.1,.8),this.burst(new C(t.x,t.y+1.2,t.z),2759731,n?24:12,n?5:3,n?2.2:1.2,aa,1);const i=new Xe(e,n?50:18,n?25:10,2);i.position.set(t.x,t.y+1.5,t.z),i.userData.base=n?50:18,this.scene.add(i),this.effects.push({obj:i,light:!0,life:n?1.2:.5,max:n?1.2:.5,type:"light"})}heal(t){for(let e=0;e<16;e++){const n=new C(t.x+Ct(-.4,.4),t.y+Ct(0,1.6),t.z+Ct(-.4,.4)),i=this._sprite(n,Ct(.1,.25),14282928,.9);this.effects.push({obj:i,v:new C(Ct(-.3,.3),Ct(1,2.4),Ct(-.3,.3)),life:.9,max:.9,type:"spark"})}this.ring(t,12575642,1.4,.6,.15,.5)}soul(t,e=13215487){const n=this._sprite(new C(t.x,t.y+.6,t.z),.8,e,.9);n.scale.set(.5,.5,.5),this.scene.add(n),this.trails.push({obj:n,target:null,life:1.2,max:1.2,type:"soul",color:e})}beam(t,e,n=13215487){const i=new C().subVectors(e,t),o=i.length(),r=new Xt(.04,.04,o,5,1,!0),a=new ge({color:n,transparent:!0,opacity:.7,blending:fe,depthWrite:!1}),c=new st(r,a);c.position.copy(t).add(i.multiplyScalar(.5)),c.lookAt(e),c.rotateX(Math.PI/2),this.scene.add(c),this.effects.push({obj:c,life:.3,max:.3,type:"beam"})}dustRing(t,e=4){for(let n=0;n<18;n++){const i=Ct(0,zt),o=new C(t.x+Math.cos(i)*e*Ct(.3,.9),.15,t.z+Math.sin(i)*e*Ct(.3,.9)),r=this._sprite(o,Ct(.5,1.2),10918534,.25,!1,aa);this.effects.push({obj:r,v:new C(Math.cos(i)*1.5,Ct(.3,1.2),Math.sin(i)*1.5),life:.7,max:.7,type:"smoke",grow:1.5})}}update(t,e){var n,i,o,r,a,c;for(let l=this.effects.length-1;l>=0;l--){const h=this.effects[l];h.life-=t;const d=$t(h.life/h.max,0,1);if(h.life<=0){this.scene.remove(h.obj),h.obj.material&&((i=(n=h.obj.material).dispose)==null||i.call(n)),h.obj.geometry&&((r=(o=h.obj.geometry).dispose)==null||r.call(o)),(c=(a=h.obj).traverse)==null||c.call(a,u=>{var f,g,x,m;u.material&&((g=(f=u.material).dispose)==null||g.call(f)),u.geometry&&((m=(x=u.geometry).dispose)==null||m.call(x))}),this.effects.splice(l,1);continue}if(h.type==="spark")h.obj.position.addScaledVector(h.v,t),h.v.y-=(h.gravity??0)*t,h.v.multiplyScalar(1-t*1.4),h.obj.material.opacity=d*.9,h.obj.scale.multiplyScalar(1+t*.8);else if(h.type==="flash")h.obj.material.opacity=d*.8,h.obj.scale.setScalar(1+(1-d)*1.4);else if(h.type==="ring")h.obj.scale.setScalar(.4+(1-d)*.95),h.obj.material.opacity=d*.8;else if(h.type==="slash"){const u=1-d;h.obj.scale.setScalar(.85+u*.4),h.mesh.material.opacity=d*.75,h.spin&&(h.obj.rotation.y+=t*9)}else h.type==="smoke"?(h.obj.position.addScaledVector(h.v,t),h.v.multiplyScalar(1-t*.8),h.obj.material.opacity=d*.28,h.grow&&h.obj.scale.multiplyScalar(1+t*h.grow)):h.type==="light"?h.obj.intensity=d*(h.obj.userData.base??10):h.type==="beam"&&(h.obj.material.opacity=d*.7)}for(let l=this.trails.length-1;l>=0;l--){const h=this.trails[l];if(h.life-=t,e){const d=new C().subVectors(e.clone().add(new C(0,1.2,0)),h.obj.position),u=d.length();d.normalize(),h.obj.position.addScaledVector(d,Math.min(u,t*(4+(1.2-h.life)*14))),h.obj.position.y+=t*.5,u<1.2||h.life<=0?(this.scene.remove(h.obj),h.obj.material.dispose(),this.trails.splice(l,1)):(h.obj.material.opacity=.9,h.obj.scale.setScalar(.5+Math.sin(h.life*10)*.08))}}}clear(){for(const t of[...this.effects,...this.trails])this.scene.remove(t.obj);this.effects.length=0,this.trails.length=0}}const Ex=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 moonColor;
uniform vec3 cloudColor;
uniform vec3 moonDir;
uniform float time;
uniform float starAmount;
uniform float cloudAmount;
varying vec3 vDir;

float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  float a = hash21(i), b = hash21(i+vec2(1.,0.)), c = hash21(i+vec2(0.,1.)), d = hash21(i+vec2(1.,1.));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y*1.4+0.12, 0.0, 1.0);
  vec3 col = mix(horizonColor, topColor, pow(h, 0.7));
  // low horizon glow
  col += horizonColor * 0.28 * exp(-max(d.y,0.0)*7.0);

  // stars
  if(d.y > 0.02){
    vec2 sp = d.xz / (d.y + 0.35) * 1.8;
    vec2 cell = floor(sp*38.0);
    float r = hash21(cell);
    float star = smoothstep(0.995, 1.0, r) * (0.4 + 0.6*hash21(cell+3.1));
    float tw = 0.6 + 0.4*sin(time*1.7 + r*30.0);
    col += vec3(0.72,0.78,0.95) * star * tw * starAmount * smoothstep(0.02,0.3,d.y);
  }

  // moon
  float md = max(dot(d, normalize(moonDir)), 0.0);
  float disc = smoothstep(0.9992, 0.9996, md);
  float halo = pow(md, 42.0)*0.55 + pow(md, 8.0)*0.08;
  col += moonColor * (disc*1.4 + halo);
  float crater = fbm(d.xy*180.0)*0.25;
  col -= moonColor * disc * crater;

  // clouds
  if(d.y > 0.0){
    vec2 cp = d.xz / (d.y + 0.22);
    float c = fbm(cp*1.4 + vec2(time*0.006, time*0.002));
    c = smoothstep(0.48, 0.82, c);
    float c2 = fbm(cp*3.1 + vec2(-time*0.01, time*0.004));
    c = max(c, smoothstep(0.6, 0.9, c2)*0.55);
    float moonGlow = pow(md, 4.0);
    vec3 cc = cloudColor + moonColor*moonGlow*0.35;
    col = mix(col, cc, c * cloudAmount * smoothstep(0.0, 0.16, d.y));
  }

  // horizon fog band
  float band = exp(-abs(d.y)*9.0);
  col = mix(col, horizonColor, band*0.35);
  gl_FragColor = vec4(col, 1.0);
}
`,Ax=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w; // far
}
`;class Rx{constructor(t){this.uniforms={topColor:{value:new Vt("#0a0b12")},horizonColor:{value:new Vt("#3a3f42")},moonColor:{value:new Vt("#c8dce6")},cloudColor:{value:new Vt("#23242b")},moonDir:{value:new C(-.5,.4,-.7).normalize()},time:{value:0},starAmount:{value:1},cloudAmount:{value:.85}},this.material=new Kn({uniforms:this.uniforms,vertexShader:Ax,fragmentShader:Ex,side:$e,depthWrite:!1,fog:!1}),this.mesh=new st(new Ie(650,40,24),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,t.add(this.mesh),this.scene=t}set(t={}){const e=this.uniforms;t.top&&e.topColor.value.set(t.top),t.bottom&&e.horizonColor.value.set(t.bottom),t.moon&&e.moonColor.value.set(t.moon),e.cloudColor.value.copy(e.horizonColor.value).multiplyScalar(.55),e.starAmount.value=t.starAmount??1,e.cloudAmount.value=t.cloudAmount??.85,t.moonDir&&e.moonDir.value.set(...t.moonDir).normalize(),t.fogDensity!==void 0&&(this.scene.fog?(this.scene.fog.color.set(t.bottom||"#222222"),this.scene.fog.density=t.fogDensity):this.scene.fog=new ar(t.bottom||"#222222",t.fogDensity))}update(t,e){this.uniforms.time.value+=t,this.mesh.position.copy(e.position)}}const kh=1,la={top:"#0a0b12",bottom:"#3a3f42",moon:"#c8dce6",cloudAmount:.9},Cx={forest:{top:"#0c1014",bottom:"#333b3d",moon:"#bfd4df",cloudAmount:.95},village:{top:"#090d11",bottom:"#283336",moon:"#a9c3c9",cloudAmount:1},ruins:{top:"#0f0a16",bottom:"#332d3c",moon:"#d8c3e8",cloudAmount:.8},throne:{top:"#09040b",bottom:"#341a24",moon:"#e2a4b2",cloudAmount:1}},Px={crawler:6,beast:14,knight:24,guardian:38,lord:300},Xo={shard:80,hide:70,relic:140,ember:200,soul:420},es=s=>new Promise(t=>setTimeout(t,s)),qo=()=>new Promise(s=>requestAnimationFrame(()=>s()));function sl(){return{version:kh,weapon:"longsword",weapons:["longsword"],upgrades:{weapon:0,armor:0},crowns:140,materials:{shard:0,hide:0,relic:0,ember:0,soul:0},bonusHealth:0,maxFlasks:3,codex:["wall","vigil","abyss"],cleared:[],stats:{kills:0,deaths:0,bosses:0,contracts:0,playTime:0}}}function $c(s){const t=sl();if(!s||typeof s!="object")return t;const e=s.state||s,n={...t,...e,upgrades:{...t.upgrades,...e.upgrades||{}},materials:{...t.materials,...e.materials||{}},stats:{...t.stats,...e.stats||{}},weapons:Array.from(new Set([...e.weapons||t.weapons,"longsword"])),codex:Array.from(new Set([...e.codex||[],...t.codex])),cleared:Array.from(new Set(e.cleared||[]))};return n.upgrades.weapon=$t(Math.round(n.upgrades.weapon||0),0,oi.length-1),n.upgrades.armor=$t(Math.round(n.upgrades.armor||0),0,Ln.length-1),n.maxFlasks=$t(Math.round(n.maxFlasks||3),3,6),n.crowns=Math.max(0,Math.round(n.crowns||0)),(!Sn[n.weapon]||!n.weapons.includes(n.weapon))&&(n.weapon="longsword"),n}class Lx{constructor(t){this.canvas=t,this.threeCamera=null,this.camera=null,this.scene=null,this.renderer=null,this.world=null,this.player=null,this.ui=null,this.fx=null,this.audio=null,this.input=null,this.sky=null,this.hemi=null,this.sun=null,this.state=sl(),this.zoneId="hub",this.contract=null,this.running=!1,this.mode="title",this.elapsed=0,this.playTime=0,this.deathScreenShown=!1,this.victoryShown=!1,this.bossDefeated=!1,this.transitioning=!1,this.lastTime=0,this.hudTimer=0,this.saveExists=!!Zr(),this.loadedState=Zr(),this._loop=this._loop.bind(this)}async boot(){const t=document.getElementById("loading-text"),e=document.getElementById("loading-fill"),n=(i,o)=>{e&&(e.style.width=`${i}%`),o&&t&&(t.textContent=o)};if(n(8,"Kindling the last fires…"),await qo(),!this._createRenderer()){n(100,"This vigil requires a browser with WebGL.");return}this.state=$c(this.loadedState),this.saveExists=!!this.loadedState,n(22,"Raising the walls of Greystone Keep…"),await qo(),this._createScene(),this._createServices(),n(42,"Carving the stones of the keep…"),await qo(),this.world=new ux(this,this.scene),this.world.buildHub(),this.zoneId="hub",this.world.zoneId="hub",n(65,"Arming a knight of the Vigil…"),await qo(),this.player=new vx(this),this.world.player=this.player,this.player.refreshStats(!0),this.player.spawn(this.world.spawnPoint.x,this.world.spawnPoint.z),this.camera=new _x(this.threeCamera,this.world),this.camera.mode="title",this.camera.reset(this.player.position,0),this.threeCamera.position.set(10,7,14),this.ui.camera=this.threeCamera,this.ui.setZone(null,!0),this.ui.setContract(null),this.ui.showPrompt(null),n(86,"Lighting the watchfires…"),await es(180),this._bindUi(),this._onResize(),n(100,"The gate is open."),await es(320),this.ui.hideLoading(),this.mode="title",this.running=!1,this.camera.mode="title",this.ui.showTitle(this.saveExists),this.lastTime=performance.now(),requestAnimationFrame(this._loop)}_createRenderer(){try{this.renderer=new Ug({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"})}catch(e){return console.error("WebGL unavailable",e),!1}const t=Math.min(window.devicePixelRatio||1,2);return this.renderer.setPixelRatio(t),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Ue,this.renderer.toneMapping=Zc,this.renderer.toneMappingExposure=1.3,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jc,!0}_createScene(){this.scene=new nu,this.scene.background=new Vt("#08080b"),this.scene.fog=new ar(2237739,.0055),this.threeCamera=new cn(58,window.innerWidth/window.innerHeight,.08,900),this.threeCamera.position.set(10,7,14),this.hemi=new Xu(4868698,2760728,.55),this.scene.add(this.hemi),this.sun=new uc(11124960,1.35),this.sun.position.set(-40,55,30),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=180,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun),this.scene.add(this.sun.target);const t=new Yu(4212048,.16);this.scene.add(t),this.moonFill=new uc(10335444,.62),this.moonFill.position.set(26,34,-46),this.scene.add(this.moonFill),this.scene.add(this.moonFill.target),this.sky=new Rx(this.scene),this.sky.set(la);try{const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#090b12"),i.addColorStop(.38,"#28323b"),i.addColorStop(.49,"#5a5a55"),i.addColorStop(.52,"#3a3229"),i.addColorStop(1,"#0b0907"),n.fillStyle=i,n.fillRect(0,0,512,256);const o=n.createRadialGradient(128,96,2,128,96,80);o.addColorStop(0,"rgba(205,224,238,0.9)"),o.addColorStop(.25,"rgba(150,175,200,0.35)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,512,256);const r=new Li(e);r.mapping=Qo,r.colorSpace=Ue;const a=new el(this.renderer);this.scene.environment=a.fromEquirectangular(r).texture,this.scene.environmentIntensity=.55,r.dispose(),a.dispose()}catch(e){console.warn("Environment map unavailable",e)}}_createServices(){this.audio=new wx,this.input=new yx(this.canvas),this.fx=new Tx(this.scene,this.threeCamera),this.ui=new bx(this),this.ui.camera=this.threeCamera,this.input.onEscape=()=>this._onEscape(),this.input.onMouseDown=()=>{this.running&&!this.controlsBlocked()&&!this._isTouch()&&this.input.requestLock()}}_bindUi(){const t=document.getElementById("btn-start"),e=document.getElementById("btn-continue"),n=document.getElementById("btn-controls"),i=document.getElementById("btn-respawn"),o=document.getElementById("btn-victory");t==null||t.addEventListener("click",()=>{this.audio.init(),this.audio.ui(),this.newGame()}),e==null||e.addEventListener("click",()=>{this.audio.init(),this.audio.ui(),this.continueGame()}),n==null||n.addEventListener("click",()=>{this.audio.init(),this.audio.ui(),this.ui.controlsModal()}),i==null||i.addEventListener("click",()=>{this.audio.ui(),this.ui.hideDeath(),this.deathScreenShown=!1,this.returnToHub(!0,"The Vigil reclaims you. Rise, and remember.")}),o==null||o.addEventListener("click",()=>{this.audio.ui(),this._finishVictory()}),window.addEventListener("resize",()=>this._onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this._onResize(),220))}_onResize(){if(!this.renderer)return;const t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e),this.threeCamera&&(this.threeCamera.aspect=t/Math.max(1,e),this.threeCamera.updateProjectionMatrix())}newGame(){zg(),this.saveExists=!1,this.state=sl(),this.player.refreshStats(!0),this.player.setWeapon("longsword",{silent:!0}),this.player.focus=0,this.player.flasks=this.player.maxFlasks,this.deathScreenShown=!1,this.victoryShown=!1,this.bossDefeated=!1,this.savedContract=null,this.running=!0,this.mode="play",this.ui.hideTitle(),this.ui.showHud(!0),this.ui.hideDeath(),this.ui.hideVictory(),this.audio.init(),this.audio.setMood("hub"),this.returnToHub(!1,"Welcome to Greystone Keep, knight. The wall remembers.")}continueGame(){const t=Zr();t&&(this.state=$c(t)),this.saveExists=!0,this.player.refreshStats(!0),this.player.setWeapon(this.state.weapon,{silent:!0}),this.player.flasks=this.player.maxFlasks,this.deathScreenShown=!1,this.victoryShown=!1,this.bossDefeated=!1,this.running=!0,this.mode="play",this.ui.hideTitle(),this.ui.showHud(!0),this.ui.hideDeath(),this.ui.hideVictory(),this.audio.init(),this.audio.setMood("hub"),this.returnToHub(!1,"The Vigil endures.")}async returnToHub(t=!0,e=null){if(!this.transitioning&&(this.transitioning=!0,this.input.exitLock(),this.ui.fadeOut(),this.ui.showPrompt(null),await es(620),this.zoneId="hub",this.contract=null,this.world.buildHub(),this.player.refreshStats(!0),this.player.spawn(this.world.spawnPoint.x,this.world.spawnPoint.z),this.player.flasks=this.player.maxFlasks,this.player.yaw=0,this.player.model.root.rotation.y=0,this.camera.reset(this.player.position,0),this.camera.mode="follow",this.ui.setZone(null,!0),this.ui.setContract(null),this.ui.showHud(this.running),this.ui.hideDeath(),this.ui.hideVictory(),this.deathScreenShown=!1,this.victoryShown=!1,this.bossDefeated=!1,this.audio.setMood("hub"),this.running&&this.ui.zoneTitle(null,!0),e&&this.ui.toast(e,"✠"),t&&this.save(),await es(60),this.ui.fadeIn(),this.transitioning=!1,this.running&&!this._isTouch()))try{this.input.requestLock()}catch{}}async startExpedition(t){var n;if(this.transitioning)return;const e=wn[t];if(e){if(e.unlock&&!this.state.cleared.includes(e.unlock)){this.ui.toast(`You must first break the contract in ${((n=wn[e.unlock])==null?void 0:n.name)||"the previous ground"}.`,"◈");return}if(this.ui.closeModal(!0),this.transitioning=!0,this.input.exitLock(),this.ui.fadeOut(),this.ui.showPrompt(null),await es(650),this.zoneId=t,this.world.buildZone(t),this.world.player=this.player,this.contract=this._makeContract(t),this.player.refreshStats(!0),this.player.spawn(this.world.spawnPoint.x,this.world.spawnPoint.z),this.player.yaw=this.world.spawnYaw||0,this.player.model.root.rotation.y=this.player.yaw,this.player.flasks=this.player.maxFlasks,this.camera.mode="follow",this.camera.reset(this.player.position,this.player.yaw),this.deathScreenShown=!1,this.victoryShown=!1,this.bossDefeated=!1,this.ui.setZone(e,!1),this.ui.setContract(this.contract),this.ui.showHud(!0),this.ui.zoneTitle(e,!1),this.ui.objectiveToast(e.contractBrief),this.audio.setMood(e.type==="throne"?"boss":e.type),this.save(),await es(80),this.ui.fadeIn(),this.transitioning=!1,!this._isTouch())try{this.input.requestLock()}catch{}}}returnToTitle(){this.ui.closeModal(!0),this.running=!1,this.mode="title",this.transitioning=!1,this.input.exitLock(),this.ui.showHud(!1),this.ui.hideDeath(),this.ui.hideVictory(),this.ui.setLockReticle(!1),this.ui.setEnemyPlate(null),this.ui.showPrompt(null),this.zoneId!=="hub"&&(this.zoneId="hub",this.contract=null,this.world.buildHub(),this.player.spawn(this.world.spawnPoint.x,this.world.spawnPoint.z),this.camera.reset(this.player.position,0)),this.player.refreshStats(!0),this.camera.mode="title",this.camera.lockTarget=null,this.audio.setMood("hub"),this.save(),this.ui.showTitle(!0)}save(){if(this.state)try{const t={version:kh,savedAt:Date.now(),state:this.state};Og(t),this.saveExists=!0}catch(t){console.warn("Could not save the vigil",t)}}_loop(t){const e=(t-this.lastTime)/1e3,n=$t(Number.isFinite(e)?e:.016,0,.05);this.lastTime=t;try{this._tick(n)}catch(i){console.error("Vigil loop error",i)}requestAnimationFrame(this._loop)}_tick(t){var n,i,o,r,a;const e=this.running&&(this.ui.isModalOpen()||this.ui.isDialogueOpen());if(this.running&&(this.elapsed+=t,this.playTime+=t,this.state.stats.playTime=Math.floor(this.playTime)),this.running){const c=this.controlsBlocked(),l=this.input.consumeLook();if(!c||this.player.dead){this.camera.onLook(l.x,l.y);const h=this.input.consumeWheel();h&&this.camera.zoom(h)}e||(c?this.player.dead?(this.player.update(t),this.world.update(t,this.player)):this.ui.showPrompt(null):(this.player.update(t),this.world.update(t,this.player),this._updateInteractions()),this.camera.update(t,this.player),this.fx.update(t,this.player.position),this._updateHud(t))}else this.camera.update(t,this.player),(n=this.world)==null||n.update(t,this.player),(o=this.fx)==null||o.update(t,(i=this.player)==null?void 0:i.position),(r=this.ui)==null||r.showPrompt(null);(a=this.sky)==null||a.update(t,this.threeCamera),this.input.endFrame(),this.renderer.render(this.scene,this.threeCamera)}_updateHud(t){const e=this.player;if(!e)return;this.hudTimer-=t,this.ui.updateHUD(e,this.contract,this.zoneId,this.zoneId==="hub"),this.contract&&this.ui.setContract(this.contract);let n=null;e.lockTarget&&e.lockTarget.alive&&!e.lockTarget.dead?n=e.lockTarget:this.zoneId==="throne"&&this.world.bossTriggered&&this.world.boss&&!this.world.boss.dead&&(n=this.world.boss),n?this.ui.setEnemyPlate(n.name,n.hp/n.maxHp):this.ui.setEnemyPlate(null),this.hudTimer<=0&&(this.hudTimer=.085,this.ui.drawMinimap(this.world,e))}_updateInteractions(){const t=this.player;let e=null,n=1/0;for(const i of this.world.interactables){const o=Math.hypot(i.pos.x-t.position.x,i.pos.z-t.position.z);o<=i.radius+.35&&o<n&&(e=i,n=o)}e?(this.ui.showPrompt(e.prompt||`Interact with ${e.name}`),this.input.consume("interact")&&this.interactWith(e)):this.ui.showPrompt(null)}controlsBlocked(){return!this.running||this.transitioning||this.deathScreenShown||this.victoryShown||this.ui.isModalOpen()||this.ui.isDialogueOpen()}_onEscape(){if(!(!this.running||this.transitioning)&&!this.ui.isDialogueOpen()){if(this.ui.isModalOpen()){this.ui.closeModal();return}this.player.dead||(this.input.exitLock(),this.ui.pauseModal())}}_isTouch(){var t;return(t=this.input)==null?void 0:t.touch}interactWith(t){switch(this.audio.ui(),t.kind){case"bonfire":this.player.health=this.player.maxHealth,this.player.stamina=this.player.maxStamina,this.player.flasks=this.player.maxFlasks,this.player.refreshStats(!1),this.player.health=this.player.maxHealth,this.save(),this.ui.dialogueSequence("The Last Fire",["The fire has burned since the first wall was laid. It has never gone out.","You rest a while. Wounds close, the flask fills, and for a moment the Abyss is only a story told to children."],()=>this.ui.toast("Rested. Flasks restored. Progress saved.","✹"),"fire");break;case"smith":this.ui.dialogueSequence("Orin the Smith",["Steel remembers every hand that held it. Bring me shards and I will teach this blade to remember you.","The Abyss forges its own weapons, knight. Ours must be better."],()=>this.openForge(),"orin");break;case"merchant":this.ui.dialogueSequence("Lysa the Merchant",["Crowns buy steel. Steel buys a tomorrow. I sell both, and I never ask which you need more.","Everything out there wants to kill you. Everything in here only wants your coin. Consider that mercy."],()=>this.openShop(),"lysa");break;case"sister":this.ui.dialogueSequence("Sister Mirelle",["The Codex is not a book. It is a memory the wall refuses to lose.","Kneel, knight. The Vigil is long, and even the faithful need mending."],()=>this.openSister(),"mirelle");break;case"captain":this.ui.dialogueSequence("Captain Aldric",["Four hundred years of walls, and still the dark finds a seam. It always finds a seam.","Take the contracts. Break the corruption where it nests. And come back — that is an order, not a hope."],()=>this.openContracts("aldric"),"aldric");break;case"expedition":this.openContracts(t.id==="gate"?"gate":"board");break;case"rift":this.openRift();break;case"lore":this.openLore(t);break;case"flavor":this.speakFlavor(t.name);break;default:this.ui.toast(`${t.name} has nothing more to say.`,"❖")}}speakFlavor(t){const n={"Wren, Wall-Watcher":["I count the torches each night. Last week there were forty-one. Tonight, forty.","The wall is not stone, you know. It is everyone who chose to stand on it."],"Old Tam":["I was a knight once. Then I was a farmer. Then the farm became the Abyss, and here I am.","You can keep the sword. I have kept the story, and stories are heavier."],"Squire Hal":["I am to polish every helm in the barracks before dawn. There are ninety-one helms. There are four of us.","Do you think they notice? The ones whose helms we polish? I hope they do."]}[t]||["The knight regards you for a moment, then returns to the fire."];this.ui.dialogueSequence(t,n,null,"flavor")}openLore(t){const e=sr.find(i=>i.id===t.codexId);if(!e)return;const n=!this.state.codex.includes(e.id);n&&this.state.codex.push(e.id),this.save(),this.ui.openModal(`
      <div class="kicker">FRAGMENT RECOVERED</div>
      <h2>${e.title}</h2>
      <div class="subtitle">${n?"A new page for the Codex of the Vigil":"Already written in the Codex"}</div>
      <p style="font-size:16px;line-height:1.7">${e.text}</p>
      <div class="divider"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button class="btn" data-action="codex">Open the Codex</button>
        <button class="btn ghost" data-action="close">Close</button>
      </div>
    `,i=>{i==="codex"&&(this.ui.closeModal(!0),this.ui.codexModal())}),n&&this.ui.toast("Codex fragment recovered.","⌘")}_makeContract(t){const e=wn[t];return{zoneId:t,name:e.contractName,brief:e.contractBrief,complete:!1,claimed:!1,objectives:e.objectives.map(n=>({...n,progress:0,done:!1}))}}_progressContract(t,e,n=1){if(!this.contract||this.contract.complete)return;let i=!1;for(const r of this.contract.objectives)r.done||r.type!==t||r.target&&r.target!==e||(r.progress=Math.min(r.count,r.progress+n),r.progress>=r.count&&(r.done=!0),i=!0);if(!i)return;this.contract.objectives.every(r=>r.done)&&!this.contract.complete&&(this.contract.complete=!0,this.ui.objectiveToast("Contract complete. Return through the rift to claim your tithe."),this.ui.toast("Contract complete — the rift awaits.","◈"),this.audio.bell(146.8),this.save()),this.ui.setContract(this.contract)}addMaterial(t,e=1){if(!e)return;if(t==="crowns"){this.state.crowns+=e,this.ui.toast(`+${mn(e)} Crowns`,"◉");return}this.state.materials[t]=(this.state.materials[t]||0)+e;const n=Wn[t];n&&this.ui.toast(`+${e} ${n.name}`,n.glyph),this._progressContract("collect",t,e)}onEnemyKilled(t){this.state.stats.kills++,t.isBoss&&this.state.stats.bosses++,this.state.crowns+=Px[t.typeId]||4,this._progressContract("kill",t.typeId,1)}onBossIntro(t){this.ui.bossCard(t.name,"The first and most devoted subject of the Abyss"),this.audio.setMood("boss"),this.camera.shake(.18),this.ui.objectiveToast("Vharn, the Hollow Crown, has risen from the throne.")}onBossKilled(){this.victoryShown||this.bossDefeated||(this.bossDefeated=!0,this._progressContract("kill","lord",1),setTimeout(()=>{var t;!((t=this.player)!=null&&t.dead)&&this.running&&this.zoneId==="throne"&&this._showVictory()},2800))}onPlayerHurt(){this.player&&this.player.health/this.player.maxHealth<.25&&(this.canvas.style.filter="saturate(0.72) contrast(1.04)",setTimeout(()=>{this.canvas.style.filter=""},420))}onPlayerDeath(){this.input.exitLock(),this.deathScreenShown=!0,this.state.stats.deaths++,this.audio.setMood("hub");const t=this.zoneId==="hub"?"The Keep is safe. This was a dream.":"The Abyss claims another knight.";this.ui.showDeath(t),this.ui.setLockReticle(!1),this.ui.setEnemyPlate(null),this.save()}_showVictory(){if(this.victoryShown)return;this.victoryShown=!0,this.input.exitLock(),this.audio.bell(110);const t=this.state.stats.playTime||Math.floor(this.playTime),e=Math.floor(t/60),n=t%60;this.ui.showVictory(`
      <div><b>${e}:${String(n).padStart(2,"0")}</b>VIGIL TIME</div>
      <div><b>${this.state.stats.kills}</b>FOES SLAIN</div>
      <div><b>${this.state.stats.deaths}</b>DEATHS</div>
      <div><b>${this.state.stats.contracts+1}</b>CONTRACTS</div>
    `)}_finishVictory(){if(!this.state.cleared.includes("throne")){this.state.cleared.push("throne");const t=wn.throne.rewards;this.state.crowns+=t.crowns||0;for(const[e,n]of Object.entries(t))e!=="crowns"&&(this.state.materials[e]=(this.state.materials[e]||0)+n);this.state.stats.contracts++}this.ui.hideVictory(),this.victoryShown=!1,this.bossDefeated=!1,this.ui.toast("The Hollow Crown is broken. The Vigil endures.","♛"),this.returnToHub(!0)}openRift(){var i;if(!this.contract){this.returnToHub(!1);return}if(!this.contract.complete){this.ui.openModal(`
        <div class="kicker">THE RIFT IS OPEN</div>
        <h2>Leave the Hunt?</h2>
        <div class="subtitle">${((i=wn[this.zoneId])==null?void 0:i.name)||"The wilds"}</div>
        <p>This contract is unfinished. Returning now will abandon it, and it must be taken again at the gate.</p>
        <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:24px">
          <button class="btn ghost" data-action="close">Remain</button>
          <button class="btn danger" data-action="leave">Return to the Keep</button>
        </div>
      `,o=>{o==="leave"&&(this.ui.closeModal(!0),this.returnToHub(!0,"The contract was abandoned. The gate remembers."))});return}const t=wn[this.zoneId],e=(t==null?void 0:t.rewards)||{},n=[];e.crowns&&n.push(`<span style="color:var(--gold-bright)">◉ ${mn(e.crowns)} Crowns</span>`);for(const[o,r]of Object.entries(e)){if(o==="crowns"||!r)continue;const a=Wn[o];a&&n.push(`<span style="color:${a.color}">${a.glyph} ${r} ${a.name}</span>`)}this.ui.openModal(`
      <div class="kicker">CONTRACT COMPLETE</div>
      <h2>${(t==null?void 0:t.contractName)||"The Tithe"}</h2>
      <div class="subtitle">${(t==null?void 0:t.name)||"The wilds"} · The rift hums with the weight of what you carried back.</div>
      <p>${(t==null?void 0:t.contractBrief)||""}</p>
      <div class="divider"></div>
      <div style="display:flex;flex-wrap:wrap;gap:16px;font-family:var(--serif);font-size:12px;letter-spacing:.12em">${n.join("")}</div>
      <div class="divider"></div>
      <div style="display:flex;gap:12px;justify-content:flex-end">
        <button class="btn ghost" data-action="close">Remain a While</button>
        <button class="btn primary" data-action="claim">Claim the Tithe &amp; Return</button>
      </div>
    `,o=>{o==="claim"&&(this.ui.closeModal(!0),this.claimContract())})}claimContract(){var o;if(!((o=this.contract)!=null&&o.complete))return;const t=wn[this.zoneId];if(!t)return;const e=t.rewards||{};this.state.crowns+=e.crowns||0;for(const[r,a]of Object.entries(e))r!=="crowns"&&(this.state.materials[r]=(this.state.materials[r]||0)+a);this.state.cleared.includes(this.zoneId)||this.state.cleared.push(this.zoneId),this.state.stats.contracts++;const n=Go[Go.indexOf(this.zoneId)+1];this.save();const i=`◉ ${mn(e.crowns||0)} Crowns · ${Object.entries(e).filter(([r])=>r!=="crowns").map(([r,a])=>{var c;return`${a} ${((c=Wn[r])==null?void 0:c.name)||r}`}).join(" · ")}`;this.ui.toast(`Tithe claimed: ${i}`,"◈"),n&&!this.state.cleared.includes(n)&&setTimeout(()=>this.ui.toast(`New hunting ground unlocked: ${wn[n].name}`,"✠"),900),this.returnToHub(!0,`${t.name} is cleansed. The wall stands a little longer.`)}openContracts(t){const e=Go.map((n,i)=>{var d;const o=wn[n],r=!o.unlock||this.state.cleared.includes(o.unlock),a=this.state.cleared.includes(n),c=this.zoneId===n,l=o.rewards||{},h=[l.crowns?`◉ ${mn(l.crowns)}`:"",...Object.entries(l).filter(([u])=>u!=="crowns"&&l[u]).map(([u,f])=>{var g;return`${((g=Wn[u])==null?void 0:g.glyph)||""} ${f}`})].filter(Boolean).join(" &nbsp; ");return`
        <div style="border:1px solid rgba(201,163,92,${r?".25":".1"});background:rgba(0,0,0,.22);padding:16px 18px;margin-bottom:12px;${r?"":"opacity:.5"}">
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap">
            <div style="flex:1;min-width:220px">
              <div class="kicker">${o.kicker}${a?" · CLEARED":""}${c?" · ACTIVE":""}</div>
              <div style="font-family:var(--serif);font-size:17px;letter-spacing:.08em;color:#ecdfc1;margin-bottom:3px">${o.name}</div>
              <div style="font-size:13px;font-style:italic;color:var(--parch-dim);margin-bottom:8px">${o.contractName}</div>
              <p style="margin:0 0 8px;font-size:13.5px;line-height:1.45">${r?o.contractBrief:`Locked — break the contract in ${((d=wn[o.unlock])==null?void 0:d.name)||"the previous ground"} first.`}</p>
              <div style="font-family:var(--serif);font-size:9px;letter-spacing:.14em;color:var(--gold)">${h}</div>
              <div style="font-size:11px;color:var(--parch-dim);margin-top:4px">${o.recommended}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:150px">
              ${r?`<button class="btn small ${c?"ghost":"primary"}" data-action="expedition" data-id="${n}">${c?"Restart Contract":a?"Hunt Again":"Take Contract"}</button>`:'<button class="btn small" disabled>Sealed</button>'}
            </div>
          </div>
        </div>`}).join("");this.ui.openModal(`
      <div class="kicker">${t==="gate"?"THE VIGIL GATE":t==="aldric"?"CAPTAIN ALDRIC":"THE CONTRACT BOARD"}</div>
      <h2>Hunting Contracts</h2>
      <div class="subtitle">Take a contract, complete its objectives, then return through the rift. Death forfeits the contract, not your materials.</div>
      <div style="max-height:55vh;overflow:auto;padding-right:8px">${e}</div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span style="font-family:var(--serif);font-size:10px;letter-spacing:.16em;color:var(--gold)">◉ ${mn(this.state.crowns)} CROWNS · ${this.state.cleared.length}/${Go.length} GROUNDS CLEARED</span>
        <button class="btn ghost small" data-action="close">Close</button>
      </div>
    `,(n,i)=>{n==="expedition"&&this.startExpedition(i)},{wide:!0})}openForge(){var f;this.player;const t=this.state.upgrades.weapon,e=t+1,n=e<oi.length,i={crowns:e*150,shard:Math.ceil(e*1.5)},o=this.state.upgrades.armor,r=o+1,a=r<Ln.length,c={crowns:r*190,hide:r*2,relic:Math.max(0,r-2)},l=Ln[o],h=Ln[r]||l,d=Object.values(Sn).map(g=>{const x=this.state.weapons.includes(g.id),m=this.state.weapon===g.id;return`
        <div style="display:flex;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(201,163,92,.1)">
          <div style="width:38px;text-align:center;font-size:22px;color:var(--gold)">${g.glyph}</div>
          <div style="flex:1">
            <div style="font-family:var(--serif);font-size:12px;letter-spacing:.12em;color:${m?"var(--gold-bright)":"var(--parch)"}">${g.name}${m?" · EQUIPPED":""}</div>
            <div style="font-size:12px;color:var(--parch-dim)">${g.type} · DMG ${g.damage} · Heavy ${g.heavy} · ${g.specialName}</div>
          </div>
          ${x?m?'<span style="font-family:var(--serif);font-size:9px;letter-spacing:.16em;color:var(--gold)">IN HAND</span>':`<button class="btn small" data-action="equip" data-id="${g.id}">Equip</button>`:`<button class="btn small primary" data-action="purchase" data-id="${g.id}" ${this.state.crowns<g.cost||(this.state.materials.shard||0)<g.shards?"disabled":""}>◉ ${mn(g.cost)} · ♦ ${g.shards}</button>`}
        </div>`}).join(""),u=(g,x)=>{var m,p,b;return`<span style="color:${((m=Wn[g])==null?void 0:m.color)||"var(--parch)"}">${((p=Wn[g])==null?void 0:p.glyph)||""} ${mn(x)} ${((b=Wn[g])==null?void 0:b.name)||g}</span>`};this.ui.openModal(`
      <div class="kicker">THE FORGE OF GREYSTONE</div>
      <h2>Orin the Smith</h2>
      <div class="subtitle">Steel remembers. Shards teach it.</div>
      <div style="display:flex;gap:18px;flex-wrap:wrap;margin-bottom:20px;font-family:var(--serif);font-size:10px;letter-spacing:.12em">
        <span>◉ ${mn(this.state.crowns)} CROWNS</span>
        <span style="color:#b58cff">♦ ${this.state.materials.shard||0} SHARDS</span>
        <span style="color:#c58a5b">❧ ${this.state.materials.hide||0} HIDES</span>
        <span style="color:#8fd1c3">⚱ ${this.state.materials.relic||0} RELICS</span>
        <span style="color:#ff9b57">✹ ${this.state.materials.ember||0} EMBERS</span>
      </div>
      <h3>ARMAMENTS</h3>
      <div style="margin-bottom:18px">${d}</div>
      <div class="divider"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
        <div>
          <h3>FORGE THE BLADE</h3>
          <p style="font-size:13px;margin:0 0 8px">${(f=Sn[this.state.weapon])==null?void 0:f.name} · <b style="color:var(--gold)">${oi[t]}</b>${n?` → ${oi[e]}`:" · masterwork"}</p>
          ${n?`<div style="font-size:12px;margin-bottom:10px">${u("crowns",i.crowns)} · ${u("shard",i.shard)}</div>
               <button class="btn small" data-action="forgeWeapon" ${this.state.crowns<i.crowns||(this.state.materials.shard||0)<i.shard?"disabled":""}>Reforge (+18%)</button>`:'<p style="font-size:12px;color:var(--gold)">The blade can remember no more.</p>'}
        </div>
        <div>
          <h3>ARMOR</h3>
          <p style="font-size:13px;margin:0 0 8px">${l.name} · <b style="color:var(--gold)">${Math.round(l.defense*100)}%</b> ward${a?` → ${h.name} · ${Math.round(h.defense*100)}%`:" · Aegis"}</p>
          ${a?`<div style="font-size:12px;margin-bottom:10px">${u("crowns",c.crowns)}${c.hide?` · ${u("hide",c.hide)}`:""}${c.relic?` · ${u("relic",c.relic)}`:""}</div>
               <button class="btn small" data-action="forgeArmor" ${this.state.crowns<c.crowns||(this.state.materials.hide||0)<c.hide||(this.state.materials.relic||0)<c.relic?"disabled":""}>Fit Armor</button>`:'<p style="font-size:12px;color:var(--gold)">You wear the Abyssal Bulwark.</p>'}
        </div>
      </div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:flex-end"><button class="btn ghost" data-action="close">Leave the Forge</button></div>
    `,(g,x)=>this._forgeAction(g,x),{wide:!0})}_forgeAction(t,e){if(t==="equip"){this.player.setWeapon(e),this.save(),this.openForge();return}if(t==="purchase"){const n=Sn[e];if(!n||this.state.weapons.includes(e))return;if(this.state.crowns<n.cost||(this.state.materials.shard||0)<(n.shards||0)){this.ui.toast("Not enough coin or shards.","⚒");return}this.state.crowns-=n.cost,this.state.materials.shard-=n.shards||0,this.state.weapons.push(e),this.player.setWeapon(e),this.audio.hit(!0),this.ui.toast(`${n.name} forged and equipped.`,n.glyph),this.save(),this.openForge();return}if(t==="forgeWeapon"){const n=this.state.upgrades.weapon+1;if(n>=oi.length)return;const i=n*150,o=Math.ceil(n*1.5);if(this.state.crowns<i||(this.state.materials.shard||0)<o){this.ui.toast("The forge is hungry. Bring more shards.","⚒");return}this.state.crowns-=i,this.state.materials.shard-=o,this.state.upgrades.weapon=n,this.player.setWeapon(this.state.weapon),this.player.model.setTier(n),this.audio.hit(!0),this.ui.toast(`${Sn[this.state.weapon].name} reforged: ${oi[n]}.`,"⚒"),this.save(),this.openForge();return}if(t==="forgeArmor"){const n=this.state.upgrades.armor+1;if(n>=Ln.length)return;const i=n*190,o=n*2,r=Math.max(0,n-2);if(this.state.crowns<i||(this.state.materials.hide||0)<o||(this.state.materials.relic||0)<r){this.ui.toast("The armor needs more hide and relics.","⚒");return}this.state.crowns-=i,this.state.materials.hide-=o,this.state.materials.relic-=r,this.state.upgrades.armor=n,this.player.refreshStats(!1),this.player.health=this.player.maxHealth,this.audio.hit(!0),this.ui.toast(`Fitted: ${Ln[n].name}.`,"⚒"),this.save(),this.openForge()}}openShop(){const t=this.state.materials,e=Object.entries(Xo).map(([r,a])=>{const c=Wn[r];return`
        <div style="display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(201,163,92,.1)">
          <div style="width:32px;text-align:center;font-size:20px;color:${c.color}">${c.glyph}</div>
          <div style="flex:1">
            <div style="font-family:var(--serif);font-size:11px;letter-spacing:.1em">${c.name}</div>
            <div style="font-size:11px;color:var(--parch-dim)">Held: ${t[r]||0}</div>
          </div>
          <button class="btn small" data-action="buyMaterial" data-id="${r}" ${this.state.crowns<a?"disabled":""}>◉ ${mn(a)}</button>
        </div>`}).join(""),n=this.state.maxFlasks,i=280+n*60,o=n<6;this.ui.openModal(`
      <div class="kicker">THE MARKET OF GREYSTONE</div>
      <h2>Lysa the Merchant</h2>
      <div class="subtitle">Everything out there wants to kill you. Everything in here only wants your coin.</div>
      <div style="font-family:var(--serif);font-size:11px;letter-spacing:.14em;color:var(--gold);margin-bottom:14px">◉ ${mn(this.state.crowns)} CROWNS</div>
      <div style="display:grid;grid-template-columns:1.15fr .85fr;gap:26px">
        <div>
          <h3>SUPPLIES</h3>
          ${e}
        </div>
        <div>
          <h3>THE VIGIL</h3>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px;margin-bottom:10px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">FLASK CAPACITY · ${n}/6</div>
            <p style="font-size:12px;margin:6px 0 8px">A deeper flask means one more breath beyond the wall.</p>
            <button class="btn small" data-action="flaskcap" ${!o||this.state.crowns<i?"disabled":""}>${o?`◉ ${mn(i)} · +1 FLASK`:"FULLY KINDLED"}</button>
          </div>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px;margin-bottom:10px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">RESTOCK FLASKS</div>
            <p style="font-size:12px;margin:6px 0 8px">Ember draughts, freshly decanted.</p>
            <button class="btn small" data-action="refill" ${this.state.crowns<45?"disabled":""}>◉ 45 · REFILL</button>
          </div>
          <div style="border:1px solid rgba(201,163,92,.16);padding:12px">
            <div style="font-family:var(--serif);font-size:10px;letter-spacing:.12em;color:var(--gold)">SELL RELICS</div>
            <p style="font-size:12px;margin:6px 0 8px">Lysa pays well for things the Abyss has touched.</p>
            ${["relic","ember","soul"].map(r=>{const a=Wn[r];return`<button class="btn small" data-action="sellMaterial" data-id="${r}" ${(this.state.materials[r]||0)<=0?"disabled":""} style="margin:2px">${a.glyph} ${Xo[r]*2}</button>`}).join("")}
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div style="display:flex;justify-content:flex-end"><button class="btn ghost" data-action="close">Leave the Market</button></div>
    `,(r,a)=>this._shopAction(r,a),{wide:!0})}_shopAction(t,e){if(t==="buyMaterial"){const n=Xo[e];if(!n||this.state.crowns<n)return;this.state.crowns-=n,this.addMaterial(e,1),this.audio.pickup(),this.save(),this.openShop();return}if(t==="sellMaterial"){if((this.state.materials[e]||0)<=0)return;this.state.materials[e]--,this.state.crowns+=Xo[e]*2,this.audio.pickup(),this.save(),this.openShop();return}if(t==="flaskcap"){if(this.state.maxFlasks>=6)return;const n=280+this.state.maxFlasks*60;if(this.state.crowns<n)return;this.state.crowns-=n,this.state.maxFlasks++,this.player.refreshStats(!1),this.player.flasks=this.player.maxFlasks,this.ui.toast(`Flask capacity increased to ${this.state.maxFlasks}.`,"✹"),this.save(),this.openShop();return}if(t==="refill"){if(this.state.crowns<45)return;this.state.crowns-=45,this.player.flasks=this.player.maxFlasks,this.ui.toast("Flasks restocked.","✹"),this.save(),this.openShop()}}openSister(){this.ui.openModal(`
      <div class="kicker">CHAPEL OF THE VIGIL</div>
      <h2>Sister Mirelle</h2>
      <div class="subtitle">The wall remembers. So does the Codex.</div>
      <p>“Kneel, knight. Even the faithful need mending, and the wall asks no price for memory.”</p>
      <div style="display:flex;flex-direction:column;gap:10px;max-width:400px;margin-top:18px">
        <button class="btn" data-action="heal">Receive a Blessing · Free</button>
        <button class="btn" data-action="codex">Study the Codex (${this.state.codex.length}/${sr.length})</button>
        <button class="btn ghost" data-action="close">Return to the Keep</button>
      </div>
      <div class="divider"></div>
      <p class="footnote">Blessings restore health and stamina. The Codex preserves every fragment you recover beyond the wall.</p>
    `,t=>{t==="heal"?(this.player.health=this.player.maxHealth,this.player.stamina=this.player.maxStamina,this.player.focus=Math.min(100,this.player.focus+25),this.player.model.setFocusReady(this.player.focus>=100),this.audio.heal(),this.fx.heal(this.player.position),this.ui.toast("The blessing settles into your bones.","✝"),this.save(),this.ui.closeModal(!0)):t==="codex"&&this.ui.codexModal()})}onModalOpen(){this.input.exitLock(),this.ui.setLockReticle(!1)}onModalClose(){this.running&&setTimeout(()=>{if(this.running&&!this.controlsBlocked()&&!this._isTouch())try{this.input.requestLock()}catch{}},50)}onDialogueOpen(){this.input.exitLock()}onDialogueClose(){this.onModalClose()}applyZoneAtmosphere(t){t&&(this.scene.fog&&(this.scene.fog.color.set(t.fog||"#20252a"),this.scene.fog.density=t.type==="forest"?.016:t.type==="village"?.02:t.type==="ruins"?.014:t.type==="throne"?.018:.0055),t.sky&&this.sky.set(t.sky))}applySkyFor(t){var e,n;(n=(e=this.world)==null?void 0:e.zone)!=null&&n.sky&&this.world.zone.type===t?this.sky.set(this.world.zone.sky):this.sky.set(t==="hub"?la:Cx[t]||la)}confirmAbandon(){this.ui.confirmAbandon()}}const Fh=new Lx(document.getElementById("game"));window.__abyssbound=Fh;Fh.boot().catch(s=>{console.error("Failed to kindle the vigil",s);const t=document.getElementById("loading-text");t&&(t.textContent="The vigil could not be kindled. Check the console for details.")});
