import{r as I,g as j,R as $}from"./index-Ceb1P1NH.js";import{e as R,b as x}from"./screen-CXB0jRQS.js";const F={},E=e=>{let t;const r=new Set,o=(a,d)=>{const i=typeof a=="function"?a(t):a;if(!Object.is(i,t)){const s=t;t=d??(typeof i!="object"||i===null)?i:Object.assign({},t,i),r.forEach(c=>c(t,s))}},n=()=>t,g={setState:o,getState:n,getInitialState:()=>b,subscribe:a=>(r.add(a),()=>r.delete(a)),destroy:()=>{(F?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),r.clear()}},b=t=e(o,n,g);return g},M=e=>e?E(e):E;var k={exports:{}},w={},D={exports:{}},_={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f=I;function z(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var V=typeof Object.is=="function"?Object.is:z,B=f.useState,C=f.useEffect,O=f.useLayoutEffect,A=f.useDebugValue;function W(e,t){var r=t(),o=B({inst:{value:r,getSnapshot:t}}),n=o[0].inst,u=o[1];return O(function(){n.value=r,n.getSnapshot=t,p(n)&&u({inst:n})},[e,r,t]),C(function(){return p(n)&&u({inst:n}),e(function(){p(n)&&u({inst:n})})},[e]),A(r),r}function p(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!V(e,r)}catch{return!0}}function L(e,t){return t()}var P=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?L:W;_.useSyncExternalStore=f.useSyncExternalStore!==void 0?f.useSyncExternalStore:P;D.exports=_;var G=D.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v=I,U=G;function H(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var K=typeof Object.is=="function"?Object.is:H,J=U.useSyncExternalStore,N=v.useRef,Q=v.useEffect,X=v.useMemo,Y=v.useDebugValue;w.useSyncExternalStoreWithSelector=function(e,t,r,o,n){var u=N(null);if(u.current===null){var l={hasValue:!1,value:null};u.current=l}else l=u.current;u=X(function(){function g(s){if(!b){if(b=!0,a=s,s=o(s),n!==void 0&&l.hasValue){var c=l.value;if(n(c,s))return d=c}return d=s}if(c=d,K(a,s))return c;var S=o(s);return n!==void 0&&n(c,S)?(a=s,c):(a=s,d=S)}var b=!1,a,d,i=r===void 0?null:r;return[function(){return g(t())},i===null?void 0:function(){return g(i())}]},[t,r,o,n]);var m=J(e,u[0],u[1]);return Q(function(){l.hasValue=!0,l.value=m},[m]),Y(m),m};k.exports=w;var Z=k.exports;const q=j(Z),T={},{useDebugValue:ee}=$,{useSyncExternalStoreWithSelector:te}=q;let y=!1;const re=e=>e;function oe(e,t=re,r){(T?"production":void 0)!=="production"&&r&&!y&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),y=!0);const o=te(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,r);return ee(o),o}const h=e=>{(T?"production":void 0)!=="production"&&typeof e!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const t=typeof e=="function"?M(e):e,r=(o,n)=>oe(t,o,n);return Object.assign(r,t),r},ne=e=>e?h(e):h,ue=e=>({dockSize:50,dockMag:2,setDockSize:t=>e(()=>({dockSize:t})),setDockMag:t=>e(()=>({dockMag:t}))}),ae=e=>({dark:!1,volume:100,brightness:80,keyboardBrightness:70,wifi:!0,bluetooth:!0,airdrop:!0,fullscreen:!1,toggleDark:()=>e(t=>(t.dark?document.documentElement.classList.remove("dark"):document.documentElement.classList.add("dark"),{dark:!t.dark})),toggleWIFI:()=>e(t=>({wifi:!t.wifi})),toggleBluetooth:()=>e(t=>({bluetooth:!t.bluetooth})),toggleAirdrop:()=>e(t=>({airdrop:!t.airdrop})),toggleFullScreen:t=>e(()=>(t?R():x(),{fullscreen:t})),setVolume:t=>e(()=>({volume:t})),setBrightness:t=>e(()=>({brightness:t})),setKeyboardBrightness:t=>e(()=>({keyboardBrightness:t}))}),se=e=>({typoraMd:`# Ritabrata Majumdar

ECE undergraduate at Heritage Institute of Technology, Kolkata.

## Focus
- Blockchain applications
- AI-assisted product experiences
- Embedded systems and IoT
- Fast prototype-driven builds

## Contact
- Email: ritabratamajumdar70@gmail.com
- GitHub: github.com/Ritabrata777
- LinkedIn: linkedin.com/in/ritabrata-majumdar-764b81332`,setTyporaMd:t=>e(()=>({typoraMd:t})),faceTimeImages:{},addFaceTimeImage:t=>e(r=>{const o=r.faceTimeImages;return o[+new Date]=t,{faceTimeImages:o}}),delFaceTimeImage:t=>e(r=>{const o=r.faceTimeImages;return delete o[t],{faceTimeImages:o}})}),le=ne((...e)=>({...ue(...e),...ae(...e),...se(...e)}));export{le as u};
