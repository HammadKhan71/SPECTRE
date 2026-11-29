(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Eg(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Ou={exports:{}},Oo={},ku={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function O_(){if(Zp)return mt;Zp=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.iterator;function y(U){return U===null||typeof U!="object"?null:(U=S&&U[S]||U["@@iterator"],typeof U=="function"?U:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,T={};function _(U,$,Ce){this.props=U,this.context=$,this.refs=T,this.updater=Ce||E}_.prototype.isReactComponent={},_.prototype.setState=function(U,$){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,$,"setState")},_.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function m(){}m.prototype=_.prototype;function L(U,$,Ce){this.props=U,this.context=$,this.refs=T,this.updater=Ce||E}var N=L.prototype=new m;N.constructor=L,M(N,_.prototype),N.isPureReactComponent=!0;var R=Array.isArray,z=Object.prototype.hasOwnProperty,I={current:null},B={key:!0,ref:!0,__self:!0,__source:!0};function O(U,$,Ce){var W,X={},ne=null,ce=null;if($!=null)for(W in $.ref!==void 0&&(ce=$.ref),$.key!==void 0&&(ne=""+$.key),$)z.call($,W)&&!B.hasOwnProperty(W)&&(X[W]=$[W]);var xe=arguments.length-2;if(xe===1)X.children=Ce;else if(1<xe){for(var ie=Array(xe),Ae=0;Ae<xe;Ae++)ie[Ae]=arguments[Ae+2];X.children=ie}if(U&&U.defaultProps)for(W in xe=U.defaultProps,xe)X[W]===void 0&&(X[W]=xe[W]);return{$$typeof:r,type:U,key:ne,ref:ce,props:X,_owner:I.current}}function b(U,$){return{$$typeof:r,type:U.type,key:$,ref:U.ref,props:U.props,_owner:U._owner}}function A(U){return typeof U=="object"&&U!==null&&U.$$typeof===r}function F(U){var $={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ce){return $[Ce]})}var ee=/\/+/g;function Y(U,$){return typeof U=="object"&&U!==null&&U.key!=null?F(""+U.key):$.toString(36)}function j(U,$,Ce,W,X){var ne=typeof U;(ne==="undefined"||ne==="boolean")&&(U=null);var ce=!1;if(U===null)ce=!0;else switch(ne){case"string":case"number":ce=!0;break;case"object":switch(U.$$typeof){case r:case e:ce=!0}}if(ce)return ce=U,X=X(ce),U=W===""?"."+Y(ce,0):W,R(X)?(Ce="",U!=null&&(Ce=U.replace(ee,"$&/")+"/"),j(X,$,Ce,"",function(Ae){return Ae})):X!=null&&(A(X)&&(X=b(X,Ce+(!X.key||ce&&ce.key===X.key?"":(""+X.key).replace(ee,"$&/")+"/")+U)),$.push(X)),1;if(ce=0,W=W===""?".":W+":",R(U))for(var xe=0;xe<U.length;xe++){ne=U[xe];var ie=W+Y(ne,xe);ce+=j(ne,$,Ce,ie,X)}else if(ie=y(U),typeof ie=="function")for(U=ie.call(U),xe=0;!(ne=U.next()).done;)ne=ne.value,ie=W+Y(ne,xe++),ce+=j(ne,$,Ce,ie,X);else if(ne==="object")throw $=String(U),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return ce}function he(U,$,Ce){if(U==null)return U;var W=[],X=0;return j(U,W,"","",function(ne){return $.call(Ce,ne,X++)}),W}function ae(U){if(U._status===-1){var $=U._result;$=$(),$.then(function(Ce){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ce)},function(Ce){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ce)}),U._status===-1&&(U._status=0,U._result=$)}if(U._status===1)return U._result.default;throw U._result}var me={current:null},H={transition:null},Z={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:H,ReactCurrentOwner:I};function re(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:he,forEach:function(U,$,Ce){he(U,function(){$.apply(this,arguments)},Ce)},count:function(U){var $=0;return he(U,function(){$++}),$},toArray:function(U){return he(U,function($){return $})||[]},only:function(U){if(!A(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},mt.Component=_,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=L,mt.StrictMode=s,mt.Suspense=h,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,mt.act=re,mt.cloneElement=function(U,$,Ce){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var W=M({},U.props),X=U.key,ne=U.ref,ce=U._owner;if($!=null){if($.ref!==void 0&&(ne=$.ref,ce=I.current),$.key!==void 0&&(X=""+$.key),U.type&&U.type.defaultProps)var xe=U.type.defaultProps;for(ie in $)z.call($,ie)&&!B.hasOwnProperty(ie)&&(W[ie]=$[ie]===void 0&&xe!==void 0?xe[ie]:$[ie])}var ie=arguments.length-2;if(ie===1)W.children=Ce;else if(1<ie){xe=Array(ie);for(var Ae=0;Ae<ie;Ae++)xe[Ae]=arguments[Ae+2];W.children=xe}return{$$typeof:r,type:U.type,key:X,ref:ne,props:W,_owner:ce}},mt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},mt.createElement=O,mt.createFactory=function(U){var $=O.bind(null,U);return $.type=U,$},mt.createRef=function(){return{current:null}},mt.forwardRef=function(U){return{$$typeof:d,render:U}},mt.isValidElement=A,mt.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:ae}},mt.memo=function(U,$){return{$$typeof:p,type:U,compare:$===void 0?null:$}},mt.startTransition=function(U){var $=H.transition;H.transition={};try{U()}finally{H.transition=$}},mt.unstable_act=re,mt.useCallback=function(U,$){return me.current.useCallback(U,$)},mt.useContext=function(U){return me.current.useContext(U)},mt.useDebugValue=function(){},mt.useDeferredValue=function(U){return me.current.useDeferredValue(U)},mt.useEffect=function(U,$){return me.current.useEffect(U,$)},mt.useId=function(){return me.current.useId()},mt.useImperativeHandle=function(U,$,Ce){return me.current.useImperativeHandle(U,$,Ce)},mt.useInsertionEffect=function(U,$){return me.current.useInsertionEffect(U,$)},mt.useLayoutEffect=function(U,$){return me.current.useLayoutEffect(U,$)},mt.useMemo=function(U,$){return me.current.useMemo(U,$)},mt.useReducer=function(U,$,Ce){return me.current.useReducer(U,$,Ce)},mt.useRef=function(U){return me.current.useRef(U)},mt.useState=function(U){return me.current.useState(U)},mt.useSyncExternalStore=function(U,$,Ce){return me.current.useSyncExternalStore(U,$,Ce)},mt.useTransition=function(){return me.current.useTransition()},mt.version="18.3.1",mt}var Qp;function df(){return Qp||(Qp=1,ku.exports=O_()),ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function k_(){if(Jp)return Oo;Jp=1;var r=df(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,p){var v,S={},y=null,E=null;p!==void 0&&(y=""+p),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(E=h.ref);for(v in h)s.call(h,v)&&!l.hasOwnProperty(v)&&(S[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)S[v]===void 0&&(S[v]=h[v]);return{$$typeof:e,type:d,key:y,ref:E,props:S,_owner:o.current}}return Oo.Fragment=t,Oo.jsx=u,Oo.jsxs=u,Oo}var em;function B_(){return em||(em=1,Ou.exports=k_()),Ou.exports}var x=B_(),be=df();const ff=Eg(be);var fl={},Bu={exports:{}},Un={},zu={exports:{}},Hu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function z_(){return tm||(tm=1,(function(r){function e(H,Z){var re=H.length;H.push(Z);e:for(;0<re;){var U=re-1>>>1,$=H[U];if(0<o($,Z))H[U]=Z,H[re]=$,re=U;else break e}}function t(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var Z=H[0],re=H.pop();if(re!==Z){H[0]=re;e:for(var U=0,$=H.length,Ce=$>>>1;U<Ce;){var W=2*(U+1)-1,X=H[W],ne=W+1,ce=H[ne];if(0>o(X,re))ne<$&&0>o(ce,X)?(H[U]=ce,H[ne]=re,U=ne):(H[U]=X,H[W]=re,U=W);else if(ne<$&&0>o(ce,re))H[U]=ce,H[ne]=re,U=ne;else break e}}return Z}function o(H,Z){var re=H.sortIndex-Z.sortIndex;return re!==0?re:H.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],p=[],v=1,S=null,y=3,E=!1,M=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(H){for(var Z=t(p);Z!==null;){if(Z.callback===null)s(p);else if(Z.startTime<=H)s(p),Z.sortIndex=Z.expirationTime,e(h,Z);else break;Z=t(p)}}function R(H){if(T=!1,N(H),!M)if(t(h)!==null)M=!0,ae(z);else{var Z=t(p);Z!==null&&me(R,Z.startTime-H)}}function z(H,Z){M=!1,T&&(T=!1,m(O),O=-1),E=!0;var re=y;try{for(N(Z),S=t(h);S!==null&&(!(S.expirationTime>Z)||H&&!F());){var U=S.callback;if(typeof U=="function"){S.callback=null,y=S.priorityLevel;var $=U(S.expirationTime<=Z);Z=r.unstable_now(),typeof $=="function"?S.callback=$:S===t(h)&&s(h),N(Z)}else s(h);S=t(h)}if(S!==null)var Ce=!0;else{var W=t(p);W!==null&&me(R,W.startTime-Z),Ce=!1}return Ce}finally{S=null,y=re,E=!1}}var I=!1,B=null,O=-1,b=5,A=-1;function F(){return!(r.unstable_now()-A<b)}function ee(){if(B!==null){var H=r.unstable_now();A=H;var Z=!0;try{Z=B(!0,H)}finally{Z?Y():(I=!1,B=null)}}else I=!1}var Y;if(typeof L=="function")Y=function(){L(ee)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,he=j.port2;j.port1.onmessage=ee,Y=function(){he.postMessage(null)}}else Y=function(){_(ee,0)};function ae(H){B=H,I||(I=!0,Y())}function me(H,Z){O=_(function(){H(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_continueExecution=function(){M||E||(M=!0,ae(z))},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(H){switch(y){case 1:case 2:case 3:var Z=3;break;default:Z=y}var re=y;y=Z;try{return H()}finally{y=re}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(H,Z){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var re=y;y=H;try{return Z()}finally{y=re}},r.unstable_scheduleCallback=function(H,Z,re){var U=r.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?U+re:U):re=U,H){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=re+$,H={id:v++,callback:Z,priorityLevel:H,startTime:re,expirationTime:$,sortIndex:-1},re>U?(H.sortIndex=re,e(p,H),t(h)===null&&H===t(p)&&(T?(m(O),O=-1):T=!0,me(R,re-U))):(H.sortIndex=$,e(h,H),M||E||(M=!0,ae(z))),H},r.unstable_shouldYield=F,r.unstable_wrapCallback=function(H){var Z=y;return function(){var re=y;y=Z;try{return H.apply(this,arguments)}finally{y=re}}}})(Hu)),Hu}var nm;function H_(){return nm||(nm=1,zu.exports=z_()),zu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function V_(){if(im)return Un;im=1;var r=df(),e=H_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},S={};function y(n){return h.call(S,n)?!0:h.call(v,n)?!1:p.test(n)?S[n]=!0:(v[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,g,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=w}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,L);_[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,L);_[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,L);_[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var f=_.hasOwnProperty(i)?_[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,f,c)&&(a=null),c||f===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var R=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),I=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),F=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),H=Symbol.iterator;function Z(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,U;function $(n){if(U===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Ce=!1;function W(n,i){if(!n||Ce)return"";Ce=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(fe){var c=fe}Reflect.construct(n,[],i)}else{try{i.call()}catch(fe){c=fe}n.call(i.prototype)}else{try{throw Error()}catch(fe){c=fe}n()}}catch(fe){if(fe&&c&&typeof fe.stack=="string"){for(var f=fe.stack.split(`
`),g=c.stack.split(`
`),w=f.length-1,k=g.length-1;1<=w&&0<=k&&f[w]!==g[k];)k--;for(;1<=w&&0<=k;w--,k--)if(f[w]!==g[k]){if(w!==1||k!==1)do if(w--,k--,0>k||f[w]!==g[k]){var V=`
`+f[w].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=w&&0<=k);break}}}finally{Ce=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?$(n):""}function X(n){switch(n.tag){case 5:return $(n.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return n=W(n.type,!1),n;case 11:return n=W(n.type.render,!1),n;case 1:return n=W(n.type,!0),n;default:return""}}function ne(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case B:return"Fragment";case I:return"Portal";case b:return"Profiler";case O:return"StrictMode";case Y:return"Suspense";case j:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case ee:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case he:return i=n.displayName||null,i!==null?i:ne(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return ne(n(i))}catch{}}return null}function ce(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ne(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ae(n){var i=ie(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(w){c=""+w,g.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ye(n){n._valueTracker||(n._valueTracker=Ae(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=ie(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Rt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function G(n,i){var a=i.checked;return re({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function cn(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=xe(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function vt(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function ht(n,i){vt(n,i);var a=xe(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?bt(n,i.type,a):i.hasOwnProperty("defaultValue")&&bt(n,i.type,xe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function bt(n,i,a){(i!=="number"||Rt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Xe=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+xe(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ue(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Xe(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:xe(a)}}function _e(n,i){var a=xe(i.value),c=xe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Se(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,ke=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ft(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),we[i]=we[n]})});function Qe(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||we.hasOwnProperty(n)&&we[n]?(""+i).trim():i+"px"}function it(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=Qe(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var He=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ot(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function K(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,pe=null,ve=null;function Ue(n){if(n=Eo(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ra(i),Ne(n.stateNode,n.type,i))}}function De(n){pe?ve?ve.push(n):ve=[n]:pe=n}function at(){if(pe){var n=pe,i=ve;if(ve=pe=null,Ue(n),i)for(n=0;n<i.length;n++)Ue(i[n])}}function Ut(n,i){return n(i)}function Zt(){}var Et=!1;function bn(n,i,a){if(Et)return n(i,a);Et=!0;try{return Ut(n,i,a)}finally{Et=!1,(pe!==null||ve!==null)&&(Zt(),at())}}function Mn(n,i){var a=n.stateNode;if(a===null)return null;var c=Ra(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var es=!1;if(d)try{var Wi={};Object.defineProperty(Wi,"passive",{get:function(){es=!0}}),window.addEventListener("test",Wi,Wi),window.removeEventListener("test",Wi,Wi)}catch{es=!1}function Ti(n,i,a,c,f,g,w,k,V){var fe=Array.prototype.slice.call(arguments,3);try{i.apply(a,fe)}catch(Ee){this.onError(Ee)}}var wi=!1,Tr=null,wr=!1,Xi=null,sa={onError:function(n){wi=!0,Tr=n}};function ts(n,i,a,c,f,g,w,k,V){wi=!1,Tr=null,Ti.apply(sa,arguments)}function oa(n,i,a,c,f,g,w,k,V){if(ts.apply(this,arguments),wi){if(wi){var fe=Tr;wi=!1,Tr=null}else throw Error(t(198));wr||(wr=!0,Xi=fe)}}function hi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function aa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function la(n){if(hi(n)!==n)throw Error(t(188))}function oc(n){var i=n.alternate;if(!i){if(i=hi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var g=f.alternate;if(g===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===g.child){for(g=f.child;g;){if(g===a)return la(f),n;if(g===c)return la(f),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=g;else{for(var w=!1,k=f.child;k;){if(k===a){w=!0,a=f,c=g;break}if(k===c){w=!0,c=f,a=g;break}k=k.sibling}if(!w){for(k=g.child;k;){if(k===a){w=!0,a=g,c=f;break}if(k===c){w=!0,c=g,a=f;break}k=k.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ca(n){return n=oc(n),n!==null?ua(n):null}function ua(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ua(n);if(i!==null)return i;n=n.sibling}return null}var da=e.unstable_scheduleCallback,P=e.unstable_cancelCallback,J=e.unstable_shouldYield,de=e.unstable_requestPaint,oe=e.unstable_now,te=e.unstable_getCurrentPriorityLevel,Te=e.unstable_ImmediatePriority,Le=e.unstable_UserBlockingPriority,Fe=e.unstable_NormalPriority,Ve=e.unstable_LowPriority,rt=e.unstable_IdlePriority,nt=null,je=null;function xt(n){if(je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(nt,n,void 0,(n.current.flags&128)===128)}catch{}}var ct=Math.clz32?Math.clz32:St,Gt=Math.log,kt=Math.LN2;function St(n){return n>>>=0,n===0?32:31-(Gt(n)/kt|0)|0}var Ze=64,jt=4194304;function _t(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function hn(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,g=n.pingedLanes,w=a&268435455;if(w!==0){var k=w&~f;k!==0?c=_t(k):(g&=w,g!==0&&(c=_t(g)))}else w=a&~f,w!==0?c=_t(w):g!==0&&(c=_t(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,g=i&-i,f>=g||f===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ct(i),f=1<<a,c|=n[a],i&=~f;return c}function qi(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,g=n.pendingLanes;0<g;){var w=31-ct(g),k=1<<w,V=f[w];V===-1?((k&a)===0||(k&c)!==0)&&(f[w]=qi(k,i)):V<=i&&(n.expiredLanes|=k),g&=~k}}function Ai(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function It(){var n=Ze;return Ze<<=1,(Ze&4194240)===0&&(Ze=64),n}function pn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function nn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ct(i),n[i]=a}function un(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ct(a),g=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~g}}function rn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ct(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Mt=0;function pi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Pf,ac,Nf,Lf,If,lc=!1,fa=[],$i=null,Yi=null,Ki=null,so=new Map,oo=new Map,Zi=[],sv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Df(n,i){switch(n){case"focusin":case"focusout":$i=null;break;case"dragenter":case"dragleave":Yi=null;break;case"mouseover":case"mouseout":Ki=null;break;case"pointerover":case"pointerout":so.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oo.delete(i.pointerId)}}function ao(n,i,a,c,f,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[f]},i!==null&&(i=Eo(i),i!==null&&ac(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function ov(n,i,a,c,f){switch(i){case"focusin":return $i=ao($i,n,i,a,c,f),!0;case"dragenter":return Yi=ao(Yi,n,i,a,c,f),!0;case"mouseover":return Ki=ao(Ki,n,i,a,c,f),!0;case"pointerover":var g=f.pointerId;return so.set(g,ao(so.get(g)||null,n,i,a,c,f)),!0;case"gotpointercapture":return g=f.pointerId,oo.set(g,ao(oo.get(g)||null,n,i,a,c,f)),!0}return!1}function Uf(n){var i=Ar(n.target);if(i!==null){var a=hi(i);if(a!==null){if(i=a.tag,i===13){if(i=aa(a),i!==null){n.blockedOn=i,If(n.priority,function(){Nf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ha(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=uc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ct=c,a.target.dispatchEvent(c),Ct=null}else return i=Eo(a),i!==null&&ac(i),n.blockedOn=a,!1;i.shift()}return!0}function Ff(n,i,a){ha(n)&&a.delete(i)}function av(){lc=!1,$i!==null&&ha($i)&&($i=null),Yi!==null&&ha(Yi)&&(Yi=null),Ki!==null&&ha(Ki)&&(Ki=null),so.forEach(Ff),oo.forEach(Ff)}function lo(n,i){n.blockedOn===i&&(n.blockedOn=null,lc||(lc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,av)))}function co(n){function i(f){return lo(f,n)}if(0<fa.length){lo(fa[0],n);for(var a=1;a<fa.length;a++){var c=fa[a];c.blockedOn===n&&(c.blockedOn=null)}}for($i!==null&&lo($i,n),Yi!==null&&lo(Yi,n),Ki!==null&&lo(Ki,n),so.forEach(i),oo.forEach(i),a=0;a<Zi.length;a++)c=Zi[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Zi.length&&(a=Zi[0],a.blockedOn===null);)Uf(a),a.blockedOn===null&&Zi.shift()}var ns=R.ReactCurrentBatchConfig,pa=!0;function lv(n,i,a,c){var f=Mt,g=ns.transition;ns.transition=null;try{Mt=1,cc(n,i,a,c)}finally{Mt=f,ns.transition=g}}function cv(n,i,a,c){var f=Mt,g=ns.transition;ns.transition=null;try{Mt=4,cc(n,i,a,c)}finally{Mt=f,ns.transition=g}}function cc(n,i,a,c){if(pa){var f=uc(n,i,a,c);if(f===null)Rc(n,i,c,ma,a),Df(n,c);else if(ov(f,n,i,a,c))c.stopPropagation();else if(Df(n,c),i&4&&-1<sv.indexOf(n)){for(;f!==null;){var g=Eo(f);if(g!==null&&Pf(g),g=uc(n,i,a,c),g===null&&Rc(n,i,c,ma,a),g===f)break;f=g}f!==null&&c.stopPropagation()}else Rc(n,i,c,null,a)}}var ma=null;function uc(n,i,a,c){if(ma=null,n=K(c),n=Ar(n),n!==null)if(i=hi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=aa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ma=n,null}function Of(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(te()){case Te:return 1;case Le:return 4;case Fe:case Ve:return 16;case rt:return 536870912;default:return 16}default:return 16}}var Qi=null,dc=null,ga=null;function kf(){if(ga)return ga;var n,i=dc,a=i.length,c,f="value"in Qi?Qi.value:Qi.textContent,g=f.length;for(n=0;n<a&&i[n]===f[n];n++);var w=a-n;for(c=1;c<=w&&i[a-c]===f[g-c];c++);return ga=f.slice(n,1<c?1-c:void 0)}function va(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function _a(){return!0}function Bf(){return!1}function On(n){function i(a,c,f,g,w){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=g,this.target=w,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(g):g[k]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?_a:Bf,this.isPropagationStopped=Bf,this}return re(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_a)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_a)},persist:function(){},isPersistent:_a}),i}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fc=On(is),uo=re({},is,{view:0,detail:0}),uv=On(uo),hc,pc,fo,xa=re({},uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fo&&(fo&&n.type==="mousemove"?(hc=n.screenX-fo.screenX,pc=n.screenY-fo.screenY):pc=hc=0,fo=n),hc)},movementY:function(n){return"movementY"in n?n.movementY:pc}}),zf=On(xa),dv=re({},xa,{dataTransfer:0}),fv=On(dv),hv=re({},uo,{relatedTarget:0}),mc=On(hv),pv=re({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),mv=On(pv),gv=re({},is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),vv=On(gv),_v=re({},is,{data:0}),Hf=On(_v),xv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ev(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Sv[n])?!!i[n]:!1}function gc(){return Ev}var Mv=re({},uo,{key:function(n){if(n.key){var i=xv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=va(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?yv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(n){return n.type==="keypress"?va(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?va(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Tv=On(Mv),wv=re({},xa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vf=On(wv),Av=re({},uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),Rv=On(Av),Cv=re({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),bv=On(Cv),Pv=re({},xa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Nv=On(Pv),Lv=[9,13,27,32],vc=d&&"CompositionEvent"in window,ho=null;d&&"documentMode"in document&&(ho=document.documentMode);var Iv=d&&"TextEvent"in window&&!ho,Gf=d&&(!vc||ho&&8<ho&&11>=ho),jf=" ",Wf=!1;function Xf(n,i){switch(n){case"keyup":return Lv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var rs=!1;function Dv(n,i){switch(n){case"compositionend":return qf(i);case"keypress":return i.which!==32?null:(Wf=!0,jf);case"textInput":return n=i.data,n===jf&&Wf?null:n;default:return null}}function Uv(n,i){if(rs)return n==="compositionend"||!vc&&Xf(n,i)?(n=kf(),ga=dc=Qi=null,rs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Gf&&i.locale!=="ko"?null:i.data;default:return null}}var Fv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $f(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Fv[n.type]:i==="textarea"}function Yf(n,i,a,c){De(c),i=Ta(i,"onChange"),0<i.length&&(a=new fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var po=null,mo=null;function Ov(n){hh(n,0)}function ya(n){var i=cs(n);if(tt(i))return n}function kv(n,i){if(n==="change")return i}var Kf=!1;if(d){var _c;if(d){var xc="oninput"in document;if(!xc){var Zf=document.createElement("div");Zf.setAttribute("oninput","return;"),xc=typeof Zf.oninput=="function"}_c=xc}else _c=!1;Kf=_c&&(!document.documentMode||9<document.documentMode)}function Qf(){po&&(po.detachEvent("onpropertychange",Jf),mo=po=null)}function Jf(n){if(n.propertyName==="value"&&ya(mo)){var i=[];Yf(i,mo,n,K(n)),bn(Ov,i)}}function Bv(n,i,a){n==="focusin"?(Qf(),po=i,mo=a,po.attachEvent("onpropertychange",Jf)):n==="focusout"&&Qf()}function zv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ya(mo)}function Hv(n,i){if(n==="click")return ya(i)}function Vv(n,i){if(n==="input"||n==="change")return ya(i)}function Gv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ni=typeof Object.is=="function"?Object.is:Gv;function go(n,i){if(ni(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!ni(n[f],i[f]))return!1}return!0}function eh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function th(n,i){var a=eh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=eh(a)}}function nh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?nh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ih(){for(var n=window,i=Rt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Rt(n.document)}return i}function yc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function jv(n){var i=ih(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&nh(a.ownerDocument.documentElement,a)){if(c!==null&&yc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,g=Math.min(c.start,f);c=c.end===void 0?g:Math.min(c.end,f),!n.extend&&g>c&&(f=c,c=g,g=f),f=th(a,g);var w=th(a,c);f&&w&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Wv=d&&"documentMode"in document&&11>=document.documentMode,ss=null,Sc=null,vo=null,Ec=!1;function rh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ec||ss==null||ss!==Rt(c)||(c=ss,"selectionStart"in c&&yc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),vo&&go(vo,c)||(vo=c,c=Ta(Sc,"onSelect"),0<c.length&&(i=new fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ss)))}function Sa(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var os={animationend:Sa("Animation","AnimationEnd"),animationiteration:Sa("Animation","AnimationIteration"),animationstart:Sa("Animation","AnimationStart"),transitionend:Sa("Transition","TransitionEnd")},Mc={},sh={};d&&(sh=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function Ea(n){if(Mc[n])return Mc[n];if(!os[n])return n;var i=os[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in sh)return Mc[n]=i[a];return n}var oh=Ea("animationend"),ah=Ea("animationiteration"),lh=Ea("animationstart"),ch=Ea("transitionend"),uh=new Map,dh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ji(n,i){uh.set(n,i),l(i,[n])}for(var Tc=0;Tc<dh.length;Tc++){var wc=dh[Tc],Xv=wc.toLowerCase(),qv=wc[0].toUpperCase()+wc.slice(1);Ji(Xv,"on"+qv)}Ji(oh,"onAnimationEnd"),Ji(ah,"onAnimationIteration"),Ji(lh,"onAnimationStart"),Ji("dblclick","onDoubleClick"),Ji("focusin","onFocus"),Ji("focusout","onBlur"),Ji(ch,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$v=new Set("cancel close invalid load scroll toggle".split(" ").concat(_o));function fh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,oa(c,i,void 0,n),n.currentTarget=null}function hh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var w=c.length-1;0<=w;w--){var k=c[w],V=k.instance,fe=k.currentTarget;if(k=k.listener,V!==g&&f.isPropagationStopped())break e;fh(f,k,fe),g=V}else for(w=0;w<c.length;w++){if(k=c[w],V=k.instance,fe=k.currentTarget,k=k.listener,V!==g&&f.isPropagationStopped())break e;fh(f,k,fe),g=V}}}if(wr)throw n=Xi,wr=!1,Xi=null,n}function Ft(n,i){var a=i[Ic];a===void 0&&(a=i[Ic]=new Set);var c=n+"__bubble";a.has(c)||(ph(i,n,2,!1),a.add(c))}function Ac(n,i,a){var c=0;i&&(c|=4),ph(a,n,c,i)}var Ma="_reactListening"+Math.random().toString(36).slice(2);function xo(n){if(!n[Ma]){n[Ma]=!0,s.forEach(function(a){a!=="selectionchange"&&($v.has(a)||Ac(a,!1,n),Ac(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ma]||(i[Ma]=!0,Ac("selectionchange",!1,i))}}function ph(n,i,a,c){switch(Of(i)){case 1:var f=lv;break;case 4:f=cv;break;default:f=cc}a=f.bind(null,i,a,n),f=void 0,!es||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Rc(n,i,a,c,f){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var k=c.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(w===4)for(w=c.return;w!==null;){var V=w.tag;if((V===3||V===4)&&(V=w.stateNode.containerInfo,V===f||V.nodeType===8&&V.parentNode===f))return;w=w.return}for(;k!==null;){if(w=Ar(k),w===null)return;if(V=w.tag,V===5||V===6){c=g=w;continue e}k=k.parentNode}}c=c.return}bn(function(){var fe=g,Ee=K(a),Me=[];e:{var ye=uh.get(n);if(ye!==void 0){var Oe=fc,Ge=n;switch(n){case"keypress":if(va(a)===0)break e;case"keydown":case"keyup":Oe=Tv;break;case"focusin":Ge="focus",Oe=mc;break;case"focusout":Ge="blur",Oe=mc;break;case"beforeblur":case"afterblur":Oe=mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=zf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=fv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=Rv;break;case oh:case ah:case lh:Oe=mv;break;case ch:Oe=bv;break;case"scroll":Oe=uv;break;case"wheel":Oe=Nv;break;case"copy":case"cut":case"paste":Oe=vv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=Vf}var We=(i&4)!==0,qt=!We&&n==="scroll",se=We?ye!==null?ye+"Capture":null:ye;We=[];for(var q=fe,le;q!==null;){le=q;var Re=le.stateNode;if(le.tag===5&&Re!==null&&(le=Re,se!==null&&(Re=Mn(q,se),Re!=null&&We.push(yo(q,Re,le)))),qt)break;q=q.return}0<We.length&&(ye=new Oe(ye,Ge,null,a,Ee),Me.push({event:ye,listeners:We}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",ye&&a!==Ct&&(Ge=a.relatedTarget||a.fromElement)&&(Ar(Ge)||Ge[Ri]))break e;if((Oe||ye)&&(ye=Ee.window===Ee?Ee:(ye=Ee.ownerDocument)?ye.defaultView||ye.parentWindow:window,Oe?(Ge=a.relatedTarget||a.toElement,Oe=fe,Ge=Ge?Ar(Ge):null,Ge!==null&&(qt=hi(Ge),Ge!==qt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(Oe=null,Ge=fe),Oe!==Ge)){if(We=zf,Re="onMouseLeave",se="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(We=Vf,Re="onPointerLeave",se="onPointerEnter",q="pointer"),qt=Oe==null?ye:cs(Oe),le=Ge==null?ye:cs(Ge),ye=new We(Re,q+"leave",Oe,a,Ee),ye.target=qt,ye.relatedTarget=le,Re=null,Ar(Ee)===fe&&(We=new We(se,q+"enter",Ge,a,Ee),We.target=le,We.relatedTarget=qt,Re=We),qt=Re,Oe&&Ge)t:{for(We=Oe,se=Ge,q=0,le=We;le;le=as(le))q++;for(le=0,Re=se;Re;Re=as(Re))le++;for(;0<q-le;)We=as(We),q--;for(;0<le-q;)se=as(se),le--;for(;q--;){if(We===se||se!==null&&We===se.alternate)break t;We=as(We),se=as(se)}We=null}else We=null;Oe!==null&&mh(Me,ye,Oe,We,!1),Ge!==null&&qt!==null&&mh(Me,qt,Ge,We,!0)}}e:{if(ye=fe?cs(fe):window,Oe=ye.nodeName&&ye.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&ye.type==="file")var $e=kv;else if($f(ye))if(Kf)$e=Vv;else{$e=zv;var Je=Bv}else(Oe=ye.nodeName)&&Oe.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&($e=Hv);if($e&&($e=$e(n,fe))){Yf(Me,$e,a,Ee);break e}Je&&Je(n,ye,fe),n==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&bt(ye,"number",ye.value)}switch(Je=fe?cs(fe):window,n){case"focusin":($f(Je)||Je.contentEditable==="true")&&(ss=Je,Sc=fe,vo=null);break;case"focusout":vo=Sc=ss=null;break;case"mousedown":Ec=!0;break;case"contextmenu":case"mouseup":case"dragend":Ec=!1,rh(Me,a,Ee);break;case"selectionchange":if(Wv)break;case"keydown":case"keyup":rh(Me,a,Ee)}var et;if(vc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else rs?Xf(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(Gf&&a.locale!=="ko"&&(rs||st!=="onCompositionStart"?st==="onCompositionEnd"&&rs&&(et=kf()):(Qi=Ee,dc="value"in Qi?Qi.value:Qi.textContent,rs=!0)),Je=Ta(fe,st),0<Je.length&&(st=new Hf(st,n,null,a,Ee),Me.push({event:st,listeners:Je}),et?st.data=et:(et=qf(a),et!==null&&(st.data=et)))),(et=Iv?Dv(n,a):Uv(n,a))&&(fe=Ta(fe,"onBeforeInput"),0<fe.length&&(Ee=new Hf("onBeforeInput","beforeinput",null,a,Ee),Me.push({event:Ee,listeners:fe}),Ee.data=et))}hh(Me,i)})}function yo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ta(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,g=f.stateNode;f.tag===5&&g!==null&&(f=g,g=Mn(n,a),g!=null&&c.unshift(yo(n,g,f)),g=Mn(n,i),g!=null&&c.push(yo(n,g,f))),n=n.return}return c}function as(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function mh(n,i,a,c,f){for(var g=i._reactName,w=[];a!==null&&a!==c;){var k=a,V=k.alternate,fe=k.stateNode;if(V!==null&&V===c)break;k.tag===5&&fe!==null&&(k=fe,f?(V=Mn(a,g),V!=null&&w.unshift(yo(a,V,k))):f||(V=Mn(a,g),V!=null&&w.push(yo(a,V,k)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Yv=/\r\n?/g,Kv=/\u0000|\uFFFD/g;function gh(n){return(typeof n=="string"?n:""+n).replace(Yv,`
`).replace(Kv,"")}function wa(n,i,a){if(i=gh(i),gh(n)!==i&&a)throw Error(t(425))}function Aa(){}var Cc=null,bc=null;function Pc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Nc=typeof setTimeout=="function"?setTimeout:void 0,Zv=typeof clearTimeout=="function"?clearTimeout:void 0,vh=typeof Promise=="function"?Promise:void 0,Qv=typeof queueMicrotask=="function"?queueMicrotask:typeof vh<"u"?function(n){return vh.resolve(null).then(n).catch(Jv)}:Nc;function Jv(n){setTimeout(function(){throw n})}function Lc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),co(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);co(i)}function er(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function _h(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ls=Math.random().toString(36).slice(2),mi="__reactFiber$"+ls,So="__reactProps$"+ls,Ri="__reactContainer$"+ls,Ic="__reactEvents$"+ls,e_="__reactListeners$"+ls,t_="__reactHandles$"+ls;function Ar(n){var i=n[mi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ri]||a[mi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=_h(n);n!==null;){if(a=n[mi])return a;n=_h(n)}return i}n=a,a=n.parentNode}return null}function Eo(n){return n=n[mi]||n[Ri],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function cs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ra(n){return n[So]||null}var Dc=[],us=-1;function tr(n){return{current:n}}function Ot(n){0>us||(n.current=Dc[us],Dc[us]=null,us--)}function Dt(n,i){us++,Dc[us]=n.current,n.current=i}var nr={},mn=tr(nr),Pn=tr(!1),Rr=nr;function ds(n,i){var a=n.type.contextTypes;if(!a)return nr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},g;for(g in a)f[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Nn(n){return n=n.childContextTypes,n!=null}function Ca(){Ot(Pn),Ot(mn)}function xh(n,i,a){if(mn.current!==nr)throw Error(t(168));Dt(mn,i),Dt(Pn,a)}function yh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,ce(n)||"Unknown",f));return re({},a,c)}function ba(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||nr,Rr=mn.current,Dt(mn,n),Dt(Pn,Pn.current),!0}function Sh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=yh(n,i,Rr),c.__reactInternalMemoizedMergedChildContext=n,Ot(Pn),Ot(mn),Dt(mn,n)):Ot(Pn),Dt(Pn,a)}var Ci=null,Pa=!1,Uc=!1;function Eh(n){Ci===null?Ci=[n]:Ci.push(n)}function n_(n){Pa=!0,Eh(n)}function ir(){if(!Uc&&Ci!==null){Uc=!0;var n=0,i=Mt;try{var a=Ci;for(Mt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Ci=null,Pa=!1}catch(f){throw Ci!==null&&(Ci=Ci.slice(n+1)),da(Te,ir),f}finally{Mt=i,Uc=!1}}return null}var fs=[],hs=0,Na=null,La=0,qn=[],$n=0,Cr=null,bi=1,Pi="";function br(n,i){fs[hs++]=La,fs[hs++]=Na,Na=n,La=i}function Mh(n,i,a){qn[$n++]=bi,qn[$n++]=Pi,qn[$n++]=Cr,Cr=n;var c=bi;n=Pi;var f=32-ct(c)-1;c&=~(1<<f),a+=1;var g=32-ct(i)+f;if(30<g){var w=f-f%5;g=(c&(1<<w)-1).toString(32),c>>=w,f-=w,bi=1<<32-ct(i)+f|a<<f|c,Pi=g+n}else bi=1<<g|a<<f|c,Pi=n}function Fc(n){n.return!==null&&(br(n,1),Mh(n,1,0))}function Oc(n){for(;n===Na;)Na=fs[--hs],fs[hs]=null,La=fs[--hs],fs[hs]=null;for(;n===Cr;)Cr=qn[--$n],qn[$n]=null,Pi=qn[--$n],qn[$n]=null,bi=qn[--$n],qn[$n]=null}var kn=null,Bn=null,Bt=!1,ii=null;function Th(n,i){var a=Qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function wh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,kn=n,Bn=er(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,kn=n,Bn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Cr!==null?{id:bi,overflow:Pi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Qn(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,kn=n,Bn=null,!0):!1;default:return!1}}function kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bc(n){if(Bt){var i=Bn;if(i){var a=i;if(!wh(n,i)){if(kc(n))throw Error(t(418));i=er(a.nextSibling);var c=kn;i&&wh(n,i)?Th(c,a):(n.flags=n.flags&-4097|2,Bt=!1,kn=n)}}else{if(kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,kn=n}}}function Ah(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;kn=n}function Ia(n){if(n!==kn)return!1;if(!Bt)return Ah(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Pc(n.type,n.memoizedProps)),i&&(i=Bn)){if(kc(n))throw Rh(),Error(t(418));for(;i;)Th(n,i),i=er(i.nextSibling)}if(Ah(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Bn=er(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Bn=null}}else Bn=kn?er(n.stateNode.nextSibling):null;return!0}function Rh(){for(var n=Bn;n;)n=er(n.nextSibling)}function ps(){Bn=kn=null,Bt=!1}function zc(n){ii===null?ii=[n]:ii.push(n)}var i_=R.ReactCurrentBatchConfig;function Mo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(w){var k=f.refs;w===null?delete k[g]:k[g]=w},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Da(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Ch(n){var i=n._init;return i(n._payload)}function bh(n){function i(se,q){if(n){var le=se.deletions;le===null?(se.deletions=[q],se.flags|=16):le.push(q)}}function a(se,q){if(!n)return null;for(;q!==null;)i(se,q),q=q.sibling;return null}function c(se,q){for(se=new Map;q!==null;)q.key!==null?se.set(q.key,q):se.set(q.index,q),q=q.sibling;return se}function f(se,q){return se=dr(se,q),se.index=0,se.sibling=null,se}function g(se,q,le){return se.index=le,n?(le=se.alternate,le!==null?(le=le.index,le<q?(se.flags|=2,q):le):(se.flags|=2,q)):(se.flags|=1048576,q)}function w(se){return n&&se.alternate===null&&(se.flags|=2),se}function k(se,q,le,Re){return q===null||q.tag!==6?(q=Nu(le,se.mode,Re),q.return=se,q):(q=f(q,le),q.return=se,q)}function V(se,q,le,Re){var $e=le.type;return $e===B?Ee(se,q,le.props.children,Re,le.key):q!==null&&(q.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&Ch($e)===q.type)?(Re=f(q,le.props),Re.ref=Mo(se,q,le),Re.return=se,Re):(Re=rl(le.type,le.key,le.props,null,se.mode,Re),Re.ref=Mo(se,q,le),Re.return=se,Re)}function fe(se,q,le,Re){return q===null||q.tag!==4||q.stateNode.containerInfo!==le.containerInfo||q.stateNode.implementation!==le.implementation?(q=Lu(le,se.mode,Re),q.return=se,q):(q=f(q,le.children||[]),q.return=se,q)}function Ee(se,q,le,Re,$e){return q===null||q.tag!==7?(q=Or(le,se.mode,Re,$e),q.return=se,q):(q=f(q,le),q.return=se,q)}function Me(se,q,le){if(typeof q=="string"&&q!==""||typeof q=="number")return q=Nu(""+q,se.mode,le),q.return=se,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case z:return le=rl(q.type,q.key,q.props,null,se.mode,le),le.ref=Mo(se,null,q),le.return=se,le;case I:return q=Lu(q,se.mode,le),q.return=se,q;case ae:var Re=q._init;return Me(se,Re(q._payload),le)}if(Xe(q)||Z(q))return q=Or(q,se.mode,le,null),q.return=se,q;Da(se,q)}return null}function ye(se,q,le,Re){var $e=q!==null?q.key:null;if(typeof le=="string"&&le!==""||typeof le=="number")return $e!==null?null:k(se,q,""+le,Re);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case z:return le.key===$e?V(se,q,le,Re):null;case I:return le.key===$e?fe(se,q,le,Re):null;case ae:return $e=le._init,ye(se,q,$e(le._payload),Re)}if(Xe(le)||Z(le))return $e!==null?null:Ee(se,q,le,Re,null);Da(se,le)}return null}function Oe(se,q,le,Re,$e){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return se=se.get(le)||null,k(q,se,""+Re,$e);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case z:return se=se.get(Re.key===null?le:Re.key)||null,V(q,se,Re,$e);case I:return se=se.get(Re.key===null?le:Re.key)||null,fe(q,se,Re,$e);case ae:var Je=Re._init;return Oe(se,q,le,Je(Re._payload),$e)}if(Xe(Re)||Z(Re))return se=se.get(le)||null,Ee(q,se,Re,$e,null);Da(q,Re)}return null}function Ge(se,q,le,Re){for(var $e=null,Je=null,et=q,st=q=0,an=null;et!==null&&st<le.length;st++){et.index>st?(an=et,et=null):an=et.sibling;var wt=ye(se,et,le[st],Re);if(wt===null){et===null&&(et=an);break}n&&et&&wt.alternate===null&&i(se,et),q=g(wt,q,st),Je===null?$e=wt:Je.sibling=wt,Je=wt,et=an}if(st===le.length)return a(se,et),Bt&&br(se,st),$e;if(et===null){for(;st<le.length;st++)et=Me(se,le[st],Re),et!==null&&(q=g(et,q,st),Je===null?$e=et:Je.sibling=et,Je=et);return Bt&&br(se,st),$e}for(et=c(se,et);st<le.length;st++)an=Oe(et,se,st,le[st],Re),an!==null&&(n&&an.alternate!==null&&et.delete(an.key===null?st:an.key),q=g(an,q,st),Je===null?$e=an:Je.sibling=an,Je=an);return n&&et.forEach(function(fr){return i(se,fr)}),Bt&&br(se,st),$e}function We(se,q,le,Re){var $e=Z(le);if(typeof $e!="function")throw Error(t(150));if(le=$e.call(le),le==null)throw Error(t(151));for(var Je=$e=null,et=q,st=q=0,an=null,wt=le.next();et!==null&&!wt.done;st++,wt=le.next()){et.index>st?(an=et,et=null):an=et.sibling;var fr=ye(se,et,wt.value,Re);if(fr===null){et===null&&(et=an);break}n&&et&&fr.alternate===null&&i(se,et),q=g(fr,q,st),Je===null?$e=fr:Je.sibling=fr,Je=fr,et=an}if(wt.done)return a(se,et),Bt&&br(se,st),$e;if(et===null){for(;!wt.done;st++,wt=le.next())wt=Me(se,wt.value,Re),wt!==null&&(q=g(wt,q,st),Je===null?$e=wt:Je.sibling=wt,Je=wt);return Bt&&br(se,st),$e}for(et=c(se,et);!wt.done;st++,wt=le.next())wt=Oe(et,se,st,wt.value,Re),wt!==null&&(n&&wt.alternate!==null&&et.delete(wt.key===null?st:wt.key),q=g(wt,q,st),Je===null?$e=wt:Je.sibling=wt,Je=wt);return n&&et.forEach(function(F_){return i(se,F_)}),Bt&&br(se,st),$e}function qt(se,q,le,Re){if(typeof le=="object"&&le!==null&&le.type===B&&le.key===null&&(le=le.props.children),typeof le=="object"&&le!==null){switch(le.$$typeof){case z:e:{for(var $e=le.key,Je=q;Je!==null;){if(Je.key===$e){if($e=le.type,$e===B){if(Je.tag===7){a(se,Je.sibling),q=f(Je,le.props.children),q.return=se,se=q;break e}}else if(Je.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&Ch($e)===Je.type){a(se,Je.sibling),q=f(Je,le.props),q.ref=Mo(se,Je,le),q.return=se,se=q;break e}a(se,Je);break}else i(se,Je);Je=Je.sibling}le.type===B?(q=Or(le.props.children,se.mode,Re,le.key),q.return=se,se=q):(Re=rl(le.type,le.key,le.props,null,se.mode,Re),Re.ref=Mo(se,q,le),Re.return=se,se=Re)}return w(se);case I:e:{for(Je=le.key;q!==null;){if(q.key===Je)if(q.tag===4&&q.stateNode.containerInfo===le.containerInfo&&q.stateNode.implementation===le.implementation){a(se,q.sibling),q=f(q,le.children||[]),q.return=se,se=q;break e}else{a(se,q);break}else i(se,q);q=q.sibling}q=Lu(le,se.mode,Re),q.return=se,se=q}return w(se);case ae:return Je=le._init,qt(se,q,Je(le._payload),Re)}if(Xe(le))return Ge(se,q,le,Re);if(Z(le))return We(se,q,le,Re);Da(se,le)}return typeof le=="string"&&le!==""||typeof le=="number"?(le=""+le,q!==null&&q.tag===6?(a(se,q.sibling),q=f(q,le),q.return=se,se=q):(a(se,q),q=Nu(le,se.mode,Re),q.return=se,se=q),w(se)):a(se,q)}return qt}var ms=bh(!0),Ph=bh(!1),Ua=tr(null),Fa=null,gs=null,Hc=null;function Vc(){Hc=gs=Fa=null}function Gc(n){var i=Ua.current;Ot(Ua),n._currentValue=i}function jc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function vs(n,i){Fa=n,Hc=gs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Ln=!0),n.firstContext=null)}function Yn(n){var i=n._currentValue;if(Hc!==n)if(n={context:n,memoizedValue:i,next:null},gs===null){if(Fa===null)throw Error(t(308));gs=n,Fa.dependencies={lanes:0,firstContext:n}}else gs=gs.next=n;return i}var Pr=null;function Wc(n){Pr===null?Pr=[n]:Pr.push(n)}function Nh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Wc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Ni(n,c)}function Ni(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var rr=!1;function Xc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Li(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function sr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Ni(n,a)}return f=c.interleaved,f===null?(i.next=i,Wc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Ni(n,a)}function Oa(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,rn(n,a)}}function Ih(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?f=g=w:g=g.next=w,a=a.next}while(a!==null);g===null?f=g=i:g=g.next=i}else f=g=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ka(n,i,a,c){var f=n.updateQueue;rr=!1;var g=f.firstBaseUpdate,w=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var V=k,fe=V.next;V.next=null,w===null?g=fe:w.next=fe,w=V;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,k=Ee.lastBaseUpdate,k!==w&&(k===null?Ee.firstBaseUpdate=fe:k.next=fe,Ee.lastBaseUpdate=V))}if(g!==null){var Me=f.baseState;w=0,Ee=fe=V=null,k=g;do{var ye=k.lane,Oe=k.eventTime;if((c&ye)===ye){Ee!==null&&(Ee=Ee.next={eventTime:Oe,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Ge=n,We=k;switch(ye=i,Oe=a,We.tag){case 1:if(Ge=We.payload,typeof Ge=="function"){Me=Ge.call(Oe,Me,ye);break e}Me=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=We.payload,ye=typeof Ge=="function"?Ge.call(Oe,Me,ye):Ge,ye==null)break e;Me=re({},Me,ye);break e;case 2:rr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,ye=f.effects,ye===null?f.effects=[k]:ye.push(k))}else Oe={eventTime:Oe,lane:ye,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Ee===null?(fe=Ee=Oe,V=Me):Ee=Ee.next=Oe,w|=ye;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;ye=k,k=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Ee===null&&(V=Me),f.baseState=V,f.firstBaseUpdate=fe,f.lastBaseUpdate=Ee,i=f.shared.interleaved,i!==null){f=i;do w|=f.lane,f=f.next;while(f!==i)}else g===null&&(f.shared.lanes=0);Ir|=w,n.lanes=w,n.memoizedState=Me}}function Dh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var To={},gi=tr(To),wo=tr(To),Ao=tr(To);function Nr(n){if(n===To)throw Error(t(174));return n}function qc(n,i){switch(Dt(Ao,i),Dt(wo,n),Dt(gi,To),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:qe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=qe(i,n)}Ot(gi),Dt(gi,i)}function _s(){Ot(gi),Ot(wo),Ot(Ao)}function Uh(n){Nr(Ao.current);var i=Nr(gi.current),a=qe(i,n.type);i!==a&&(Dt(wo,n),Dt(gi,a))}function $c(n){wo.current===n&&(Ot(gi),Ot(wo))}var Ht=tr(0);function Ba(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Yc=[];function Kc(){for(var n=0;n<Yc.length;n++)Yc[n]._workInProgressVersionPrimary=null;Yc.length=0}var za=R.ReactCurrentDispatcher,Zc=R.ReactCurrentBatchConfig,Lr=0,Vt=null,Qt=null,sn=null,Ha=!1,Ro=!1,Co=0,r_=0;function gn(){throw Error(t(321))}function Qc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ni(n[a],i[a]))return!1;return!0}function Jc(n,i,a,c,f,g){if(Lr=g,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,za.current=n===null||n.memoizedState===null?l_:c_,n=a(c,f),Ro){g=0;do{if(Ro=!1,Co=0,25<=g)throw Error(t(301));g+=1,sn=Qt=null,i.updateQueue=null,za.current=u_,n=a(c,f)}while(Ro)}if(za.current=ja,i=Qt!==null&&Qt.next!==null,Lr=0,sn=Qt=Vt=null,Ha=!1,i)throw Error(t(300));return n}function eu(){var n=Co!==0;return Co=0,n}function vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Vt.memoizedState=sn=n:sn=sn.next=n,sn}function Kn(){if(Qt===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var i=sn===null?Vt.memoizedState:sn.next;if(i!==null)sn=i,Qt=n;else{if(n===null)throw Error(t(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},sn===null?Vt.memoizedState=sn=n:sn=sn.next=n}return sn}function bo(n,i){return typeof i=="function"?i(n):i}function tu(n){var i=Kn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Qt,f=c.baseQueue,g=a.pending;if(g!==null){if(f!==null){var w=f.next;f.next=g.next,g.next=w}c.baseQueue=f=g,a.pending=null}if(f!==null){g=f.next,c=c.baseState;var k=w=null,V=null,fe=g;do{var Ee=fe.lane;if((Lr&Ee)===Ee)V!==null&&(V=V.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),c=fe.hasEagerState?fe.eagerState:n(c,fe.action);else{var Me={lane:Ee,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};V===null?(k=V=Me,w=c):V=V.next=Me,Vt.lanes|=Ee,Ir|=Ee}fe=fe.next}while(fe!==null&&fe!==g);V===null?w=c:V.next=k,ni(c,i.memoizedState)||(Ln=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do g=f.lane,Vt.lanes|=g,Ir|=g,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function nu(n){var i=Kn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,g=i.memoizedState;if(f!==null){a.pending=null;var w=f=f.next;do g=n(g,w.action),w=w.next;while(w!==f);ni(g,i.memoizedState)||(Ln=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function Fh(){}function Oh(n,i){var a=Vt,c=Kn(),f=i(),g=!ni(c.memoizedState,f);if(g&&(c.memoizedState=f,Ln=!0),c=c.queue,iu(zh.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||sn!==null&&sn.memoizedState.tag&1){if(a.flags|=2048,Po(9,Bh.bind(null,a,c,f,i),void 0,null),on===null)throw Error(t(349));(Lr&30)!==0||kh(a,i,f)}return f}function kh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Bh(n,i,a,c){i.value=a,i.getSnapshot=c,Hh(i)&&Vh(n)}function zh(n,i,a){return a(function(){Hh(i)&&Vh(n)})}function Hh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ni(n,a)}catch{return!0}}function Vh(n){var i=Ni(n,1);i!==null&&ai(i,n,1,-1)}function Gh(n){var i=vi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bo,lastRenderedState:n},i.queue=n,n=n.dispatch=a_.bind(null,Vt,n),[i.memoizedState,n]}function Po(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function jh(){return Kn().memoizedState}function Va(n,i,a,c){var f=vi();Vt.flags|=n,f.memoizedState=Po(1|i,a,void 0,c===void 0?null:c)}function Ga(n,i,a,c){var f=Kn();c=c===void 0?null:c;var g=void 0;if(Qt!==null){var w=Qt.memoizedState;if(g=w.destroy,c!==null&&Qc(c,w.deps)){f.memoizedState=Po(i,a,g,c);return}}Vt.flags|=n,f.memoizedState=Po(1|i,a,g,c)}function Wh(n,i){return Va(8390656,8,n,i)}function iu(n,i){return Ga(2048,8,n,i)}function Xh(n,i){return Ga(4,2,n,i)}function qh(n,i){return Ga(4,4,n,i)}function $h(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Yh(n,i,a){return a=a!=null?a.concat([n]):null,Ga(4,4,$h.bind(null,i,n),a)}function ru(){}function Kh(n,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Zh(n,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Qh(n,i,a){return(Lr&21)===0?(n.baseState&&(n.baseState=!1,Ln=!0),n.memoizedState=a):(ni(a,i)||(a=It(),Vt.lanes|=a,Ir|=a,n.baseState=!0),i)}function s_(n,i){var a=Mt;Mt=a!==0&&4>a?a:4,n(!0);var c=Zc.transition;Zc.transition={};try{n(!1),i()}finally{Mt=a,Zc.transition=c}}function Jh(){return Kn().memoizedState}function o_(n,i,a){var c=cr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},ep(n))tp(i,a);else if(a=Nh(n,i,a,c),a!==null){var f=An();ai(a,n,c,f),np(a,i,c)}}function a_(n,i,a){var c=cr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(ep(n))tp(i,f);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var w=i.lastRenderedState,k=g(w,a);if(f.hasEagerState=!0,f.eagerState=k,ni(k,w)){var V=i.interleaved;V===null?(f.next=f,Wc(i)):(f.next=V.next,V.next=f),i.interleaved=f;return}}catch{}finally{}a=Nh(n,i,f,c),a!==null&&(f=An(),ai(a,n,c,f),np(a,i,c))}}function ep(n){var i=n.alternate;return n===Vt||i!==null&&i===Vt}function tp(n,i){Ro=Ha=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function np(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,rn(n,a)}}var ja={readContext:Yn,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},l_={readContext:Yn,useCallback:function(n,i){return vi().memoizedState=[n,i===void 0?null:i],n},useContext:Yn,useEffect:Wh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Va(4194308,4,$h.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Va(4194308,4,n,i)},useInsertionEffect:function(n,i){return Va(4,2,n,i)},useMemo:function(n,i){var a=vi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=vi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=o_.bind(null,Vt,n),[c.memoizedState,n]},useRef:function(n){var i=vi();return n={current:n},i.memoizedState=n},useState:Gh,useDebugValue:ru,useDeferredValue:function(n){return vi().memoizedState=n},useTransition:function(){var n=Gh(!1),i=n[0];return n=s_.bind(null,n[1]),vi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Vt,f=vi();if(Bt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),on===null)throw Error(t(349));(Lr&30)!==0||kh(c,i,a)}f.memoizedState=a;var g={value:a,getSnapshot:i};return f.queue=g,Wh(zh.bind(null,c,g,n),[n]),c.flags|=2048,Po(9,Bh.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=vi(),i=on.identifierPrefix;if(Bt){var a=Pi,c=bi;a=(c&~(1<<32-ct(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Co++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=r_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},c_={readContext:Yn,useCallback:Kh,useContext:Yn,useEffect:iu,useImperativeHandle:Yh,useInsertionEffect:Xh,useLayoutEffect:qh,useMemo:Zh,useReducer:tu,useRef:jh,useState:function(){return tu(bo)},useDebugValue:ru,useDeferredValue:function(n){var i=Kn();return Qh(i,Qt.memoizedState,n)},useTransition:function(){var n=tu(bo)[0],i=Kn().memoizedState;return[n,i]},useMutableSource:Fh,useSyncExternalStore:Oh,useId:Jh,unstable_isNewReconciler:!1},u_={readContext:Yn,useCallback:Kh,useContext:Yn,useEffect:iu,useImperativeHandle:Yh,useInsertionEffect:Xh,useLayoutEffect:qh,useMemo:Zh,useReducer:nu,useRef:jh,useState:function(){return nu(bo)},useDebugValue:ru,useDeferredValue:function(n){var i=Kn();return Qt===null?i.memoizedState=n:Qh(i,Qt.memoizedState,n)},useTransition:function(){var n=nu(bo)[0],i=Kn().memoizedState;return[n,i]},useMutableSource:Fh,useSyncExternalStore:Oh,useId:Jh,unstable_isNewReconciler:!1};function ri(n,i){if(n&&n.defaultProps){i=re({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function su(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:re({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Wa={isMounted:function(n){return(n=n._reactInternals)?hi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=An(),f=cr(n),g=Li(c,f);g.payload=i,a!=null&&(g.callback=a),i=sr(n,g,f),i!==null&&(ai(i,n,f,c),Oa(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=An(),f=cr(n),g=Li(c,f);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=sr(n,g,f),i!==null&&(ai(i,n,f,c),Oa(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=An(),c=cr(n),f=Li(a,c);f.tag=2,i!=null&&(f.callback=i),i=sr(n,f,c),i!==null&&(ai(i,n,c,a),Oa(i,n,c))}};function ip(n,i,a,c,f,g,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,w):i.prototype&&i.prototype.isPureReactComponent?!go(a,c)||!go(f,g):!0}function rp(n,i,a){var c=!1,f=nr,g=i.contextType;return typeof g=="object"&&g!==null?g=Yn(g):(f=Nn(i)?Rr:mn.current,c=i.contextTypes,g=(c=c!=null)?ds(n,f):nr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wa,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=g),i}function sp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Wa.enqueueReplaceState(i,i.state,null)}function ou(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Xc(n);var g=i.contextType;typeof g=="object"&&g!==null?f.context=Yn(g):(g=Nn(i)?Rr:mn.current,f.context=ds(n,g)),f.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(su(n,i,g,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Wa.enqueueReplaceState(f,f.state,null),ka(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function xs(n,i){try{var a="",c=i;do a+=X(c),c=c.return;while(c);var f=a}catch(g){f=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:f,digest:null}}function au(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function lu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var d_=typeof WeakMap=="function"?WeakMap:Map;function op(n,i,a){a=Li(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Qa||(Qa=!0,Mu=c),lu(n,i)},a}function ap(n,i,a){a=Li(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){lu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){lu(n,i),typeof c!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function lp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new d_;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=w_.bind(null,n,i,a),i.then(n,n))}function cp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function up(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Li(-1,1),i.tag=2,sr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var f_=R.ReactCurrentOwner,Ln=!1;function wn(n,i,a,c){i.child=n===null?Ph(i,null,a,c):ms(i,n.child,a,c)}function dp(n,i,a,c,f){a=a.render;var g=i.ref;return vs(i,f),c=Jc(n,i,a,c,g,f),a=eu(),n!==null&&!Ln?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ii(n,i,f)):(Bt&&a&&Fc(i),i.flags|=1,wn(n,i,c,f),i.child)}function fp(n,i,a,c,f){if(n===null){var g=a.type;return typeof g=="function"&&!Pu(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,hp(n,i,g,c,f)):(n=rl(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&f)===0){var w=g.memoizedProps;if(a=a.compare,a=a!==null?a:go,a(w,c)&&n.ref===i.ref)return Ii(n,i,f)}return i.flags|=1,n=dr(g,c),n.ref=i.ref,n.return=i,i.child=n}function hp(n,i,a,c,f){if(n!==null){var g=n.memoizedProps;if(go(g,c)&&n.ref===i.ref)if(Ln=!1,i.pendingProps=c=g,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Ln=!0);else return i.lanes=n.lanes,Ii(n,i,f)}return cu(n,i,a,c,f)}function pp(n,i,a){var c=i.pendingProps,f=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(Ss,zn),zn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Dt(Ss,zn),zn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,Dt(Ss,zn),zn|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,Dt(Ss,zn),zn|=c;return wn(n,i,f,a),i.child}function mp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cu(n,i,a,c,f){var g=Nn(a)?Rr:mn.current;return g=ds(i,g),vs(i,f),a=Jc(n,i,a,c,g,f),c=eu(),n!==null&&!Ln?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ii(n,i,f)):(Bt&&c&&Fc(i),i.flags|=1,wn(n,i,a,f),i.child)}function gp(n,i,a,c,f){if(Nn(a)){var g=!0;ba(i)}else g=!1;if(vs(i,f),i.stateNode===null)qa(n,i),rp(i,a,c),ou(i,a,c,f),c=!0;else if(n===null){var w=i.stateNode,k=i.memoizedProps;w.props=k;var V=w.context,fe=a.contextType;typeof fe=="object"&&fe!==null?fe=Yn(fe):(fe=Nn(a)?Rr:mn.current,fe=ds(i,fe));var Ee=a.getDerivedStateFromProps,Me=typeof Ee=="function"||typeof w.getSnapshotBeforeUpdate=="function";Me||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==c||V!==fe)&&sp(i,w,c,fe),rr=!1;var ye=i.memoizedState;w.state=ye,ka(i,c,w,f),V=i.memoizedState,k!==c||ye!==V||Pn.current||rr?(typeof Ee=="function"&&(su(i,a,Ee,c),V=i.memoizedState),(k=rr||ip(i,a,k,c,ye,V,fe))?(Me||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),w.props=c,w.state=V,w.context=fe,c=k):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,Lh(n,i),k=i.memoizedProps,fe=i.type===i.elementType?k:ri(i.type,k),w.props=fe,Me=i.pendingProps,ye=w.context,V=a.contextType,typeof V=="object"&&V!==null?V=Yn(V):(V=Nn(a)?Rr:mn.current,V=ds(i,V));var Oe=a.getDerivedStateFromProps;(Ee=typeof Oe=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==Me||ye!==V)&&sp(i,w,c,V),rr=!1,ye=i.memoizedState,w.state=ye,ka(i,c,w,f);var Ge=i.memoizedState;k!==Me||ye!==Ge||Pn.current||rr?(typeof Oe=="function"&&(su(i,a,Oe,c),Ge=i.memoizedState),(fe=rr||ip(i,a,fe,c,ye,Ge,V)||!1)?(Ee||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ge,V),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ge,V)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ge),w.props=c,w.state=Ge,w.context=V,c=fe):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return uu(n,i,a,c,g,f)}function uu(n,i,a,c,f,g){mp(n,i);var w=(i.flags&128)!==0;if(!c&&!w)return f&&Sh(i,a,!1),Ii(n,i,g);c=i.stateNode,f_.current=i;var k=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&w?(i.child=ms(i,n.child,null,g),i.child=ms(i,null,k,g)):wn(n,i,k,g),i.memoizedState=c.state,f&&Sh(i,a,!0),i.child}function vp(n){var i=n.stateNode;i.pendingContext?xh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&xh(n,i.context,!1),qc(n,i.containerInfo)}function _p(n,i,a,c,f){return ps(),zc(f),i.flags|=256,wn(n,i,a,c),i.child}var du={dehydrated:null,treeContext:null,retryLane:0};function fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function xp(n,i,a){var c=i.pendingProps,f=Ht.current,g=!1,w=(i.flags&128)!==0,k;if((k=w)||(k=n!==null&&n.memoizedState===null?!1:(f&2)!==0),k?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Dt(Ht,f&1),n===null)return Bc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,n=c.fallback,g?(c=i.mode,g=i.child,w={mode:"hidden",children:w},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=w):g=sl(w,c,0,null),n=Or(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=fu(a),i.memoizedState=du,n):hu(i,w));if(f=n.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return h_(n,i,w,c,k,f,a);if(g){g=c.fallback,w=i.mode,f=n.child,k=f.sibling;var V={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=dr(f,V),c.subtreeFlags=f.subtreeFlags&14680064),k!==null?g=dr(k,g):(g=Or(g,w,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,w=n.child.memoizedState,w=w===null?fu(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},g.memoizedState=w,g.childLanes=n.childLanes&~a,i.memoizedState=du,c}return g=n.child,n=g.sibling,c=dr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function hu(n,i){return i=sl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Xa(n,i,a,c){return c!==null&&zc(c),ms(i,n.child,null,a),n=hu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function h_(n,i,a,c,f,g,w){if(a)return i.flags&256?(i.flags&=-257,c=au(Error(t(422))),Xa(n,i,w,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,f=i.mode,c=sl({mode:"visible",children:c.children},f,0,null),g=Or(g,f,w,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&ms(i,n.child,null,w),i.child.memoizedState=fu(w),i.memoizedState=du,g);if((i.mode&1)===0)return Xa(n,i,w,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var k=c.dgst;return c=k,g=Error(t(419)),c=au(g,c,void 0),Xa(n,i,w,c)}if(k=(w&n.childLanes)!==0,Ln||k){if(c=on,c!==null){switch(w&-w){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|w))!==0?0:f,f!==0&&f!==g.retryLane&&(g.retryLane=f,Ni(n,f),ai(c,n,f,-1))}return bu(),c=au(Error(t(421))),Xa(n,i,w,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=A_.bind(null,n),f._reactRetry=i,null):(n=g.treeContext,Bn=er(f.nextSibling),kn=i,Bt=!0,ii=null,n!==null&&(qn[$n++]=bi,qn[$n++]=Pi,qn[$n++]=Cr,bi=n.id,Pi=n.overflow,Cr=i),i=hu(i,c.children),i.flags|=4096,i)}function yp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),jc(n.return,i,a)}function pu(n,i,a,c,f){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=f)}function Sp(n,i,a){var c=i.pendingProps,f=c.revealOrder,g=c.tail;if(wn(n,i,c.children,a),c=Ht.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&yp(n,a,i);else if(n.tag===19)yp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Dt(Ht,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Ba(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),pu(i,!1,f,a,g);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ba(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}pu(i,!0,a,null,g);break;case"together":pu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function qa(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ii(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Ir|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=dr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=dr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function p_(n,i,a){switch(i.tag){case 3:vp(i),ps();break;case 5:Uh(i);break;case 1:Nn(i.type)&&ba(i);break;case 4:qc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Dt(Ua,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Dt(Ht,Ht.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?xp(n,i,a):(Dt(Ht,Ht.current&1),n=Ii(n,i,a),n!==null?n.sibling:null);Dt(Ht,Ht.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Sp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Dt(Ht,Ht.current),c)break;return null;case 22:case 23:return i.lanes=0,pp(n,i,a)}return Ii(n,i,a)}var Ep,mu,Mp,Tp;Ep=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},mu=function(){},Mp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Nr(gi.current);var g=null;switch(a){case"input":f=G(n,f),c=G(n,c),g=[];break;case"select":f=re({},f,{value:void 0}),c=re({},c,{value:void 0}),g=[];break;case"textarea":f=C(n,f),c=C(n,c),g=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Aa)}pt(a,c);var w;a=null;for(fe in f)if(!c.hasOwnProperty(fe)&&f.hasOwnProperty(fe)&&f[fe]!=null)if(fe==="style"){var k=f[fe];for(w in k)k.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(o.hasOwnProperty(fe)?g||(g=[]):(g=g||[]).push(fe,null));for(fe in c){var V=c[fe];if(k=f!=null?f[fe]:void 0,c.hasOwnProperty(fe)&&V!==k&&(V!=null||k!=null))if(fe==="style")if(k){for(w in k)!k.hasOwnProperty(w)||V&&V.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in V)V.hasOwnProperty(w)&&k[w]!==V[w]&&(a||(a={}),a[w]=V[w])}else a||(g||(g=[]),g.push(fe,a)),a=V;else fe==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,k=k?k.__html:void 0,V!=null&&k!==V&&(g=g||[]).push(fe,V)):fe==="children"?typeof V!="string"&&typeof V!="number"||(g=g||[]).push(fe,""+V):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(o.hasOwnProperty(fe)?(V!=null&&fe==="onScroll"&&Ft("scroll",n),g||k===V||(g=[])):(g=g||[]).push(fe,V))}a&&(g=g||[]).push("style",a);var fe=g;(i.updateQueue=fe)&&(i.flags|=4)}},Tp=function(n,i,a,c){a!==c&&(i.flags|=4)};function No(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function vn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function m_(n,i,a){var c=i.pendingProps;switch(Oc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(i),null;case 1:return Nn(i.type)&&Ca(),vn(i),null;case 3:return c=i.stateNode,_s(),Ot(Pn),Ot(mn),Kc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ia(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(Au(ii),ii=null))),mu(n,i),vn(i),null;case 5:$c(i);var f=Nr(Ao.current);if(a=i.type,n!==null&&i.stateNode!=null)Mp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return vn(i),null}if(n=Nr(gi.current),Ia(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[mi]=i,c[So]=g,n=(i.mode&1)!==0,a){case"dialog":Ft("cancel",c),Ft("close",c);break;case"iframe":case"object":case"embed":Ft("load",c);break;case"video":case"audio":for(f=0;f<_o.length;f++)Ft(_o[f],c);break;case"source":Ft("error",c);break;case"img":case"image":case"link":Ft("error",c),Ft("load",c);break;case"details":Ft("toggle",c);break;case"input":cn(c,g),Ft("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Ft("invalid",c);break;case"textarea":ue(c,g),Ft("invalid",c)}pt(a,g),f=null;for(var w in g)if(g.hasOwnProperty(w)){var k=g[w];w==="children"?typeof k=="string"?c.textContent!==k&&(g.suppressHydrationWarning!==!0&&wa(c.textContent,k,n),f=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(g.suppressHydrationWarning!==!0&&wa(c.textContent,k,n),f=["children",""+k]):o.hasOwnProperty(w)&&k!=null&&w==="onScroll"&&Ft("scroll",c)}switch(a){case"input":Ye(c),Ke(c,g,!0);break;case"textarea":Ye(c),Se(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=Aa)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[mi]=i,n[So]=c,Ep(n,i,!1,!1),i.stateNode=n;e:{switch(w=ot(a,c),a){case"dialog":Ft("cancel",n),Ft("close",n),f=c;break;case"iframe":case"object":case"embed":Ft("load",n),f=c;break;case"video":case"audio":for(f=0;f<_o.length;f++)Ft(_o[f],n);f=c;break;case"source":Ft("error",n),f=c;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),f=c;break;case"details":Ft("toggle",n),f=c;break;case"input":cn(n,c),f=G(n,c),Ft("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=re({},c,{value:void 0}),Ft("invalid",n);break;case"textarea":ue(n,c),f=C(n,c),Ft("invalid",n);break;default:f=c}pt(a,f),k=f;for(g in k)if(k.hasOwnProperty(g)){var V=k[g];g==="style"?it(n,V):g==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&ke(n,V)):g==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&ft(n,V):typeof V=="number"&&ft(n,""+V):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?V!=null&&g==="onScroll"&&Ft("scroll",n):V!=null&&N(n,g,V,w))}switch(a){case"input":Ye(n),Ke(n,c,!1);break;case"textarea":Ye(n),Se(n);break;case"option":c.value!=null&&n.setAttribute("value",""+xe(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?D(n,!!c.multiple,g,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Aa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return vn(i),null;case 6:if(n&&i.stateNode!=null)Tp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Nr(Ao.current),Nr(gi.current),Ia(i)){if(c=i.stateNode,a=i.memoizedProps,c[mi]=i,(g=c.nodeValue!==a)&&(n=kn,n!==null))switch(n.tag){case 3:wa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&wa(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[mi]=i,i.stateNode=c}return vn(i),null;case 13:if(Ot(Ht),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Bn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Rh(),ps(),i.flags|=98560,g=!1;else if(g=Ia(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[mi]=i}else ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;vn(i),g=!1}else ii!==null&&(Au(ii),ii=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Ht.current&1)!==0?Jt===0&&(Jt=3):bu())),i.updateQueue!==null&&(i.flags|=4),vn(i),null);case 4:return _s(),mu(n,i),n===null&&xo(i.stateNode.containerInfo),vn(i),null;case 10:return Gc(i.type._context),vn(i),null;case 17:return Nn(i.type)&&Ca(),vn(i),null;case 19:if(Ot(Ht),g=i.memoizedState,g===null)return vn(i),null;if(c=(i.flags&128)!==0,w=g.rendering,w===null)if(c)No(g,!1);else{if(Jt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Ba(n),w!==null){for(i.flags|=128,No(g,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,w=g.alternate,w===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=w.childLanes,g.lanes=w.lanes,g.child=w.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=w.memoizedProps,g.memoizedState=w.memoizedState,g.updateQueue=w.updateQueue,g.type=w.type,n=w.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Dt(Ht,Ht.current&1|2),i.child}n=n.sibling}g.tail!==null&&oe()>Es&&(i.flags|=128,c=!0,No(g,!1),i.lanes=4194304)}else{if(!c)if(n=Ba(w),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),No(g,!0),g.tail===null&&g.tailMode==="hidden"&&!w.alternate&&!Bt)return vn(i),null}else 2*oe()-g.renderingStartTime>Es&&a!==1073741824&&(i.flags|=128,c=!0,No(g,!1),i.lanes=4194304);g.isBackwards?(w.sibling=i.child,i.child=w):(a=g.last,a!==null?a.sibling=w:i.child=w,g.last=w)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=oe(),i.sibling=null,a=Ht.current,Dt(Ht,c?a&1|2:a&1),i):(vn(i),null);case 22:case 23:return Cu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(zn&1073741824)!==0&&(vn(i),i.subtreeFlags&6&&(i.flags|=8192)):vn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function g_(n,i){switch(Oc(i),i.tag){case 1:return Nn(i.type)&&Ca(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return _s(),Ot(Pn),Ot(mn),Kc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return $c(i),null;case 13:if(Ot(Ht),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ot(Ht),null;case 4:return _s(),null;case 10:return Gc(i.type._context),null;case 22:case 23:return Cu(),null;case 24:return null;default:return null}}var $a=!1,_n=!1,v_=typeof WeakSet=="function"?WeakSet:Set,Be=null;function ys(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Wt(n,i,c)}else a.current=null}function gu(n,i,a){try{a()}catch(c){Wt(n,i,c)}}var wp=!1;function __(n,i){if(Cc=pa,n=ih(),yc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var w=0,k=-1,V=-1,fe=0,Ee=0,Me=n,ye=null;t:for(;;){for(var Oe;Me!==a||f!==0&&Me.nodeType!==3||(k=w+f),Me!==g||c!==0&&Me.nodeType!==3||(V=w+c),Me.nodeType===3&&(w+=Me.nodeValue.length),(Oe=Me.firstChild)!==null;)ye=Me,Me=Oe;for(;;){if(Me===n)break t;if(ye===a&&++fe===f&&(k=w),ye===g&&++Ee===c&&(V=w),(Oe=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=Oe}a=k===-1||V===-1?null:{start:k,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(bc={focusedElem:n,selectionRange:a},pa=!1,Be=i;Be!==null;)if(i=Be,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Be=n;else for(;Be!==null;){i=Be;try{var Ge=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var We=Ge.memoizedProps,qt=Ge.memoizedState,se=i.stateNode,q=se.getSnapshotBeforeUpdate(i.elementType===i.type?We:ri(i.type,We),qt);se.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var le=i.stateNode.containerInfo;le.nodeType===1?le.textContent="":le.nodeType===9&&le.documentElement&&le.removeChild(le.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){Wt(i,i.return,Re)}if(n=i.sibling,n!==null){n.return=i.return,Be=n;break}Be=i.return}return Ge=wp,wp=!1,Ge}function Lo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var g=f.destroy;f.destroy=void 0,g!==void 0&&gu(i,a,g)}f=f.next}while(f!==c)}}function Ya(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Ap(n){var i=n.alternate;i!==null&&(n.alternate=null,Ap(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[mi],delete i[So],delete i[Ic],delete i[e_],delete i[t_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rp(n){return n.tag===5||n.tag===3||n.tag===4}function Cp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function _u(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Aa));else if(c!==4&&(n=n.child,n!==null))for(_u(n,i,a),n=n.sibling;n!==null;)_u(n,i,a),n=n.sibling}function xu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(xu(n,i,a),n=n.sibling;n!==null;)xu(n,i,a),n=n.sibling}var dn=null,si=!1;function or(n,i,a){for(a=a.child;a!==null;)bp(n,i,a),a=a.sibling}function bp(n,i,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(nt,a)}catch{}switch(a.tag){case 5:_n||ys(a,i);case 6:var c=dn,f=si;dn=null,or(n,i,a),dn=c,si=f,dn!==null&&(si?(n=dn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):dn.removeChild(a.stateNode));break;case 18:dn!==null&&(si?(n=dn,a=a.stateNode,n.nodeType===8?Lc(n.parentNode,a):n.nodeType===1&&Lc(n,a),co(n)):Lc(dn,a.stateNode));break;case 4:c=dn,f=si,dn=a.stateNode.containerInfo,si=!0,or(n,i,a),dn=c,si=f;break;case 0:case 11:case 14:case 15:if(!_n&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var g=f,w=g.destroy;g=g.tag,w!==void 0&&((g&2)!==0||(g&4)!==0)&&gu(a,i,w),f=f.next}while(f!==c)}or(n,i,a);break;case 1:if(!_n&&(ys(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){Wt(a,i,k)}or(n,i,a);break;case 21:or(n,i,a);break;case 22:a.mode&1?(_n=(c=_n)||a.memoizedState!==null,or(n,i,a),_n=c):or(n,i,a);break;default:or(n,i,a)}}function Pp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new v_),i.forEach(function(c){var f=R_.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function oi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var g=n,w=i,k=w;e:for(;k!==null;){switch(k.tag){case 5:dn=k.stateNode,si=!1;break e;case 3:dn=k.stateNode.containerInfo,si=!0;break e;case 4:dn=k.stateNode.containerInfo,si=!0;break e}k=k.return}if(dn===null)throw Error(t(160));bp(g,w,f),dn=null,si=!1;var V=f.alternate;V!==null&&(V.return=null),f.return=null}catch(fe){Wt(f,i,fe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Np(i,n),i=i.sibling}function Np(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(oi(i,n),_i(n),c&4){try{Lo(3,n,n.return),Ya(3,n)}catch(We){Wt(n,n.return,We)}try{Lo(5,n,n.return)}catch(We){Wt(n,n.return,We)}}break;case 1:oi(i,n),_i(n),c&512&&a!==null&&ys(a,a.return);break;case 5:if(oi(i,n),_i(n),c&512&&a!==null&&ys(a,a.return),n.flags&32){var f=n.stateNode;try{ft(f,"")}catch(We){Wt(n,n.return,We)}}if(c&4&&(f=n.stateNode,f!=null)){var g=n.memoizedProps,w=a!==null?a.memoizedProps:g,k=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{k==="input"&&g.type==="radio"&&g.name!=null&&vt(f,g),ot(k,w);var fe=ot(k,g);for(w=0;w<V.length;w+=2){var Ee=V[w],Me=V[w+1];Ee==="style"?it(f,Me):Ee==="dangerouslySetInnerHTML"?ke(f,Me):Ee==="children"?ft(f,Me):N(f,Ee,Me,fe)}switch(k){case"input":ht(f,g);break;case"textarea":_e(f,g);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!g.multiple;var Oe=g.value;Oe!=null?D(f,!!g.multiple,Oe,!1):ye!==!!g.multiple&&(g.defaultValue!=null?D(f,!!g.multiple,g.defaultValue,!0):D(f,!!g.multiple,g.multiple?[]:"",!1))}f[So]=g}catch(We){Wt(n,n.return,We)}}break;case 6:if(oi(i,n),_i(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,g=n.memoizedProps;try{f.nodeValue=g}catch(We){Wt(n,n.return,We)}}break;case 3:if(oi(i,n),_i(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{co(i.containerInfo)}catch(We){Wt(n,n.return,We)}break;case 4:oi(i,n),_i(n);break;case 13:oi(i,n),_i(n),f=n.child,f.flags&8192&&(g=f.memoizedState!==null,f.stateNode.isHidden=g,!g||f.alternate!==null&&f.alternate.memoizedState!==null||(Eu=oe())),c&4&&Pp(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(_n=(fe=_n)||Ee,oi(i,n),_n=fe):oi(i,n),_i(n),c&8192){if(fe=n.memoizedState!==null,(n.stateNode.isHidden=fe)&&!Ee&&(n.mode&1)!==0)for(Be=n,Ee=n.child;Ee!==null;){for(Me=Be=Ee;Be!==null;){switch(ye=Be,Oe=ye.child,ye.tag){case 0:case 11:case 14:case 15:Lo(4,ye,ye.return);break;case 1:ys(ye,ye.return);var Ge=ye.stateNode;if(typeof Ge.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,Ge.props=i.memoizedProps,Ge.state=i.memoizedState,Ge.componentWillUnmount()}catch(We){Wt(c,a,We)}}break;case 5:ys(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Dp(Me);continue}}Oe!==null?(Oe.return=ye,Be=Oe):Dp(Me)}Ee=Ee.sibling}e:for(Ee=null,Me=n;;){if(Me.tag===5){if(Ee===null){Ee=Me;try{f=Me.stateNode,fe?(g=f.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(k=Me.stateNode,V=Me.memoizedProps.style,w=V!=null&&V.hasOwnProperty("display")?V.display:null,k.style.display=Qe("display",w))}catch(We){Wt(n,n.return,We)}}}else if(Me.tag===6){if(Ee===null)try{Me.stateNode.nodeValue=fe?"":Me.memoizedProps}catch(We){Wt(n,n.return,We)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;Ee===Me&&(Ee=null),Me=Me.return}Ee===Me&&(Ee=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:oi(i,n),_i(n),c&4&&Pp(n);break;case 21:break;default:oi(i,n),_i(n)}}function _i(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Rp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ft(f,""),c.flags&=-33);var g=Cp(n);xu(n,g,f);break;case 3:case 4:var w=c.stateNode.containerInfo,k=Cp(n);_u(n,k,w);break;default:throw Error(t(161))}}catch(V){Wt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function x_(n,i,a){Be=n,Lp(n)}function Lp(n,i,a){for(var c=(n.mode&1)!==0;Be!==null;){var f=Be,g=f.child;if(f.tag===22&&c){var w=f.memoizedState!==null||$a;if(!w){var k=f.alternate,V=k!==null&&k.memoizedState!==null||_n;k=$a;var fe=_n;if($a=w,(_n=V)&&!fe)for(Be=f;Be!==null;)w=Be,V=w.child,w.tag===22&&w.memoizedState!==null?Up(f):V!==null?(V.return=w,Be=V):Up(f);for(;g!==null;)Be=g,Lp(g),g=g.sibling;Be=f,$a=k,_n=fe}Ip(n)}else(f.subtreeFlags&8772)!==0&&g!==null?(g.return=f,Be=g):Ip(n)}}function Ip(n){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:_n||Ya(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!_n)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:ri(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&Dh(i,g,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Dh(i,w,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var fe=i.alternate;if(fe!==null){var Ee=fe.memoizedState;if(Ee!==null){var Me=Ee.dehydrated;Me!==null&&co(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}_n||i.flags&512&&vu(i)}catch(ye){Wt(i,i.return,ye)}}if(i===n){Be=null;break}if(a=i.sibling,a!==null){a.return=i.return,Be=a;break}Be=i.return}}function Dp(n){for(;Be!==null;){var i=Be;if(i===n){Be=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Be=a;break}Be=i.return}}function Up(n){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ya(4,i)}catch(V){Wt(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(V){Wt(i,f,V)}}var g=i.return;try{vu(i)}catch(V){Wt(i,g,V)}break;case 5:var w=i.return;try{vu(i)}catch(V){Wt(i,w,V)}}}catch(V){Wt(i,i.return,V)}if(i===n){Be=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Be=k;break}Be=i.return}}var y_=Math.ceil,Ka=R.ReactCurrentDispatcher,yu=R.ReactCurrentOwner,Zn=R.ReactCurrentBatchConfig,Tt=0,on=null,$t=null,fn=0,zn=0,Ss=tr(0),Jt=0,Io=null,Ir=0,Za=0,Su=0,Do=null,In=null,Eu=0,Es=1/0,Di=null,Qa=!1,Mu=null,ar=null,Ja=!1,lr=null,el=0,Uo=0,Tu=null,tl=-1,nl=0;function An(){return(Tt&6)!==0?oe():tl!==-1?tl:tl=oe()}function cr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&fn!==0?fn&-fn:i_.transition!==null?(nl===0&&(nl=It()),nl):(n=Mt,n!==0||(n=window.event,n=n===void 0?16:Of(n.type)),n)}function ai(n,i,a,c){if(50<Uo)throw Uo=0,Tu=null,Error(t(185));nn(n,a,c),((Tt&2)===0||n!==on)&&(n===on&&((Tt&2)===0&&(Za|=a),Jt===4&&ur(n,fn)),Dn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Es=oe()+500,Pa&&ir()))}function Dn(n,i){var a=n.callbackNode;Tn(n,i);var c=hn(n,n===on?fn:0);if(c===0)a!==null&&P(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&P(a),i===1)n.tag===0?n_(Op.bind(null,n)):Eh(Op.bind(null,n)),Qv(function(){(Tt&6)===0&&ir()}),a=null;else{switch(pi(c)){case 1:a=Te;break;case 4:a=Le;break;case 16:a=Fe;break;case 536870912:a=rt;break;default:a=Fe}a=Wp(a,Fp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Fp(n,i){if(tl=-1,nl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ms()&&n.callbackNode!==a)return null;var c=hn(n,n===on?fn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=il(n,c);else{i=c;var f=Tt;Tt|=2;var g=Bp();(on!==n||fn!==i)&&(Di=null,Es=oe()+500,Ur(n,i));do try{M_();break}catch(k){kp(n,k)}while(!0);Vc(),Ka.current=g,Tt=f,$t!==null?i=0:(on=null,fn=0,i=Jt)}if(i!==0){if(i===2&&(f=Ai(n),f!==0&&(c=f,i=wu(n,f))),i===1)throw a=Io,Ur(n,0),ur(n,c),Dn(n,oe()),a;if(i===6)ur(n,c);else{if(f=n.current.alternate,(c&30)===0&&!S_(f)&&(i=il(n,c),i===2&&(g=Ai(n),g!==0&&(c=g,i=wu(n,g))),i===1))throw a=Io,Ur(n,0),ur(n,c),Dn(n,oe()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Fr(n,In,Di);break;case 3:if(ur(n,c),(c&130023424)===c&&(i=Eu+500-oe(),10<i)){if(hn(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){An(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Nc(Fr.bind(null,n,In,Di),i);break}Fr(n,In,Di);break;case 4:if(ur(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var w=31-ct(c);g=1<<w,w=i[w],w>f&&(f=w),c&=~g}if(c=f,c=oe()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*y_(c/1960))-c,10<c){n.timeoutHandle=Nc(Fr.bind(null,n,In,Di),c);break}Fr(n,In,Di);break;case 5:Fr(n,In,Di);break;default:throw Error(t(329))}}}return Dn(n,oe()),n.callbackNode===a?Fp.bind(null,n):null}function wu(n,i){var a=Do;return n.current.memoizedState.isDehydrated&&(Ur(n,i).flags|=256),n=il(n,i),n!==2&&(i=In,In=a,i!==null&&Au(i)),n}function Au(n){In===null?In=n:In.push.apply(In,n)}function S_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],g=f.getSnapshot;f=f.value;try{if(!ni(g(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ur(n,i){for(i&=~Su,i&=~Za,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ct(i),c=1<<a;n[a]=-1,i&=~c}}function Op(n){if((Tt&6)!==0)throw Error(t(327));Ms();var i=hn(n,0);if((i&1)===0)return Dn(n,oe()),null;var a=il(n,i);if(n.tag!==0&&a===2){var c=Ai(n);c!==0&&(i=c,a=wu(n,c))}if(a===1)throw a=Io,Ur(n,0),ur(n,i),Dn(n,oe()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Fr(n,In,Di),Dn(n,oe()),null}function Ru(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Es=oe()+500,Pa&&ir())}}function Dr(n){lr!==null&&lr.tag===0&&(Tt&6)===0&&Ms();var i=Tt;Tt|=1;var a=Zn.transition,c=Mt;try{if(Zn.transition=null,Mt=1,n)return n()}finally{Mt=c,Zn.transition=a,Tt=i,(Tt&6)===0&&ir()}}function Cu(){zn=Ss.current,Ot(Ss)}function Ur(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Zv(a)),$t!==null)for(a=$t.return;a!==null;){var c=a;switch(Oc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ca();break;case 3:_s(),Ot(Pn),Ot(mn),Kc();break;case 5:$c(c);break;case 4:_s();break;case 13:Ot(Ht);break;case 19:Ot(Ht);break;case 10:Gc(c.type._context);break;case 22:case 23:Cu()}a=a.return}if(on=n,$t=n=dr(n.current,null),fn=zn=i,Jt=0,Io=null,Su=Za=Ir=0,In=Do=null,Pr!==null){for(i=0;i<Pr.length;i++)if(a=Pr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,g=a.pending;if(g!==null){var w=g.next;g.next=f,c.next=w}a.pending=c}Pr=null}return n}function kp(n,i){do{var a=$t;try{if(Vc(),za.current=ja,Ha){for(var c=Vt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Ha=!1}if(Lr=0,sn=Qt=Vt=null,Ro=!1,Co=0,yu.current=null,a===null||a.return===null){Jt=1,Io=i,$t=null;break}e:{var g=n,w=a.return,k=a,V=i;if(i=fn,k.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var fe=V,Ee=k,Me=Ee.tag;if((Ee.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=Ee.alternate;ye?(Ee.updateQueue=ye.updateQueue,Ee.memoizedState=ye.memoizedState,Ee.lanes=ye.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Oe=cp(w);if(Oe!==null){Oe.flags&=-257,up(Oe,w,k,g,i),Oe.mode&1&&lp(g,fe,i),i=Oe,V=fe;var Ge=i.updateQueue;if(Ge===null){var We=new Set;We.add(V),i.updateQueue=We}else Ge.add(V);break e}else{if((i&1)===0){lp(g,fe,i),bu();break e}V=Error(t(426))}}else if(Bt&&k.mode&1){var qt=cp(w);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),up(qt,w,k,g,i),zc(xs(V,k));break e}}g=V=xs(V,k),Jt!==4&&(Jt=2),Do===null?Do=[g]:Do.push(g),g=w;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var se=op(g,V,i);Ih(g,se);break e;case 1:k=V;var q=g.type,le=g.stateNode;if((g.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||le!==null&&typeof le.componentDidCatch=="function"&&(ar===null||!ar.has(le)))){g.flags|=65536,i&=-i,g.lanes|=i;var Re=ap(g,k,i);Ih(g,Re);break e}}g=g.return}while(g!==null)}Hp(a)}catch($e){i=$e,$t===a&&a!==null&&($t=a=a.return);continue}break}while(!0)}function Bp(){var n=Ka.current;return Ka.current=ja,n===null?ja:n}function bu(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),on===null||(Ir&268435455)===0&&(Za&268435455)===0||ur(on,fn)}function il(n,i){var a=Tt;Tt|=2;var c=Bp();(on!==n||fn!==i)&&(Di=null,Ur(n,i));do try{E_();break}catch(f){kp(n,f)}while(!0);if(Vc(),Tt=a,Ka.current=c,$t!==null)throw Error(t(261));return on=null,fn=0,Jt}function E_(){for(;$t!==null;)zp($t)}function M_(){for(;$t!==null&&!J();)zp($t)}function zp(n){var i=jp(n.alternate,n,zn);n.memoizedProps=n.pendingProps,i===null?Hp(n):$t=i,yu.current=null}function Hp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=m_(a,i,zn),a!==null){$t=a;return}}else{if(a=g_(a,i),a!==null){a.flags&=32767,$t=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Jt=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=n}while(i!==null);Jt===0&&(Jt=5)}function Fr(n,i,a){var c=Mt,f=Zn.transition;try{Zn.transition=null,Mt=1,T_(n,i,a,c)}finally{Zn.transition=f,Mt=c}return null}function T_(n,i,a,c){do Ms();while(lr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(un(n,g),n===on&&($t=on=null,fn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ja||(Ja=!0,Wp(Fe,function(){return Ms(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=Zn.transition,Zn.transition=null;var w=Mt;Mt=1;var k=Tt;Tt|=4,yu.current=null,__(n,a),Np(a,n),jv(bc),pa=!!Cc,bc=Cc=null,n.current=a,x_(a),de(),Tt=k,Mt=w,Zn.transition=g}else n.current=a;if(Ja&&(Ja=!1,lr=n,el=f),g=n.pendingLanes,g===0&&(ar=null),xt(a.stateNode),Dn(n,oe()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Qa)throw Qa=!1,n=Mu,Mu=null,n;return(el&1)!==0&&n.tag!==0&&Ms(),g=n.pendingLanes,(g&1)!==0?n===Tu?Uo++:(Uo=0,Tu=n):Uo=0,ir(),null}function Ms(){if(lr!==null){var n=pi(el),i=Zn.transition,a=Mt;try{if(Zn.transition=null,Mt=16>n?16:n,lr===null)var c=!1;else{if(n=lr,lr=null,el=0,(Tt&6)!==0)throw Error(t(331));var f=Tt;for(Tt|=4,Be=n.current;Be!==null;){var g=Be,w=g.child;if((Be.flags&16)!==0){var k=g.deletions;if(k!==null){for(var V=0;V<k.length;V++){var fe=k[V];for(Be=fe;Be!==null;){var Ee=Be;switch(Ee.tag){case 0:case 11:case 15:Lo(8,Ee,g)}var Me=Ee.child;if(Me!==null)Me.return=Ee,Be=Me;else for(;Be!==null;){Ee=Be;var ye=Ee.sibling,Oe=Ee.return;if(Ap(Ee),Ee===fe){Be=null;break}if(ye!==null){ye.return=Oe,Be=ye;break}Be=Oe}}}var Ge=g.alternate;if(Ge!==null){var We=Ge.child;if(We!==null){Ge.child=null;do{var qt=We.sibling;We.sibling=null,We=qt}while(We!==null)}}Be=g}}if((g.subtreeFlags&2064)!==0&&w!==null)w.return=g,Be=w;else e:for(;Be!==null;){if(g=Be,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Lo(9,g,g.return)}var se=g.sibling;if(se!==null){se.return=g.return,Be=se;break e}Be=g.return}}var q=n.current;for(Be=q;Be!==null;){w=Be;var le=w.child;if((w.subtreeFlags&2064)!==0&&le!==null)le.return=w,Be=le;else e:for(w=q;Be!==null;){if(k=Be,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Ya(9,k)}}catch($e){Wt(k,k.return,$e)}if(k===w){Be=null;break e}var Re=k.sibling;if(Re!==null){Re.return=k.return,Be=Re;break e}Be=k.return}}if(Tt=f,ir(),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(nt,n)}catch{}c=!0}return c}finally{Mt=a,Zn.transition=i}}return!1}function Vp(n,i,a){i=xs(a,i),i=op(n,i,1),n=sr(n,i,1),i=An(),n!==null&&(nn(n,1,i),Dn(n,i))}function Wt(n,i,a){if(n.tag===3)Vp(n,n,a);else for(;i!==null;){if(i.tag===3){Vp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ar===null||!ar.has(c))){n=xs(a,n),n=ap(i,n,1),i=sr(i,n,1),n=An(),i!==null&&(nn(i,1,n),Dn(i,n));break}}i=i.return}}function w_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=An(),n.pingedLanes|=n.suspendedLanes&a,on===n&&(fn&a)===a&&(Jt===4||Jt===3&&(fn&130023424)===fn&&500>oe()-Eu?Ur(n,0):Su|=a),Dn(n,i)}function Gp(n,i){i===0&&((n.mode&1)===0?i=1:(i=jt,jt<<=1,(jt&130023424)===0&&(jt=4194304)));var a=An();n=Ni(n,i),n!==null&&(nn(n,i,a),Dn(n,a))}function A_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Gp(n,a)}function R_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Gp(n,a)}var jp;jp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Pn.current)Ln=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Ln=!1,p_(n,i,a);Ln=(n.flags&131072)!==0}else Ln=!1,Bt&&(i.flags&1048576)!==0&&Mh(i,La,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;qa(n,i),n=i.pendingProps;var f=ds(i,mn.current);vs(i,a),f=Jc(null,i,c,n,f,a);var g=eu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(g=!0,ba(i)):g=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Xc(i),f.updater=Wa,i.stateNode=f,f._reactInternals=i,ou(i,c,n,a),i=uu(null,i,c,!0,g,a)):(i.tag=0,Bt&&g&&Fc(i),wn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(qa(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=b_(c),n=ri(c,n),f){case 0:i=cu(null,i,c,n,a);break e;case 1:i=gp(null,i,c,n,a);break e;case 11:i=dp(null,i,c,n,a);break e;case 14:i=fp(null,i,c,ri(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),cu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),gp(n,i,c,f,a);case 3:e:{if(vp(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,f=g.element,Lh(n,i),ka(i,c,null,a);var w=i.memoizedState;if(c=w.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){f=xs(Error(t(423)),i),i=_p(n,i,c,a,f);break e}else if(c!==f){f=xs(Error(t(424)),i),i=_p(n,i,c,a,f);break e}else for(Bn=er(i.stateNode.containerInfo.firstChild),kn=i,Bt=!0,ii=null,a=Ph(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ps(),c===f){i=Ii(n,i,a);break e}wn(n,i,c,a)}i=i.child}return i;case 5:return Uh(i),n===null&&Bc(i),c=i.type,f=i.pendingProps,g=n!==null?n.memoizedProps:null,w=f.children,Pc(c,f)?w=null:g!==null&&Pc(c,g)&&(i.flags|=32),mp(n,i),wn(n,i,w,a),i.child;case 6:return n===null&&Bc(i),null;case 13:return xp(n,i,a);case 4:return qc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ms(i,null,c,a):wn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),dp(n,i,c,f,a);case 7:return wn(n,i,i.pendingProps,a),i.child;case 8:return wn(n,i,i.pendingProps.children,a),i.child;case 12:return wn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,g=i.memoizedProps,w=f.value,Dt(Ua,c._currentValue),c._currentValue=w,g!==null)if(ni(g.value,w)){if(g.children===f.children&&!Pn.current){i=Ii(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var k=g.dependencies;if(k!==null){w=g.child;for(var V=k.firstContext;V!==null;){if(V.context===c){if(g.tag===1){V=Li(-1,a&-a),V.tag=2;var fe=g.updateQueue;if(fe!==null){fe=fe.shared;var Ee=fe.pending;Ee===null?V.next=V:(V.next=Ee.next,Ee.next=V),fe.pending=V}}g.lanes|=a,V=g.alternate,V!==null&&(V.lanes|=a),jc(g.return,a,i),k.lanes|=a;break}V=V.next}}else if(g.tag===10)w=g.type===i.type?null:g.child;else if(g.tag===18){if(w=g.return,w===null)throw Error(t(341));w.lanes|=a,k=w.alternate,k!==null&&(k.lanes|=a),jc(w,a,i),w=g.sibling}else w=g.child;if(w!==null)w.return=g;else for(w=g;w!==null;){if(w===i){w=null;break}if(g=w.sibling,g!==null){g.return=w.return,w=g;break}w=w.return}g=w}wn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,vs(i,a),f=Yn(f),c=c(f),i.flags|=1,wn(n,i,c,a),i.child;case 14:return c=i.type,f=ri(c,i.pendingProps),f=ri(c.type,f),fp(n,i,c,f,a);case 15:return hp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),qa(n,i),i.tag=1,Nn(c)?(n=!0,ba(i)):n=!1,vs(i,a),rp(i,c,f),ou(i,c,f,a),uu(null,i,c,!0,n,a);case 19:return Sp(n,i,a);case 22:return pp(n,i,a)}throw Error(t(156,i.tag))};function Wp(n,i){return da(n,i)}function C_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(n,i,a,c){return new C_(n,i,a,c)}function Pu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function b_(n){if(typeof n=="function")return Pu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ee)return 11;if(n===he)return 14}return 2}function dr(n,i){var a=n.alternate;return a===null?(a=Qn(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function rl(n,i,a,c,f,g){var w=2;if(c=n,typeof n=="function")Pu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case B:return Or(a.children,f,g,i);case O:w=8,f|=8;break;case b:return n=Qn(12,a,i,f|2),n.elementType=b,n.lanes=g,n;case Y:return n=Qn(13,a,i,f),n.elementType=Y,n.lanes=g,n;case j:return n=Qn(19,a,i,f),n.elementType=j,n.lanes=g,n;case me:return sl(a,f,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:w=10;break e;case F:w=9;break e;case ee:w=11;break e;case he:w=14;break e;case ae:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Qn(w,a,i,f),i.elementType=n,i.type=c,i.lanes=g,i}function Or(n,i,a,c){return n=Qn(7,n,c,i),n.lanes=a,n}function sl(n,i,a,c){return n=Qn(22,n,c,i),n.elementType=me,n.lanes=a,n.stateNode={isHidden:!1},n}function Nu(n,i,a){return n=Qn(6,n,null,i),n.lanes=a,n}function Lu(n,i,a){return i=Qn(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function P_(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pn(0),this.expirationTimes=pn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Iu(n,i,a,c,f,g,w,k,V){return n=new P_(n,i,a,k,V),i===1?(i=1,g===!0&&(i|=8)):i=0,g=Qn(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xc(g),n}function N_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Xp(n){if(!n)return nr;n=n._reactInternals;e:{if(hi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Nn(a))return yh(n,a,i)}return i}function qp(n,i,a,c,f,g,w,k,V){return n=Iu(a,c,!0,n,f,g,w,k,V),n.context=Xp(null),a=n.current,c=An(),f=cr(a),g=Li(c,f),g.callback=i??null,sr(a,g,f),n.current.lanes=f,nn(n,f,c),Dn(n,c),n}function ol(n,i,a,c){var f=i.current,g=An(),w=cr(f);return a=Xp(a),i.context===null?i.context=a:i.pendingContext=a,i=Li(g,w),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=sr(f,i,w),n!==null&&(ai(n,f,w,g),Oa(n,f,w)),w}function al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function $p(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Du(n,i){$p(n,i),(n=n.alternate)&&$p(n,i)}function L_(){return null}var Yp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Uu(n){this._internalRoot=n}ll.prototype.render=Uu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ol(n,i,null,null)},ll.prototype.unmount=Uu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Dr(function(){ol(null,n,null,null)}),i[Ri]=null}};function ll(n){this._internalRoot=n}ll.prototype.unstable_scheduleHydration=function(n){if(n){var i=Lf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Zi.length&&i!==0&&i<Zi[a].priority;a++);Zi.splice(a,0,n),a===0&&Uf(n)}};function Fu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function cl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Kp(){}function I_(n,i,a,c,f){if(f){if(typeof c=="function"){var g=c;c=function(){var fe=al(w);g.call(fe)}}var w=qp(i,c,n,0,null,!1,!1,"",Kp);return n._reactRootContainer=w,n[Ri]=w.current,xo(n.nodeType===8?n.parentNode:n),Dr(),w}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var k=c;c=function(){var fe=al(V);k.call(fe)}}var V=Iu(n,0,!1,null,null,!1,!1,"",Kp);return n._reactRootContainer=V,n[Ri]=V.current,xo(n.nodeType===8?n.parentNode:n),Dr(function(){ol(i,V,a,c)}),V}function ul(n,i,a,c,f){var g=a._reactRootContainer;if(g){var w=g;if(typeof f=="function"){var k=f;f=function(){var V=al(w);k.call(V)}}ol(i,w,n,f)}else w=I_(a,i,n,f,c);return al(w)}Pf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=_t(i.pendingLanes);a!==0&&(rn(i,a|1),Dn(i,oe()),(Tt&6)===0&&(Es=oe()+500,ir()))}break;case 13:Dr(function(){var c=Ni(n,1);if(c!==null){var f=An();ai(c,n,1,f)}}),Du(n,1)}},ac=function(n){if(n.tag===13){var i=Ni(n,134217728);if(i!==null){var a=An();ai(i,n,134217728,a)}Du(n,134217728)}},Nf=function(n){if(n.tag===13){var i=cr(n),a=Ni(n,i);if(a!==null){var c=An();ai(a,n,i,c)}Du(n,i)}},Lf=function(){return Mt},If=function(n,i){var a=Mt;try{return Mt=n,i()}finally{Mt=a}},Ne=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Ra(c);if(!f)throw Error(t(90));tt(c),ht(c,f)}}}break;case"textarea":_e(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},Ut=Ru,Zt=Dr;var D_={usingClientEntryPoint:!1,Events:[Eo,cs,Ra,De,at,Ru]},Fo={findFiberByHostInstance:Ar,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},U_={bundleType:Fo.bundleType,version:Fo.version,rendererPackageName:Fo.rendererPackageName,rendererConfig:Fo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ca(n),n===null?null:n.stateNode},findFiberByHostInstance:Fo.findFiberByHostInstance||L_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dl.isDisabled&&dl.supportsFiber)try{nt=dl.inject(U_),je=dl}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D_,Un.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fu(i))throw Error(t(200));return N_(n,i,null,a)},Un.createRoot=function(n,i){if(!Fu(n))throw Error(t(299));var a=!1,c="",f=Yp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Iu(n,1,!1,null,null,a,!1,c,f),n[Ri]=i.current,xo(n.nodeType===8?n.parentNode:n),new Uu(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ca(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return Dr(n)},Un.hydrate=function(n,i,a){if(!cl(i))throw Error(t(200));return ul(null,n,i,!0,a)},Un.hydrateRoot=function(n,i,a){if(!Fu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,g="",w=Yp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=qp(i,null,n,1,a??null,f,!1,g,w),n[Ri]=i.current,xo(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new ll(i)},Un.render=function(n,i,a){if(!cl(i))throw Error(t(200));return ul(null,n,i,!1,a)},Un.unmountComponentAtNode=function(n){if(!cl(n))throw Error(t(40));return n._reactRootContainer?(Dr(function(){ul(null,null,n,!1,function(){n._reactRootContainer=null,n[Ri]=null})}),!0):!1},Un.unstable_batchedUpdates=Ru,Un.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!cl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return ul(n,i,a,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var rm;function G_(){if(rm)return Bu.exports;rm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Bu.exports=V_(),Bu.exports}var sm;function j_(){if(sm)return fl;sm=1;var r=G_();return fl.createRoot=r.createRoot,fl.hydrateRoot=r.hydrateRoot,fl}var W_=j_();const X_=Eg(W_);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hf="172",q_=0,om=1,$_=2,Mg=1,Y_=2,zi=3,Er=0,Fn=1,yi=2,yr=0,Ws=1,am=2,lm=3,cm=4,K_=5,Xr=100,Z_=101,Q_=102,J_=103,e0=104,t0=200,n0=201,i0=202,r0=203,Ed=204,Md=205,s0=206,o0=207,a0=208,l0=209,c0=210,u0=211,d0=212,f0=213,h0=214,Td=0,wd=1,Ad=2,Ys=3,Rd=4,Cd=5,bd=6,Pd=7,Tg=0,p0=1,m0=2,Sr=0,g0=1,v0=2,_0=3,x0=4,y0=5,S0=6,E0=7,wg=300,Ks=301,Zs=302,Nd=303,Ld=304,nc=306,Id=1e3,$r=1001,Dd=1002,Xn=1003,M0=1004,hl=1005,Si=1006,Vu=1007,Yr=1008,ji=1009,Ag=1010,Rg=1011,Jo=1012,pf=1013,Kr=1014,Ei=1015,na=1016,mf=1017,gf=1018,Qs=1020,Cg=35902,bg=1021,Pg=1022,fi=1023,Ng=1024,Lg=1025,Xs=1026,Js=1027,vf=1028,_f=1029,Ig=1030,xf=1031,yf=1033,Gl=33776,jl=33777,Wl=33778,Xl=33779,Ud=35840,Fd=35841,Od=35842,kd=35843,Bd=36196,zd=37492,Hd=37496,Vd=37808,Gd=37809,jd=37810,Wd=37811,Xd=37812,qd=37813,$d=37814,Yd=37815,Kd=37816,Zd=37817,Qd=37818,Jd=37819,ef=37820,tf=37821,ql=36492,nf=36494,rf=36495,Dg=36283,sf=36284,of=36285,af=36286,T0=3200,w0=3201,Ug=0,A0=1,xr="",Gn="srgb",eo="srgb-linear",Yl="linear",Lt="srgb",Ts=7680,um=519,R0=512,C0=513,b0=514,Fg=515,P0=516,N0=517,L0=518,I0=519,lf=35044,dm="300 es",Hi=2e3,Kl=2001;class no{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fm=1234567;const qs=Math.PI/180,ea=180/Math.PI;function Vi(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]).toLowerCase()}function gt(r,e,t){return Math.max(e,Math.min(t,r))}function Sf(r,e){return(r%e+e)%e}function D0(r,e,t,s,o){return s+(r-e)*(o-s)/(t-e)}function U0(r,e,t){return r!==e?(t-r)/(e-r):0}function Zo(r,e,t){return(1-t)*r+t*e}function F0(r,e,t,s){return Zo(r,e,1-Math.exp(-t*s))}function O0(r,e=1){return e-Math.abs(Sf(r,e*2)-e)}function k0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function B0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function z0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function H0(r,e){return r+Math.random()*(e-r)}function V0(r){return r*(.5-Math.random())}function G0(r){r!==void 0&&(fm=r);let e=fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(r){return r*qs}function W0(r){return r*ea}function X0(r){return(r&r-1)===0&&r!==0}function q0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function $0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Y0(r,e,t,s,o){const l=Math.cos,u=Math.sin,d=l(t/2),h=u(t/2),p=l((e+s)/2),v=u((e+s)/2),S=l((e-s)/2),y=u((e-s)/2),E=l((s-e)/2),M=u((s-e)/2);switch(o){case"XYX":r.set(d*v,h*S,h*y,d*p);break;case"YZY":r.set(h*y,d*v,h*S,d*p);break;case"ZXZ":r.set(h*S,h*y,d*v,d*p);break;case"XZX":r.set(d*v,h*M,h*E,d*p);break;case"YXY":r.set(h*E,d*v,h*M,d*p);break;case"ZYZ":r.set(h*M,h*E,d*v,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function di(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const K0={DEG2RAD:qs,RAD2DEG:ea,generateUUID:Vi,clamp:gt,euclideanModulo:Sf,mapLinear:D0,inverseLerp:U0,lerp:Zo,damp:F0,pingpong:O0,smoothstep:k0,smootherstep:B0,randInt:z0,randFloat:H0,randFloatSpread:V0,seededRandom:G0,degToRad:j0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:$0,setQuaternionFromProperEuler:Y0,normalize:Pt,denormalize:di};class lt{constructor(e=0,t=0){lt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(gt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(gt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,s,o,l,u,d,h,p){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,p)}set(e,t,s,o,l,u,d,h,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=s,v[7]=u,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[3],h=s[6],p=s[1],v=s[4],S=s[7],y=s[2],E=s[5],M=s[8],T=o[0],_=o[3],m=o[6],L=o[1],N=o[4],R=o[7],z=o[2],I=o[5],B=o[8];return l[0]=u*T+d*L+h*z,l[3]=u*_+d*N+h*I,l[6]=u*m+d*R+h*B,l[1]=p*T+v*L+S*z,l[4]=p*_+v*N+S*I,l[7]=p*m+v*R+S*B,l[2]=y*T+E*L+M*z,l[5]=y*_+E*N+M*I,l[8]=y*m+E*R+M*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8];return t*u*v-t*d*p-s*l*v+s*d*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8],S=v*u-d*p,y=d*h-v*l,E=p*l-u*h,M=t*S+s*y+o*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=S*T,e[1]=(o*p-v*s)*T,e[2]=(d*s-o*u)*T,e[3]=y*T,e[4]=(v*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=E*T,e[7]=(s*h-p*t)*T,e[8]=(u*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,d){const h=Math.cos(l),p=Math.sin(l);return this.set(s*h,s*p,-s*(h*u+p*d)+u+e,-o*p,o*h,-o*(-p*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gu=new ut;function Og(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Z0(){const r=Zl("canvas");return r.style.display="block",r}const hm={};function Gs(r){r in hm||(hm[r]=!0,console.warn(r))}function Q0(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function J0(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ex(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pm=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mm=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tx(){const r={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Lt&&(o.r=Gi(o.r),o.g=Gi(o.g),o.b=Gi(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Lt&&(o.r=$s(o.r),o.g=$s(o.g),o.b=$s(o.b))),o},fromWorkingColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},toWorkingColorSpace:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===xr?Yl:this.spaces[o].transfer},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[eo]:{primaries:e,whitePoint:s,transfer:Yl,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:s,transfer:Lt,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),r}const At=tx();function Gi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ws;class nx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Zl("canvas")),ws.width=e.width,ws.height=e.height;const s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zl("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Gi(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(Gi(t[s]/255)*255):t[s]=Gi(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ix=0;class kg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(ju(o[u].image)):l.push(ju(o[u]))}else l=ju(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function ju(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nx.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rx=0;class Sn extends no{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,s=$r,o=$r,l=Si,u=Yr,d=fi,h=ji,p=Sn.DEFAULT_ANISOTROPY,v=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Vi(),this.name="",this.source=new kg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Id:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Id:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=wg;Sn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,s=0,o=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,p=h[0],v=h[4],S=h[8],y=h[1],E=h[5],M=h[9],T=h[2],_=h[6],m=h[10];if(Math.abs(v-y)<.01&&Math.abs(S-T)<.01&&Math.abs(M-_)<.01){if(Math.abs(v+y)<.1&&Math.abs(S+T)<.1&&Math.abs(M+_)<.1&&Math.abs(p+E+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,R=(E+1)/2,z=(m+1)/2,I=(v+y)/4,B=(S+T)/4,O=(M+_)/4;return N>R&&N>z?N<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(N),o=I/s,l=B/s):R>z?R<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),s=I/o,l=O/o):z<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(z),s=B/l,o=O/l),this.set(s,o,l,t),this}let L=Math.sqrt((_-M)*(_-M)+(S-T)*(S-T)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(_-M)/L,this.y=(S-T)/L,this.z=(y-v)/L,this.w=Math.acos((p+E+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(gt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sx extends no{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Sn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new kg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zr extends sx{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Bg extends Sn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ox extends Sn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ia{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,d){let h=s[o+0],p=s[o+1],v=s[o+2],S=s[o+3];const y=l[u+0],E=l[u+1],M=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=p,e[t+2]=v,e[t+3]=S;return}if(d===1){e[t+0]=y,e[t+1]=E,e[t+2]=M,e[t+3]=T;return}if(S!==T||h!==y||p!==E||v!==M){let _=1-d;const m=h*y+p*E+v*M+S*T,L=m>=0?1:-1,N=1-m*m;if(N>Number.EPSILON){const z=Math.sqrt(N),I=Math.atan2(z,m*L);_=Math.sin(_*I)/z,d=Math.sin(d*I)/z}const R=d*L;if(h=h*_+y*R,p=p*_+E*R,v=v*_+M*R,S=S*_+T*R,_===1-d){const z=1/Math.sqrt(h*h+p*p+v*v+S*S);h*=z,p*=z,v*=z,S*=z}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=S}static multiplyQuaternionsFlat(e,t,s,o,l,u){const d=s[o],h=s[o+1],p=s[o+2],v=s[o+3],S=l[u],y=l[u+1],E=l[u+2],M=l[u+3];return e[t]=d*M+v*S+h*E-p*y,e[t+1]=h*M+v*y+p*S-d*E,e[t+2]=p*M+v*E+d*y-h*S,e[t+3]=v*M-d*S-h*y-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,p=d(s/2),v=d(o/2),S=d(l/2),y=h(s/2),E=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=y*v*S+p*E*M,this._y=p*E*S-y*v*M,this._z=p*v*M+y*E*S,this._w=p*v*S-y*E*M;break;case"YXZ":this._x=y*v*S+p*E*M,this._y=p*E*S-y*v*M,this._z=p*v*M-y*E*S,this._w=p*v*S+y*E*M;break;case"ZXY":this._x=y*v*S-p*E*M,this._y=p*E*S+y*v*M,this._z=p*v*M+y*E*S,this._w=p*v*S-y*E*M;break;case"ZYX":this._x=y*v*S-p*E*M,this._y=p*E*S+y*v*M,this._z=p*v*M-y*E*S,this._w=p*v*S+y*E*M;break;case"YZX":this._x=y*v*S+p*E*M,this._y=p*E*S+y*v*M,this._z=p*v*M-y*E*S,this._w=p*v*S-y*E*M;break;case"XZY":this._x=y*v*S-p*E*M,this._y=p*E*S-y*v*M,this._z=p*v*M+y*E*S,this._w=p*v*S+y*E*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],v=t[6],S=t[10],y=s+d+S;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(v-h)*E,this._y=(l-p)*E,this._z=(u-o)*E}else if(s>d&&s>S){const E=2*Math.sqrt(1+s-d-S);this._w=(v-h)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+p)/E}else if(d>S){const E=2*Math.sqrt(1+d-s-S);this._w=(l-p)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(h+v)/E}else{const E=2*Math.sqrt(1+S-s-d);this._w=(u-o)/E,this._x=(l+p)/E,this._y=(h+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,p=t._z,v=t._w;return this._x=s*v+u*d+o*p-l*h,this._y=o*v+u*h+l*d-s*p,this._z=l*v+u*p+s*h-o*d,this._w=u*v-s*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+s*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=s,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const E=1-t;return this._w=E*u+t*this._w,this._x=E*s+t*this._x,this._y=E*o+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),v=Math.atan2(p,d),S=Math.sin((1-t)*v)/p,y=Math.sin(t*v)/p;return this._w=u*S+this._w*y,this._x=s*S+this._x*y,this._y=o*S+this._y*y,this._z=l*S+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,p=2*(u*o-d*s),v=2*(d*t-l*o),S=2*(l*s-u*t);return this.x=t+h*p+u*S-d*v,this.y=s+h*v+d*p-l*S,this.z=o+h*S+l*v-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(gt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-s*h,this.z=s*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(gt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wu=new Q,gm=new ia;class Qr{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,li):li.fromBufferAttribute(l,u),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),pl.copy(s.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),ml.subVectors(this.max,ko),As.subVectors(e.a,ko),Rs.subVectors(e.b,ko),Cs.subVectors(e.c,ko),hr.subVectors(Rs,As),pr.subVectors(Cs,Rs),kr.subVectors(As,Cs);let t=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-kr.z,kr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,kr.z,0,-kr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-kr.y,kr.x,0];return!Xu(t,As,Rs,Cs,ml)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,As,Rs,Cs,ml))?!1:(gl.crossVectors(hr,pr),t=[gl.x,gl.y,gl.z],Xu(t,As,Rs,Cs,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],li=new Q,pl=new Qr,As=new Q,Rs=new Q,Cs=new Q,hr=new Q,pr=new Q,kr=new Q,ko=new Q,ml=new Q,gl=new Q,Br=new Q;function Xu(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){Br.fromArray(r,l);const d=o.x*Math.abs(Br.x)+o.y*Math.abs(Br.y)+o.z*Math.abs(Br.z),h=e.dot(Br),p=t.dot(Br),v=s.dot(Br);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>d)return!1}return!0}const ax=new Qr,Bo=new Q,qu=new Q;class io{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):ax.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);const t=Bo.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Bo,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(qu)),this.expandByPoint(Bo.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new Q,$u=new Q,vl=new Q,mr=new Q,Yu=new Q,_l=new Q,Ku=new Q;class Ef{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){$u.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),mr.copy(this.origin).sub($u);const l=e.distanceTo(t)*.5,u=-this.direction.dot(vl),d=mr.dot(this.direction),h=-mr.dot(vl),p=mr.lengthSq(),v=Math.abs(1-u*u);let S,y,E,M;if(v>0)if(S=u*h-d,y=u*d-h,M=l*v,S>=0)if(y>=-M)if(y<=M){const T=1/v;S*=T,y*=T,E=S*(S+u*y+2*d)+y*(u*S+y+2*h)+p}else y=l,S=Math.max(0,-(u*y+d)),E=-S*S+y*(y+2*h)+p;else y=-l,S=Math.max(0,-(u*y+d)),E=-S*S+y*(y+2*h)+p;else y<=-M?(S=Math.max(0,-(-u*l+d)),y=S>0?-l:Math.min(Math.max(-l,-h),l),E=-S*S+y*(y+2*h)+p):y<=M?(S=0,y=Math.min(Math.max(-l,-h),l),E=y*(y+2*h)+p):(S=Math.max(0,-(u*l+d)),y=S>0?l:Math.min(Math.max(-l,-h),l),E=-S*S+y*(y+2*h)+p);else y=u>0?-l:l,S=Math.max(0,-(u*y+d)),E=-S*S+y*(y+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy($u).addScaledVector(vl,y),E}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const s=Fi.dot(this.direction),o=Fi.dot(Fi)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=s-u,h=s+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,d,h;const p=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,y=this.origin;return p>=0?(s=(e.min.x-y.x)*p,o=(e.max.x-y.x)*p):(s=(e.max.x-y.x)*p,o=(e.min.x-y.x)*p),v>=0?(l=(e.min.y-y.y)*v,u=(e.max.y-y.y)*v):(l=(e.max.y-y.y)*v,u=(e.min.y-y.y)*v),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),S>=0?(d=(e.min.z-y.z)*S,h=(e.max.z-y.z)*S):(d=(e.max.z-y.z)*S,h=(e.min.z-y.z)*S),s>h||d>o)||((d>s||s!==s)&&(s=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,s,o,l){Yu.subVectors(t,e),_l.subVectors(s,e),Ku.crossVectors(Yu,_l);let u=this.direction.dot(Ku),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;mr.subVectors(this.origin,e);const h=d*this.direction.dot(_l.crossVectors(mr,_l));if(h<0)return null;const p=d*this.direction.dot(Yu.cross(mr));if(p<0||h+p>u)return null;const v=-d*mr.dot(Ku);return v<0?null:this.at(v/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,s,o,l,u,d,h,p,v,S,y,E,M,T,_){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,p,v,S,y,E,M,T,_)}set(e,t,s,o,l,u,d,h,p,v,S,y,E,M,T,_){const m=this.elements;return m[0]=e,m[4]=t,m[8]=s,m[12]=o,m[1]=l,m[5]=u,m[9]=d,m[13]=h,m[2]=p,m[6]=v,m[10]=S,m[14]=y,m[3]=E,m[7]=M,m[11]=T,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/bs.setFromMatrixColumn(e,0).length(),l=1/bs.setFromMatrixColumn(e,1).length(),u=1/bs.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),h=Math.cos(o),p=Math.sin(o),v=Math.cos(l),S=Math.sin(l);if(e.order==="XYZ"){const y=u*v,E=u*S,M=d*v,T=d*S;t[0]=h*v,t[4]=-h*S,t[8]=p,t[1]=E+M*p,t[5]=y-T*p,t[9]=-d*h,t[2]=T-y*p,t[6]=M+E*p,t[10]=u*h}else if(e.order==="YXZ"){const y=h*v,E=h*S,M=p*v,T=p*S;t[0]=y+T*d,t[4]=M*d-E,t[8]=u*p,t[1]=u*S,t[5]=u*v,t[9]=-d,t[2]=E*d-M,t[6]=T+y*d,t[10]=u*h}else if(e.order==="ZXY"){const y=h*v,E=h*S,M=p*v,T=p*S;t[0]=y-T*d,t[4]=-u*S,t[8]=M+E*d,t[1]=E+M*d,t[5]=u*v,t[9]=T-y*d,t[2]=-u*p,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const y=u*v,E=u*S,M=d*v,T=d*S;t[0]=h*v,t[4]=M*p-E,t[8]=y*p+T,t[1]=h*S,t[5]=T*p+y,t[9]=E*p-M,t[2]=-p,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const y=u*h,E=u*p,M=d*h,T=d*p;t[0]=h*v,t[4]=T-y*S,t[8]=M*S+E,t[1]=S,t[5]=u*v,t[9]=-d*v,t[2]=-p*v,t[6]=E*S+M,t[10]=y-T*S}else if(e.order==="XZY"){const y=u*h,E=u*p,M=d*h,T=d*p;t[0]=h*v,t[4]=-S,t[8]=p*v,t[1]=y*S+T,t[5]=u*v,t[9]=E*S-M,t[2]=M*S-E,t[6]=d*v,t[10]=T*S+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lx,e,cx)}lookAt(e,t,s){const o=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),gr.crossVectors(s,Hn),gr.lengthSq()===0&&(Math.abs(s.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),gr.crossVectors(s,Hn)),gr.normalize(),xl.crossVectors(Hn,gr),o[0]=gr.x,o[4]=xl.x,o[8]=Hn.x,o[1]=gr.y,o[5]=xl.y,o[9]=Hn.y,o[2]=gr.z,o[6]=xl.z,o[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[4],h=s[8],p=s[12],v=s[1],S=s[5],y=s[9],E=s[13],M=s[2],T=s[6],_=s[10],m=s[14],L=s[3],N=s[7],R=s[11],z=s[15],I=o[0],B=o[4],O=o[8],b=o[12],A=o[1],F=o[5],ee=o[9],Y=o[13],j=o[2],he=o[6],ae=o[10],me=o[14],H=o[3],Z=o[7],re=o[11],U=o[15];return l[0]=u*I+d*A+h*j+p*H,l[4]=u*B+d*F+h*he+p*Z,l[8]=u*O+d*ee+h*ae+p*re,l[12]=u*b+d*Y+h*me+p*U,l[1]=v*I+S*A+y*j+E*H,l[5]=v*B+S*F+y*he+E*Z,l[9]=v*O+S*ee+y*ae+E*re,l[13]=v*b+S*Y+y*me+E*U,l[2]=M*I+T*A+_*j+m*H,l[6]=M*B+T*F+_*he+m*Z,l[10]=M*O+T*ee+_*ae+m*re,l[14]=M*b+T*Y+_*me+m*U,l[3]=L*I+N*A+R*j+z*H,l[7]=L*B+N*F+R*he+z*Z,l[11]=L*O+N*ee+R*ae+z*re,l[15]=L*b+N*Y+R*me+z*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],p=e[13],v=e[2],S=e[6],y=e[10],E=e[14],M=e[3],T=e[7],_=e[11],m=e[15];return M*(+l*h*S-o*p*S-l*d*y+s*p*y+o*d*E-s*h*E)+T*(+t*h*E-t*p*y+l*u*y-o*u*E+o*p*v-l*h*v)+_*(+t*p*S-t*d*E-l*u*S+s*u*E+l*d*v-s*p*v)+m*(-o*d*v-t*h*S+t*d*y+o*u*S-s*u*y+s*h*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8],S=e[9],y=e[10],E=e[11],M=e[12],T=e[13],_=e[14],m=e[15],L=S*_*p-T*y*p+T*h*E-d*_*E-S*h*m+d*y*m,N=M*y*p-v*_*p-M*h*E+u*_*E+v*h*m-u*y*m,R=v*T*p-M*S*p+M*d*E-u*T*E-v*d*m+u*S*m,z=M*S*h-v*T*h-M*d*y+u*T*y+v*d*_-u*S*_,I=t*L+s*N+o*R+l*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return e[0]=L*B,e[1]=(T*y*l-S*_*l-T*o*E+s*_*E+S*o*m-s*y*m)*B,e[2]=(d*_*l-T*h*l+T*o*p-s*_*p-d*o*m+s*h*m)*B,e[3]=(S*h*l-d*y*l-S*o*p+s*y*p+d*o*E-s*h*E)*B,e[4]=N*B,e[5]=(v*_*l-M*y*l+M*o*E-t*_*E-v*o*m+t*y*m)*B,e[6]=(M*h*l-u*_*l-M*o*p+t*_*p+u*o*m-t*h*m)*B,e[7]=(u*y*l-v*h*l+v*o*p-t*y*p-u*o*E+t*h*E)*B,e[8]=R*B,e[9]=(M*S*l-v*T*l-M*s*E+t*T*E+v*s*m-t*S*m)*B,e[10]=(u*T*l-M*d*l+M*s*p-t*T*p-u*s*m+t*d*m)*B,e[11]=(v*d*l-u*S*l-v*s*p+t*S*p+u*s*E-t*d*E)*B,e[12]=z*B,e[13]=(v*T*o-M*S*o+M*s*y-t*T*y-v*s*_+t*S*_)*B,e[14]=(M*d*o-u*T*o-M*s*h+t*T*h+u*s*_-t*d*_)*B,e[15]=(u*S*o-v*d*o+v*s*h-t*S*h-u*s*y+t*d*y)*B,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,d=e.y,h=e.z,p=l*u,v=l*d;return this.set(p*u+s,p*d-o*h,p*h+o*d,0,p*d+o*h,v*d+s,v*h-o*u,0,p*h-o*d,v*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,p=l+l,v=u+u,S=d+d,y=l*p,E=l*v,M=l*S,T=u*v,_=u*S,m=d*S,L=h*p,N=h*v,R=h*S,z=s.x,I=s.y,B=s.z;return o[0]=(1-(T+m))*z,o[1]=(E+R)*z,o[2]=(M-N)*z,o[3]=0,o[4]=(E-R)*I,o[5]=(1-(y+m))*I,o[6]=(_+L)*I,o[7]=0,o[8]=(M+N)*B,o[9]=(_-L)*B,o[10]=(1-(y+T))*B,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=bs.set(o[0],o[1],o[2]).length();const u=bs.set(o[4],o[5],o[6]).length(),d=bs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],ci.copy(this);const p=1/l,v=1/u,S=1/d;return ci.elements[0]*=p,ci.elements[1]*=p,ci.elements[2]*=p,ci.elements[4]*=v,ci.elements[5]*=v,ci.elements[6]*=v,ci.elements[8]*=S,ci.elements[9]*=S,ci.elements[10]*=S,t.setFromRotationMatrix(ci),s.x=l,s.y=u,s.z=d,this}makePerspective(e,t,s,o,l,u,d=Hi){const h=this.elements,p=2*l/(t-e),v=2*l/(s-o),S=(t+e)/(t-e),y=(s+o)/(s-o);let E,M;if(d===Hi)E=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(d===Kl)E=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=p,h[4]=0,h[8]=S,h[12]=0,h[1]=0,h[5]=v,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,u,d=Hi){const h=this.elements,p=1/(t-e),v=1/(s-o),S=1/(u-l),y=(t+e)*p,E=(s+o)*v;let M,T;if(d===Hi)M=(u+l)*S,T=-2*S;else if(d===Kl)M=l*S,T=-1*S;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*v,h[9]=0,h[13]=-E,h[2]=0,h[6]=0,h[10]=T,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const bs=new Q,ci=new Nt,lx=new Q(0,0,0),cx=new Q(1,1,1),gr=new Q,xl=new Q,Hn=new Q,vm=new Nt,_m=new ia;class Mi{constructor(e=0,t=0,s=0,o=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],p=o[5],v=o[9],S=o[2],y=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-S,l),this._z=0);break;case"ZXY":this._x=Math.asin(gt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-S,E),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-gt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-S,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _m.setFromEuler(this),this.setFromQuaternion(_m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Mf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ux=0;const xm=new Q,Ps=new ia,Oi=new Nt,yl=new Q,zo=new Q,dx=new Q,fx=new ia,ym=new Q(1,0,0),Sm=new Q(0,1,0),Em=new Q(0,0,1),Mm={type:"added"},hx={type:"removed"},Ns={type:"childadded",child:null},Zu={type:"childremoved",child:null};class Kt extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new Q,t=new Mi,s=new ia,o=new Q(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ut}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(ym,e)}rotateY(e){return this.rotateOnAxis(Sm,e)}rotateZ(e){return this.rotateOnAxis(Em,e)}translateOnAxis(e,t){return xm.copy(e).applyQuaternion(this.quaternion),this.position.add(xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ym,e)}translateY(e){return this.translateOnAxis(Sm,e)}translateZ(e){return this.translateOnAxis(Em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?yl.copy(e):yl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(zo,yl,this.up):Oi.lookAt(yl,zo,this.up),this.quaternion.setFromRotationMatrix(Oi),o&&(Oi.extractRotation(o.matrixWorld),Ps.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mm),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hx),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mm),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const S=h[p];l(e.shapes,S)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),p=u(e.textures),v=u(e.images),S=u(e.shapes),y=u(e.skeletons),E=u(e.animations),M=u(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),S.length>0&&(s.shapes=S),y.length>0&&(s.skeletons=y),E.length>0&&(s.animations=E),M.length>0&&(s.nodes=M)}return s.object=o,s;function u(d){const h=[];for(const p in d){const v=d[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}Kt.DEFAULT_UP=new Q(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new Q,ki=new Q,Qu=new Q,Bi=new Q,Ls=new Q,Is=new Q,Tm=new Q,Ju=new Q,ed=new Q,td=new Q,nd=new Xt,id=new Xt,rd=new Xt;class jn{constructor(e=new Q,t=new Q,s=new Q){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),ui.subVectors(e,t),o.cross(ui);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){ui.subVectors(o,t),ki.subVectors(s,t),Qu.subVectors(e,t);const u=ui.dot(ui),d=ui.dot(ki),h=ui.dot(Qu),p=ki.dot(ki),v=ki.dot(Qu),S=u*p-d*d;if(S===0)return l.set(0,0,0),null;const y=1/S,E=(p*h-d*v)*y,M=(u*v-d*h)*y;return l.set(1-E-M,M,E)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,s,o,l,u,d,h){return this.getBarycoord(e,t,s,o,Bi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Bi.x),h.addScaledVector(u,Bi.y),h.addScaledVector(d,Bi.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return nd.setScalar(0),id.setScalar(0),rd.setScalar(0),nd.fromBufferAttribute(e,t),id.fromBufferAttribute(e,s),rd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(nd,l.x),u.addScaledVector(id,l.y),u.addScaledVector(rd,l.z),u}static isFrontFacing(e,t,s,o){return ui.subVectors(s,t),ki.subVectors(e,t),ui.cross(ki).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ui.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return jn.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,d;Ls.subVectors(o,s),Is.subVectors(l,s),Ju.subVectors(e,s);const h=Ls.dot(Ju),p=Is.dot(Ju);if(h<=0&&p<=0)return t.copy(s);ed.subVectors(e,o);const v=Ls.dot(ed),S=Is.dot(ed);if(v>=0&&S<=v)return t.copy(o);const y=h*S-v*p;if(y<=0&&h>=0&&v<=0)return u=h/(h-v),t.copy(s).addScaledVector(Ls,u);td.subVectors(e,l);const E=Ls.dot(td),M=Is.dot(td);if(M>=0&&E<=M)return t.copy(l);const T=E*p-h*M;if(T<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(s).addScaledVector(Is,d);const _=v*M-E*S;if(_<=0&&S-v>=0&&E-M>=0)return Tm.subVectors(l,o),d=(S-v)/(S-v+(E-M)),t.copy(o).addScaledVector(Tm,d);const m=1/(_+T+y);return u=T*m,d=y*m,t.copy(s).addScaledVector(Ls,u).addScaledVector(Is,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function sd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class yt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=s,At.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=At.workingColorSpace){if(e=Sf(e,1),t=gt(t,0,1),s=gt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=sd(u,l,e+1/3),this.g=sd(u,l,e),this.b=sd(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=Gn){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){const s=zg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return At.fromWorkingColorSpace(yn.copy(this),e),Math.round(gt(yn.r*255,0,255))*65536+Math.round(gt(yn.g*255,0,255))*256+Math.round(gt(yn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(yn.copy(this),t);const s=yn.r,o=yn.g,l=yn.b,u=Math.max(s,o,l),d=Math.min(s,o,l);let h,p;const v=(d+u)/2;if(d===u)h=0,p=0;else{const S=u-d;switch(p=v<=.5?S/(u+d):S/(2-u-d),u){case s:h=(o-l)/S+(o<l?6:0);break;case o:h=(l-s)/S+2;break;case l:h=(s-o)/S+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Gn){At.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,s=yn.g,o=yn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Sl);const s=Zo(vr.h,Sl.h,t),o=Zo(vr.s,Sl.s,t),l=Zo(vr.l,Sl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new yt;yt.NAMES=zg;let px=0;class Jr extends no{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Ws,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Md,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(s.blending=this.blending),this.side!==Er&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ed&&(s.blendSrc=this.blendSrc),this.blendDst!==Md&&(s.blendDst=this.blendDst),this.blendEquation!==Xr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==um&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qo extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Tg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new Q,El=new lt;class ti{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=lf,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=di(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Pt(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lf&&(e.usage=this.usage),e}}class Hg extends ti{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Vg extends ti{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class zt extends ti{constructor(e,t,s){super(new Float32Array(e),t,s)}}let mx=0;const Jn=new Nt,od=new Kt,Ds=new Q,Vn=new Qr,Ho=new Qr,ln=new Q;class En extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Og(e)?Vg:Hg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new ut().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,s){return Jn.makeTranslation(e,t,s),this.applyMatrix4(Jn),this}scale(e,t,s){return Jn.makeScale(e,t,s),this.applyMatrix4(Jn),this}lookAt(e){return od.lookAt(e),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new zt(s,3))}else{const s=Math.min(e.length,t.count);for(let o=0;o<s;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Vn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Ho.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(Vn.min,Ho.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,Ho.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(Ho.min),Vn.expandByPoint(Ho.max))}Vn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)ln.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(ln));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)ln.fromBufferAttribute(d,p),h&&(Ds.fromBufferAttribute(e,p),ln.add(Ds)),o=Math.max(o,s.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let O=0;O<s.count;O++)d[O]=new Q,h[O]=new Q;const p=new Q,v=new Q,S=new Q,y=new lt,E=new lt,M=new lt,T=new Q,_=new Q;function m(O,b,A){p.fromBufferAttribute(s,O),v.fromBufferAttribute(s,b),S.fromBufferAttribute(s,A),y.fromBufferAttribute(l,O),E.fromBufferAttribute(l,b),M.fromBufferAttribute(l,A),v.sub(p),S.sub(p),E.sub(y),M.sub(y);const F=1/(E.x*M.y-M.x*E.y);isFinite(F)&&(T.copy(v).multiplyScalar(M.y).addScaledVector(S,-E.y).multiplyScalar(F),_.copy(S).multiplyScalar(E.x).addScaledVector(v,-M.x).multiplyScalar(F),d[O].add(T),d[b].add(T),d[A].add(T),h[O].add(_),h[b].add(_),h[A].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let O=0,b=L.length;O<b;++O){const A=L[O],F=A.start,ee=A.count;for(let Y=F,j=F+ee;Y<j;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const N=new Q,R=new Q,z=new Q,I=new Q;function B(O){z.fromBufferAttribute(o,O),I.copy(z);const b=d[O];N.copy(b),N.sub(z.multiplyScalar(z.dot(b))).normalize(),R.crossVectors(I,b);const F=R.dot(h[O])<0?-1:1;u.setXYZW(O,N.x,N.y,N.z,F)}for(let O=0,b=L.length;O<b;++O){const A=L[O],F=A.start,ee=A.count;for(let Y=F,j=F+ee;Y<j;Y+=3)B(e.getX(Y+0)),B(e.getX(Y+1)),B(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let y=0,E=s.count;y<E;y++)s.setXYZ(y,0,0,0);const o=new Q,l=new Q,u=new Q,d=new Q,h=new Q,p=new Q,v=new Q,S=new Q;if(e)for(let y=0,E=e.count;y<E;y+=3){const M=e.getX(y+0),T=e.getX(y+1),_=e.getX(y+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,_),v.subVectors(u,l),S.subVectors(o,l),v.cross(S),d.fromBufferAttribute(s,M),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,_),d.add(v),h.add(v),p.add(v),s.setXYZ(M,d.x,d.y,d.z),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(_,p.x,p.y,p.z)}else for(let y=0,E=t.count;y<E;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),v.subVectors(u,l),S.subVectors(o,l),v.cross(S),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(d,h){const p=d.array,v=d.itemSize,S=d.normalized,y=new p.constructor(h.length*v);let E=0,M=0;for(let T=0,_=h.length;T<_;T++){d.isInterleavedBufferAttribute?E=h[T]*d.data.stride+d.offset:E=h[T]*v;for(let m=0;m<v;m++)y[M++]=p[E++]}return new ti(y,v,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new En,s=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,s);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let v=0,S=p.length;v<S;v++){const y=p[v],E=e(y,s);h.push(E)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const p=s[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let S=0,y=p.length;S<y;S++){const E=p[S];v.push(E.toJSON(e.data))}v.length>0&&(o[h]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],S=l[p];for(let y=0,E=S.length;y<E;y++)v.push(S[y].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,v=u.length;p<v;p++){const S=u[p];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wm=new Nt,zr=new Ef,Ml=new io,Am=new Q,Tl=new Q,wl=new Q,Al=new Q,ad=new Q,Rl=new Q,Rm=new Q,Cl=new Q;class Wn extends Kt{constructor(e=new En,t=new Qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Rl.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const v=d[h],S=l[h];v!==0&&(ad.fromBufferAttribute(S,e),u?Rl.addScaledVector(ad,v):Rl.addScaledVector(ad.sub(t),v))}t.add(Rl)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ml.copy(s.boundingSphere),Ml.applyMatrix4(l),zr.copy(e.ray).recast(e.near),!(Ml.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Ml,Am)===null||zr.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(wm.copy(l).invert(),zr.copy(e.ray).applyMatrix4(wm),!(s.boundingBox!==null&&zr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,S=l.attributes.normal,y=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,T=y.length;M<T;M++){const _=y[M],m=u[_.materialIndex],L=Math.max(_.start,E.start),N=Math.min(d.count,Math.min(_.start+_.count,E.start+E.count));for(let R=L,z=N;R<z;R+=3){const I=d.getX(R),B=d.getX(R+1),O=d.getX(R+2);o=bl(this,m,e,s,p,v,S,I,B,O),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),T=Math.min(d.count,E.start+E.count);for(let _=M,m=T;_<m;_+=3){const L=d.getX(_),N=d.getX(_+1),R=d.getX(_+2);o=bl(this,u,e,s,p,v,S,L,N,R),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,T=y.length;M<T;M++){const _=y[M],m=u[_.materialIndex],L=Math.max(_.start,E.start),N=Math.min(h.count,Math.min(_.start+_.count,E.start+E.count));for(let R=L,z=N;R<z;R+=3){const I=R,B=R+1,O=R+2;o=bl(this,m,e,s,p,v,S,I,B,O),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let _=M,m=T;_<m;_+=3){const L=_,N=_+1,R=_+2;o=bl(this,u,e,s,p,v,S,L,N,R),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function gx(r,e,t,s,o,l,u,d){let h;if(e.side===Fn?h=s.intersectTriangle(u,l,o,!0,d):h=s.intersectTriangle(o,l,u,e.side===Er,d),h===null)return null;Cl.copy(d),Cl.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Cl);return p<t.near||p>t.far?null:{distance:p,point:Cl.clone(),object:r}}function bl(r,e,t,s,o,l,u,d,h,p){r.getVertexPosition(d,Tl),r.getVertexPosition(h,wl),r.getVertexPosition(p,Al);const v=gx(r,e,t,s,Tl,wl,Al,Rm);if(v){const S=new Q;jn.getBarycoord(Rm,Tl,wl,Al,S),o&&(v.uv=jn.getInterpolatedAttribute(o,d,h,p,S,new lt)),l&&(v.uv1=jn.getInterpolatedAttribute(l,d,h,p,S,new lt)),u&&(v.normal=jn.getInterpolatedAttribute(u,d,h,p,S,new Q),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:h,c:p,normal:new Q,materialIndex:0};jn.getNormal(Tl,wl,Al,y.normal),v.face=y,v.barycoord=S}return v}class ra extends En{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],v=[],S=[];let y=0,E=0;M("z","y","x",-1,-1,s,t,e,u,l,0),M("z","y","x",1,-1,s,t,-e,u,l,1),M("x","z","y",1,1,e,s,t,o,u,2),M("x","z","y",1,-1,e,s,-t,o,u,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(S,2));function M(T,_,m,L,N,R,z,I,B,O,b){const A=R/B,F=z/O,ee=R/2,Y=z/2,j=I/2,he=B+1,ae=O+1;let me=0,H=0;const Z=new Q;for(let re=0;re<ae;re++){const U=re*F-Y;for(let $=0;$<he;$++){const Ce=$*A-ee;Z[T]=Ce*L,Z[_]=U*N,Z[m]=j,p.push(Z.x,Z.y,Z.z),Z[T]=0,Z[_]=0,Z[m]=I>0?1:-1,v.push(Z.x,Z.y,Z.z),S.push($/B),S.push(1-re/O),me+=1}}for(let re=0;re<O;re++)for(let U=0;U<B;U++){const $=y+U+he*re,Ce=y+U+he*(re+1),W=y+(U+1)+he*(re+1),X=y+(U+1)+he*re;h.push($,Ce,X),h.push(Ce,W,X),H+=6}d.addGroup(E,H,b),E+=H,y+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function to(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Cn(r){const e={};for(let t=0;t<r.length;t++){const s=to(r[t]);for(const o in s)e[o]=s[o]}return e}function vx(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Gg(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const _x={clone:to,merge:Cn};var xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mr extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=vx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class jg extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new Q,Cm=new lt,bm=new lt;class ei extends jg{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,bm),t.subVectors(bm,Cm)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qs*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/p,o*=u.width/h,s*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Us=-90,Fs=1;class Sx extends Kt{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ei(Us,Fs,e,t);o.layers=this.layers,this.add(o);const l=new ei(Us,Fs,e,t);l.layers=this.layers,this.add(l);const u=new ei(Us,Fs,e,t);u.layers=this.layers,this.add(u);const d=new ei(Us,Fs,e,t);d.layers=this.layers,this.add(d);const h=new ei(Us,Fs,e,t);h.layers=this.layers,this.add(h);const p=new ei(Us,Fs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,d,h]=t;for(const p of t)this.remove(p);if(e===Hi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Kl)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,p,v]=this.children,S=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,u),e.setRenderTarget(s,2,o),e.render(t,d),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,p),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(t,v),e.setRenderTarget(S,y,E),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class Wg extends Sn{constructor(e,t,s,o,l,u,d,h,p,v){e=e!==void 0?e:[],t=t!==void 0?t:Ks,super(e,t,s,o,l,u,d,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ex extends Zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Wg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ra(5,5,5),l=new Mr({name:"CubemapFromEquirect",uniforms:to(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Fn,blending:yr});l.uniforms.tEquirect.value=t;const u=new Wn(o,l),d=t.minFilter;return t.minFilter===Yr&&(t.minFilter=Si),new Sx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}class Xg{constructor(e,t=1,s=1e3){this.isFog=!0,this.name="",this.color=new yt(e),this.near=t,this.far=s}clone(){return new Xg(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mx extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,s){e*=this.stride,s*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[s+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(t,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new Q;class Ql{constructor(e,t,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,s=this.data.count;t<s;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let s=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(s=di(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Pt(s,this.array)),this.data.array[e*this.data.stride+this.offset+t]=s,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this}setXYZ(e,t,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),s=Pt(s,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new ti(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ql(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qg extends Jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const Vo=new Q,ks=new Q,Bs=new Q,zs=new lt,Go=new lt,$g=new Nt,Pl=new Q,jo=new Q,Nl=new Q,Pm=new lt,ld=new lt,Nm=new lt;class wx extends Kt{constructor(e=new qg){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new En;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Tx(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Ql(s,3,0,!1)),Os.setAttribute("uv",new Ql(s,2,3,!1))}this.geometry=Os,this.material=e,this.center=new lt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),$g.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Bs.z);const s=this.material.rotation;let o,l;s!==0&&(l=Math.cos(s),o=Math.sin(s));const u=this.center;Ll(Pl.set(-.5,-.5,0),Bs,u,ks,o,l),Ll(jo.set(.5,-.5,0),Bs,u,ks,o,l),Ll(Nl.set(.5,.5,0),Bs,u,ks,o,l),Pm.set(0,0),ld.set(1,0),Nm.set(1,1);let d=e.ray.intersectTriangle(Pl,jo,Nl,!1,Vo);if(d===null&&(Ll(jo.set(-.5,.5,0),Bs,u,ks,o,l),ld.set(0,1),d=e.ray.intersectTriangle(Pl,Nl,jo,!1,Vo),d===null))return;const h=e.ray.origin.distanceTo(Vo);h<e.near||h>e.far||t.push({distance:h,point:Vo.clone(),uv:jn.getInterpolation(Vo,Pl,jo,Nl,Pm,ld,Nm,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ll(r,e,t,s,o,l){zs.subVectors(r,t).addScalar(.5).multiply(s),o!==void 0?(Go.x=l*zs.x-o*zs.y,Go.y=o*zs.x+l*zs.y):Go.copy(zs),r.copy(e),r.x+=Go.x,r.y+=Go.y,r.applyMatrix4($g)}class Ax extends Sn{constructor(e=null,t=1,s=1,o,l,u,d,h,p=Xn,v=Xn,S,y){super(null,u,d,h,p,v,o,l,S,y),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lm extends ti{constructor(e,t,s,o=1){super(e,t,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Nt,Im=new Nt,Il=[],Dm=new Qr,Rx=new Nt,Wo=new Wn,Xo=new io;class Cx extends Wn{constructor(e,t,s){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lm(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,Rx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,Hs),Dm.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Dm)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,Hs),Xo.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const s=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=s.length+1,u=e*l+1;for(let d=0;d<s.length;d++)s[d]=o[u+d]}raycast(e,t){const s=this.matrixWorld,o=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(s),e.ray.intersectsSphere(Xo)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,Hs),Im.multiplyMatrices(s,Hs),Wo.matrixWorld=Im,Wo.raycast(e,Il);for(let u=0,d=Il.length;u<d;u++){const h=Il[u];h.instanceId=l,h.object=this,t.push(h)}Il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const s=t.morphTargetInfluences,o=s.length+1;this.morphTexture===null&&(this.morphTexture=new Ax(new Float32Array(o*this.count),o,this.count,vf,Ei));const l=this.morphTexture.source.data.data;let u=0;for(let p=0;p<s.length;p++)u+=s[p];const d=this.geometry.morphTargetsRelative?1:1-u,h=o*e;l[h]=d,l.set(s,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const cd=new Q,bx=new Q,Px=new ut;class jr{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=cd.subVectors(s,t).cross(bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(cd),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||Px.getNormalMatrix(e),o=this.coplanarPoint(cd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new io,Dl=new Q;class Tf{constructor(e=new jr,t=new jr,s=new jr,o=new jr,l=new jr,u=new jr){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Hi){const s=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],p=o[4],v=o[5],S=o[6],y=o[7],E=o[8],M=o[9],T=o[10],_=o[11],m=o[12],L=o[13],N=o[14],R=o[15];if(s[0].setComponents(h-l,y-p,_-E,R-m).normalize(),s[1].setComponents(h+l,y+p,_+E,R+m).normalize(),s[2].setComponents(h+u,y+v,_+M,R+L).normalize(),s[3].setComponents(h-u,y-v,_-M,R-L).normalize(),s[4].setComponents(h-d,y-S,_-T,R-N).normalize(),t===Hi)s[5].setComponents(h+d,y+S,_+T,R+N).normalize();else if(t===Kl)s[5].setComponents(d,S,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jl extends Jr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ec=new Q,tc=new Q,Um=new Nt,qo=new Ef,Ul=new io,ud=new Q,Fm=new Q;class Nx extends Kt{constructor(e=new En,t=new Jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)ec.fromBufferAttribute(t,o-1),tc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new zt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ul.copy(s.boundingSphere),Ul.applyMatrix4(o),Ul.radius+=l,e.ray.intersectsSphere(Ul)===!1)return;Um.copy(o).invert(),qo.copy(e.ray).applyMatrix4(Um);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const E=Math.max(0,u.start),M=Math.min(v.count,u.start+u.count);for(let T=E,_=M-1;T<_;T+=p){const m=v.getX(T),L=v.getX(T+1),N=Fl(this,e,qo,h,m,L);N&&t.push(N)}if(this.isLineLoop){const T=v.getX(M-1),_=v.getX(E),m=Fl(this,e,qo,h,T,_);m&&t.push(m)}}else{const E=Math.max(0,u.start),M=Math.min(y.count,u.start+u.count);for(let T=E,_=M-1;T<_;T+=p){const m=Fl(this,e,qo,h,T,T+1);m&&t.push(m)}if(this.isLineLoop){const T=Fl(this,e,qo,h,M-1,E);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Fl(r,e,t,s,o,l){const u=r.geometry.attributes.position;if(ec.fromBufferAttribute(u,o),tc.fromBufferAttribute(u,l),t.distanceSqToSegment(ec,tc,ud,Fm)>s)return;ud.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(ud);if(!(h<e.near||h>e.far))return{distance:h,point:Fm.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Om=new Q,km=new Q;class Bm extends Nx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let o=0,l=t.count;o<l;o+=2)Om.fromBufferAttribute(t,o),km.fromBufferAttribute(t,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Om.distanceTo(km);e.setAttribute("lineDistance",new zt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yo extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Lx extends Sn{constructor(e,t,s,o,l,u,d,h,p){super(e,t,s,o,l,u,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yg extends Sn{constructor(e,t,s,o,l,u,d,h,p,v=Xs){if(v!==Xs&&v!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===Xs&&(s=Kr),s===void 0&&v===Js&&(s=Qs),super(null,o,l,u,d,h,v,s,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Xn,this.minFilter=h!==void 0?h:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ix{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)s=this.getPoint(u/e),l+=s.distanceTo(o),t.push(l),o=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths();let o=0;const l=s.length;let u;t?u=t:u=e*s[l-1];let d=0,h=l-1,p;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),p=s[o]-u,p<0)d=o+1;else if(p>0)h=o-1;else{h=o;break}if(o=h,s[o]===u)return o/(l-1);const v=s[o],y=s[o+1]-v,E=(u-v)/y;return(o+E)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),h=t||(u.isVector2?new lt:new Q);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){const s=new Q,o=[],l=[],u=[],d=new Q,h=new Nt;for(let E=0;E<=e;E++){const M=E/e;o[E]=this.getTangentAt(M,new Q)}l[0]=new Q,u[0]=new Q;let p=Number.MAX_VALUE;const v=Math.abs(o[0].x),S=Math.abs(o[0].y),y=Math.abs(o[0].z);v<=p&&(p=v,s.set(1,0,0)),S<=p&&(p=S,s.set(0,1,0)),y<=p&&s.set(0,0,1),d.crossVectors(o[0],s).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),u[E]=u[E-1].clone(),d.crossVectors(o[E-1],o[E]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(gt(o[E-1].dot(o[E]),-1,1));l[E].applyMatrix4(h.makeRotationAxis(d,M))}u[E].crossVectors(o[E],l[E])}if(t===!0){let E=Math.acos(gt(l[0].dot(l[e]),-1,1));E/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(E=-E);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(o[M],E*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Dx(r,e){const t=1-r;return t*t*e}function Ux(r,e){return 2*(1-r)*r*e}function Fx(r,e){return r*r*e}function dd(r,e,t,s){return Dx(r,e)+Ux(r,t)+Fx(r,s)}class hT extends Ix{constructor(e=new Q,t=new Q,s=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new Q){const s=t,o=this.v0,l=this.v1,u=this.v2;return s.set(dd(e,o.x,l.x,u.x),dd(e,o.y,l.y,u.y),dd(e,o.z,l.z,u.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends En{constructor(e=1,t=1,s=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const p=this;o=Math.floor(o),l=Math.floor(l);const v=[],S=[],y=[],E=[];let M=0;const T=[],_=s/2;let m=0;L(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(E,2));function L(){const R=new Q,z=new Q;let I=0;const B=(t-e)/s;for(let O=0;O<=l;O++){const b=[],A=O/l,F=A*(t-e)+e;for(let ee=0;ee<=o;ee++){const Y=ee/o,j=Y*h+d,he=Math.sin(j),ae=Math.cos(j);z.x=F*he,z.y=-A*s+_,z.z=F*ae,S.push(z.x,z.y,z.z),R.set(he,B,ae).normalize(),y.push(R.x,R.y,R.z),E.push(Y,1-A),b.push(M++)}T.push(b)}for(let O=0;O<o;O++)for(let b=0;b<l;b++){const A=T[b][O],F=T[b+1][O],ee=T[b+1][O+1],Y=T[b][O+1];(e>0||b!==0)&&(v.push(A,F,Y),I+=3),(t>0||b!==l-1)&&(v.push(F,ee,Y),I+=3)}p.addGroup(m,I,0),m+=I}function N(R){const z=M,I=new lt,B=new Q;let O=0;const b=R===!0?e:t,A=R===!0?1:-1;for(let ee=1;ee<=o;ee++)S.push(0,_*A,0),y.push(0,A,0),E.push(.5,.5),M++;const F=M;for(let ee=0;ee<=o;ee++){const j=ee/o*h+d,he=Math.cos(j),ae=Math.sin(j);B.x=b*ae,B.y=_*A,B.z=b*he,S.push(B.x,B.y,B.z),y.push(0,A,0),I.x=he*.5+.5,I.y=ae*.5*A+.5,E.push(I.x,I.y),M++}for(let ee=0;ee<o;ee++){const Y=z+ee,j=F+ee;R===!0?v.push(j,j+1,Y):v.push(j+1,j,Y),O+=3}p.addGroup(m,O,R===!0?1:2),m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kg extends wf{constructor(e=1,t=1,s=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,s,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Kg(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ic extends En{constructor(e=[],t=[],s=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:o};const l=[],u=[];d(o),p(s),v(),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(l.slice(),3)),this.setAttribute("uv",new zt(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const N=new Q,R=new Q,z=new Q;for(let I=0;I<t.length;I+=3)E(t[I+0],N),E(t[I+1],R),E(t[I+2],z),h(N,R,z,L)}function h(L,N,R,z){const I=z+1,B=[];for(let O=0;O<=I;O++){B[O]=[];const b=L.clone().lerp(R,O/I),A=N.clone().lerp(R,O/I),F=I-O;for(let ee=0;ee<=F;ee++)ee===0&&O===I?B[O][ee]=b:B[O][ee]=b.clone().lerp(A,ee/F)}for(let O=0;O<I;O++)for(let b=0;b<2*(I-O)-1;b++){const A=Math.floor(b/2);b%2===0?(y(B[O][A+1]),y(B[O+1][A]),y(B[O][A])):(y(B[O][A+1]),y(B[O+1][A+1]),y(B[O+1][A]))}}function p(L){const N=new Q;for(let R=0;R<l.length;R+=3)N.x=l[R+0],N.y=l[R+1],N.z=l[R+2],N.normalize().multiplyScalar(L),l[R+0]=N.x,l[R+1]=N.y,l[R+2]=N.z}function v(){const L=new Q;for(let N=0;N<l.length;N+=3){L.x=l[N+0],L.y=l[N+1],L.z=l[N+2];const R=_(L)/2/Math.PI+.5,z=m(L)/Math.PI+.5;u.push(R,1-z)}M(),S()}function S(){for(let L=0;L<u.length;L+=6){const N=u[L+0],R=u[L+2],z=u[L+4],I=Math.max(N,R,z),B=Math.min(N,R,z);I>.9&&B<.1&&(N<.2&&(u[L+0]+=1),R<.2&&(u[L+2]+=1),z<.2&&(u[L+4]+=1))}}function y(L){l.push(L.x,L.y,L.z)}function E(L,N){const R=L*3;N.x=e[R+0],N.y=e[R+1],N.z=e[R+2]}function M(){const L=new Q,N=new Q,R=new Q,z=new Q,I=new lt,B=new lt,O=new lt;for(let b=0,A=0;b<l.length;b+=9,A+=6){L.set(l[b+0],l[b+1],l[b+2]),N.set(l[b+3],l[b+4],l[b+5]),R.set(l[b+6],l[b+7],l[b+8]),I.set(u[A+0],u[A+1]),B.set(u[A+2],u[A+3]),O.set(u[A+4],u[A+5]),z.copy(L).add(N).add(R).divideScalar(3);const F=_(z);T(I,A+0,L,F),T(B,A+2,N,F),T(O,A+4,R,F)}}function T(L,N,R,z){z<0&&L.x===1&&(u[N]=L.x-1),R.x===0&&R.z===0&&(u[N]=z/2/Math.PI+.5)}function _(L){return Math.atan2(L.z,-L.x)}function m(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.vertices,e.indices,e.radius,e.details)}}const Ol=new Q,kl=new Q,fd=new Q,Bl=new jn;class pT extends En{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const o=Math.pow(10,4),l=Math.cos(qs*t),u=e.getIndex(),d=e.getAttribute("position"),h=u?u.count:d.count,p=[0,0,0],v=["a","b","c"],S=new Array(3),y={},E=[];for(let M=0;M<h;M+=3){u?(p[0]=u.getX(M),p[1]=u.getX(M+1),p[2]=u.getX(M+2)):(p[0]=M,p[1]=M+1,p[2]=M+2);const{a:T,b:_,c:m}=Bl;if(T.fromBufferAttribute(d,p[0]),_.fromBufferAttribute(d,p[1]),m.fromBufferAttribute(d,p[2]),Bl.getNormal(fd),S[0]=`${Math.round(T.x*o)},${Math.round(T.y*o)},${Math.round(T.z*o)}`,S[1]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,S[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(S[0]===S[1]||S[1]===S[2]||S[2]===S[0]))for(let L=0;L<3;L++){const N=(L+1)%3,R=S[L],z=S[N],I=Bl[v[L]],B=Bl[v[N]],O=`${R}_${z}`,b=`${z}_${R}`;b in y&&y[b]?(fd.dot(y[b].normal)<=l&&(E.push(I.x,I.y,I.z),E.push(B.x,B.y,B.z)),y[b]=null):O in y||(y[O]={index0:p[L],index1:p[N],normal:fd.clone()})}}for(const M in y)if(y[M]){const{index0:T,index1:_}=y[M];Ol.fromBufferAttribute(d,T),kl.fromBufferAttribute(d,_),E.push(Ol.x,Ol.y,Ol.z),E.push(kl.x,kl.y,kl.z)}this.setAttribute("position",new zt(E,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Zg extends ic{constructor(e=1,t=0){const s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zg(e.radius,e.detail)}}class Af extends ic{constructor(e=1,t=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Af(e.radius,e.detail)}}class rc extends En{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(s),h=Math.floor(o),p=d+1,v=h+1,S=e/d,y=t/h,E=[],M=[],T=[],_=[];for(let m=0;m<v;m++){const L=m*y-u;for(let N=0;N<p;N++){const R=N*S-l;M.push(R,-L,0),T.push(0,0,1),_.push(N/d),_.push(1-m/h)}}for(let m=0;m<h;m++)for(let L=0;L<d;L++){const N=L+p*m,R=L+p*(m+1),z=L+1+p*(m+1),I=L+1+p*m;E.push(N,R,I),E.push(R,z,I)}this.setIndex(E),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(T,3)),this.setAttribute("uv",new zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rf extends En{constructor(e=.5,t=1,s=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:o,thetaStart:l,thetaLength:u},s=Math.max(3,s),o=Math.max(1,o);const d=[],h=[],p=[],v=[];let S=e;const y=(t-e)/o,E=new Q,M=new lt;for(let T=0;T<=o;T++){for(let _=0;_<=s;_++){const m=l+_/s*u;E.x=S*Math.cos(m),E.y=S*Math.sin(m),h.push(E.x,E.y,E.z),p.push(0,0,1),M.x=(E.x/t+1)/2,M.y=(E.y/t+1)/2,v.push(M.x,M.y)}S+=y}for(let T=0;T<o;T++){const _=T*(s+1);for(let m=0;m<s;m++){const L=m+_,N=L,R=L+s+1,z=L+s+2,I=L+1;d.push(N,R,I),d.push(R,z,I)}}this.setIndex(d),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cf extends En{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const h=Math.min(u+d,Math.PI);let p=0;const v=[],S=new Q,y=new Q,E=[],M=[],T=[],_=[];for(let m=0;m<=s;m++){const L=[],N=m/s;let R=0;m===0&&u===0?R=.5/t:m===s&&h===Math.PI&&(R=-.5/t);for(let z=0;z<=t;z++){const I=z/t;S.x=-e*Math.cos(o+I*l)*Math.sin(u+N*d),S.y=e*Math.cos(u+N*d),S.z=e*Math.sin(o+I*l)*Math.sin(u+N*d),M.push(S.x,S.y,S.z),y.copy(S).normalize(),T.push(y.x,y.y,y.z),_.push(I+R,1-N),L.push(p++)}v.push(L)}for(let m=0;m<s;m++)for(let L=0;L<t;L++){const N=v[m][L+1],R=v[m][L],z=v[m+1][L],I=v[m+1][L+1];(m!==0||u>0)&&E.push(N,R,I),(m!==s-1||h<Math.PI)&&E.push(R,z,I)}this.setIndex(E),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(T,3)),this.setAttribute("uv",new zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mT extends Jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ug,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ox extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kx extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gT extends Jl{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Qg extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class vT extends Qg{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hd=new Nt,zm=new Q,Hm=new Q;class Bx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tf,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),hd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Jg extends jg{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zx extends Bx{constructor(){super(new Jg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _T extends Qg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new zx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hx extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Vm=new Nt;class xT{constructor(e,t,s=0,o=1/0){this.ray=new Ef(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new Mf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(e,t=!0,s=[]){return cf(e,this,s,t),s.sort(Gm),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)cf(e[o],this,s,t);return s.sort(Gm),s}}function Gm(r,e){return r.distance-e.distance}function cf(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let u=0,d=l.length;u<d;u++)cf(l[u],e,t,!0)}}function jm(r,e,t,s){const o=Vx(s);switch(t){case bg:return r*e;case Ng:return r*e;case Lg:return r*e*2;case vf:return r*e/o.components*o.byteLength;case _f:return r*e/o.components*o.byteLength;case Ig:return r*e*2/o.components*o.byteLength;case xf:return r*e*2/o.components*o.byteLength;case Pg:return r*e*3/o.components*o.byteLength;case fi:return r*e*4/o.components*o.byteLength;case yf:return r*e*4/o.components*o.byteLength;case Gl:case jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fd:case kd:return Math.max(r,16)*Math.max(e,8)/4;case Ud:case Od:return Math.max(r,8)*Math.max(e,8)/2;case Bd:case zd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case jd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $d:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ef:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case tf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ql:case nf:case rf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Dg:case sf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case of:case af:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vx(r){switch(r){case ji:case Ag:return{byteLength:1,components:1};case Jo:case Rg:case na:return{byteLength:2,components:1};case mf:case gf:return{byteLength:2,components:4};case Kr:case pf:case Ei:return{byteLength:4,components:1};case Cg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ev(){let r=null,e=!1,t=null,s=null;function o(l,u){t(l,u),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function Gx(r){const e=new WeakMap;function t(d,h){const p=d.array,v=d.usage,S=p.byteLength,y=r.createBuffer();r.bindBuffer(h,y),r.bufferData(h,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=r.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=r.SHORT;else if(p instanceof Uint32Array)E=r.UNSIGNED_INT;else if(p instanceof Int32Array)E=r.INT;else if(p instanceof Int8Array)E=r.BYTE;else if(p instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:S}}function s(d,h,p){const v=h.array,S=h.updateRanges;if(r.bindBuffer(p,d),S.length===0)r.bufferSubData(p,0,v);else{S.sort((E,M)=>E.start-M.start);let y=0;for(let E=1;E<S.length;E++){const M=S[y],T=S[E];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++y,S[y]=T)}S.length=y+1;for(let E=0,M=S.length;E<M;E++){const T=S[E];r.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(r.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,h),p.version=d.version}}return{get:o,remove:l,update:u}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ny=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,py=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,my=`vec3 transformedNormal = objectNormal;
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
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ey=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uy=`uniform bool receiveShadow;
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
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,Vy=`struct PhysicalMaterial {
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
}`,Gy=`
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,eS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sS=`#ifdef USE_MORPHTARGETS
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
#endif`,oS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fS=`#ifdef USE_NORMALMAP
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
#endif`,hS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ES=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CS=`float getShadowMask() {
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
}`,bS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PS=`#ifdef USE_SKINNING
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
#endif`,NS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,IS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,US=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const GS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jS=`uniform sampler2D t2D;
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
}`,WS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`#include <common>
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
}`,KS=`#if DEPTH_PACKING == 3200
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
}`,ZS=`#define DISTANCE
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
}`,QS=`#define DISTANCE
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tE=`uniform float scale;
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
}`,nE=`uniform vec3 diffuse;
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
}`,iE=`#include <common>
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
}`,rE=`uniform vec3 diffuse;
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
}`,sE=`#define LAMBERT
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
}`,oE=`#define LAMBERT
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
}`,aE=`#define MATCAP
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
}`,lE=`#define MATCAP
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
}`,cE=`#define NORMAL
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
}`,uE=`#define NORMAL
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
}`,dE=`#define PHONG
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
}`,fE=`#define PHONG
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
}`,hE=`#define STANDARD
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
}`,pE=`#define STANDARD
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
}`,mE=`#define TOON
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
}`,gE=`#define TOON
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
}`,vE=`uniform float size;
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
}`,_E=`uniform vec3 diffuse;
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
}`,xE=`#include <common>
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
}`,yE=`uniform vec3 color;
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
}`,SE=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:jx,alphahash_pars_fragment:Wx,alphamap_fragment:Xx,alphamap_pars_fragment:qx,alphatest_fragment:$x,alphatest_pars_fragment:Yx,aomap_fragment:Kx,aomap_pars_fragment:Zx,batching_pars_vertex:Qx,batching_vertex:Jx,begin_vertex:ey,beginnormal_vertex:ty,bsdfs:ny,iridescence_fragment:iy,bumpmap_pars_fragment:ry,clipping_planes_fragment:sy,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ay,clipping_planes_vertex:ly,color_fragment:cy,color_pars_fragment:uy,color_pars_vertex:dy,color_vertex:fy,common:hy,cube_uv_reflection_fragment:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:vy,emissivemap_fragment:_y,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:Sy,envmap_fragment:Ey,envmap_common_pars_fragment:My,envmap_pars_fragment:Ty,envmap_pars_vertex:wy,envmap_physical_pars_fragment:Fy,envmap_vertex:Ay,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:by,fog_pars_fragment:Py,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Ly,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Dy,lights_pars_begin:Uy,lights_toon_fragment:Oy,lights_toon_pars_fragment:ky,lights_phong_fragment:By,lights_phong_pars_fragment:zy,lights_physical_fragment:Hy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Gy,lights_fragment_maps:jy,lights_fragment_end:Wy,logdepthbuf_fragment:Xy,logdepthbuf_pars_fragment:qy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Yy,map_fragment:Ky,map_pars_fragment:Zy,map_particle_fragment:Qy,map_particle_pars_fragment:Jy,metalnessmap_fragment:eS,metalnessmap_pars_fragment:tS,morphinstance_vertex:nS,morphcolor_vertex:iS,morphnormal_vertex:rS,morphtarget_pars_vertex:sS,morphtarget_vertex:oS,normal_fragment_begin:aS,normal_fragment_maps:lS,normal_pars_fragment:cS,normal_pars_vertex:uS,normal_vertex:dS,normalmap_pars_fragment:fS,clearcoat_normal_fragment_begin:hS,clearcoat_normal_fragment_maps:pS,clearcoat_pars_fragment:mS,iridescence_pars_fragment:gS,opaque_fragment:vS,packing:_S,premultiplied_alpha_fragment:xS,project_vertex:yS,dithering_fragment:SS,dithering_pars_fragment:ES,roughnessmap_fragment:MS,roughnessmap_pars_fragment:TS,shadowmap_pars_fragment:wS,shadowmap_pars_vertex:AS,shadowmap_vertex:RS,shadowmask_pars_fragment:CS,skinbase_vertex:bS,skinning_pars_vertex:PS,skinning_vertex:NS,skinnormal_vertex:LS,specularmap_fragment:IS,specularmap_pars_fragment:DS,tonemapping_fragment:US,tonemapping_pars_fragment:FS,transmission_fragment:OS,transmission_pars_fragment:kS,uv_pars_fragment:BS,uv_pars_vertex:zS,uv_vertex:HS,worldpos_vertex:VS,background_vert:GS,background_frag:jS,backgroundCube_vert:WS,backgroundCube_frag:XS,cube_vert:qS,cube_frag:$S,depth_vert:YS,depth_frag:KS,distanceRGBA_vert:ZS,distanceRGBA_frag:QS,equirect_vert:JS,equirect_frag:eE,linedashed_vert:tE,linedashed_frag:nE,meshbasic_vert:iE,meshbasic_frag:rE,meshlambert_vert:sE,meshlambert_frag:oE,meshmatcap_vert:aE,meshmatcap_frag:lE,meshnormal_vert:cE,meshnormal_frag:uE,meshphong_vert:dE,meshphong_frag:fE,meshphysical_vert:hE,meshphysical_frag:pE,meshtoon_vert:mE,meshtoon_frag:gE,points_vert:vE,points_frag:_E,shadow_vert:xE,shadow_frag:yE,sprite_vert:SE,sprite_frag:EE},Ie={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},xi={basic:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Cn([Ie.lights,Ie.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};xi.physical={uniforms:Cn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const zl={r:0,b:0,g:0},Vr=new Mi,ME=new Nt;function TE(r,e,t,s,o,l,u){const d=new yt(0);let h=l===!0?0:1,p,v,S=null,y=0,E=null;function M(N){let R=N.isScene===!0?N.background:null;return R&&R.isTexture&&(R=(N.backgroundBlurriness>0?t:e).get(R)),R}function T(N){let R=!1;const z=M(N);z===null?m(d,h):z&&z.isColor&&(m(z,1),R=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(N,R){const z=M(R);z&&(z.isCubeTexture||z.mapping===nc)?(v===void 0&&(v=new Wn(new ra(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:to(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(v)),Vr.copy(R.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(ME.makeRotationFromEuler(Vr)),v.material.toneMapped=At.getTransfer(z.colorSpace)!==Lt,(S!==z||y!==z.version||E!==r.toneMapping)&&(v.material.needsUpdate=!0,S=z,y=z.version,E=r.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new Wn(new rc(2,2),new Mr({name:"BackgroundMaterial",uniforms:to(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.toneMapped=At.getTransfer(z.colorSpace)!==Lt,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(S!==z||y!==z.version||E!==r.toneMapping)&&(p.material.needsUpdate=!0,S=z,y=z.version,E=r.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function m(N,R){N.getRGB(zl,Gg(r)),s.buffers.color.setClear(zl.r,zl.g,zl.b,R,u)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),p!==void 0&&(p.geometry.dispose(),p.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(N,R=1){d.set(N),h=R,m(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,m(d,h)},render:T,addToRenderList:_,dispose:L}}function wE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=y(null);let l=o,u=!1;function d(A,F,ee,Y,j){let he=!1;const ae=S(Y,ee,F);l!==ae&&(l=ae,p(l.object)),he=E(A,Y,ee,j),he&&M(A,Y,ee,j),j!==null&&e.update(j,r.ELEMENT_ARRAY_BUFFER),(he||u)&&(u=!1,R(A,F,ee,Y),j!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function h(){return r.createVertexArray()}function p(A){return r.bindVertexArray(A)}function v(A){return r.deleteVertexArray(A)}function S(A,F,ee){const Y=ee.wireframe===!0;let j=s[A.id];j===void 0&&(j={},s[A.id]=j);let he=j[F.id];he===void 0&&(he={},j[F.id]=he);let ae=he[Y];return ae===void 0&&(ae=y(h()),he[Y]=ae),ae}function y(A){const F=[],ee=[],Y=[];for(let j=0;j<t;j++)F[j]=0,ee[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ee,attributeDivisors:Y,object:A,attributes:{},index:null}}function E(A,F,ee,Y){const j=l.attributes,he=F.attributes;let ae=0;const me=ee.getAttributes();for(const H in me)if(me[H].location>=0){const re=j[H];let U=he[H];if(U===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),re===void 0||re.attribute!==U||U&&re.data!==U.data)return!0;ae++}return l.attributesNum!==ae||l.index!==Y}function M(A,F,ee,Y){const j={},he=F.attributes;let ae=0;const me=ee.getAttributes();for(const H in me)if(me[H].location>=0){let re=he[H];re===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(re=A.instanceColor));const U={};U.attribute=re,re&&re.data&&(U.data=re.data),j[H]=U,ae++}l.attributes=j,l.attributesNum=ae,l.index=Y}function T(){const A=l.newAttributes;for(let F=0,ee=A.length;F<ee;F++)A[F]=0}function _(A){m(A,0)}function m(A,F){const ee=l.newAttributes,Y=l.enabledAttributes,j=l.attributeDivisors;ee[A]=1,Y[A]===0&&(r.enableVertexAttribArray(A),Y[A]=1),j[A]!==F&&(r.vertexAttribDivisor(A,F),j[A]=F)}function L(){const A=l.newAttributes,F=l.enabledAttributes;for(let ee=0,Y=F.length;ee<Y;ee++)F[ee]!==A[ee]&&(r.disableVertexAttribArray(ee),F[ee]=0)}function N(A,F,ee,Y,j,he,ae){ae===!0?r.vertexAttribIPointer(A,F,ee,j,he):r.vertexAttribPointer(A,F,ee,Y,j,he)}function R(A,F,ee,Y){T();const j=Y.attributes,he=ee.getAttributes(),ae=F.defaultAttributeValues;for(const me in he){const H=he[me];if(H.location>=0){let Z=j[me];if(Z===void 0&&(me==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),me==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Z!==void 0){const re=Z.normalized,U=Z.itemSize,$=e.get(Z);if($===void 0)continue;const Ce=$.buffer,W=$.type,X=$.bytesPerElement,ne=W===r.INT||W===r.UNSIGNED_INT||Z.gpuType===pf;if(Z.isInterleavedBufferAttribute){const ce=Z.data,xe=ce.stride,ie=Z.offset;if(ce.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)m(H.location+Ae,ce.meshPerAttribute);A.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)_(H.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let Ae=0;Ae<H.locationSize;Ae++)N(H.location+Ae,U/H.locationSize,W,re,xe*X,(ie+U/H.locationSize*Ae)*X,ne)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,Z.meshPerAttribute);A.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<H.locationSize;ce++)_(H.location+ce);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let ce=0;ce<H.locationSize;ce++)N(H.location+ce,U/H.locationSize,W,re,U*X,U/H.locationSize*ce*X,ne)}}else if(ae!==void 0){const re=ae[me];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(H.location,re);break;case 3:r.vertexAttrib3fv(H.location,re);break;case 4:r.vertexAttrib4fv(H.location,re);break;default:r.vertexAttrib1fv(H.location,re)}}}}L()}function z(){O();for(const A in s){const F=s[A];for(const ee in F){const Y=F[ee];for(const j in Y)v(Y[j].object),delete Y[j];delete F[ee]}delete s[A]}}function I(A){if(s[A.id]===void 0)return;const F=s[A.id];for(const ee in F){const Y=F[ee];for(const j in Y)v(Y[j].object),delete Y[j];delete F[ee]}delete s[A.id]}function B(A){for(const F in s){const ee=s[F];if(ee[A.id]===void 0)continue;const Y=ee[A.id];for(const j in Y)v(Y[j].object),delete Y[j];delete ee[A.id]}}function O(){b(),u=!0,l!==o&&(l=o,p(l.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:O,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:B,initAttributes:T,enableAttribute:_,disableUnusedAttributes:L}}function AE(r,e,t){let s;function o(p){s=p}function l(p,v){r.drawArrays(s,p,v),t.update(v,s,1)}function u(p,v,S){S!==0&&(r.drawArraysInstanced(s,p,v,S),t.update(v,s,S))}function d(p,v,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,S);let E=0;for(let M=0;M<S;M++)E+=v[M];t.update(E,s,1)}function h(p,v,S,y){if(S===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<p.length;M++)u(p[M],v[M],y[M]);else{E.multiDrawArraysInstancedWEBGL(s,p,0,v,0,y,0,S);let M=0;for(let T=0;T<S;T++)M+=v[T]*y[T];t.update(M,s,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function RE(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(B){return!(B!==fi&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(B){const O=B===na&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==ji&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Ei&&!O)}function h(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const S=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=M>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reverseDepthBuffer:y,maxTextures:E,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:z,maxSamples:I}}function CE(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new jr,d=new ut,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(S,y){const E=S.length!==0||y||s!==0||o;return o=y,s=S.length,E},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(S,y){t=v(S,y,0)},this.setState=function(S,y,E){const M=S.clippingPlanes,T=S.clipIntersection,_=S.clipShadows,m=r.get(S);if(!o||M===null||M.length===0||l&&!_)l?v(null):p();else{const L=l?0:s,N=L*4;let R=m.clippingState||null;h.value=R,R=v(M,y,N,E);for(let z=0;z!==N;++z)R[z]=t[z];m.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(S,y,E,M){const T=S!==null?S.length:0;let _=null;if(T!==0){if(_=h.value,M!==!0||_===null){const m=E+T*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(_===null||_.length<m)&&(_=new Float32Array(m));for(let N=0,R=E;N!==T;++N,R+=4)u.copy(S[N]).applyMatrix4(L,d),u.normal.toArray(_,R),_[R+3]=u.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}function bE(r){let e=new WeakMap;function t(u,d){return d===Nd?u.mapping=Ks:d===Ld&&(u.mapping=Zs),u}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Nd||d===Ld)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new Ex(h.height);return p.fromEquirectangularTexture(r,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}const js=4,Wm=[.125,.215,.35,.446,.526,.582],qr=20,pd=new Jg,Xm=new yt;let md=null,gd=0,vd=0,_d=!1;const Wr=(1+Math.sqrt(5))/2,Vs=1/Wr,qm=[new Q(-Wr,Vs,0),new Q(Wr,Vs,0),new Q(-Vs,0,Wr),new Q(Vs,0,Wr),new Q(0,Wr,-Vs),new Q(0,Wr,Vs),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class $m{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(md,gd,vd),this._renderer.xr.enabled=_d,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:na,format:fi,colorSpace:eo,depthBuffer:!1},o=Ym(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ym(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PE(l)),this._blurMaterial=NE(l,e,t)}return o}_compileMaterial(e){const t=new Wn(this._lodPlanes[0],e);this._renderer.compile(t,pd)}_sceneToCubeUV(e,t,s,o){const d=new ei(90,1,t,s),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,S=v.autoClear,y=v.toneMapping;v.getClearColor(Xm),v.toneMapping=Sr,v.autoClear=!1;const E=new Qo({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),M=new Wn(new ra,E);let T=!1;const _=e.background;_?_.isColor&&(E.color.copy(_),e.background=null,T=!0):(E.color.copy(Xm),T=!0);for(let m=0;m<6;m++){const L=m%3;L===0?(d.up.set(0,h[m],0),d.lookAt(p[m],0,0)):L===1?(d.up.set(0,0,h[m]),d.lookAt(0,p[m],0)):(d.up.set(0,h[m],0),d.lookAt(0,0,p[m]));const N=this._cubeSize;Hl(o,L*N,m>2?N:0,N,N),v.setRenderTarget(o),T&&v.render(M,d),v.render(e,d)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=y,v.autoClear=S,e.background=_}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===Ks||e.mapping===Zs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Wn(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Hl(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(u,pd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=qm[(o-l-1)%qm.length];this._blur(e,l-1,l,u,d)}t.autoClear=s}_blur(e,t,s,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,o,"latitudinal",l),this._halfBlur(u,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,u,d){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,S=new Wn(this._lodPlanes[o],p),y=p.uniforms,E=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*qr-1),T=l/M,_=isFinite(l)?1+Math.floor(v*T):qr;_>qr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${qr}`);const m=[];let L=0;for(let B=0;B<qr;++B){const O=B/T,b=Math.exp(-O*O/2);m.push(b),B===0?L+=b:B<_&&(L+=2*b)}for(let B=0;B<m.length;B++)m[B]=m[B]/L;y.envMap.value=e.texture,y.samples.value=_,y.weights.value=m,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=M,y.mipInt.value=N-s;const R=this._sizeLods[o],z=3*R*(o>N-js?o-N+js:0),I=4*(this._cubeSize-R);Hl(t,z,I,3*R,2*R),h.setRenderTarget(t),h.render(S,pd)}}function PE(r){const e=[],t=[],s=[];let o=r;const l=r-js+1+Wm.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>r-js?h=Wm[u-r+js-1]:u===0&&(h=0),s.push(h);const p=1/(d-2),v=-p,S=1+p,y=[v,v,S,v,S,S,v,v,S,S,v,S],E=6,M=6,T=3,_=2,m=1,L=new Float32Array(T*M*E),N=new Float32Array(_*M*E),R=new Float32Array(m*M*E);for(let I=0;I<E;I++){const B=I%3*2/3-1,O=I>2?0:-1,b=[B,O,0,B+2/3,O,0,B+2/3,O+1,0,B,O,0,B+2/3,O+1,0,B,O+1,0];L.set(b,T*M*I),N.set(y,_*M*I);const A=[I,I,I,I,I,I];R.set(A,m*M*I)}const z=new En;z.setAttribute("position",new ti(L,T)),z.setAttribute("uv",new ti(N,_)),z.setAttribute("faceIndex",new ti(R,m)),e.push(z),o>js&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function Ym(r,e,t){const s=new Zr(r,e,t);return s.texture.mapping=nc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Hl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function NE(r,e,t){const s=new Float32Array(qr),o=new Q(0,1,0);return new Mr({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:bf(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Km(){return new Mr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Zm(){return new Mr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}function LE(r){let e=new WeakMap,t=null;function s(d){if(d&&d.isTexture){const h=d.mapping,p=h===Nd||h===Ld,v=h===Ks||h===Zs;if(p||v){let S=e.get(d);const y=S!==void 0?S.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new $m(r)),S=p?t.fromEquirectangular(d,S):t.fromCubemap(d,S),S.texture.pmremVersion=d.pmremVersion,e.set(d,S),S.texture;if(S!==void 0)return S.texture;{const E=d.image;return p&&E&&E.height>0||v&&E&&o(E)?(t===null&&(t=new $m(r)),S=p?t.fromEquirectangular(d):t.fromCubemap(d),S.texture.pmremVersion=d.pmremVersion,e.set(d,S),d.addEventListener("dispose",l),S.texture):null}}}return d}function o(d){let h=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&h++;return h===p}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function IE(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&Gs("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function DE(r,e,t,s){const o={},l=new WeakMap;function u(S){const y=S.target;y.index!==null&&e.remove(y.index);for(const M in y.attributes)e.remove(y.attributes[M]);y.removeEventListener("dispose",u),delete o[y.id];const E=l.get(y);E&&(e.remove(E),l.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(S,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,t.memory.geometries++),y}function h(S){const y=S.attributes;for(const E in y)e.update(y[E],r.ARRAY_BUFFER)}function p(S){const y=[],E=S.index,M=S.attributes.position;let T=0;if(E!==null){const L=E.array;T=E.version;for(let N=0,R=L.length;N<R;N+=3){const z=L[N+0],I=L[N+1],B=L[N+2];y.push(z,I,I,B,B,z)}}else if(M!==void 0){const L=M.array;T=M.version;for(let N=0,R=L.length/3-1;N<R;N+=3){const z=N+0,I=N+1,B=N+2;y.push(z,I,I,B,B,z)}}else return;const _=new(Og(y)?Vg:Hg)(y,1);_.version=T;const m=l.get(S);m&&e.remove(m),l.set(S,_)}function v(S){const y=l.get(S);if(y){const E=S.index;E!==null&&y.version<E.version&&p(S)}else p(S);return l.get(S)}return{get:d,update:h,getWireframeAttribute:v}}function UE(r,e,t){let s;function o(y){s=y}let l,u;function d(y){l=y.type,u=y.bytesPerElement}function h(y,E){r.drawElements(s,E,l,y*u),t.update(E,s,1)}function p(y,E,M){M!==0&&(r.drawElementsInstanced(s,E,l,y*u,M),t.update(E,s,M))}function v(y,E,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,l,y,0,M);let _=0;for(let m=0;m<M;m++)_+=E[m];t.update(_,s,1)}function S(y,E,M,T){if(M===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<y.length;m++)p(y[m]/u,E[m],T[m]);else{_.multiDrawElementsInstancedWEBGL(s,E,0,l,y,0,T,0,M);let m=0;for(let L=0;L<M;L++)m+=E[L]*T[L];t.update(m,s,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=S}function FE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function OE(r,e,t){const s=new WeakMap,o=new Xt;function l(u,d,h){const p=u.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==S){let b=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",b)};y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],m=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let N=0;E===!0&&(N=1),M===!0&&(N=2),T===!0&&(N=3);let R=d.attributes.position.count*N,z=1;R>e.maxTextureSize&&(z=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const I=new Float32Array(R*z*4*S),B=new Bg(I,R,z,S);B.type=Ei,B.needsUpdate=!0;const O=N*4;for(let A=0;A<S;A++){const F=_[A],ee=m[A],Y=L[A],j=R*z*4*A;for(let he=0;he<F.count;he++){const ae=he*O;E===!0&&(o.fromBufferAttribute(F,he),I[j+ae+0]=o.x,I[j+ae+1]=o.y,I[j+ae+2]=o.z,I[j+ae+3]=0),M===!0&&(o.fromBufferAttribute(ee,he),I[j+ae+4]=o.x,I[j+ae+5]=o.y,I[j+ae+6]=o.z,I[j+ae+7]=0),T===!0&&(o.fromBufferAttribute(Y,he),I[j+ae+8]=o.x,I[j+ae+9]=o.y,I[j+ae+10]=o.z,I[j+ae+11]=Y.itemSize===4?o.w:1)}}y={count:S,texture:B,size:new lt(R,z)},s.set(d,y),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let E=0;for(let T=0;T<p.length;T++)E+=p[T];const M=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(r,"morphTargetBaseInfluence",M),h.getUniforms().setValue(r,"morphTargetInfluences",p)}h.getUniforms().setValue(r,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:l}}function kE(r,e,t,s){let o=new WeakMap;function l(h){const p=s.render.frame,v=h.geometry,S=e.get(h,v);if(o.get(S)!==p&&(e.update(S),o.set(S,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==p&&(y.update(),o.set(y,p))}return S}function u(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}const tv=new Sn,Qm=new Yg(1,1),nv=new Bg,iv=new ox,rv=new Wg,Jm=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function ro(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=Jm[o];if(l===void 0&&(l=new Float32Array(o),Jm[o]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function en(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function tn(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function sc(r,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function BE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2fv(this.addr,e),tn(t,e)}}function HE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;r.uniform3fv(this.addr,e),tn(t,e)}}function VE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4fv(this.addr,e),tn(t,e)}}function GE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(en(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,s))return;ig.set(s),r.uniformMatrix2fv(this.addr,!1,ig),tn(t,s)}}function jE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(en(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,s))return;ng.set(s),r.uniformMatrix3fv(this.addr,!1,ng),tn(t,s)}}function WE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(en(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,s))return;tg.set(s),r.uniformMatrix4fv(this.addr,!1,tg),tn(t,s)}}function XE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function qE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2iv(this.addr,e),tn(t,e)}}function $E(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;r.uniform3iv(this.addr,e),tn(t,e)}}function YE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4iv(this.addr,e),tn(t,e)}}function KE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ZE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2uiv(this.addr,e),tn(t,e)}}function QE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;r.uniform3uiv(this.addr,e),tn(t,e)}}function JE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4uiv(this.addr,e),tn(t,e)}}function eM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(Qm.compareFunction=Fg,l=Qm):l=tv,t.setTexture2D(e||l,o)}function tM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||iv,o)}function nM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||rv,o)}function iM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||nv,o)}function rM(r){switch(r){case 5126:return BE;case 35664:return zE;case 35665:return HE;case 35666:return VE;case 35674:return GE;case 35675:return jE;case 35676:return WE;case 5124:case 35670:return XE;case 35667:case 35671:return qE;case 35668:case 35672:return $E;case 35669:case 35673:return YE;case 5125:return KE;case 36294:return ZE;case 36295:return QE;case 36296:return JE;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function sM(r,e){r.uniform1fv(this.addr,e)}function oM(r,e){const t=ro(e,this.size,2);r.uniform2fv(this.addr,t)}function aM(r,e){const t=ro(e,this.size,3);r.uniform3fv(this.addr,t)}function lM(r,e){const t=ro(e,this.size,4);r.uniform4fv(this.addr,t)}function cM(r,e){const t=ro(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uM(r,e){const t=ro(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function dM(r,e){const t=ro(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function fM(r,e){r.uniform1iv(this.addr,e)}function hM(r,e){r.uniform2iv(this.addr,e)}function pM(r,e){r.uniform3iv(this.addr,e)}function mM(r,e){r.uniform4iv(this.addr,e)}function gM(r,e){r.uniform1uiv(this.addr,e)}function vM(r,e){r.uniform2uiv(this.addr,e)}function _M(r,e){r.uniform3uiv(this.addr,e)}function xM(r,e){r.uniform4uiv(this.addr,e)}function yM(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);en(s,l)||(r.uniform1iv(this.addr,l),tn(s,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||tv,l[u])}function SM(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);en(s,l)||(r.uniform1iv(this.addr,l),tn(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||iv,l[u])}function EM(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);en(s,l)||(r.uniform1iv(this.addr,l),tn(s,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||rv,l[u])}function MM(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);en(s,l)||(r.uniform1iv(this.addr,l),tn(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||nv,l[u])}function TM(r){switch(r){case 5126:return sM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return dM;case 5124:case 35670:return fM;case 35667:case 35671:return hM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return vM;case 36295:return _M;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return MM}}class wM{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=rM(t.type)}}class AM{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TM(t.type)}}class RM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],s)}}}const xd=/(\w+)(\])?(\[|\.)?/g;function rg(r,e){r.seq.push(e),r.map[e.id]=e}function CM(r,e,t){const s=r.name,o=s.length;for(xd.lastIndex=0;;){const l=xd.exec(s),u=xd.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&u+2===o){rg(t,p===void 0?new wM(d,r,e):new AM(d,r,e));break}else{let S=t.map[d];S===void 0&&(S=new RM(d),rg(t,S)),t=S}}}class $l{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);CM(l,u,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function sg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const bM=37297;let PM=0;function NM(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const og=new ut;function LM(r){At._getMatrix(og,At.workingColorSpace,r);const e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(r)){case Yl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ag(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+NM(r.getShaderSource(e),u)}else return o}function IM(r,e){const t=LM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function DM(r,e){let t;switch(e){case g0:t="Linear";break;case v0:t="Reinhard";break;case _0:t="Cineon";break;case x0:t="ACESFilmic";break;case S0:t="AgX";break;case E0:t="Neutral";break;case y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vl=new Q;function UM(){At.getLuminanceCoefficients(Vl);const r=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function OM(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function kM(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function Ko(r){return r!==""}function lg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(r){return r.replace(BM,HM)}const zM=new Map;function HM(r,e){let t=dt[e];if(t===void 0){const s=zM.get(e);if(s!==void 0)t=dt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return uf(t)}const VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(r){return r.replace(VM,GM)}function GM(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function dg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Mg?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Y_?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function WM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ks:case Zs:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Zs:e="ENVMAP_MODE_REFRACTION";break}return e}function qM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Tg:e="ENVMAP_BLENDING_MULTIPLY";break;case p0:e="ENVMAP_BLENDING_MIX";break;case m0:e="ENVMAP_BLENDING_ADD";break}return e}function $M(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function YM(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=jM(t),p=WM(t),v=XM(t),S=qM(t),y=$M(t),E=FM(t),M=OM(l),T=o.createProgram();let _,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ko).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(_=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+S:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?dt.tonemapping_pars_fragment:"",t.toneMapping!==Sr?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,IM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),u=uf(u),u=lg(u,t),u=cg(u,t),d=uf(d),d=lg(d,t),d=cg(d,t),u=ug(u),d=ug(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,_=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===dm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const N=L+_+u,R=L+m+d,z=sg(o,o.VERTEX_SHADER,N),I=sg(o,o.FRAGMENT_SHADER,R);o.attachShader(T,z),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function B(F){if(r.debug.checkShaderErrors){const ee=o.getProgramInfoLog(T).trim(),Y=o.getShaderInfoLog(z).trim(),j=o.getShaderInfoLog(I).trim();let he=!0,ae=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(he=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,z,I);else{const me=ag(o,z,"vertex"),H=ag(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ee+`
`+me+`
`+H)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(Y===""||j==="")&&(ae=!1);ae&&(F.diagnostics={runnable:he,programLog:ee,vertexShader:{log:Y,prefix:_},fragmentShader:{log:j,prefix:m}})}o.deleteShader(z),o.deleteShader(I),O=new $l(o,T),b=kM(o,T)}let O;this.getUniforms=function(){return O===void 0&&B(this),O};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(T,bM)),A},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=z,this.fragmentShader=I,this}let KM=0;class ZM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new QM(e),t.set(e,s)),s}}class QM{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}}function JM(r,e,t,s,o,l,u){const d=new Mf,h=new ZM,p=new Set,v=[],S=o.logarithmicDepthBuffer,y=o.vertexTextures;let E=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return p.add(b),b===0?"uv":`uv${b}`}function _(b,A,F,ee,Y){const j=ee.fog,he=Y.geometry,ae=b.isMeshStandardMaterial?ee.environment:null,me=(b.isMeshStandardMaterial?t:e).get(b.envMap||ae),H=me&&me.mapping===nc?me.image.height:null,Z=M[b.type];b.precision!==null&&(E=o.getMaxPrecision(b.precision),E!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",E,"instead."));const re=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,U=re!==void 0?re.length:0;let $=0;he.morphAttributes.position!==void 0&&($=1),he.morphAttributes.normal!==void 0&&($=2),he.morphAttributes.color!==void 0&&($=3);let Ce,W,X,ne;if(Z){const Et=xi[Z];Ce=Et.vertexShader,W=Et.fragmentShader}else Ce=b.vertexShader,W=b.fragmentShader,h.update(b),X=h.getVertexShaderID(b),ne=h.getFragmentShaderID(b);const ce=r.getRenderTarget(),xe=r.state.buffers.depth.getReversed(),ie=Y.isInstancedMesh===!0,Ae=Y.isBatchedMesh===!0,Ye=!!b.map,tt=!!b.matcap,Rt=!!me,G=!!b.aoMap,cn=!!b.lightMap,vt=!!b.bumpMap,ht=!!b.normalMap,Ke=!!b.displacementMap,bt=!!b.emissiveMap,Xe=!!b.metalnessMap,D=!!b.roughnessMap,C=b.anisotropy>0,ue=b.clearcoat>0,_e=b.dispersion>0,Se=b.iridescence>0,ge=b.sheen>0,qe=b.transmission>0,Pe=C&&!!b.anisotropyMap,ke=ue&&!!b.clearcoatMap,ft=ue&&!!b.clearcoatNormalMap,we=ue&&!!b.clearcoatRoughnessMap,ze=Se&&!!b.iridescenceMap,Qe=Se&&!!b.iridescenceThicknessMap,it=ge&&!!b.sheenColorMap,He=ge&&!!b.sheenRoughnessMap,pt=!!b.specularMap,ot=!!b.specularColorMap,Ct=!!b.specularIntensityMap,K=qe&&!!b.transmissionMap,Ne=qe&&!!b.thicknessMap,pe=!!b.gradientMap,ve=!!b.alphaMap,Ue=b.alphaTest>0,De=!!b.alphaHash,at=!!b.extensions;let Ut=Sr;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ut=r.toneMapping);const Zt={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Ce,fragmentShader:W,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:E,batching:Ae,batchingColor:Ae&&Y._colorsTexture!==null,instancing:ie,instancingColor:ie&&Y.instanceColor!==null,instancingMorph:ie&&Y.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:eo,alphaToCoverage:!!b.alphaToCoverage,map:Ye,matcap:tt,envMap:Rt,envMapMode:Rt&&me.mapping,envMapCubeUVHeight:H,aoMap:G,lightMap:cn,bumpMap:vt,normalMap:ht,displacementMap:y&&Ke,emissiveMap:bt,normalMapObjectSpace:ht&&b.normalMapType===A0,normalMapTangentSpace:ht&&b.normalMapType===Ug,metalnessMap:Xe,roughnessMap:D,anisotropy:C,anisotropyMap:Pe,clearcoat:ue,clearcoatMap:ke,clearcoatNormalMap:ft,clearcoatRoughnessMap:we,dispersion:_e,iridescence:Se,iridescenceMap:ze,iridescenceThicknessMap:Qe,sheen:ge,sheenColorMap:it,sheenRoughnessMap:He,specularMap:pt,specularColorMap:ot,specularIntensityMap:Ct,transmission:qe,transmissionMap:K,thicknessMap:Ne,gradientMap:pe,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ue,alphaHash:De,combine:b.combine,mapUv:Ye&&T(b.map.channel),aoMapUv:G&&T(b.aoMap.channel),lightMapUv:cn&&T(b.lightMap.channel),bumpMapUv:vt&&T(b.bumpMap.channel),normalMapUv:ht&&T(b.normalMap.channel),displacementMapUv:Ke&&T(b.displacementMap.channel),emissiveMapUv:bt&&T(b.emissiveMap.channel),metalnessMapUv:Xe&&T(b.metalnessMap.channel),roughnessMapUv:D&&T(b.roughnessMap.channel),anisotropyMapUv:Pe&&T(b.anisotropyMap.channel),clearcoatMapUv:ke&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:it&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&T(b.sheenRoughnessMap.channel),specularMapUv:pt&&T(b.specularMap.channel),specularColorMapUv:ot&&T(b.specularColorMap.channel),specularIntensityMapUv:Ct&&T(b.specularIntensityMap.channel),transmissionMapUv:K&&T(b.transmissionMap.channel),thicknessMapUv:Ne&&T(b.thicknessMap.channel),alphaMapUv:ve&&T(b.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(ht||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!he.attributes.uv&&(Ye||ve),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:S,reverseDepthBuffer:xe,skinning:Y.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:$,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Ye&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yi,flipSided:b.side===Fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:at&&b.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&b.extensions.multiDraw===!0||Ae)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Zt.vertexUv1s=p.has(1),Zt.vertexUv2s=p.has(2),Zt.vertexUv3s=p.has(3),p.clear(),Zt}function m(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)A.push(F),A.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(L(A,b),N(A,b),A.push(r.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function L(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function N(b,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),b.push(d.mask)}function R(b){const A=M[b.type];let F;if(A){const ee=xi[A];F=_x.clone(ee.uniforms)}else F=b.uniforms;return F}function z(b,A){let F;for(let ee=0,Y=v.length;ee<Y;ee++){const j=v[ee];if(j.cacheKey===A){F=j,++F.usedTimes;break}}return F===void 0&&(F=new YM(r,A,b,l),v.push(F)),F}function I(b){if(--b.usedTimes===0){const A=v.indexOf(b);v[A]=v[v.length-1],v.pop(),b.destroy()}}function B(b){h.remove(b)}function O(){h.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:R,acquireProgram:z,releaseProgram:I,releaseShaderCache:B,programs:v,dispose:O}}function e1(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function s(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function t1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function fg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function hg(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(S,y,E,M,T,_){let m=r[e];return m===void 0?(m={id:S.id,object:S,geometry:y,material:E,groupOrder:M,renderOrder:S.renderOrder,z:T,group:_},r[e]=m):(m.id=S.id,m.object=S,m.geometry=y,m.material=E,m.groupOrder=M,m.renderOrder=S.renderOrder,m.z=T,m.group=_),e++,m}function d(S,y,E,M,T,_){const m=u(S,y,E,M,T,_);E.transmission>0?s.push(m):E.transparent===!0?o.push(m):t.push(m)}function h(S,y,E,M,T,_){const m=u(S,y,E,M,T,_);E.transmission>0?s.unshift(m):E.transparent===!0?o.unshift(m):t.unshift(m)}function p(S,y){t.length>1&&t.sort(S||t1),s.length>1&&s.sort(y||fg),o.length>1&&o.sort(y||fg)}function v(){for(let S=e,y=r.length;S<y;S++){const E=r[S];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:d,unshift:h,finish:v,sort:p}}function n1(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new hg,r.set(s,[u])):o>=l.length?(u=new hg,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function i1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new yt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function r1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let s1=0;function o1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function a1(r){const e=new i1,t=r1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new Q);const o=new Q,l=new Nt,u=new Nt;function d(p){let v=0,S=0,y=0;for(let b=0;b<9;b++)s.probe[b].set(0,0,0);let E=0,M=0,T=0,_=0,m=0,L=0,N=0,R=0,z=0,I=0,B=0;p.sort(o1);for(let b=0,A=p.length;b<A;b++){const F=p[b],ee=F.color,Y=F.intensity,j=F.distance,he=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=ee.r*Y,S+=ee.g*Y,y+=ee.b*Y;else if(F.isLightProbe){for(let ae=0;ae<9;ae++)s.probe[ae].addScaledVector(F.sh.coefficients[ae],Y);B++}else if(F.isDirectionalLight){const ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const me=F.shadow,H=t.get(F);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,s.directionalShadow[E]=H,s.directionalShadowMap[E]=he,s.directionalShadowMatrix[E]=F.shadow.matrix,L++}s.directional[E]=ae,E++}else if(F.isSpotLight){const ae=e.get(F);ae.position.setFromMatrixPosition(F.matrixWorld),ae.color.copy(ee).multiplyScalar(Y),ae.distance=j,ae.coneCos=Math.cos(F.angle),ae.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ae.decay=F.decay,s.spot[T]=ae;const me=F.shadow;if(F.map&&(s.spotLightMap[z]=F.map,z++,me.updateMatrices(F),F.castShadow&&I++),s.spotLightMatrix[T]=me.matrix,F.castShadow){const H=t.get(F);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,s.spotShadow[T]=H,s.spotShadowMap[T]=he,R++}T++}else if(F.isRectAreaLight){const ae=e.get(F);ae.color.copy(ee).multiplyScalar(Y),ae.halfWidth.set(F.width*.5,0,0),ae.halfHeight.set(0,F.height*.5,0),s.rectArea[_]=ae,_++}else if(F.isPointLight){const ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),ae.distance=F.distance,ae.decay=F.decay,F.castShadow){const me=F.shadow,H=t.get(F);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,H.shadowCameraNear=me.camera.near,H.shadowCameraFar=me.camera.far,s.pointShadow[M]=H,s.pointShadowMap[M]=he,s.pointShadowMatrix[M]=F.shadow.matrix,N++}s.point[M]=ae,M++}else if(F.isHemisphereLight){const ae=e.get(F);ae.skyColor.copy(F.color).multiplyScalar(Y),ae.groundColor.copy(F.groundColor).multiplyScalar(Y),s.hemi[m]=ae,m++}}_>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=S,s.ambient[2]=y;const O=s.hash;(O.directionalLength!==E||O.pointLength!==M||O.spotLength!==T||O.rectAreaLength!==_||O.hemiLength!==m||O.numDirectionalShadows!==L||O.numPointShadows!==N||O.numSpotShadows!==R||O.numSpotMaps!==z||O.numLightProbes!==B)&&(s.directional.length=E,s.spot.length=T,s.rectArea.length=_,s.point.length=M,s.hemi.length=m,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+z-I,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=B,O.directionalLength=E,O.pointLength=M,O.spotLength=T,O.rectAreaLength=_,O.hemiLength=m,O.numDirectionalShadows=L,O.numPointShadows=N,O.numSpotShadows=R,O.numSpotMaps=z,O.numLightProbes=B,s.version=s1++)}function h(p,v){let S=0,y=0,E=0,M=0,T=0;const _=v.matrixWorldInverse;for(let m=0,L=p.length;m<L;m++){const N=p[m];if(N.isDirectionalLight){const R=s.directional[S];R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(_),S++}else if(N.isSpotLight){const R=s.spot[E];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(_),E++}else if(N.isRectAreaLight){const R=s.rectArea[M];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(_),u.identity(),l.copy(N.matrixWorld),l.premultiply(_),u.extractRotation(l),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),M++}else if(N.isPointLight){const R=s.point[y];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(_),y++}else if(N.isHemisphereLight){const R=s.hemi[T];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(_),T++}}}return{setup:d,setupView:h,state:s}}function pg(r){const e=new a1(r),t=[],s=[];function o(v){p.camera=v,t.length=0,s.length=0}function l(v){t.push(v)}function u(v){s.push(v)}function d(){e.setup(t)}function h(v){e.setupView(t,v)}const p={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function l1(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new pg(r),e.set(o,[d])):l>=u.length?(d=new pg(r),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}const c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function d1(r,e,t){let s=new Tf;const o=new lt,l=new lt,u=new Xt,d=new Ox({depthPacking:w0}),h=new kx,p={},v=t.maxTextureSize,S={[Er]:Fn,[Fn]:Er,[yi]:yi},y=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:c1,fragmentShader:u1}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const M=new En;M.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Wn(M,y),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mg;let m=this.type;this.render=function(I,B,O){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;const b=r.getRenderTarget(),A=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),ee=r.state;ee.setBlending(yr),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const Y=m!==zi&&this.type===zi,j=m===zi&&this.type!==zi;for(let he=0,ae=I.length;he<ae;he++){const me=I[he],H=me.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const Z=H.getFrameExtents();if(o.multiply(Z),l.copy(H.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/Z.x),o.x=l.x*Z.x,H.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/Z.y),o.y=l.y*Z.y,H.mapSize.y=l.y)),H.map===null||Y===!0||j===!0){const U=this.type!==zi?{minFilter:Xn,magFilter:Xn}:{};H.map!==null&&H.map.dispose(),H.map=new Zr(o.x,o.y,U),H.map.texture.name=me.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const re=H.getViewportCount();for(let U=0;U<re;U++){const $=H.getViewport(U);u.set(l.x*$.x,l.y*$.y,l.x*$.z,l.y*$.w),ee.viewport(u),H.updateMatrices(me,U),s=H.getFrustum(),R(B,O,H.camera,me,this.type)}H.isPointLightShadow!==!0&&this.type===zi&&L(H,O),H.needsUpdate=!1}m=this.type,_.needsUpdate=!1,r.setRenderTarget(b,A,F)};function L(I,B){const O=e.update(T);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,E.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Zr(o.x,o.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(B,null,O,y,T,null),E.uniforms.shadow_pass.value=I.mapPass.texture,E.uniforms.resolution.value=I.mapSize,E.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(B,null,O,E,T,null)}function N(I,B,O,b){let A=null;const F=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)A=F;else if(A=O.isPointLight===!0?h:d,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ee=A.uuid,Y=B.uuid;let j=p[ee];j===void 0&&(j={},p[ee]=j);let he=j[Y];he===void 0&&(he=A.clone(),j[Y]=he,B.addEventListener("dispose",z)),A=he}if(A.visible=B.visible,A.wireframe=B.wireframe,b===zi?A.side=B.shadowSide!==null?B.shadowSide:B.side:A.side=B.shadowSide!==null?B.shadowSide:S[B.side],A.alphaMap=B.alphaMap,A.alphaTest=B.alphaTest,A.map=B.map,A.clipShadows=B.clipShadows,A.clippingPlanes=B.clippingPlanes,A.clipIntersection=B.clipIntersection,A.displacementMap=B.displacementMap,A.displacementScale=B.displacementScale,A.displacementBias=B.displacementBias,A.wireframeLinewidth=B.wireframeLinewidth,A.linewidth=B.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ee=r.properties.get(A);ee.light=O}return A}function R(I,B,O,b,A){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===zi)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);const Y=e.update(I),j=I.material;if(Array.isArray(j)){const he=Y.groups;for(let ae=0,me=he.length;ae<me;ae++){const H=he[ae],Z=j[H.materialIndex];if(Z&&Z.visible){const re=N(I,Z,b,A);I.onBeforeShadow(r,I,B,O,Y,re,H),r.renderBufferDirect(O,null,Y,re,I,H),I.onAfterShadow(r,I,B,O,Y,re,H)}}}else if(j.visible){const he=N(I,j,b,A);I.onBeforeShadow(r,I,B,O,Y,he,null),r.renderBufferDirect(O,null,Y,he,I,null),I.onAfterShadow(r,I,B,O,Y,he,null)}}const ee=I.children;for(let Y=0,j=ee.length;Y<j;Y++)R(ee[Y],B,O,b,A)}function z(I){I.target.removeEventListener("dispose",z);for(const O in p){const b=p[O],A=I.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const f1={[Td]:wd,[Ad]:bd,[Rd]:Pd,[Ys]:Cd,[wd]:Td,[bd]:Ad,[Pd]:Rd,[Cd]:Ys};function h1(r,e){function t(){let K=!1;const Ne=new Xt;let pe=null;const ve=new Xt(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!K&&(r.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){K=Ue},setClear:function(Ue,De,at,Ut,Zt){Zt===!0&&(Ue*=Ut,De*=Ut,at*=Ut),Ne.set(Ue,De,at,Ut),ve.equals(Ne)===!1&&(r.clearColor(Ue,De,at,Ut),ve.copy(Ne))},reset:function(){K=!1,pe=null,ve.set(-1,0,0,0)}}}function s(){let K=!1,Ne=!1,pe=null,ve=null,Ue=null;return{setReversed:function(De){if(Ne!==De){const at=e.get("EXT_clip_control");Ne?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Ue;Ue=null,this.setClear(Ut)}Ne=De},getReversed:function(){return Ne},setTest:function(De){De?ce(r.DEPTH_TEST):xe(r.DEPTH_TEST)},setMask:function(De){pe!==De&&!K&&(r.depthMask(De),pe=De)},setFunc:function(De){if(Ne&&(De=f1[De]),ve!==De){switch(De){case Td:r.depthFunc(r.NEVER);break;case wd:r.depthFunc(r.ALWAYS);break;case Ad:r.depthFunc(r.LESS);break;case Ys:r.depthFunc(r.LEQUAL);break;case Rd:r.depthFunc(r.EQUAL);break;case Cd:r.depthFunc(r.GEQUAL);break;case bd:r.depthFunc(r.GREATER);break;case Pd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ve=De}},setLocked:function(De){K=De},setClear:function(De){Ue!==De&&(Ne&&(De=1-De),r.clearDepth(De),Ue=De)},reset:function(){K=!1,pe=null,ve=null,Ue=null,Ne=!1}}}function o(){let K=!1,Ne=null,pe=null,ve=null,Ue=null,De=null,at=null,Ut=null,Zt=null;return{setTest:function(Et){K||(Et?ce(r.STENCIL_TEST):xe(r.STENCIL_TEST))},setMask:function(Et){Ne!==Et&&!K&&(r.stencilMask(Et),Ne=Et)},setFunc:function(Et,bn,Mn){(pe!==Et||ve!==bn||Ue!==Mn)&&(r.stencilFunc(Et,bn,Mn),pe=Et,ve=bn,Ue=Mn)},setOp:function(Et,bn,Mn){(De!==Et||at!==bn||Ut!==Mn)&&(r.stencilOp(Et,bn,Mn),De=Et,at=bn,Ut=Mn)},setLocked:function(Et){K=Et},setClear:function(Et){Zt!==Et&&(r.clearStencil(Et),Zt=Et)},reset:function(){K=!1,Ne=null,pe=null,ve=null,Ue=null,De=null,at=null,Ut=null,Zt=null}}}const l=new t,u=new s,d=new o,h=new WeakMap,p=new WeakMap;let v={},S={},y=new WeakMap,E=[],M=null,T=!1,_=null,m=null,L=null,N=null,R=null,z=null,I=null,B=new yt(0,0,0),O=0,b=!1,A=null,F=null,ee=null,Y=null,j=null;const he=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,me=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(H)[1]),ae=me>=1):H.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ae=me>=2);let Z=null,re={};const U=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),Ce=new Xt().fromArray(U),W=new Xt().fromArray($);function X(K,Ne,pe,ve){const Ue=new Uint8Array(4),De=r.createTexture();r.bindTexture(K,De),r.texParameteri(K,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(K,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let at=0;at<pe;at++)K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?r.texImage3D(Ne,0,r.RGBA,1,1,ve,0,r.RGBA,r.UNSIGNED_BYTE,Ue):r.texImage2D(Ne+at,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ue);return De}const ne={};ne[r.TEXTURE_2D]=X(r.TEXTURE_2D,r.TEXTURE_2D,1),ne[r.TEXTURE_CUBE_MAP]=X(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[r.TEXTURE_2D_ARRAY]=X(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ne[r.TEXTURE_3D]=X(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ce(r.DEPTH_TEST),u.setFunc(Ys),vt(!1),ht(om),ce(r.CULL_FACE),G(yr);function ce(K){v[K]!==!0&&(r.enable(K),v[K]=!0)}function xe(K){v[K]!==!1&&(r.disable(K),v[K]=!1)}function ie(K,Ne){return S[K]!==Ne?(r.bindFramebuffer(K,Ne),S[K]=Ne,K===r.DRAW_FRAMEBUFFER&&(S[r.FRAMEBUFFER]=Ne),K===r.FRAMEBUFFER&&(S[r.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Ae(K,Ne){let pe=E,ve=!1;if(K){pe=y.get(Ne),pe===void 0&&(pe=[],y.set(Ne,pe));const Ue=K.textures;if(pe.length!==Ue.length||pe[0]!==r.COLOR_ATTACHMENT0){for(let De=0,at=Ue.length;De<at;De++)pe[De]=r.COLOR_ATTACHMENT0+De;pe.length=Ue.length,ve=!0}}else pe[0]!==r.BACK&&(pe[0]=r.BACK,ve=!0);ve&&r.drawBuffers(pe)}function Ye(K){return M!==K?(r.useProgram(K),M=K,!0):!1}const tt={[Xr]:r.FUNC_ADD,[Z_]:r.FUNC_SUBTRACT,[Q_]:r.FUNC_REVERSE_SUBTRACT};tt[J_]=r.MIN,tt[e0]=r.MAX;const Rt={[t0]:r.ZERO,[n0]:r.ONE,[i0]:r.SRC_COLOR,[Ed]:r.SRC_ALPHA,[c0]:r.SRC_ALPHA_SATURATE,[a0]:r.DST_COLOR,[s0]:r.DST_ALPHA,[r0]:r.ONE_MINUS_SRC_COLOR,[Md]:r.ONE_MINUS_SRC_ALPHA,[l0]:r.ONE_MINUS_DST_COLOR,[o0]:r.ONE_MINUS_DST_ALPHA,[u0]:r.CONSTANT_COLOR,[d0]:r.ONE_MINUS_CONSTANT_COLOR,[f0]:r.CONSTANT_ALPHA,[h0]:r.ONE_MINUS_CONSTANT_ALPHA};function G(K,Ne,pe,ve,Ue,De,at,Ut,Zt,Et){if(K===yr){T===!0&&(xe(r.BLEND),T=!1);return}if(T===!1&&(ce(r.BLEND),T=!0),K!==K_){if(K!==_||Et!==b){if((m!==Xr||R!==Xr)&&(r.blendEquation(r.FUNC_ADD),m=Xr,R=Xr),Et)switch(K){case Ws:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case am:r.blendFunc(r.ONE,r.ONE);break;case lm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case cm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case am:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case lm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case cm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}L=null,N=null,z=null,I=null,B.set(0,0,0),O=0,_=K,b=Et}return}Ue=Ue||Ne,De=De||pe,at=at||ve,(Ne!==m||Ue!==R)&&(r.blendEquationSeparate(tt[Ne],tt[Ue]),m=Ne,R=Ue),(pe!==L||ve!==N||De!==z||at!==I)&&(r.blendFuncSeparate(Rt[pe],Rt[ve],Rt[De],Rt[at]),L=pe,N=ve,z=De,I=at),(Ut.equals(B)===!1||Zt!==O)&&(r.blendColor(Ut.r,Ut.g,Ut.b,Zt),B.copy(Ut),O=Zt),_=K,b=!1}function cn(K,Ne){K.side===yi?xe(r.CULL_FACE):ce(r.CULL_FACE);let pe=K.side===Fn;Ne&&(pe=!pe),vt(pe),K.blending===Ws&&K.transparent===!1?G(yr):G(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),u.setFunc(K.depthFunc),u.setTest(K.depthTest),u.setMask(K.depthWrite),l.setMask(K.colorWrite);const ve=K.stencilWrite;d.setTest(ve),ve&&(d.setMask(K.stencilWriteMask),d.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),d.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),bt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):xe(r.SAMPLE_ALPHA_TO_COVERAGE)}function vt(K){A!==K&&(K?r.frontFace(r.CW):r.frontFace(r.CCW),A=K)}function ht(K){K!==q_?(ce(r.CULL_FACE),K!==F&&(K===om?r.cullFace(r.BACK):K===$_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xe(r.CULL_FACE),F=K}function Ke(K){K!==ee&&(ae&&r.lineWidth(K),ee=K)}function bt(K,Ne,pe){K?(ce(r.POLYGON_OFFSET_FILL),(Y!==Ne||j!==pe)&&(r.polygonOffset(Ne,pe),Y=Ne,j=pe)):xe(r.POLYGON_OFFSET_FILL)}function Xe(K){K?ce(r.SCISSOR_TEST):xe(r.SCISSOR_TEST)}function D(K){K===void 0&&(K=r.TEXTURE0+he-1),Z!==K&&(r.activeTexture(K),Z=K)}function C(K,Ne,pe){pe===void 0&&(Z===null?pe=r.TEXTURE0+he-1:pe=Z);let ve=re[pe];ve===void 0&&(ve={type:void 0,texture:void 0},re[pe]=ve),(ve.type!==K||ve.texture!==Ne)&&(Z!==pe&&(r.activeTexture(pe),Z=pe),r.bindTexture(K,Ne||ne[K]),ve.type=K,ve.texture=Ne)}function ue(){const K=re[Z];K!==void 0&&K.type!==void 0&&(r.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function _e(){try{r.compressedTexImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Se(){try{r.compressedTexImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ge(){try{r.texSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function qe(){try{r.texSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ke(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ft(){try{r.texStorage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function we(){try{r.texStorage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ze(){try{r.texImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Qe(){try{r.texImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function it(K){Ce.equals(K)===!1&&(r.scissor(K.x,K.y,K.z,K.w),Ce.copy(K))}function He(K){W.equals(K)===!1&&(r.viewport(K.x,K.y,K.z,K.w),W.copy(K))}function pt(K,Ne){let pe=p.get(Ne);pe===void 0&&(pe=new WeakMap,p.set(Ne,pe));let ve=pe.get(K);ve===void 0&&(ve=r.getUniformBlockIndex(Ne,K.name),pe.set(K,ve))}function ot(K,Ne){const ve=p.get(Ne).get(K);h.get(Ne)!==ve&&(r.uniformBlockBinding(Ne,ve,K.__bindingPointIndex),h.set(Ne,ve))}function Ct(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},Z=null,re={},S={},y=new WeakMap,E=[],M=null,T=!1,_=null,m=null,L=null,N=null,R=null,z=null,I=null,B=new yt(0,0,0),O=0,b=!1,A=null,F=null,ee=null,Y=null,j=null,Ce.set(0,0,r.canvas.width,r.canvas.height),W.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:ce,disable:xe,bindFramebuffer:ie,drawBuffers:Ae,useProgram:Ye,setBlending:G,setMaterial:cn,setFlipSided:vt,setCullFace:ht,setLineWidth:Ke,setPolygonOffset:bt,setScissorTest:Xe,activeTexture:D,bindTexture:C,unbindTexture:ue,compressedTexImage2D:_e,compressedTexImage3D:Se,texImage2D:ze,texImage3D:Qe,updateUBOMapping:pt,uniformBlockBinding:ot,texStorage2D:ft,texStorage3D:we,texSubImage2D:ge,texSubImage3D:qe,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ke,scissor:it,viewport:He,reset:Ct}}function p1(r,e,t,s,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new lt,v=new WeakMap;let S;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,C){return E?new OffscreenCanvas(D,C):Zl("canvas")}function T(D,C,ue){let _e=1;const Se=Xe(D);if((Se.width>ue||Se.height>ue)&&(_e=ue/Math.max(Se.width,Se.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ge=Math.floor(_e*Se.width),qe=Math.floor(_e*Se.height);S===void 0&&(S=M(ge,qe));const Pe=C?M(ge,qe):S;return Pe.width=ge,Pe.height=qe,Pe.getContext("2d").drawImage(D,0,0,ge,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ge+"x"+qe+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),D;return D}function _(D){return D.generateMipmaps}function m(D){r.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(D,C,ue,_e,Se=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=C;if(C===r.RED&&(ue===r.FLOAT&&(ge=r.R32F),ue===r.HALF_FLOAT&&(ge=r.R16F),ue===r.UNSIGNED_BYTE&&(ge=r.R8)),C===r.RED_INTEGER&&(ue===r.UNSIGNED_BYTE&&(ge=r.R8UI),ue===r.UNSIGNED_SHORT&&(ge=r.R16UI),ue===r.UNSIGNED_INT&&(ge=r.R32UI),ue===r.BYTE&&(ge=r.R8I),ue===r.SHORT&&(ge=r.R16I),ue===r.INT&&(ge=r.R32I)),C===r.RG&&(ue===r.FLOAT&&(ge=r.RG32F),ue===r.HALF_FLOAT&&(ge=r.RG16F),ue===r.UNSIGNED_BYTE&&(ge=r.RG8)),C===r.RG_INTEGER&&(ue===r.UNSIGNED_BYTE&&(ge=r.RG8UI),ue===r.UNSIGNED_SHORT&&(ge=r.RG16UI),ue===r.UNSIGNED_INT&&(ge=r.RG32UI),ue===r.BYTE&&(ge=r.RG8I),ue===r.SHORT&&(ge=r.RG16I),ue===r.INT&&(ge=r.RG32I)),C===r.RGB_INTEGER&&(ue===r.UNSIGNED_BYTE&&(ge=r.RGB8UI),ue===r.UNSIGNED_SHORT&&(ge=r.RGB16UI),ue===r.UNSIGNED_INT&&(ge=r.RGB32UI),ue===r.BYTE&&(ge=r.RGB8I),ue===r.SHORT&&(ge=r.RGB16I),ue===r.INT&&(ge=r.RGB32I)),C===r.RGBA_INTEGER&&(ue===r.UNSIGNED_BYTE&&(ge=r.RGBA8UI),ue===r.UNSIGNED_SHORT&&(ge=r.RGBA16UI),ue===r.UNSIGNED_INT&&(ge=r.RGBA32UI),ue===r.BYTE&&(ge=r.RGBA8I),ue===r.SHORT&&(ge=r.RGBA16I),ue===r.INT&&(ge=r.RGBA32I)),C===r.RGB&&ue===r.UNSIGNED_INT_5_9_9_9_REV&&(ge=r.RGB9_E5),C===r.RGBA){const qe=Se?Yl:At.getTransfer(_e);ue===r.FLOAT&&(ge=r.RGBA32F),ue===r.HALF_FLOAT&&(ge=r.RGBA16F),ue===r.UNSIGNED_BYTE&&(ge=qe===Lt?r.SRGB8_ALPHA8:r.RGBA8),ue===r.UNSIGNED_SHORT_4_4_4_4&&(ge=r.RGBA4),ue===r.UNSIGNED_SHORT_5_5_5_1&&(ge=r.RGB5_A1)}return(ge===r.R16F||ge===r.R32F||ge===r.RG16F||ge===r.RG32F||ge===r.RGBA16F||ge===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function R(D,C){let ue;return D?C===null||C===Kr||C===Qs?ue=r.DEPTH24_STENCIL8:C===Ei?ue=r.DEPTH32F_STENCIL8:C===Jo&&(ue=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Kr||C===Qs?ue=r.DEPTH_COMPONENT24:C===Ei?ue=r.DEPTH_COMPONENT32F:C===Jo&&(ue=r.DEPTH_COMPONENT16),ue}function z(D,C){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xn&&D.minFilter!==Si?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function I(D){const C=D.target;C.removeEventListener("dispose",I),O(C),C.isVideoTexture&&v.delete(C)}function B(D){const C=D.target;C.removeEventListener("dispose",B),A(C)}function O(D){const C=s.get(D);if(C.__webglInit===void 0)return;const ue=D.source,_e=y.get(ue);if(_e){const Se=_e[C.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&b(D),Object.keys(_e).length===0&&y.delete(ue)}s.remove(D)}function b(D){const C=s.get(D);r.deleteTexture(C.__webglTexture);const ue=D.source,_e=y.get(ue);delete _e[C.__cacheKey],u.memory.textures--}function A(D){const C=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(C.__webglFramebuffer[_e]))for(let Se=0;Se<C.__webglFramebuffer[_e].length;Se++)r.deleteFramebuffer(C.__webglFramebuffer[_e][Se]);else r.deleteFramebuffer(C.__webglFramebuffer[_e]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[_e])}else{if(Array.isArray(C.__webglFramebuffer))for(let _e=0;_e<C.__webglFramebuffer.length;_e++)r.deleteFramebuffer(C.__webglFramebuffer[_e]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let _e=0;_e<C.__webglColorRenderbuffer.length;_e++)C.__webglColorRenderbuffer[_e]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[_e]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ue=D.textures;for(let _e=0,Se=ue.length;_e<Se;_e++){const ge=s.get(ue[_e]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),u.memory.textures--),s.remove(ue[_e])}s.remove(D)}let F=0;function ee(){F=0}function Y(){const D=F;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),F+=1,D}function j(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function he(D,C){const ue=s.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.version>0&&ue.__version!==D.version){const _e=D.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ue,D,C);return}}t.bindTexture(r.TEXTURE_2D,ue.__webglTexture,r.TEXTURE0+C)}function ae(D,C){const ue=s.get(D);if(D.version>0&&ue.__version!==D.version){W(ue,D,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ue.__webglTexture,r.TEXTURE0+C)}function me(D,C){const ue=s.get(D);if(D.version>0&&ue.__version!==D.version){W(ue,D,C);return}t.bindTexture(r.TEXTURE_3D,ue.__webglTexture,r.TEXTURE0+C)}function H(D,C){const ue=s.get(D);if(D.version>0&&ue.__version!==D.version){X(ue,D,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ue.__webglTexture,r.TEXTURE0+C)}const Z={[Id]:r.REPEAT,[$r]:r.CLAMP_TO_EDGE,[Dd]:r.MIRRORED_REPEAT},re={[Xn]:r.NEAREST,[M0]:r.NEAREST_MIPMAP_NEAREST,[hl]:r.NEAREST_MIPMAP_LINEAR,[Si]:r.LINEAR,[Vu]:r.LINEAR_MIPMAP_NEAREST,[Yr]:r.LINEAR_MIPMAP_LINEAR},U={[R0]:r.NEVER,[I0]:r.ALWAYS,[C0]:r.LESS,[Fg]:r.LEQUAL,[b0]:r.EQUAL,[L0]:r.GEQUAL,[P0]:r.GREATER,[N0]:r.NOTEQUAL};function $(D,C){if(C.type===Ei&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Si||C.magFilter===Vu||C.magFilter===hl||C.magFilter===Yr||C.minFilter===Si||C.minFilter===Vu||C.minFilter===hl||C.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Z[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Z[C.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Z[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,re[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,re[C.minFilter]),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,U[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xn||C.minFilter!==hl&&C.minFilter!==Yr||C.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const ue=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function Ce(D,C){let ue=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",I));const _e=C.source;let Se=y.get(_e);Se===void 0&&(Se={},y.set(_e,Se));const ge=j(C);if(ge!==D.__cacheKey){Se[ge]===void 0&&(Se[ge]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,ue=!0),Se[ge].usedTimes++;const qe=Se[D.__cacheKey];qe!==void 0&&(Se[D.__cacheKey].usedTimes--,qe.usedTimes===0&&b(C)),D.__cacheKey=ge,D.__webglTexture=Se[ge].texture}return ue}function W(D,C,ue){let _e=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(_e=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(_e=r.TEXTURE_3D);const Se=Ce(D,C),ge=C.source;t.bindTexture(_e,D.__webglTexture,r.TEXTURE0+ue);const qe=s.get(ge);if(ge.version!==qe.__version||Se===!0){t.activeTexture(r.TEXTURE0+ue);const Pe=At.getPrimaries(At.workingColorSpace),ke=C.colorSpace===xr?null:At.getPrimaries(C.colorSpace),ft=C.colorSpace===xr||Pe===ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let we=T(C.image,!1,o.maxTextureSize);we=bt(C,we);const ze=l.convert(C.format,C.colorSpace),Qe=l.convert(C.type);let it=N(C.internalFormat,ze,Qe,C.colorSpace,C.isVideoTexture);$(_e,C);let He;const pt=C.mipmaps,ot=C.isVideoTexture!==!0,Ct=qe.__version===void 0||Se===!0,K=ge.dataReady,Ne=z(C,we);if(C.isDepthTexture)it=R(C.format===Js,C.type),Ct&&(ot?t.texStorage2D(r.TEXTURE_2D,1,it,we.width,we.height):t.texImage2D(r.TEXTURE_2D,0,it,we.width,we.height,0,ze,Qe,null));else if(C.isDataTexture)if(pt.length>0){ot&&Ct&&t.texStorage2D(r.TEXTURE_2D,Ne,it,pt[0].width,pt[0].height);for(let pe=0,ve=pt.length;pe<ve;pe++)He=pt[pe],ot?K&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,He.width,He.height,ze,Qe,He.data):t.texImage2D(r.TEXTURE_2D,pe,it,He.width,He.height,0,ze,Qe,He.data);C.generateMipmaps=!1}else ot?(Ct&&t.texStorage2D(r.TEXTURE_2D,Ne,it,we.width,we.height),K&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,we.width,we.height,ze,Qe,we.data)):t.texImage2D(r.TEXTURE_2D,0,it,we.width,we.height,0,ze,Qe,we.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ot&&Ct&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,it,pt[0].width,pt[0].height,we.depth);for(let pe=0,ve=pt.length;pe<ve;pe++)if(He=pt[pe],C.format!==fi)if(ze!==null)if(ot){if(K)if(C.layerUpdates.size>0){const Ue=jm(He.width,He.height,C.format,C.type);for(const De of C.layerUpdates){const at=He.data.subarray(De*Ue/He.data.BYTES_PER_ELEMENT,(De+1)*Ue/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,De,He.width,He.height,1,ze,at)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,He.width,He.height,we.depth,ze,He.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pe,it,He.width,He.height,we.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?K&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,He.width,He.height,we.depth,ze,Qe,He.data):t.texImage3D(r.TEXTURE_2D_ARRAY,pe,it,He.width,He.height,we.depth,0,ze,Qe,He.data)}else{ot&&Ct&&t.texStorage2D(r.TEXTURE_2D,Ne,it,pt[0].width,pt[0].height);for(let pe=0,ve=pt.length;pe<ve;pe++)He=pt[pe],C.format!==fi?ze!==null?ot?K&&t.compressedTexSubImage2D(r.TEXTURE_2D,pe,0,0,He.width,He.height,ze,He.data):t.compressedTexImage2D(r.TEXTURE_2D,pe,it,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?K&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,He.width,He.height,ze,Qe,He.data):t.texImage2D(r.TEXTURE_2D,pe,it,He.width,He.height,0,ze,Qe,He.data)}else if(C.isDataArrayTexture)if(ot){if(Ct&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,it,we.width,we.height,we.depth),K)if(C.layerUpdates.size>0){const pe=jm(we.width,we.height,C.format,C.type);for(const ve of C.layerUpdates){const Ue=we.data.subarray(ve*pe/we.data.BYTES_PER_ELEMENT,(ve+1)*pe/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ve,we.width,we.height,1,ze,Qe,Ue)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ze,Qe,we.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,it,we.width,we.height,we.depth,0,ze,Qe,we.data);else if(C.isData3DTexture)ot?(Ct&&t.texStorage3D(r.TEXTURE_3D,Ne,it,we.width,we.height,we.depth),K&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ze,Qe,we.data)):t.texImage3D(r.TEXTURE_3D,0,it,we.width,we.height,we.depth,0,ze,Qe,we.data);else if(C.isFramebufferTexture){if(Ct)if(ot)t.texStorage2D(r.TEXTURE_2D,Ne,it,we.width,we.height);else{let pe=we.width,ve=we.height;for(let Ue=0;Ue<Ne;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,it,pe,ve,0,ze,Qe,null),pe>>=1,ve>>=1}}else if(pt.length>0){if(ot&&Ct){const pe=Xe(pt[0]);t.texStorage2D(r.TEXTURE_2D,Ne,it,pe.width,pe.height)}for(let pe=0,ve=pt.length;pe<ve;pe++)He=pt[pe],ot?K&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,ze,Qe,He):t.texImage2D(r.TEXTURE_2D,pe,it,ze,Qe,He);C.generateMipmaps=!1}else if(ot){if(Ct){const pe=Xe(we);t.texStorage2D(r.TEXTURE_2D,Ne,it,pe.width,pe.height)}K&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ze,Qe,we)}else t.texImage2D(r.TEXTURE_2D,0,it,ze,Qe,we);_(C)&&m(_e),qe.__version=ge.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function X(D,C,ue){if(C.image.length!==6)return;const _e=Ce(D,C),Se=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+ue);const ge=s.get(Se);if(Se.version!==ge.__version||_e===!0){t.activeTexture(r.TEXTURE0+ue);const qe=At.getPrimaries(At.workingColorSpace),Pe=C.colorSpace===xr?null:At.getPrimaries(C.colorSpace),ke=C.colorSpace===xr||qe===Pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const ft=C.isCompressedTexture||C.image[0].isCompressedTexture,we=C.image[0]&&C.image[0].isDataTexture,ze=[];for(let ve=0;ve<6;ve++)!ft&&!we?ze[ve]=T(C.image[ve],!0,o.maxCubemapSize):ze[ve]=we?C.image[ve].image:C.image[ve],ze[ve]=bt(C,ze[ve]);const Qe=ze[0],it=l.convert(C.format,C.colorSpace),He=l.convert(C.type),pt=N(C.internalFormat,it,He,C.colorSpace),ot=C.isVideoTexture!==!0,Ct=ge.__version===void 0||_e===!0,K=Se.dataReady;let Ne=z(C,Qe);$(r.TEXTURE_CUBE_MAP,C);let pe;if(ft){ot&&Ct&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,pt,Qe.width,Qe.height);for(let ve=0;ve<6;ve++){pe=ze[ve].mipmaps;for(let Ue=0;Ue<pe.length;Ue++){const De=pe[Ue];C.format!==fi?it!==null?ot?K&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,De.width,De.height,it,De.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,pt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,De.width,De.height,it,He,De.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,pt,De.width,De.height,0,it,He,De.data)}}}else{if(pe=C.mipmaps,ot&&Ct){pe.length>0&&Ne++;const ve=Xe(ze[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,pt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){ot?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ze[ve].width,ze[ve].height,it,He,ze[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,ze[ve].width,ze[ve].height,0,it,He,ze[ve].data);for(let Ue=0;Ue<pe.length;Ue++){const at=pe[Ue].image[ve].image;ot?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,at.width,at.height,it,He,at.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,pt,at.width,at.height,0,it,He,at.data)}}else{ot?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,it,He,ze[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,it,He,ze[ve]);for(let Ue=0;Ue<pe.length;Ue++){const De=pe[Ue];ot?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,it,He,De.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,pt,it,He,De.image[ve])}}}_(C)&&m(r.TEXTURE_CUBE_MAP),ge.__version=Se.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ne(D,C,ue,_e,Se,ge){const qe=l.convert(ue.format,ue.colorSpace),Pe=l.convert(ue.type),ke=N(ue.internalFormat,qe,Pe,ue.colorSpace),ft=s.get(C),we=s.get(ue);if(we.__renderTarget=C,!ft.__hasExternalTextures){const ze=Math.max(1,C.width>>ge),Qe=Math.max(1,C.height>>ge);Se===r.TEXTURE_3D||Se===r.TEXTURE_2D_ARRAY?t.texImage3D(Se,ge,ke,ze,Qe,C.depth,0,qe,Pe,null):t.texImage2D(Se,ge,ke,ze,Qe,0,qe,Pe,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),ht(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,Se,we.__webglTexture,0,vt(C)):(Se===r.TEXTURE_2D||Se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,_e,Se,we.__webglTexture,ge),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(D,C,ue){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer){const _e=C.depthTexture,Se=_e&&_e.isDepthTexture?_e.type:null,ge=R(C.stencilBuffer,Se),qe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=vt(C);ht(C)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe,ge,C.width,C.height):ue?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe,ge,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ge,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,qe,r.RENDERBUFFER,D)}else{const _e=C.textures;for(let Se=0;Se<_e.length;Se++){const ge=_e[Se],qe=l.convert(ge.format,ge.colorSpace),Pe=l.convert(ge.type),ke=N(ge.internalFormat,qe,Pe,ge.colorSpace),ft=vt(C);ue&&ht(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,ke,C.width,C.height):ht(C)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,ke,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ke,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xe(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _e=s.get(C.depthTexture);_e.__renderTarget=C,(!_e.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),he(C.depthTexture,0);const Se=_e.__webglTexture,ge=vt(C);if(C.depthTexture.format===Xs)ht(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0);else if(C.depthTexture.format===Js)ht(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function ie(D){const C=s.get(D),ue=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const _e=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),_e){const Se=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,_e.removeEventListener("dispose",Se)};_e.addEventListener("dispose",Se),C.__depthDisposeCallback=Se}C.__boundDepthTexture=_e}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(ue)throw new Error("target.depthTexture not supported in Cube render targets");xe(C.__webglFramebuffer,D)}else if(ue){C.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[_e]),C.__webglDepthbuffer[_e]===void 0)C.__webglDepthbuffer[_e]=r.createRenderbuffer(),ce(C.__webglDepthbuffer[_e],D,!1);else{const Se=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[_e];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),ce(C.__webglDepthbuffer,D,!1);else{const _e=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,Se)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ae(D,C,ue){const _e=s.get(D);C!==void 0&&ne(_e.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ue!==void 0&&ie(D)}function Ye(D){const C=D.texture,ue=s.get(D),_e=s.get(C);D.addEventListener("dispose",B);const Se=D.textures,ge=D.isWebGLCubeRenderTarget===!0,qe=Se.length>1;if(qe||(_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture()),_e.__version=C.version,u.memory.textures++),ge){ue.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(C.mipmaps&&C.mipmaps.length>0){ue.__webglFramebuffer[Pe]=[];for(let ke=0;ke<C.mipmaps.length;ke++)ue.__webglFramebuffer[Pe][ke]=r.createFramebuffer()}else ue.__webglFramebuffer[Pe]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ue.__webglFramebuffer=[];for(let Pe=0;Pe<C.mipmaps.length;Pe++)ue.__webglFramebuffer[Pe]=r.createFramebuffer()}else ue.__webglFramebuffer=r.createFramebuffer();if(qe)for(let Pe=0,ke=Se.length;Pe<ke;Pe++){const ft=s.get(Se[Pe]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),u.memory.textures++)}if(D.samples>0&&ht(D)===!1){ue.__webglMultisampledFramebuffer=r.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Se.length;Pe++){const ke=Se[Pe];ue.__webglColorRenderbuffer[Pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe]);const ft=l.convert(ke.format,ke.colorSpace),we=l.convert(ke.type),ze=N(ke.internalFormat,ft,we,ke.colorSpace,D.isXRRenderTarget===!0),Qe=vt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Qe,ze,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(ue.__webglDepthRenderbuffer=r.createRenderbuffer(),ce(ue.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){t.bindTexture(r.TEXTURE_CUBE_MAP,_e.__webglTexture),$(r.TEXTURE_CUBE_MAP,C);for(let Pe=0;Pe<6;Pe++)if(C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)ne(ue.__webglFramebuffer[Pe][ke],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ke);else ne(ue.__webglFramebuffer[Pe],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);_(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Pe=0,ke=Se.length;Pe<ke;Pe++){const ft=Se[Pe],we=s.get(ft);t.bindTexture(r.TEXTURE_2D,we.__webglTexture),$(r.TEXTURE_2D,ft),ne(ue.__webglFramebuffer,D,ft,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,0),_(ft)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let Pe=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Pe,_e.__webglTexture),$(Pe,C),C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)ne(ue.__webglFramebuffer[ke],D,C,r.COLOR_ATTACHMENT0,Pe,ke);else ne(ue.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,Pe,0);_(C)&&m(Pe),t.unbindTexture()}D.depthBuffer&&ie(D)}function tt(D){const C=D.textures;for(let ue=0,_e=C.length;ue<_e;ue++){const Se=C[ue];if(_(Se)){const ge=L(D),qe=s.get(Se).__webglTexture;t.bindTexture(ge,qe),m(ge),t.unbindTexture()}}}const Rt=[],G=[];function cn(D){if(D.samples>0){if(ht(D)===!1){const C=D.textures,ue=D.width,_e=D.height;let Se=r.COLOR_BUFFER_BIT;const ge=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,qe=s.get(D),Pe=C.length>1;if(Pe)for(let ke=0;ke<C.length;ke++)t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ke=0;ke<C.length;ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Se|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Se|=r.STENCIL_BUFFER_BIT)),Pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,qe.__webglColorRenderbuffer[ke]);const ft=s.get(C[ke]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ft,0)}r.blitFramebuffer(0,0,ue,_e,0,0,ue,_e,Se,r.NEAREST),h===!0&&(Rt.length=0,G.length=0,Rt.push(r.COLOR_ATTACHMENT0+ke),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Rt.push(ge),G.push(ge),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,G)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Pe)for(let ke=0;ke<C.length;ke++){t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,qe.__webglColorRenderbuffer[ke]);const ft=s.get(C[ke]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,ft,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const C=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function vt(D){return Math.min(o.maxSamples,D.samples)}function ht(D){const C=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ke(D){const C=u.render.frame;v.get(D)!==C&&(v.set(D,C),D.update())}function bt(D,C){const ue=D.colorSpace,_e=D.format,Se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ue!==eo&&ue!==xr&&(At.getTransfer(ue)===Lt?(_e!==fi||Se!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ue)),C}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=Y,this.resetTextureUnits=ee,this.setTexture2D=he,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ht}function m1(r,e){function t(s,o=xr){let l;const u=At.getTransfer(o);if(s===ji)return r.UNSIGNED_BYTE;if(s===mf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===gf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Cg)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Ag)return r.BYTE;if(s===Rg)return r.SHORT;if(s===Jo)return r.UNSIGNED_SHORT;if(s===pf)return r.INT;if(s===Kr)return r.UNSIGNED_INT;if(s===Ei)return r.FLOAT;if(s===na)return r.HALF_FLOAT;if(s===bg)return r.ALPHA;if(s===Pg)return r.RGB;if(s===fi)return r.RGBA;if(s===Ng)return r.LUMINANCE;if(s===Lg)return r.LUMINANCE_ALPHA;if(s===Xs)return r.DEPTH_COMPONENT;if(s===Js)return r.DEPTH_STENCIL;if(s===vf)return r.RED;if(s===_f)return r.RED_INTEGER;if(s===Ig)return r.RG;if(s===xf)return r.RG_INTEGER;if(s===yf)return r.RGBA_INTEGER;if(s===Gl||s===jl||s===Wl||s===Xl)if(u===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Gl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Gl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Wl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ud||s===Fd||s===Od||s===kd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Ud)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Fd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Od)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===kd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bd||s===zd||s===Hd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Bd||s===zd)return u===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Hd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Vd||s===Gd||s===jd||s===Wd||s===Xd||s===qd||s===$d||s===Yd||s===Kd||s===Zd||s===Qd||s===Jd||s===ef||s===tf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Vd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Wd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Xd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===$d)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Zd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ef)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tf)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ql||s===nf||s===rf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===ql)return u===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===nf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===rf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dg||s===sf||s===of||s===af)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===ql)return l.COMPRESSED_RED_RGTC1_EXT;if(s===sf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===of)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===af)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Qs?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}const g1={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const _=t.getJointPose(T,s),m=this._getHandJoint(p,T);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const v=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],y=v.position.distanceTo(S.position),E=.02,M=.005;p.inputState.pinching&&y>E+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=E-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new Yo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Sn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!==s.depthNear||t.depthFar!==s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Mr({vertexShader:v1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new rc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y1 extends no{constructor(e,t){super();const s=this;let o=null,l=1,u=null,d="local-floor",h=1,p=null,v=null,S=null,y=null,E=null,M=null;const T=new x1,_=t.getContextAttributes();let m=null,L=null;const N=[],R=[],z=new lt;let I=null;const B=new ei;B.viewport=new Xt;const O=new ei;O.viewport=new Xt;const b=[B,O],A=new Hx;let F=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=N[W];return X===void 0&&(X=new yd,N[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=N[W];return X===void 0&&(X=new yd,N[W]=X),X.getGripSpace()},this.getHand=function(W){let X=N[W];return X===void 0&&(X=new yd,N[W]=X),X.getHandSpace()};function Y(W){const X=R.indexOf(W.inputSource);if(X===-1)return;const ne=N[X];ne!==void 0&&(ne.update(W.inputSource,W.frame,p||u),ne.dispatchEvent({type:W.type,data:W.inputSource}))}function j(){o.removeEventListener("select",Y),o.removeEventListener("selectstart",Y),o.removeEventListener("selectend",Y),o.removeEventListener("squeeze",Y),o.removeEventListener("squeezestart",Y),o.removeEventListener("squeezeend",Y),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",he);for(let W=0;W<N.length;W++){const X=R[W];X!==null&&(R[W]=null,N[W].disconnect(X))}F=null,ee=null,T.reset(),e.setRenderTarget(m),E=null,y=null,S=null,o=null,L=null,Ce.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){l=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){d=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(W){p=W},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return S},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",Y),o.addEventListener("selectstart",Y),o.addEventListener("selectend",Y),o.addEventListener("squeeze",Y),o.addEventListener("squeezestart",Y),o.addEventListener("squeezeend",Y),o.addEventListener("end",j),o.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(z),o.enabledFeatures!==void 0&&o.enabledFeatures.includes("layers")){let ne=null,ce=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?Js:Xs,ce=_.stencil?Qs:Kr);const ie={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};S=new XRWebGLBinding(o,t),y=S.createProjectionLayer(ie),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new Zr(y.textureWidth,y.textureHeight,{format:fi,type:ji,depthTexture:new Yg(y.textureWidth,y.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}else{const ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,ne),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new Zr(E.framebufferWidth,E.framebufferHeight,{format:fi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}L.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(d),Ce.setContext(o),Ce.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function he(W){for(let X=0;X<W.removed.length;X++){const ne=W.removed[X],ce=R.indexOf(ne);ce>=0&&(R[ce]=null,N[ce].disconnect(ne))}for(let X=0;X<W.added.length;X++){const ne=W.added[X];let ce=R.indexOf(ne);if(ce===-1){for(let ie=0;ie<N.length;ie++)if(ie>=R.length){R.push(ne),ce=ie;break}else if(R[ie]===null){R[ie]=ne,ce=ie;break}if(ce===-1)break}const xe=N[ce];xe&&xe.connect(ne)}}const ae=new Q,me=new Q;function H(W,X,ne){ae.setFromMatrixPosition(X.matrixWorld),me.setFromMatrixPosition(ne.matrixWorld);const ce=ae.distanceTo(me),xe=X.projectionMatrix.elements,ie=ne.projectionMatrix.elements,Ae=xe[14]/(xe[10]-1),Ye=xe[14]/(xe[10]+1),tt=(xe[9]+1)/xe[5],Rt=(xe[9]-1)/xe[5],G=(xe[8]-1)/xe[0],cn=(ie[8]+1)/ie[0],vt=Ae*G,ht=Ae*cn,Ke=ce/(-G+cn),bt=Ke*-G;if(X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(bt),W.translateZ(Ke),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Xe=Ae+Ke,D=Ye+Ke,C=vt-bt,ue=ht+(ce-bt),_e=tt*Ye/D*Xe,Se=Rt*Ye/D*Xe;W.projectionMatrix.makePerspective(C,ue,_e,Se,Xe,D),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Z(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let X=W.near,ne=W.far;T.texture!==null&&(T.depthNear>0&&(X=T.depthNear),T.depthFar>0&&(ne=T.depthFar)),A.near=O.near=B.near=X,A.far=O.far=B.far=ne,(F!==A.near||ee!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,ee=A.far),B.layers.mask=W.layers.mask|2,O.layers.mask=W.layers.mask|4,A.layers.mask=B.layers.mask|O.layers.mask;const ce=W.parent,xe=A.cameras;Z(A,ce);for(let ie=0;ie<xe.length;ie++)Z(xe[ie],ce);xe.length===2?H(A,B,O):A.projectionMatrix.copy(B.projectionMatrix),re(W,A,ce)};function re(W,X,ne){ne===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(ne.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ea*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&E===null))return h},this.setFoveation=function(W){h=W,y!==null&&(y.fixedFoveation=W),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=W)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let U=null;function $(W,X){if(v=X.getViewerPose(p||u),M=X,v!==null){const ne=v.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let ce=!1;ne.length!==A.cameras.length&&(A.cameras.length=0,ce=!0);for(let ie=0;ie<ne.length;ie++){const Ae=ne[ie];let Ye=null;if(E!==null)Ye=E.getViewport(Ae);else{const Rt=S.getViewSubImage(y,Ae);Ye=Rt.viewport,ie===0&&(e.setRenderTargetTextures(L,Rt.colorTexture,y.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(L))}let tt=b[ie];tt===void 0&&(tt=new ei,tt.layers.enable(ie),tt.viewport=new Xt,b[ie]=tt),tt.matrix.fromArray(Ae.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ae.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ie===0&&(A.matrix.copy(tt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ce===!0&&A.cameras.push(tt)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const ie=S.getDepthInformation(ne[0]);ie&&ie.isValid&&ie.texture&&T.init(e,ie,o.renderState)}}for(let ne=0;ne<N.length;ne++){const ce=R[ne],xe=N[ne];ce!==null&&xe!==void 0&&xe.update(ce,X,p||u)}U&&U(W,X),X.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:X}),M=null}const Ce=new ev;Ce.setAnimationLoop($),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}}const Gr=new Mi,S1=new Nt;function E1(r,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function s(_,m){m.color.getRGB(_.fogColor.value,Gg(r)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function o(_,m,L,N,R){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(_,m):m.isMeshToonMaterial?(l(_,m),S(_,m)):m.isMeshPhongMaterial?(l(_,m),v(_,m)):m.isMeshStandardMaterial?(l(_,m),y(_,m),m.isMeshPhysicalMaterial&&E(_,m,R)):m.isMeshMatcapMaterial?(l(_,m),M(_,m)):m.isMeshDepthMaterial?l(_,m):m.isMeshDistanceMaterial?(l(_,m),T(_,m)):m.isMeshNormalMaterial?l(_,m):m.isLineBasicMaterial?(u(_,m),m.isLineDashedMaterial&&d(_,m)):m.isPointsMaterial?h(_,m,L,N):m.isSpriteMaterial?p(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Fn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Fn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const L=e.get(m),N=L.envMap,R=L.envMapRotation;N&&(_.envMap.value=N,Gr.copy(R),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),_.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Gr)),_.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function u(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function d(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function h(_,m,L,N){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*L,_.scale.value=N*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function p(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function v(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function S(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function y(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function E(_,m,L){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=L.texture,_.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,m){m.matcap&&(_.matcap.value=m.matcap)}function T(_,m){const L=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(L.matrixWorld),_.nearDistance.value=L.shadow.camera.near,_.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function M1(r,e,t,s){let o={},l={},u=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,N){const R=N.program;s.uniformBlockBinding(L,R)}function p(L,N){let R=o[L.id];R===void 0&&(M(L),R=v(L),o[L.id]=R,L.addEventListener("dispose",_));const z=N.program;s.updateUBOMapping(L,z);const I=e.render.frame;l[L.id]!==I&&(y(L),l[L.id]=I)}function v(L){const N=S();L.__bindingPointIndex=N;const R=r.createBuffer(),z=L.__size,I=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,z,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,R),R}function S(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const N=o[L.id],R=L.uniforms,z=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let I=0,B=R.length;I<B;I++){const O=Array.isArray(R[I])?R[I]:[R[I]];for(let b=0,A=O.length;b<A;b++){const F=O[b];if(E(F,I,b,z)===!0){const ee=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let j=0;for(let he=0;he<Y.length;he++){const ae=Y[he],me=T(ae);typeof ae=="number"||typeof ae=="boolean"?(F.__data[0]=ae,r.bufferSubData(r.UNIFORM_BUFFER,ee+j,F.__data)):ae.isMatrix3?(F.__data[0]=ae.elements[0],F.__data[1]=ae.elements[1],F.__data[2]=ae.elements[2],F.__data[3]=0,F.__data[4]=ae.elements[3],F.__data[5]=ae.elements[4],F.__data[6]=ae.elements[5],F.__data[7]=0,F.__data[8]=ae.elements[6],F.__data[9]=ae.elements[7],F.__data[10]=ae.elements[8],F.__data[11]=0):(ae.toArray(F.__data,j),j+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ee,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(L,N,R,z){const I=L.value,B=N+"_"+R;if(z[B]===void 0)return typeof I=="number"||typeof I=="boolean"?z[B]=I:z[B]=I.clone(),!0;{const O=z[B];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return z[B]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function M(L){const N=L.uniforms;let R=0;const z=16;for(let B=0,O=N.length;B<O;B++){const b=Array.isArray(N[B])?N[B]:[N[B]];for(let A=0,F=b.length;A<F;A++){const ee=b[A],Y=Array.isArray(ee.value)?ee.value:[ee.value];for(let j=0,he=Y.length;j<he;j++){const ae=Y[j],me=T(ae),H=R%z,Z=H%me.boundary,re=H+Z;R+=Z,re!==0&&z-re<me.storage&&(R+=z-re),ee.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=R,R+=me.storage}}}const I=R%z;return I>0&&(R+=z-I),L.__size=R,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function _(L){const N=L.target;N.removeEventListener("dispose",_);const R=u.indexOf(N.__bindingPointIndex);u.splice(R,1),r.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function m(){for(const L in o)r.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:p,dispose:m}}class T1{constructor(e={}){const{canvas:t=Z0(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=u;const M=new Uint32Array(4),T=new Int32Array(4);let _=null,m=null;const L=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=Sr,this.toneMappingExposure=1;const R=this;let z=!1,I=0,B=0,O=null,b=-1,A=null;const F=new Xt,ee=new Xt;let Y=null;const j=new yt(0);let he=0,ae=t.width,me=t.height,H=1,Z=null,re=null;const U=new Xt(0,0,ae,me),$=new Xt(0,0,ae,me);let Ce=!1;const W=new Tf;let X=!1,ne=!1;this.transmissionResolutionScale=1;const ce=new Nt,xe=new Nt,ie=new Q,Ae=new Xt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Rt(){return O===null?H:1}let G=s;function cn(P,J){return t.getContext(P,J)}try{const P={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hf}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),G===null){const J="webgl2";if(G=cn(J,P),G===null)throw cn(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let vt,ht,Ke,bt,Xe,D,C,ue,_e,Se,ge,qe,Pe,ke,ft,we,ze,Qe,it,He,pt,ot,Ct,K;function Ne(){vt=new IE(G),vt.init(),ot=new m1(G,vt),ht=new RE(G,vt,e,ot),Ke=new h1(G,vt),ht.reverseDepthBuffer&&y&&Ke.buffers.depth.setReversed(!0),bt=new FE(G),Xe=new e1,D=new p1(G,vt,Ke,Xe,ht,ot,bt),C=new bE(R),ue=new LE(R),_e=new Gx(G),Ct=new wE(G,_e),Se=new DE(G,_e,bt,Ct),ge=new kE(G,Se,_e,bt),it=new OE(G,ht,D),we=new CE(Xe),qe=new JM(R,C,ue,vt,ht,Ct,we),Pe=new E1(R,Xe),ke=new n1,ft=new l1(vt),Qe=new TE(R,C,ue,Ke,ge,E,h),ze=new d1(R,ge,ht),K=new M1(G,bt,ht,Ke),He=new AE(G,vt,bt),pt=new UE(G,vt,bt),bt.programs=qe.programs,R.capabilities=ht,R.extensions=vt,R.properties=Xe,R.renderLists=ke,R.shadowMap=ze,R.state=Ke,R.info=bt}Ne();const pe=new y1(R,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const P=vt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=vt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(ae,me,!1))},this.getSize=function(P){return P.set(ae,me)},this.setSize=function(P,J,de=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=P,me=J,t.width=Math.floor(P*H),t.height=Math.floor(J*H),de===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(ae*H,me*H).floor()},this.setDrawingBufferSize=function(P,J,de){ae=P,me=J,H=de,t.width=Math.floor(P*de),t.height=Math.floor(J*de),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(U)},this.setViewport=function(P,J,de,oe){P.isVector4?U.set(P.x,P.y,P.z,P.w):U.set(P,J,de,oe),Ke.viewport(F.copy(U).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy($)},this.setScissor=function(P,J,de,oe){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,J,de,oe),Ke.scissor(ee.copy($).multiplyScalar(H).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){Ke.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(P=!0,J=!0,de=!0){let oe=0;if(P){let te=!1;if(O!==null){const Te=O.texture.format;te=Te===yf||Te===xf||Te===_f}if(te){const Te=O.texture.type,Le=Te===ji||Te===Kr||Te===Jo||Te===Qs||Te===mf||Te===gf,Fe=Qe.getClearColor(),Ve=Qe.getClearAlpha(),rt=Fe.r,nt=Fe.g,je=Fe.b;Le?(M[0]=rt,M[1]=nt,M[2]=je,M[3]=Ve,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=rt,T[1]=nt,T[2]=je,T[3]=Ve,G.clearBufferiv(G.COLOR,0,T))}else oe|=G.COLOR_BUFFER_BIT}J&&(oe|=G.DEPTH_BUFFER_BIT),de&&(oe|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Qe.dispose(),ke.dispose(),ft.dispose(),Xe.dispose(),C.dispose(),ue.dispose(),ge.dispose(),Ct.dispose(),K.dispose(),qe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",es),pe.removeEventListener("sessionend",Wi),Ti.stop()};function ve(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const P=bt.autoReset,J=ze.enabled,de=ze.autoUpdate,oe=ze.needsUpdate,te=ze.type;Ne(),bt.autoReset=P,ze.enabled=J,ze.autoUpdate=de,ze.needsUpdate=oe,ze.type=te}function De(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function at(P){const J=P.target;J.removeEventListener("dispose",at),Ut(J)}function Ut(P){Zt(P),Xe.remove(P)}function Zt(P){const J=Xe.get(P).programs;J!==void 0&&(J.forEach(function(de){qe.releaseProgram(de)}),P.isShaderMaterial&&qe.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,de,oe,te,Te){J===null&&(J=Ye);const Le=te.isMesh&&te.matrixWorld.determinant()<0,Fe=aa(P,J,de,oe,te);Ke.setMaterial(oe,Le);let Ve=de.index,rt=1;if(oe.wireframe===!0){if(Ve=Se.getWireframeAttribute(de),Ve===void 0)return;rt=2}const nt=de.drawRange,je=de.attributes.position;let xt=nt.start*rt,ct=(nt.start+nt.count)*rt;Te!==null&&(xt=Math.max(xt,Te.start*rt),ct=Math.min(ct,(Te.start+Te.count)*rt)),Ve!==null?(xt=Math.max(xt,0),ct=Math.min(ct,Ve.count)):je!=null&&(xt=Math.max(xt,0),ct=Math.min(ct,je.count));const Gt=ct-xt;if(Gt<0||Gt===1/0)return;Ct.setup(te,oe,Fe,de,Ve);let kt,St=He;if(Ve!==null&&(kt=_e.get(Ve),St=pt,St.setIndex(kt)),te.isMesh)oe.wireframe===!0?(Ke.setLineWidth(oe.wireframeLinewidth*Rt()),St.setMode(G.LINES)):St.setMode(G.TRIANGLES);else if(te.isLine){let Ze=oe.linewidth;Ze===void 0&&(Ze=1),Ke.setLineWidth(Ze*Rt()),te.isLineSegments?St.setMode(G.LINES):te.isLineLoop?St.setMode(G.LINE_LOOP):St.setMode(G.LINE_STRIP)}else te.isPoints?St.setMode(G.POINTS):te.isSprite&&St.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)St.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Ze=te._multiDrawStarts,jt=te._multiDrawCounts,_t=te._multiDrawCount,hn=Ve?_e.get(Ve).bytesPerElement:1,qi=Xe.get(oe).currentProgram.getUniforms();for(let Tn=0;Tn<_t;Tn++)qi.setValue(G,"_gl_DrawID",Tn),St.render(Ze[Tn]/hn,jt[Tn])}else if(te.isInstancedMesh)St.renderInstances(xt,Gt,te.count);else if(de.isInstancedBufferGeometry){const Ze=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,jt=Math.min(de.instanceCount,Ze);St.renderInstances(xt,Gt,jt)}else St.render(xt,Gt)};function Et(P,J,de){P.transparent===!0&&P.side===yi&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,ts(P,J,de),P.side=Er,P.needsUpdate=!0,ts(P,J,de),P.side=yi):ts(P,J,de)}this.compile=function(P,J,de=null){de===null&&(de=P),m=ft.get(de),m.init(J),N.push(m),de.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),P!==de&&P.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights();const oe=new Set;return P.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Te=te.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){const Fe=Te[Le];Et(Fe,de,te),oe.add(Fe)}else Et(Te,de,te),oe.add(Te)}),N.pop(),m=null,oe},this.compileAsync=function(P,J,de=null){const oe=this.compile(P,J,de);return new Promise(te=>{function Te(){if(oe.forEach(function(Le){Xe.get(Le).currentProgram.isReady()&&oe.delete(Le)}),oe.size===0){te(P);return}setTimeout(Te,10)}vt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let bn=null;function Mn(P){bn&&bn(P)}function es(){Ti.stop()}function Wi(){Ti.start()}const Ti=new ev;Ti.setAnimationLoop(Mn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(P){bn=P,pe.setAnimationLoop(P),P===null?Ti.stop():Ti.start()},pe.addEventListener("sessionstart",es),pe.addEventListener("sessionend",Wi),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(J),J=pe.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,J,O),m=ft.get(P,N.length),m.init(J),N.push(m),xe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(xe),ne=this.localClippingEnabled,X=we.init(this.clippingPlanes,ne),_=ke.get(P,L.length),_.init(),L.push(_),pe.enabled===!0&&pe.isPresenting===!0){const Te=R.xr.getDepthSensingMesh();Te!==null&&wi(Te,J,-1/0,R.sortObjects)}wi(P,J,0,R.sortObjects),_.finish(),R.sortObjects===!0&&_.sort(Z,re),tt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,tt&&Qe.addToRenderList(_,P),this.info.render.frame++,X===!0&&we.beginShadows();const de=m.state.shadowsArray;ze.render(de,P,J),X===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=_.opaque,te=_.transmissive;if(m.setupLights(),J.isArrayCamera){const Te=J.cameras;if(te.length>0)for(let Le=0,Fe=Te.length;Le<Fe;Le++){const Ve=Te[Le];wr(oe,te,P,Ve)}tt&&Qe.render(P);for(let Le=0,Fe=Te.length;Le<Fe;Le++){const Ve=Te[Le];Tr(_,P,Ve,Ve.viewport)}}else te.length>0&&wr(oe,te,P,J),tt&&Qe.render(P),Tr(_,P,J);O!==null&&B===0&&(D.updateMultisampleRenderTarget(O),D.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(R,P,J),Ct.resetDefaultState(),b=-1,A=null,N.pop(),N.length>0?(m=N[N.length-1],X===!0&&we.setGlobalState(R.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?_=L[L.length-1]:_=null};function wi(P,J,de,oe){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){oe&&Ae.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xe);const Le=ge.update(P),Fe=P.material;Fe.visible&&_.push(P,Le,Fe,de,Ae.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){const Le=ge.update(P),Fe=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ae.copy(P.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ae.copy(Le.boundingSphere.center)),Ae.applyMatrix4(P.matrixWorld).applyMatrix4(xe)),Array.isArray(Fe)){const Ve=Le.groups;for(let rt=0,nt=Ve.length;rt<nt;rt++){const je=Ve[rt],xt=Fe[je.materialIndex];xt&&xt.visible&&_.push(P,Le,xt,de,Ae.z,je)}}else Fe.visible&&_.push(P,Le,Fe,de,Ae.z,null)}}const Te=P.children;for(let Le=0,Fe=Te.length;Le<Fe;Le++)wi(Te[Le],J,de,oe)}function Tr(P,J,de,oe){const te=P.opaque,Te=P.transmissive,Le=P.transparent;m.setupLightsView(de),X===!0&&we.setGlobalState(R.clippingPlanes,de),oe&&Ke.viewport(F.copy(oe)),te.length>0&&Xi(te,J,de),Te.length>0&&Xi(Te,J,de),Le.length>0&&Xi(Le,J,de),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function wr(P,J,de,oe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Zr(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?na:ji,minFilter:Yr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Te=m.state.transmissionRenderTarget[oe.id],Le=oe.viewport||F;Te.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const Fe=R.getRenderTarget();R.setRenderTarget(Te),R.getClearColor(j),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),tt&&Qe.render(de);const Ve=R.toneMapping;R.toneMapping=Sr;const rt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),X===!0&&we.setGlobalState(R.clippingPlanes,oe),Xi(P,de,oe),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),vt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let je=0,xt=J.length;je<xt;je++){const ct=J[je],Gt=ct.object,kt=ct.geometry,St=ct.material,Ze=ct.group;if(St.side===yi&&Gt.layers.test(oe.layers)){const jt=St.side;St.side=Fn,St.needsUpdate=!0,sa(Gt,de,oe,kt,St,Ze),St.side=jt,St.needsUpdate=!0,nt=!0}}nt===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}R.setRenderTarget(Fe),R.setClearColor(j,he),rt!==void 0&&(oe.viewport=rt),R.toneMapping=Ve}function Xi(P,J,de){const oe=J.isScene===!0?J.overrideMaterial:null;for(let te=0,Te=P.length;te<Te;te++){const Le=P[te],Fe=Le.object,Ve=Le.geometry,rt=oe===null?Le.material:oe,nt=Le.group;Fe.layers.test(de.layers)&&sa(Fe,J,de,Ve,rt,nt)}}function sa(P,J,de,oe,te,Te){P.onBeforeRender(R,J,de,oe,te,Te),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(R,J,de,oe,P,Te),te.transparent===!0&&te.side===yi&&te.forceSinglePass===!1?(te.side=Fn,te.needsUpdate=!0,R.renderBufferDirect(de,J,oe,te,P,Te),te.side=Er,te.needsUpdate=!0,R.renderBufferDirect(de,J,oe,te,P,Te),te.side=yi):R.renderBufferDirect(de,J,oe,te,P,Te),P.onAfterRender(R,J,de,oe,te,Te)}function ts(P,J,de){J.isScene!==!0&&(J=Ye);const oe=Xe.get(P),te=m.state.lights,Te=m.state.shadowsArray,Le=te.state.version,Fe=qe.getParameters(P,te.state,Te,J,de),Ve=qe.getProgramCacheKey(Fe);let rt=oe.programs;oe.environment=P.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(P.isMeshStandardMaterial?ue:C).get(P.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,rt===void 0&&(P.addEventListener("dispose",at),rt=new Map,oe.programs=rt);let nt=rt.get(Ve);if(nt!==void 0){if(oe.currentProgram===nt&&oe.lightsStateVersion===Le)return hi(P,Fe),nt}else Fe.uniforms=qe.getUniforms(P),P.onBeforeCompile(Fe,R),nt=qe.acquireProgram(Fe,Ve),rt.set(Ve,nt),oe.uniforms=Fe.uniforms;const je=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=we.uniform),hi(P,Fe),oe.needsLights=oc(P),oe.lightsStateVersion=Le,oe.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.directionalShadowMap.value=te.state.directionalShadowMap,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotShadowMap.value=te.state.spotShadowMap,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMap.value=te.state.pointShadowMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),oe.currentProgram=nt,oe.uniformsList=null,nt}function oa(P){if(P.uniformsList===null){const J=P.currentProgram.getUniforms();P.uniformsList=$l.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function hi(P,J){const de=Xe.get(P);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function aa(P,J,de,oe,te){J.isScene!==!0&&(J=Ye),D.resetTextureUnits();const Te=J.fog,Le=oe.isMeshStandardMaterial?J.environment:null,Fe=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:eo,Ve=(oe.isMeshStandardMaterial?ue:C).get(oe.envMap||Le),rt=oe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,nt=!!de.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),je=!!de.morphAttributes.position,xt=!!de.morphAttributes.normal,ct=!!de.morphAttributes.color;let Gt=Sr;oe.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Gt=R.toneMapping);const kt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,St=kt!==void 0?kt.length:0,Ze=Xe.get(oe),jt=m.state.lights;if(X===!0&&(ne===!0||P!==A)){const un=P===A&&oe.id===b;we.setState(oe,P,un)}let _t=!1;oe.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==jt.state.version||Ze.outputColorSpace!==Fe||te.isBatchedMesh&&Ze.batching===!1||!te.isBatchedMesh&&Ze.batching===!0||te.isBatchedMesh&&Ze.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Ze.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Ze.instancing===!1||!te.isInstancedMesh&&Ze.instancing===!0||te.isSkinnedMesh&&Ze.skinning===!1||!te.isSkinnedMesh&&Ze.skinning===!0||te.isInstancedMesh&&Ze.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ze.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ze.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ze.instancingMorph===!1&&te.morphTexture!==null||Ze.envMap!==Ve||oe.fog===!0&&Ze.fog!==Te||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==we.numPlanes||Ze.numIntersection!==we.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==nt||Ze.morphTargets!==je||Ze.morphNormals!==xt||Ze.morphColors!==ct||Ze.toneMapping!==Gt||Ze.morphTargetsCount!==St)&&(_t=!0):(_t=!0,Ze.__version=oe.version);let hn=Ze.currentProgram;_t===!0&&(hn=ts(oe,J,te));let qi=!1,Tn=!1,Ai=!1;const It=hn.getUniforms(),pn=Ze.uniforms;if(Ke.useProgram(hn.program)&&(qi=!0,Tn=!0,Ai=!0),oe.id!==b&&(b=oe.id,Tn=!0),qi||A!==P){Ke.buffers.depth.getReversed()?(ce.copy(P.projectionMatrix),J0(ce),ex(ce),It.setValue(G,"projectionMatrix",ce)):It.setValue(G,"projectionMatrix",P.projectionMatrix),It.setValue(G,"viewMatrix",P.matrixWorldInverse);const rn=It.map.cameraPosition;rn!==void 0&&rn.setValue(G,ie.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&It.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Tn=!0,Ai=!0)}if(te.isSkinnedMesh){It.setOptional(G,te,"bindMatrix"),It.setOptional(G,te,"bindMatrixInverse");const un=te.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),It.setValue(G,"boneTexture",un.boneTexture,D))}te.isBatchedMesh&&(It.setOptional(G,te,"batchingTexture"),It.setValue(G,"batchingTexture",te._matricesTexture,D),It.setOptional(G,te,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",te._indirectTexture,D),It.setOptional(G,te,"batchingColorTexture"),te._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",te._colorsTexture,D));const nn=de.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&it.update(te,de,hn),(Tn||Ze.receiveShadow!==te.receiveShadow)&&(Ze.receiveShadow=te.receiveShadow,It.setValue(G,"receiveShadow",te.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(pn.envMap.value=Ve,pn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(pn.envMapIntensity.value=J.environmentIntensity),Tn&&(It.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&la(pn,Ai),Te&&oe.fog===!0&&Pe.refreshFogUniforms(pn,Te),Pe.refreshMaterialUniforms(pn,oe,H,me,m.state.transmissionRenderTarget[P.id]),$l.upload(G,oa(Ze),pn,D)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&($l.upload(G,oa(Ze),pn,D),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&It.setValue(G,"center",te.center),It.setValue(G,"modelViewMatrix",te.modelViewMatrix),It.setValue(G,"normalMatrix",te.normalMatrix),It.setValue(G,"modelMatrix",te.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const un=oe.uniformsGroups;for(let rn=0,Mt=un.length;rn<Mt;rn++){const pi=un[rn];K.update(pi,hn),K.bind(pi,hn)}}return hn}function la(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function oc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,J,de){Xe.get(P.texture).__webglTexture=J,Xe.get(P.depthTexture).__webglTexture=de;const oe=Xe.get(P);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=de===void 0,oe.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,J){const de=Xe.get(P);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0};const ca=G.createFramebuffer();this.setRenderTarget=function(P,J=0,de=0){O=P,I=J,B=de;let oe=!0,te=null,Te=!1,Le=!1;if(P){const Ve=Xe.get(P);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(G.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Ve.__hasExternalTextures)D.rebindTextures(P,Xe.get(P.texture).__webglTexture,Xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const je=P.depthTexture;if(Ve.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const rt=P.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Le=!0);const nt=Xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[J])?te=nt[J][de]:te=nt[J],Te=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?te=Xe.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?te=nt[de]:te=nt,F.copy(P.viewport),ee.copy(P.scissor),Y=P.scissorTest}else F.copy(U).multiplyScalar(H).floor(),ee.copy($).multiplyScalar(H).floor(),Y=Ce;if(de!==0&&(te=ca),Ke.bindFramebuffer(G.FRAMEBUFFER,te)&&oe&&Ke.drawBuffers(P,te),Ke.viewport(F),Ke.scissor(ee),Ke.setScissorTest(Y),Te){const Ve=Xe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ve.__webglTexture,de)}else if(Le){const Ve=Xe.get(P.texture),rt=J;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.__webglTexture,de,rt)}else if(P!==null&&de!==0){const Ve=Xe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ve.__webglTexture,de)}b=-1},this.readRenderTargetPixels=function(P,J,de,oe,te,Te,Le){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){Ke.bindFramebuffer(G.FRAMEBUFFER,Fe);try{const Ve=P.texture,rt=Ve.format,nt=Ve.type;if(!ht.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-oe&&de>=0&&de<=P.height-te&&G.readPixels(J,de,oe,te,ot.convert(rt),ot.convert(nt),Te)}finally{const Ve=O!==null?Xe.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,J,de,oe,te,Te,Le){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){const Ve=P.texture,rt=Ve.format,nt=Ve.type;if(!ht.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=P.width-oe&&de>=0&&de<=P.height-te){Ke.bindFramebuffer(G.FRAMEBUFFER,Fe);const je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(J,de,oe,te,ot.convert(rt),ot.convert(nt),0);const xt=O!==null?Xe.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,xt);const ct=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Q0(G,ct,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.deleteBuffer(je),G.deleteSync(ct),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,J=null,de=0){P.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,P=arguments[1]);const oe=Math.pow(2,-de),te=Math.floor(P.image.width*oe),Te=Math.floor(P.image.height*oe),Le=J!==null?J.x:0,Fe=J!==null?J.y:0;D.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,de,0,0,Le,Fe,te,Te),Ke.unbindTexture()};const ua=G.createFramebuffer(),da=G.createFramebuffer();this.copyTextureToTexture=function(P,J,de=null,oe=null,te=0,Te=null){P.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1],J=arguments[2],Te=arguments[3]||0,de=null),Te===null&&(te!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=te,te=0):Te=0);let Le,Fe,Ve,rt,nt,je,xt,ct,Gt;const kt=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(de!==null)Le=de.max.x-de.min.x,Fe=de.max.y-de.min.y,Ve=de.isBox3?de.max.z-de.min.z:1,rt=de.min.x,nt=de.min.y,je=de.isBox3?de.min.z:0;else{const nn=Math.pow(2,-te);Le=Math.floor(kt.width*nn),Fe=Math.floor(kt.height*nn),P.isDataArrayTexture?Ve=kt.depth:P.isData3DTexture?Ve=Math.floor(kt.depth*nn):Ve=1,rt=0,nt=0,je=0}oe!==null?(xt=oe.x,ct=oe.y,Gt=oe.z):(xt=0,ct=0,Gt=0);const St=ot.convert(J.format),Ze=ot.convert(J.type);let jt;J.isData3DTexture?(D.setTexture3D(J,0),jt=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(D.setTexture2DArray(J,0),jt=G.TEXTURE_2D_ARRAY):(D.setTexture2D(J,0),jt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const _t=G.getParameter(G.UNPACK_ROW_LENGTH),hn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),qi=G.getParameter(G.UNPACK_SKIP_PIXELS),Tn=G.getParameter(G.UNPACK_SKIP_ROWS),Ai=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,kt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,kt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,rt),G.pixelStorei(G.UNPACK_SKIP_ROWS,nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,je);const It=P.isDataArrayTexture||P.isData3DTexture,pn=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){const nn=Xe.get(P),un=Xe.get(J),rn=Xe.get(nn.__renderTarget),Mt=Xe.get(un.__renderTarget);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pi=0;pi<Ve;pi++)It&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,te,je+pi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(J).__webglTexture,Te,Gt+pi)),G.blitFramebuffer(rt,nt,Le,Fe,xt,ct,Le,Fe,G.DEPTH_BUFFER_BIT,G.NEAREST);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||P.isRenderTargetTexture||Xe.has(P)){const nn=Xe.get(P),un=Xe.get(J);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,ua),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,da);for(let rn=0;rn<Ve;rn++)It?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nn.__webglTexture,te,je+rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,nn.__webglTexture,te),pn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,Te,Gt+rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,Te),te!==0?G.blitFramebuffer(rt,nt,Le,Fe,xt,ct,Le,Fe,G.COLOR_BUFFER_BIT,G.NEAREST):pn?G.copyTexSubImage3D(jt,Te,xt,ct,Gt+rn,rt,nt,Le,Fe):G.copyTexSubImage2D(jt,Te,xt,ct,rt,nt,Le,Fe);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else pn?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(jt,Te,xt,ct,Gt,Le,Fe,Ve,St,Ze,kt.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(jt,Te,xt,ct,Gt,Le,Fe,Ve,St,kt.data):G.texSubImage3D(jt,Te,xt,ct,Gt,Le,Fe,Ve,St,Ze,kt):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,xt,ct,Le,Fe,St,Ze,kt.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,xt,ct,kt.width,kt.height,St,kt.data):G.texSubImage2D(G.TEXTURE_2D,Te,xt,ct,Le,Fe,St,Ze,kt);G.pixelStorei(G.UNPACK_ROW_LENGTH,_t),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,hn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,qi),G.pixelStorei(G.UNPACK_SKIP_ROWS,Tn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ai),Te===0&&J.generateMipmaps&&G.generateMipmap(jt),Ke.unbindTexture()},this.copyTextureToTexture3D=function(P,J,de=null,oe=null,te=0){return P.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,oe=arguments[1]||null,P=arguments[2],J=arguments[3],te=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,J,de,oe,te)},this.initRenderTarget=function(P){Xe.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),Ke.unbindTexture()},this.resetState=function(){I=0,B=0,O=null,Ke.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}function w1(r,e,t){const s=e==="dark",o={fill:s?"#24221e":"#f8f5ee",fg:s?"#ece7de":"#181715",rim:t?s?"#ec5b3f":"#c22e19":s?"rgba(236, 231, 222, 0.78)":"rgba(24, 23, 21, 0.72)"};return{"co:NVDA":{fill:s?"#4d8814":"#3a6e11",fg:"#ffffff",rim:o.rim},"co:TSMC":{fill:"#9f231a",fg:"#ffffff",rim:o.rim},"co:INTC":{fill:"#1259a6",fg:"#ffffff",rim:o.rim},"co:SAMSUNG":{fill:"#16358f",fg:"#ffffff",rim:o.rim},"co:WMT":{fill:"#0b539b",fg:"#f6b922",rim:o.rim},"co:GE":{fill:"#104e8e",fg:"#ffffff",rim:o.rim},"co:JNJ":{fill:"#be1e24",fg:"#ffffff",rim:o.rim},"co:PFE":{fill:"#0d5bb8",fg:"#ffffff",rim:o.rim},"co:XOM":{fill:"#b82025",fg:"#ffffff",rim:o.rim},"co:YOUTUBE":{fill:"#c8201a",fg:"#ffffff",rim:o.rim},"co:LINKEDIN":{fill:"#0e61b5",fg:"#ffffff",rim:o.rim},"co:INSTAGRAM":{fill:"#b32863",fg:"#ffffff",rim:o.rim},"co:MOBILEYE":{fill:"#14667d",fg:"#ffffff",rim:o.rim},"co:WHOLE_FOODS":{fill:"#1f5e39",fg:"#f2ede3",rim:o.rim}}[r]??o}function A1(r,e,t){r.fillStyle=e,r.beginPath(),r.moveTo(128,92),r.bezierCurveTo(106,80,74,96,76,134),r.bezierCurveTo(78,168,102,192,118,190),r.bezierCurveTo(124,189,126,185,128,185),r.bezierCurveTo(130,185,133,189,139,190),r.bezierCurveTo(155,192,178,168,180,136),r.bezierCurveTo(182,98,152,80,128,92),r.closePath(),r.fill(),r.fillStyle=t,r.beginPath(),r.arc(178,128,22,0,Math.PI*2),r.fill(),r.fillStyle=e,r.beginPath(),r.ellipse(139,71,16,7.5,-Math.PI/4,0,Math.PI*2),r.fill()}function mg(r,e,t){r.fillStyle=e,r.beginPath(),r.moveTo(58,128),r.quadraticCurveTo(128,66,198,128),r.quadraticCurveTo(128,190,58,128),r.closePath(),r.fill(),r.fillStyle=t,r.beginPath(),r.arc(128,128,30,0,Math.PI*2),r.fill(),r.strokeStyle=e,r.lineWidth=8.5,r.lineCap="round",r.beginPath(),r.arc(128,128,17,.2,Math.PI*1.55),r.stroke(),r.fillStyle=e,r.beginPath(),r.arc(128,128,7,0,Math.PI*2),r.fill()}function R1(r,e){const s=e==="dark"?["#f25022","#7fba00","#00a4ef","#ffb900"]:["#d93e18","#5c9c14","#0e78c8","#e29909"],o=44,l=8,u=128-o-l/2,d=128-o-l/2;r.fillStyle=s[0],r.fillRect(u,d,o,o),r.fillStyle=s[1],r.fillRect(u+o+l,d,o,o),r.fillStyle=s[2],r.fillRect(u,d+o+l,o,o),r.fillStyle=s[3],r.fillRect(u+o+l,d+o+l,o,o)}function C1(r,e){const t=e==="dark",s=t?"#4285f4":"#2563d8",o=t?"#ea4335":"#c93224",l=t?"#fbbc05":"#dba006",u=t?"#34a853":"#228740",d=46;r.lineWidth=22,r.lineCap="butt",r.strokeStyle=s,r.beginPath(),r.arc(128,128,d,-.1,.85),r.stroke(),r.strokeStyle=u,r.beginPath(),r.arc(128,128,d,.82,2.38),r.stroke(),r.strokeStyle=l,r.beginPath(),r.arc(128,128,d,2.35,3.85),r.stroke(),r.strokeStyle=o,r.beginPath(),r.arc(128,128,d,3.82,5.52),r.stroke(),r.fillStyle=s,r.fillRect(128,117,56,22)}function b1(r,e){r.strokeStyle=e==="dark"?"#4fa3ff":"#0866ff",r.lineWidth=14,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(128,128),r.bezierCurveTo(104,80,56,94,56,136),r.bezierCurveTo(56,174,92,176,120,134),r.bezierCurveTo(150,88,200,88,200,136),r.bezierCurveTo(200,176,158,174,128,128),r.stroke()}function P1(r,e,t){r.fillStyle=e,r.font="700 84px Georgia, serif",r.textAlign="center",r.textBaseline="middle",r.fillText("a",128,108);const s=t==="dark"?"#ff9900":"#d97706";r.strokeStyle=s,r.lineWidth=11,r.lineCap="round",r.beginPath(),r.moveTo(74,158),r.quadraticCurveTo(128,190,180,154),r.stroke(),r.fillStyle=s,r.beginPath(),r.moveTo(164,149),r.lineTo(186,152),r.lineTo(176,172),r.closePath(),r.fill()}function N1(r,e){r.fillStyle=e==="dark"?"#ef4444":"#c2231c",r.beginPath(),r.moveTo(64,84),r.quadraticCurveTo(128,66,192,84),r.lineTo(184,96),r.quadraticCurveTo(128,82,72,96),r.closePath(),r.fill(),r.beginPath(),r.moveTo(82,101),r.quadraticCurveTo(128,91,174,101),r.lineTo(160,111),r.quadraticCurveTo(128,103,96,111),r.closePath(),r.fill(),r.beginPath(),r.moveTo(114,106),r.lineTo(142,106),r.lineTo(128,198),r.closePath(),r.fill()}function L1(r,e,t){r.strokeStyle="rgba(255,255,255,0.36)",r.lineWidth=3,[-48,-24,0,24,48].forEach(s=>{r.beginPath(),r.moveTo(62,128+s),r.lineTo(194,128+s),r.stroke(),r.beginPath(),r.moveTo(128+s,62),r.lineTo(128+s,194),r.stroke()}),r.fillStyle=t,r.fillRect(58,103,140,50),r.strokeStyle=e,r.lineWidth=4,r.strokeRect(58,103,140,50),r.fillStyle=e,r.font="800 40px monospace",r.textAlign="center",r.textBaseline="middle",r.fillText("tsmc",128,129)}function I1(r,e){r.fillStyle=e==="dark"?"#38d39f":"#125c47",r.beginPath(),r.moveTo(76,76),r.lineTo(180,76),r.lineTo(180,180),r.lineTo(150,150),r.lineTo(150,106),r.lineTo(106,106),r.closePath(),r.fill(),r.beginPath(),r.moveTo(76,120),r.lineTo(106,120),r.lineTo(106,150),r.lineTo(136,150),r.lineTo(136,180),r.lineTo(76,180),r.closePath(),r.fill()}function D1(r,e){r.strokeStyle=e,r.lineWidth=6.5,r.beginPath(),r.ellipse(128,128,72,44,-.18,0,Math.PI*2),r.stroke(),r.fillStyle=e,r.font="800 42px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("intel",128,130)}function U1(r,e,t){r.save(),r.translate(128,128),r.rotate(-.18),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,78,42,0,0,Math.PI*2),r.fill(),r.fillStyle=t,r.font="800 28px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("SAMSUNG",0,1),r.restore()}function F1(r,e,t){const s=e==="dark"?"#4d9ef0":"#1256a0";r.fillStyle=s;for(let o=0;o<4;o++)r.save(),r.translate(128,128),r.rotate(o*Math.PI/2),r.beginPath(),r.moveTo(-26,-54),r.lineTo(26,-54),r.lineTo(44,-30),r.lineTo(-14,-30),r.closePath(),r.fill(),r.restore();r.fillStyle=t,r.font="800 22px monospace",r.textAlign="center",r.textBaseline="middle",r.fillText("JPM",128,129)}function O1(r,e){const t=e==="dark"?"#ef4444":"#c41e22",s=e==="dark"?"#5ea1f2":"#0f4c92";r.lineWidth=11,r.lineCap="round",r.strokeStyle=s;for(let o=0;o<3;o++)r.beginPath(),r.moveTo(64+o*16,152-o*18),r.lineTo(114+o*10,126-o*18),r.stroke();r.strokeStyle=t;for(let o=0;o<3;o++)r.beginPath(),r.moveTo(122+o*8,168-o*18),r.lineTo(188-o*8,134-o*18),r.stroke()}function k1(r,e){const t=e==="dark"?"#5ca2f5":"#154b94";r.strokeStyle=t,r.lineWidth=8.5,r.beginPath(),r.arc(128,128,52,0,Math.PI*2),r.stroke(),r.fillStyle=t,r.beginPath(),r.moveTo(58,168),r.lineTo(196,76),r.lineTo(142,136),r.lineTo(176,160),r.lineTo(118,146),r.closePath(),r.fill()}function B1(r,e){const t=e==="dark"?"#4d9ae6":"#0e529a",s=e==="dark"?"#ef4e45":"#c2241c";r.fillStyle=t,r.beginPath(),r.moveTo(74,76),r.lineTo(128,104),r.lineTo(182,76),r.lineTo(182,112),r.lineTo(128,140),r.lineTo(74,112),r.closePath(),r.fill(),r.fillStyle=s,r.beginPath(),r.moveTo(74,122),r.lineTo(128,150),r.lineTo(182,122),r.lineTo(182,158),r.lineTo(128,186),r.lineTo(74,158),r.closePath(),r.fill()}function z1(r,e){r.strokeStyle=e,r.lineWidth=14,r.lineCap="round",r.beginPath(),r.moveTo(76,86),r.lineTo(132,170),r.moveTo(132,86),r.lineTo(76,170),r.moveTo(124,86),r.lineTo(180,170),r.moveTo(180,86),r.lineTo(124,170),r.stroke()}function H1(r,e){r.strokeStyle=e,r.lineWidth=15,r.lineCap="round";for(let t=0;t<6;t++){const s=t*Math.PI/3;r.beginPath(),r.moveTo(128+Math.cos(s)*26,128+Math.sin(s)*26),r.lineTo(128+Math.cos(s)*62,128+Math.sin(s)*62),r.stroke()}}function V1(r,e,t){r.fillStyle=e,r.beginPath(),r.arc(128,130,58,0,Math.PI*2),r.fill(),r.fillStyle=t,r.beginPath(),r.ellipse(128,126,31,25,0,0,Math.PI*2),r.fill(),r.beginPath(),r.moveTo(100,114),r.lineTo(97,86),r.lineTo(118,102),r.closePath(),r.fill(),r.beginPath(),r.moveTo(156,114),r.lineTo(159,86),r.lineTo(138,102),r.closePath(),r.fill(),r.fillRect(114,146,28,42),r.fillStyle=e,r.beginPath(),r.arc(116,126,4.8,0,Math.PI*2),r.arc(140,126,4.8,0,Math.PI*2),r.fill()}function G1(r,e){r.fillStyle=e,r.beginPath(),r.moveTo(104,86),r.lineTo(172,128),r.lineTo(104,170),r.closePath(),r.fill()}function j1(r,e){r.strokeStyle=e,r.lineWidth=10,r.beginPath(),r.roundRect(74,74,108,108,28),r.stroke(),r.beginPath(),r.arc(128,128,26,0,Math.PI*2),r.stroke(),r.fillStyle=e,r.beginPath(),r.arc(161,95,7,0,Math.PI*2),r.fill()}function W1(r,e){r.fillStyle=e,r.font="800 94px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("in",128,132)}function $o(r,e,t,s){r.fillStyle=e,r.font=t.length<=2?"800 72px Georgia, serif":t.length<=3?"800 54px monospace":"800 40px monospace",r.textAlign="center",r.textBaseline="middle",r.fillText(t,128,s?116:130),s&&(r.globalAlpha=.85,r.font="700 20px monospace",r.fillText(s,128,162),r.globalAlpha=1)}function X1(r,e,t,s=!1){const o=document.createElement("canvas");o.width=512,o.height=512;const l=o.getContext("2d");l.scale(2,2);const u=w1(r,t,s),d=l.createRadialGradient(128,128,92,128,128,126);switch(d.addColorStop(0,s?"rgba(194, 46, 25, 0.45)":"rgba(17, 17, 16, 0.22)"),d.addColorStop(1,"rgba(0, 0, 0, 0)"),l.fillStyle=d,l.beginPath(),l.arc(128,128,126,0,Math.PI*2),l.fill(),l.fillStyle=u.fill,l.beginPath(),l.arc(128,128,102,0,Math.PI*2),l.fill(),l.strokeStyle=u.rim,l.lineWidth=s?8:4.5,l.beginPath(),l.arc(128,128,102,0,Math.PI*2),l.stroke(),r){case"co:AAPL":A1(l,u.fg,u.fill);break;case"co:NVDA":mg(l,u.fg,u.fill);break;case"co:MSFT":R1(l,t);break;case"co:GOOGL":C1(l,t);break;case"co:META":b1(l,t);break;case"co:AMZN":P1(l,u.fg,t);break;case"co:TSLA":N1(l,t);break;case"co:TSMC":L1(l,u.fg,u.fill);break;case"co:AMD":I1(l,t);break;case"co:INTC":D1(l,u.fg);break;case"co:SAMSUNG":U1(l,u.fg,u.fill);break;case"co:JPM":F1(l,t,u.fg);break;case"co:BAC":O1(l,t);break;case"co:BA":k1(l,t);break;case"co:CVX":B1(l,t);break;case"co:XOM":z1(l,u.fg);break;case"co:WMT":H1(l,u.fg);break;case"co:GITHUB":V1(l,u.fg,u.fill);break;case"co:YOUTUBE":G1(l,u.fg);break;case"co:INSTAGRAM":j1(l,u.fg);break;case"co:LINKEDIN":W1(l,u.fg);break;case"co:GE":$o(l,u.fg,"GE","AERO");break;case"co:JNJ":$o(l,u.fg,"J&J");break;case"co:PFE":$o(l,u.fg,"PFE","BIO");break;case"co:MOBILEYE":mg(l,u.fg,u.fill);break;case"co:WHOLE_FOODS":$o(l,u.fg,"WFM","MARKET");break;default:{const p=(e||r.replace(/^co:/,"")).slice(0,5);$o(l,u.fg,p);break}}const h=new Lx(o);return h.colorSpace=Gn,h.needsUpdate=!0,h}const q1=({graph:r,theme:e,reduced2D:t})=>{const s=be.useRef(null);return be.useEffect(()=>{if(t||!s.current||!r)return;const o=s.current;let l;try{l=new T1({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const u=o.clientWidth||1200,d=o.clientHeight||600;l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.setSize(u,d),o.innerHTML="",o.appendChild(l.domElement);const h=new Mx,p=new ei(42,u/d,.1,200);p.position.set(0,1,27.6);const v=new Yo,S=(X,ne)=>{const ce=X/Math.max(ne,1),xe=p.position.z*Math.tan(K0.degToRad(p.fov/2)),ie=xe*ce;if(ce>1.2){const Ae=ie*.415,Ye=Math.min(ie*.47,xe*.9),tt=Math.min(1.06,Math.max(.72,Ye/9.4));v.position.set(Ae,2.25,0),v.scale.setScalar(tt)}else v.position.set(0,.4,0),v.scale.setScalar(.7)};S(u,d),h.add(v);const y=r.nodes.filter(X=>X.type==="Company"||X.type.includes("Risk")),E=new Map,M=Math.PI*(3-Math.sqrt(5));y.forEach((X,ne)=>{const ce=1-ne/Math.max(y.length-1,1)*2,xe=Math.sqrt(Math.max(0,1-ce*ce)),ie=M*ne,Ae=X.type.includes("Risk")?9.5:7.2;E.set(X.id,new Q(Math.cos(ie)*xe*Ae,ce*Ae*.72,Math.sin(ie)*xe*Ae))});const T=e==="dark"?15489855:12725785,_=e==="dark"?6730635:2315068,m=e==="dark"?14656582:8870164,L=[],N=y.filter(X=>X.type==="Company"),R=y.filter(X=>X.type.includes("Risk"));N.forEach(X=>{const ne=E.get(X.id),ce=X1(X.id,X.ticker,e,!1),xe=new qg({map:ce,transparent:!0,opacity:1,alphaTest:.04,depthWrite:!0});L.push(ce,xe);const ie=new wx(xe);ie.position.copy(ne);const Ae=X.marketCap>2e12?1.55:X.marketCap>5e11?1.32:1.12;ie.scale.set(Ae,Ae,1),v.add(ie)});const z=new Kt,I=new Af(.42,0),B=new Qo({color:T,wireframe:!1}),O=new Cx(I,B,R.length);R.forEach((X,ne)=>{const ce=E.get(X.id);z.position.copy(ce),z.scale.setScalar(1),z.updateMatrix(),O.setMatrixAt(ne,z.matrix)}),v.add(O);const b=[],A=[],F=[];for(const X of r.edges){if(X.status==="PREDICTED"||!["dependsOnSupplier","isExposedToRisk","isIndirectlyExposedToRisk","isCompetitorOf"].includes(X.relation))continue;const ne=E.get(X.source),ce=E.get(X.target);if(!ne||!ce)continue;(X.status==="INFERRED"?A:b).push(ne.x,ne.y,ne.z,ce.x,ce.y,ce.z),F.length<14&&(X.relation==="dependsOnSupplier"||X.relation==="isIndirectlyExposedToRisk"||X.relation==="isExposedToRisk")&&F.push({a:ne,b:ce,color:X.relation==="isExposedToRisk"?T:X.status==="INFERRED"?m:_,speed:.0042+F.length%4*.0014,phase:F.length*.27%1})}if(b.length){const X=new En;X.setAttribute("position",new zt(b,3));const ne=new Jl({color:_,transparent:!0,opacity:.34});L.push(X,ne),v.add(new Bm(X,ne))}if(A.length){const X=new En;X.setAttribute("position",new zt(A,3));const ne=new Jl({color:m,transparent:!0,opacity:.25});L.push(X,ne),v.add(new Bm(X,ne))}const ee=new Cf(.13,10,10);L.push(ee);const Y=F.map(X=>{const ne=new Qo({color:X.color,transparent:!0,opacity:.92});L.push(ne);const ce=new Wn(ee,ne);return ce.position.copy(X.a),v.add(ce),{mesh:ce,tr:X}}),j=new Rf(.46,.54,24),he=new Qo({color:T,side:yi,transparent:!0,opacity:.42});L.push(j,he);const ae=R.map((X,ne)=>{const ce=new Wn(j,he);return ce.position.copy(E.get(X.id)),ce.userData={phase:ne*.9},v.add(ce),ce});let me=0,H=0;const Z=X=>{const ne=X.clientX/window.innerWidth*2-1,ce=X.clientY/window.innerHeight*2-1;H=ne*.24,me=ce*.14};window.addEventListener("mousemove",Z,{passive:!0});const re=()=>{if(!o)return;const X=o.clientWidth||1200,ne=o.clientHeight||600;p.aspect=X/ne,p.updateProjectionMatrix(),l.setSize(X,ne),S(X,ne)};window.addEventListener("resize",re);let U=0,$=0,Ce=0;const W=()=>{if(U=requestAnimationFrame(W),!document.hidden){$+=.0018,Ce+=.025,v.rotation.y+=($+H-v.rotation.y)*.04,v.rotation.x+=(me-v.rotation.x)*.04;for(let X=0;X<Y.length;X++){const ne=Y[X];ne.tr.phase=(ne.tr.phase+ne.tr.speed)%1,ne.mesh.position.lerpVectors(ne.tr.a,ne.tr.b,ne.tr.phase);const ce=.75+.5*Math.sin(ne.tr.phase*Math.PI);ne.mesh.scale.setScalar(ce)}for(let X=0;X<ae.length;X++){const ne=ae[X],ce=1+.35*Math.sin(Ce+ne.userData.phase);ne.scale.setScalar(ce),ne.lookAt(p.position)}l.render(h,p)}};return W(),()=>{cancelAnimationFrame(U),window.removeEventListener("mousemove",Z),window.removeEventListener("resize",re),I.dispose(),B.dispose(),L.forEach(X=>X.dispose()),l.dispose()}},[r,e,t]),t?x.jsxs("svg",{viewBox:"0 0 1200 600",style:{width:"100%",height:"100%",opacity:.32},"aria-hidden":"true",children:[x.jsxs("g",{stroke:"currentColor",strokeWidth:"1",fill:"none",children:[x.jsx("circle",{cx:"840",cy:"290",r:"190",strokeDasharray:"4 6"}),x.jsx("circle",{cx:"840",cy:"290",r:"110"}),x.jsx("line",{x1:"650",y1:"290",x2:"1030",y2:"290"}),x.jsx("line",{x1:"840",y1:"100",x2:"840",y2:"480"}),x.jsx("line",{x1:"705",y1:"155",x2:"975",y2:"425",strokeDasharray:"3 4"})]}),[[840,290,7,"var(--signal)"],[730,210,5,"var(--ink)"],[950,230,5,"var(--ink)"],[760,385,5,"var(--explicit)"],[930,370,5,"var(--inferred)"],[840,150,6,"var(--signal)"],[1010,300,5,"var(--ink)"]].map(([o,l,u,d],h)=>x.jsx("circle",{cx:o,cy:l,r:u,fill:d},h))]}):x.jsx("div",{ref:s,style:{width:"100%",height:"100%"},"aria-hidden":"true"})},$1="modulepreload",Y1=function(r){return"/"+r},gg={},K1=function(e,t,s){let o=Promise.resolve();if(t&&t.length>0){let u=function(p){return Promise.all(p.map(v=>Promise.resolve(v).then(S=>({status:"fulfilled",value:S}),S=>({status:"rejected",reason:S}))))};document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),h=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));o=u(t.map(p=>{if(p=Y1(p),p in gg)return;gg[p]=!0;const v=p.endsWith(".css"),S=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${S}`))return;const y=document.createElement("link");if(y.rel=v?"stylesheet":$1,v||(y.as="script"),y.crossOrigin="",y.href=p,h&&y.setAttribute("nonce",h),document.head.appendChild(y),v)return new Promise((E,M)=>{y.addEventListener("load",E),y.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${p}`)))})}))}function l(u){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=u,window.dispatchEvent(d),!d.defaultPrevented)throw u}return o.then(u=>{for(const d of u||[])d.status==="rejected"&&l(d.reason);return e().catch(l)})};function Z1(r){return!r||r<=0?"":r>=1e12?`$${(r/1e12).toFixed(2)}T`:r>=1e9?`$${(r/1e9).toFixed(1)}B`:`$${(r/1e6).toFixed(0)}M`}const Q1=({node:r,edges:e,nodesById:t,x:s,y:o,containerWidth:l,containerHeight:u})=>{const d=e.filter(_=>_.source===r.id||_.target===r.id),h=d.filter(_=>_.status==="EXPLICIT").length,p=d.filter(_=>_.status==="INFERRED").length,v=d.filter(_=>_.status==="PREDICTED").length,S=276,y=195,E=s+16+S>l?Math.max(8,s-S-14):s+16,M=o+14+y>u?Math.max(8,u-y-12):Math.max(8,o-12),T=[...d.filter(_=>_.status==="INFERRED").slice(0,2),...d.filter(_=>_.status==="EXPLICIT").slice(0,2),...d.filter(_=>_.status==="PREDICTED").slice(0,1)].slice(0,4);return x.jsxs("div",{className:"graph-tooltip",style:{left:E,top:M},role:"tooltip",children:[x.jsxs("div",{className:"graph-tooltip-head",children:[x.jsx("span",{className:"graph-tooltip-title",children:r.label}),x.jsx("span",{className:"graph-tooltip-uri",children:r.id})]}),x.jsxs("div",{className:"graph-tooltip-meta",children:[x.jsxs("span",{children:["TYPE: ",r.type]}),r.sector&&r.sector!==r.type&&x.jsxs("span",{children:["· ",r.sector]}),r.marketCap>0&&x.jsxs("span",{children:["· MCAP ",Z1(r.marketCap)]})]}),x.jsxs("div",{className:"graph-tooltip-counts",children:[x.jsxs("span",{className:"stamp-explicit",style:{fontSize:"0.6rem"},children:[h," EXP"]}),x.jsxs("span",{className:"stamp-inferred",style:{fontSize:"0.6rem"},children:[p," INF"]}),v>0&&x.jsxs("span",{className:"stamp-predicted",style:{fontSize:"0.6rem"},children:[v," PRED"]})]}),T.length>0&&x.jsx("div",{className:"graph-tooltip-edges",children:T.map(_=>{var B;const m=_.source===r.id,L=m?_.target:_.source,N=t.get(L),R=(N==null?void 0:N.ticker)||((B=N==null?void 0:N.label)==null?void 0:B.slice(0,22))||L,z=m?"→":"←",I=_.status==="INFERRED"?"[INF]":_.status==="PREDICTED"?"[PRED]":"[EXP]";return x.jsxs("div",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[x.jsx("span",{style:{color:_.status==="INFERRED"?"var(--inferred)":_.status==="PREDICTED"?"var(--signal)":"var(--explicit)"},children:I})," ",z," ",x.jsx("strong",{children:_.relation})," ",R]},_.id)})})]})},vg={"risk:RISK_SEMICONDUCTOR_SHORTAGE":"Chip Shortage","risk:RISK_CHINA_GEOPOLITICAL":"China–US Risk","risk:RISK_INTEREST_RATE":"Interest Rates","risk:RISK_ENERGY_PRICE":"Energy Price","risk:RISK_REGULATORY_AI":"AI Regulation","risk:RISK_CYBER_SECURITY":"Cybersecurity","risk:RISK_PATENT_LITIGATION":"Patent Risk","risk:RISK_LIQUIDITY_CRUNCH":"Liquidity Risk"};function J1(r){return r.ticker?r.ticker:r.id in vg?vg[r.id]:r.id.startsWith("co:")?r.id.slice(3):r.label.length>16?`${r.label.slice(0,14)}…`:r.label}const eT=({graph:r,story:e,activeStep:t,selectedFactNodes:s,pinnedNodeId:o,focusOnly:l,showExplicit:u,showInferred:d,showPredicted:h,showLabels:p,zoomScale:v,onSelectNode:S})=>{var me,H;const y=be.useRef(null),[E,M]=be.useState(null),[T,_]=be.useState(null),[m,L]=be.useState({x:0,y:0}),N=be.useRef({active:!1,sx:0,sy:0,px:0,py:0}),R=be.useMemo(()=>new Set(s),[s]),z=be.useMemo(()=>{const Z=new Map;return r==null||r.nodes.forEach(re=>Z.set(re.id,re)),Z},[r]),I=be.useMemo(()=>{if(!r)return{visibleNodes:[],activeNodeSet:new Set,visibleEdges:[],isDirectedColumns:!1};if(e.mode!=="idle"&&t){const $=new Set(t.visibleNodeIds),Ce=new Set(t.activeNodeIds),W=new Set(t.activeEdges.map(ne=>ne.id)),X=t.visibleEdges.filter(ne=>!(ne.status==="EXPLICIT"&&!u||ne.status==="INFERRED"&&!d||ne.status==="PREDICTED"&&!h)).map(ne=>({...ne,isCurrentStep:W.has(ne.id)}));return{visibleNodes:r.nodes.filter(ne=>$.has(ne.id)),activeNodeSet:Ce,visibleEdges:X,isDirectedColumns:!0}}if(o&&z.has(o)){const $=new Set([o]),Ce=[];return r.edges.forEach(W=>{W.status==="EXPLICIT"&&!u||W.status==="INFERRED"&&!d||W.status==="PREDICTED"&&!h||(W.source===o||W.target===o)&&($.add(W.source),$.add(W.target),Ce.push({id:W.id,source:W.source,target:W.target,relation:W.relation,status:W.status,label:W.relation,stepIndex:0,isCurrentStep:!0}))}),{visibleNodes:r.nodes.filter(W=>$.has(W.id)),activeNodeSet:$,visibleEdges:Ce.slice(0,24),isDirectedColumns:!1}}const Z=r.nodes.filter($=>!l||$.type==="Company"||$.type.includes("Risk")),re=new Set(Z.map($=>$.id)),U=[];return r.edges.forEach($=>{!re.has($.source)||!re.has($.target)||$.status==="EXPLICIT"&&!u||$.status==="INFERRED"&&!d||$.status==="PREDICTED"&&!h||l&&!["dependsOnSupplier","isExposedToRisk","isSubsidiaryOf"].includes($.relation)||U.push({id:$.id,source:$.source,target:$.target,relation:$.relation,status:$.status,label:$.relation,stepIndex:0,isCurrentStep:$.relation==="dependsOnSupplier"})}),{visibleNodes:Z,activeNodeSet:re,visibleEdges:U,isDirectedColumns:!1}},[r,e,t,o,z,l,u,d,h]),B=be.useMemo(()=>{const Z=new Map,re=[];if(I.isDirectedColumns&&I.visibleNodes.length>0){const W=new Map;I.visibleNodes.forEach(ce=>{const xe=e.nodeTier.get(ce.id)??1,ie=W.get(xe)||[];ie.push(ce),W.set(xe,ie)});const X=Array.from(W.keys()).sort((ce,xe)=>ce-xe),ne={0:"ANCHOR / BUYERS",1:"INTERMEDIARIES",2:"FINANCIAL RISKS",3:"EVENTS / TIER-3"};return X.forEach((ce,xe)=>{const ie=W.get(ce)||[],Ae=X.length===1?375:105+xe/(X.length-1)*540;re.push({x:Ae,label:ne[ce]||`TIER ${ce+1}`});const Ye=Math.min(390,Math.max(80,(ie.length-1)*44)),tt=260-Ye/2;ie.forEach((Rt,G)=>{const cn=ie.length===1?260:tt+G/(ie.length-1)*Ye;Z.set(Rt.id,{x:Ae,y:cn})})}),{pos:Z,tierHeaders:re}}const U=I.visibleNodes.filter(W=>W.type==="Company"),$=I.visibleNodes.filter(W=>W.type.includes("Risk")),Ce=I.visibleNodes.filter(W=>W.type!=="Company"&&!W.type.includes("Risk"));return U.forEach((W,X)=>{const ne=X/Math.max(U.length,1)*Math.PI*2-Math.PI/2;Z.set(W.id,{x:375+Math.cos(ne)*215,y:260+Math.sin(ne)*180})}),$.forEach((W,X)=>{const ne=X/Math.max($.length,1)*Math.PI*2;Z.set(W.id,{x:375+Math.cos(ne)*86,y:260+Math.sin(ne)*72})}),Ce.forEach((W,X)=>{const ne=X/Math.max(Ce.length,1)*Math.PI*2+.35;Z.set(W.id,{x:375+Math.cos(ne)*270,y:260+Math.sin(ne)*210})}),{pos:Z,tierHeaders:re}},[I,e]);if(!r)return x.jsx("div",{style:{padding:"2rem",fontFamily:"IBM Plex Mono, monospace",fontSize:"0.8rem"},children:"Loading KG schematic..."});const O=(E==null?void 0:E.node.id)||null,b=750,A=520,F=b/v,ee=A/v,Y=375-F/2-m.x,j=260-ee/2-m.y,he=((me=y.current)==null?void 0:me.clientWidth)||680,ae=((H=y.current)==null?void 0:H.clientHeight)||500;return x.jsxs("div",{ref:y,style:{position:"relative",width:"100%",height:"100%",cursor:N.current.active?"grabbing":"grab"},onMouseDown:Z=>{N.current={active:!0,sx:Z.clientX,sy:Z.clientY,px:m.x,py:m.y}},onMouseMove:Z=>{if(!N.current.active)return;const re=(Z.clientX-N.current.sx)/v,U=(Z.clientY-N.current.sy)/v;L({x:N.current.px+re,y:N.current.py+U})},onMouseUp:()=>{N.current.active=!1},onMouseLeave:()=>{N.current.active=!1,M(null),_(null)},children:[x.jsxs("svg",{viewBox:`${Y} ${j} ${F} ${ee}`,style:{width:"100%",height:"100%"},role:"img","aria-label":"2D Directional Contagion Diagram",children:[x.jsxs("defs",{children:[x.jsx("marker",{id:"arrow-exp",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:x.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--explicit)"})}),x.jsx("marker",{id:"arrow-inf",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:x.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--inferred)"})}),x.jsx("marker",{id:"arrow-pred",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:x.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--signal)"})})]}),B.tierHeaders.map(Z=>x.jsxs("g",{pointerEvents:"none",children:[x.jsx("line",{x1:Z.x,y1:44,x2:Z.x,y2:480,stroke:"var(--ink-faint)",strokeDasharray:"3 5"}),x.jsx("text",{x:Z.x,y:32,textAnchor:"middle",fontSize:"8.5",fontFamily:"IBM Plex Mono, monospace",fill:"var(--ink-muted)",letterSpacing:"0.8",children:Z.label})]},Z.label)),I.visibleEdges.map((Z,re)=>{const U=B.pos.get(Z.source),$=B.pos.get(Z.target);if(!U||!$)return null;const Ce=O?Z.source===O||Z.target===O:!1,W=(T==null?void 0:T.id)===Z.id,X=Z.status==="INFERRED"?"var(--inferred)":Z.status==="PREDICTED"?"var(--signal)":"var(--explicit)",ne=Z.status==="INFERRED"?"url(#arrow-inf)":Z.status==="PREDICTED"?"url(#arrow-pred)":"url(#arrow-exp)",ce=(U.x+$.x)/2,xe=(U.y+$.y)/2-(I.isDirectedColumns?16:8)*(re%2===0?1:-.7),ie=`M ${U.x.toFixed(1)} ${U.y.toFixed(1)} Q ${ce.toFixed(1)} ${xe.toFixed(1)} ${$.x.toFixed(1)} ${$.y.toFixed(1)}`,Ae=O?Ce?.96:.08:I.isDirectedColumns?Z.isCurrentStep?.92:.28:.48;return x.jsxs("g",{children:[x.jsx("path",{d:ie,fill:"none",stroke:W?"var(--signal)":X,strokeWidth:W?2.8:Z.isCurrentStep&&I.isDirectedColumns?2.1:1.25,strokeDasharray:Z.status==="INFERRED"?"6 4":Z.status==="PREDICTED"?"2 4":void 0,opacity:W?1:Ae,markerEnd:I.isDirectedColumns||o?ne:void 0,style:{cursor:"pointer"},onMouseEnter:()=>_(Z),onMouseLeave:()=>_(null)}),I.isDirectedColumns&&Z.isCurrentStep&&re<6&&x.jsx("circle",{r:3.4,fill:X,pointerEvents:"none",children:x.jsx("animateMotion",{dur:`${2.1+re%3*.4}s`,repeatCount:"indefinite",path:ie})})]},Z.id)}),I.visibleNodes.map(Z=>{const re=B.pos.get(Z.id);if(!re)return null;const U=R.has(Z.id)||o===Z.id,$=O===Z.id,Ce=I.activeNodeSet.has(Z.id)||U||$,W=Z.type.includes("Risk"),X=Z.type==="Company",ne=U||$||W?"var(--signal)":X?"var(--ink)":"var(--explicit)";return x.jsxs("g",{transform:`translate(${re.x}, ${re.y})`,style:{cursor:"pointer"},onMouseEnter:ce=>{var ie;const xe=(ie=y.current)==null?void 0:ie.getBoundingClientRect();xe&&M({node:Z,x:ce.clientX-xe.left,y:ce.clientY-xe.top})},onMouseMove:ce=>{var ie;const xe=(ie=y.current)==null?void 0:ie.getBoundingClientRect();xe&&M({node:Z,x:ce.clientX-xe.left,y:ce.clientY-xe.top})},onMouseLeave:()=>M(null),onClick:ce=>{ce.stopPropagation(),S(Z.id)},children:[(U||$||W&&I.isDirectedColumns)&&x.jsx("circle",{className:"svg-pulse-ring"}),W?x.jsx("rect",{x:-7,y:-7,width:14,height:14,transform:"rotate(45)",fill:ne,opacity:Ce?1:.45}):X?x.jsx("circle",{r:U||$?8.5:6.2,fill:ne,opacity:Ce?1:.45}):x.jsx("rect",{x:-5.5,y:-5.5,width:11,height:11,fill:ne,opacity:Ce?1:.4}),p&&x.jsx("text",{x:I.isDirectedColumns?0:re.x<375?-13:13,y:I.isDirectedColumns?-12:3,textAnchor:I.isDirectedColumns?"middle":re.x<375?"end":"start",fontSize:"9.5",fontWeight:U||$||W?700:500,fontFamily:"IBM Plex Mono, monospace",fill:U||$||W?"var(--signal)":"var(--ink)",children:J1(Z)})]},Z.id)})]}),E&&x.jsx(Q1,{node:E.node,edges:r.edges,nodesById:z,x:E.x,y:E.y,containerWidth:he,containerHeight:ae}),x.jsxs("div",{className:"graph-hud-caption",children:[x.jsx("span",{className:"graph-hud-pill",children:T?`[${T.status}] ${T.source} ──(${T.label})──▶ ${T.target}`:I.isDirectedColumns?`2D DIRECTED TRACE · ${I.visibleNodes.length} NODES · ${I.visibleEdges.length} ARROWS`:`2D SCHEMATIC · ${I.visibleNodes.length} NODES · HOVER EDGE OR CLICK NODE TO ISOLATE`}),x.jsxs("span",{className:"graph-hud-pill",children:["ZOOM ",Math.round(v*100),"%"]})]})]})},ta=({text:r,selectedFactId:e,onCitationClick:t})=>{const s=(d,h)=>{const p=/([\[\u3010]\s*F\d+\s*[\]\u3011]|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;return d.split(p).map((S,y)=>{if(!S)return null;const E=S.match(/^[\[\u3010]\s*(F\d+)\s*[\]\u3011]$/);if(E){const M=E[1];return x.jsxs("button",{type:"button",className:`citation-chip ${e===M?"active":""}`,onClick:()=>t==null?void 0:t(M),title:`Inspect evidence slip ${M} and focus graph`,children:["[",M,"]"]},`${h}-c-${y}`)}if(S.startsWith("**")&&S.endsWith("**")){const M=S.slice(2,-2);return x.jsx("strong",{style:{fontStyle:"normal",fontWeight:700},children:s(M,`${h}-bi-${y}`)},`${h}-b-${y}`)}return S.startsWith("`")&&S.endsWith("`")?x.jsx("code",{className:"inline-mono-code",children:S.slice(1,-1)},`${h}-code-${y}`):S.startsWith("*")&&S.endsWith("*")&&S.length>2?x.jsx("em",{children:S.slice(1,-1)},`${h}-i-${y}`):x.jsx(ff.Fragment,{children:S},`${h}-t-${y}`)})},o=(r||"").replace(/\r\n/g,`
`).split(`
`),l=[];let u=0;for(;u<o.length;){const h=o[u].trim();if(!h){u++;continue}if(h.startsWith("|")&&u+1<o.length&&/^\|[\s:-]+\|/.test(o[u+1].trim())){const S=M=>M.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(T=>T.trim()),y=S(h);u+=2;const E=[];for(;u<o.length&&o[u].trim().startsWith("|");)E.push(S(o[u])),u++;l.push(x.jsx("div",{className:"prose-table-wrap",children:x.jsxs("table",{className:"prose-table",children:[x.jsx("thead",{children:x.jsx("tr",{children:y.map((M,T)=>x.jsx("th",{children:s(M,`th-${u}-${T}`)},T))})}),x.jsx("tbody",{children:E.map((M,T)=>x.jsx("tr",{children:M.map((_,m)=>x.jsx("td",{children:s(_.replace(/<br\s*\/?>/gi," · "),`td-${u}-${T}-${m}`)},m))},T))})]})},`tbl-${u}`));continue}const p=h.match(/^(#{1,3})\s+(.+)$/);if(p){l.push(x.jsx("div",{className:"prose-heading",children:s(p[2],`h-${u}`)},`h-${u}`)),u++;continue}if(/^([-*•]|\d+\.)\s+/.test(h)){const S=[];for(;u<o.length&&/^([-*•]|\d+\.)\s+/.test(o[u].trim());)S.push(o[u].trim().replace(/^([-*•]|\d+\.)\s+/,"")),u++;l.push(x.jsx("ul",{className:"prose-list",children:S.map((y,E)=>x.jsx("li",{children:s(y,`li-${u}-${E}`)},E))},`ul-${u}`));continue}const v=[h];for(u++;u<o.length&&o[u].trim()&&!o[u].trim().startsWith("|")&&!o[u].trim().startsWith("#")&&!/^([-*•]|\d+\.)\s+/.test(o[u].trim());)v.push(o[u].trim()),u++;l.push(x.jsx("p",{className:"prose-para",children:s(v.join(" "),`p-${u}`)},`p-${u}`))}return x.jsx("div",{className:"markdown-prose",children:l})};function _g(r){const e=r.replace("spectre:","");return{dependsOnSupplier:"depends on supplier",isSupplierOf:"supplies",isExposedToRisk:"directly exposed",isIndirectlyExposedToRisk:"indirectly exposed",isSubsidiaryOf:"subsidiary of",hasParentCompany:"parent of",isCompetitorOf:"competitor of",triggeredBy:"triggered by",hasExecutive:"led by",belongsToSector:"in sector",riskAffectsSector:"affects sector",includesStock:"holds",usesTechnology:"uses tech"}[e]||e}function xg(r){return!!(r&&r.includes(":")&&!r.startsWith("literal:"))}function tT(r,e){const t=new Map,s=new Set;if(!r||!e)return{mode:"idle",steps:[],nodeTier:t,subgraphNodeIds:s};const o=new Map;if(r.nodes.forEach(M=>o.set(M.id,M)),e.insufficient_evidence){const M=e.nearest_known_entities.map(T=>T.uri).filter(T=>o.has(T));return M.forEach(T=>{s.add(T),t.set(T,1)}),{mode:"redacted",nodeTier:t,subgraphNodeIds:s,steps:[{index:0,shortLabel:"Gate Blocked",badge:"GATE",title:`Insufficient-Evidence Gate (${e.gate_reason})`,caption:M.length>0?`No matching triple on file — isolating ${M.length} nearest tracked entities so you can pivot to valid KG nodes.`:"No matching entity or relation exists in SPECTRE KG v1.1 — LLM call short-circuited.",activeNodeIds:M,visibleNodeIds:M,activeEdges:[],visibleEdges:[]}]}}const l=[],u=new Set,d=(M,T,_,m,L,N=0)=>{if(!xg(M)||!xg(T)||M===T||!o.has(M)||!o.has(T))return;const R=`${M}|${_}|${T}|${m}`;u.has(R)||(u.add(R),l.push({id:R,source:M,target:T,relation:_.replace("spectre:",""),status:m,factId:L,label:_g(_),stepIndex:N}),s.add(M),s.add(T))};if(e.facts.forEach(M=>{const T=M.status==="INFERRED"?"INFERRED":"EXPLICIT";d(M.subject,M.object,M.predicate,T,M.id,T==="INFERRED"?1:0)}),e.paths.length>0&&e.paths.slice(0,10).forEach(M=>{for(let T=0;T<M.nodes.length-1;T++){const _=M.nodes[T],m=M.nodes[T+1];if(!o.has(_)||!o.has(m))continue;const L=r.edges.find(N=>N.source===_&&N.target===m||N.source===m&&N.target===_&&N.status!=="PREDICTED");L?d(_,m,L.relation,L.status==="INFERRED"?"INFERRED":"EXPLICIT",void 0,T):d(_,m,"linkedTo","EXPLICIT",void 0,T)}}),l.length===0){const M=e.highlighted_nodes.filter(_=>o.has(_)),T=new Set(M);M.forEach(_=>s.add(_)),r.edges.forEach(_=>{_.status!=="PREDICTED"&&T.has(_.source)&&T.has(_.target)&&d(_.source,_.target,_.relation,_.status==="INFERRED"?"INFERRED":"EXPLICIT",void 0,_.status==="INFERRED"?1:0)})}const h=[];(e.predictions||[]).slice(0,3).forEach(M=>{if(o.has(M.subject)&&o.has(M.object)){const T={id:`pred|${M.prediction_id}`,source:M.subject,target:M.object,relation:M.relation,status:"PREDICTED",factId:M.prediction_id,label:`${_g(M.relation)} (${M.calibrated_score.toFixed(2)} · NOT A FACT)`,stepIndex:99};h.push(T),s.add(M.subject),s.add(M.object)}});const p=l.filter(M=>M.status==="EXPLICIT"),v=l.filter(M=>M.status==="INFERRED");(()=>{const M=Math.max(0,...e.paths.map(T=>T.hops));if(e.paths.length>0&&M>=2&&v.length===0)e.paths.forEach(T=>{T.nodes.forEach((_,m)=>{if(!o.has(_))return;const L=t.get(_);(L===void 0||m<L)&&t.set(_,Math.min(m,3))})});else{const T=new Set(l.filter(m=>m.relation==="dependsOnSupplier"||m.relation==="isSubsidiaryOf").map(m=>m.target)),_=new Set(l.filter(m=>m.relation==="dependsOnSupplier"||m.relation==="isSubsidiaryOf").map(m=>m.source));s.forEach(m=>{const L=o.get(m);L&&(L.type.includes("Executive")||L.type.includes("Portfolio")?t.set(m,0):L.type.includes("MarketEvent")||L.type.includes("Sector")?t.set(m,3):L.type.includes("Risk")?t.set(m,2):T.has(m)&&!_.has(m)||T.has(m)&&_.has(m)?t.set(m,1):t.set(m,0))})}s.forEach(T=>{t.has(T)||t.set(T,1)})})();const y=(M,T=[])=>{const _=new Set(T);return M.forEach(m=>{_.add(m.source),_.add(m.target)}),Array.from(_)},E=[];if(v.length>0){const M=y(p);E.push({index:0,shortLabel:"1. Explicit Premises",badge:"EXPLICIT",title:`Step 1: Stored Explicit Facts (${p.length} links)`,caption:"Start with verified links stored directly in KG v1.1 (SEC 10-K / 20-F). No indirect conclusions exist yet.",activeNodeIds:M,visibleNodeIds:M,activeEdges:p,visibleEdges:p});const T=[...p,...v],_=y(v),m=y(T);if(E.push({index:1,shortLabel:"2. OWL 2 RL Inferred",badge:"INFERRED",title:`Step 2: OWL 2 RL Rules Fire (+${v.length} derived links)`,caption:`Symbolic rules (Property Chain / Symmetry / Inverse) deduce ${v.length} new risk/competitor links shown in dashed ochre.`,activeNodeIds:_,visibleNodeIds:m,activeEdges:v,visibleEdges:T}),h.length>0){const L=[...T,...h];E.push({index:2,shortLabel:"3. + RotatE Hypotheses",badge:"PREDICTED",title:`Step 3: Unverified Embedding Hypotheses (${h.length} NOT A FACT)`,caption:"Dotted vermilion arrows show PyKEEN RotatE candidates outside the confirmed graph — kept strictly separate from LLM facts.",activeNodeIds:y(h),visibleNodeIds:y(L),activeEdges:h,visibleEdges:L})}}else if(e.paths.length>0&&Math.max(...e.paths.map(M=>M.hops))>=2){const M=Math.min(3,Math.max(...e.paths.map(_=>_.hops)));let T=[];for(let _=0;_<M;_++){const m=l.filter(L=>L.stepIndex===_);m.length!==0&&(T=[...T,...m],E.push({index:E.length,shortLabel:`Hop ${_+1}`,badge:"PATH",title:`Hop ${_+1}: Propagating Across ${m.length} Directed Link${m.length>1?"s":""}`,caption:_===0?`Direct 1st-hop connections departing from the anchor entities (${m.length} verified edges).`:`Contagion / causal trace extends to hop ${_+1}, connecting intermediate tiers (${m.length} new links).`,activeNodeIds:y(m),visibleNodeIds:y(T),activeEdges:m,visibleEdges:T}))}if(E.length===0){const _=y(l,e.highlighted_nodes.filter(m=>o.has(m)));E.push({index:0,shortLabel:"1. Grounded Trace",badge:"EXPLICIT",title:`Retrieved Evidence Subgraph (${l.length} links)`,caption:"Focused subgraph of verified entities and relationships supporting this brief.",activeNodeIds:_,visibleNodeIds:_,activeEdges:l,visibleEdges:l})}}else{const M=y(l,e.highlighted_nodes.filter(T=>o.has(T)));if(E.push({index:0,shortLabel:"1. Verified Subgraph",badge:"EXPLICIT",title:`Grounded Entities & Connections (${M.length} nodes · ${l.length} links)`,caption:"Only the entities and explicit edges retrieved by SPARQL for this brief are shown — click any node to inspect metrics.",activeNodeIds:M,visibleNodeIds:M,activeEdges:l,visibleEdges:l}),h.length>0){const T=[...l,...h];E.push({index:1,shortLabel:"2. + RotatE Hypotheses",badge:"PREDICTED",title:`Optional Embedding Hypotheses (${h.length} NOT A FACT)`,caption:"Dotted vermilion arrows overlay unverified PyKEEN RotatE predictions for analyst exploration only.",activeNodeIds:y(h),visibleNodeIds:y(T),activeEdges:h,visibleEdges:T})}}return{mode:"query",steps:E,nodeTier:t,subgraphNodeIds:s}}const nT=be.lazy(()=>K1(()=>import("./ContagionGraph3D-Do_tvavO.js"),[]).then(r=>({default:r.ContagionGraph3D}))),yg=[{label:"Indirect Geopolitical Exposure",q:"Which companies are indirectly exposed to China-US Geopolitical Tensions via symbolic reasoning?",isRedaction:!1},{label:"Jensen Huang → NVIDIA Risks",q:"For CEO Jensen Huang, which financial risks directly affect the company he leads, and what market events triggered those risks?",isRedaction:!1},{label:"TSMC Supply-Chain Hops",q:"Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?",isRedaction:!1},{label:"Shared TSMC Shortage Pairs",q:"Which pairs of companies share indirect exposure to Semiconductor Supply Shortage because they both depend on TSMC as a supplier?",isRedaction:!1},{label:"Intel Competitor Risk Pressure",q:"Which high-severity financial risks create indirect competitive risk pressure on Intel Corporation through symmetric competitor relationships?",isRedaction:!1},{label:"AI Portfolio Choke Points",q:"In the SPECTRE AI & Semiconductor Infrastructure Model Portfolio, which upstream suppliers form correlated indirect risk choke points across the most portfolio holdings?",isRedaction:!1},{label:"Top Risk-Exposed Companies",q:"Which companies have the highest total number of distinct financial risk exposures (direct plus inferred indirect), ranked by count?",isRedaction:!1},{label:"SpaceX (Not in Graph)",q:"Which suppliers does SpaceX depend on, and what financial risks affect it?",isRedaction:!0}],iT=({graph:r,theme:e,reduced2D:t,onResult:s,currentResult:o,onOpenGlassBox:l,externalQuestion:u})=>{const[d,h]=be.useState(yg[0].q),[p,v]=be.useState(!1),[S,y]=be.useState(""),[E,M]=be.useState(null),[T,_]=be.useState([]),[m,L]=be.useState(null),[N,R]=be.useState(!0),[z,I]=be.useState(!0),[B,O]=be.useState(!0),[b,A]=be.useState(!0),[F,ee]=be.useState(!1),[Y,j]=be.useState(0),[he,ae]=be.useState(0),[me,H]=be.useState("ALL"),Z=be.useRef(null),re=be.useMemo(()=>tT(r,F?null:o),[r,o,F]),U=re.steps[Math.min(he,Math.max(0,re.steps.length-1))]||null;be.useEffect(()=>{ee(!1)},[o]),be.useEffect(()=>{ae(Math.max(0,re.steps.length-1))},[o,re.steps.length]);const $=async ie=>{const Ae=ie.trim();if(Ae){h(Ae),v(!0),y(""),ee(!1),M(null),_([]),L(null),H("ALL");try{const Ye=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:Ae,allow_llm_sparql:!0,include_predictions:!0})});if(!Ye.ok)throw new Error(`HTTP ${Ye.status}`);const tt=await Ye.json();s(tt),j(Rt=>Rt+1)}catch(Ye){y(Ye instanceof Error?Ye.message:"Request failed")}finally{v(!1)}}};be.useEffect(()=>{u!=null&&u.text&&$(u.text)},[u==null?void 0:u.nonce]);const Ce=ie=>{ee(!1),M(ie.id);const Ae=[ie.subject,ie.object].filter(Ye=>Ye&&Ye.includes(":")&&!Ye.startsWith("literal:"));_(Ae),Ae.length>0&&L(Ae[0])},W=ie=>{ee(!1),H("ALL");const Ae=o==null?void 0:o.facts.find(Ye=>Ye.id===ie);Ae&&(Ce(Ae),setTimeout(()=>{var Ye;(Ye=document.getElementById(`slip-${ie}`))==null||Ye.scrollIntoView({behavior:"smooth",block:"nearest"})},40))},X=ie=>{var Ye;L(tt=>tt===ie?null:ie),_([ie]);const Ae=o==null?void 0:o.facts.find(tt=>tt.subject===ie||tt.object===ie);Ae&&(M(Ae.id),(Ye=document.getElementById(`slip-${Ae.id}`))==null||Ye.scrollIntoView({behavior:"smooth",block:"nearest"}))},ne=(o==null?void 0:o.facts.filter(ie=>ie.status==="EXPLICIT").length)||0,ce=(o==null?void 0:o.facts.filter(ie=>ie.status==="INFERRED").length)||0,xe=be.useMemo(()=>o?me==="ALL"?o.facts:o.facts.filter(ie=>ie.status===me):[],[o,me]);return x.jsxs("div",{children:[x.jsxs("div",{className:"sheet-header-bar",children:[x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",children:"ASK & VERIFY · EVERY CLAIM LINKED TO GRAPH EVIDENCE"}),x.jsx("h2",{className:"sheet-title",children:"Ask SPECTRE"})]}),x.jsx("button",{type:"button",className:"ctrl-btn",onClick:l,children:"Inspect SPARQL & Prompt"})]}),x.jsxs("form",{className:"ask-form-bar",onSubmit:ie=>{ie.preventDefault(),$(d)},children:[x.jsx("input",{className:"ask-input",value:d,onChange:ie=>h(ie.target.value),placeholder:"Ask a financial risk question or test an out-of-scope entity...","aria-label":"Financial risk question"}),d.length>0&&x.jsx("button",{type:"button",className:"ask-clear-btn",onClick:()=>h(""),children:"Clear"}),x.jsx("button",{type:"submit",className:"ask-submit",disabled:p||!d.trim(),children:p?"RETRIEVING...":"ASK"})]}),x.jsx("div",{className:"sample-prompts-row","aria-label":"Example questions (click to prefill input)",children:yg.map(ie=>x.jsx("button",{type:"button",className:`sample-chip ${ie.isRedaction?"chip-redaction":""}`,onClick:()=>h(ie.q),disabled:p,title:"Click to prefill question input, then press ASK",children:ie.label},ie.label))}),p&&x.jsxs("div",{className:"loading-dossier-bar",role:"status","aria-live":"polite",children:[x.jsx("span",{className:"loading-pulse-dot"}),x.jsx("span",{children:"Retrieving KG triples + OWL 2 RL inferences and grounding response…"})]}),S&&x.jsxs("div",{className:"code-block",style:{borderColor:"var(--signal)",color:"var(--signal)",marginBottom:"1rem"},children:["Error: ",S]}),x.jsxs("div",{className:"ask-workspace-grid",children:[x.jsx("div",{children:o?o.insufficient_evidence?x.jsxs("div",{className:"redaction-dossier",role:"alert",children:[x.jsx("div",{className:"layer-header",children:x.jsxs("span",{className:"stamp-predicted",children:["INSUFFICIENT EVIDENCE: ",o.gate_reason]})}),x.jsx("p",{style:{margin:"0.5rem 0 0.9rem",fontSize:"0.94rem",color:"var(--ink)"},children:o.answer}),o.nearest_known_entities.length>0&&x.jsxs("div",{style:{borderTop:"1px solid var(--ink-rule)",paddingTop:"0.7rem"},children:[x.jsx("div",{className:"sheet-filing-label",children:"NEAREST KNOWN ENTITIES IN KG:"}),x.jsx("div",{className:"nearest-list",children:o.nearest_known_entities.map(ie=>x.jsxs("button",{type:"button",className:"nearest-tag",onClick:()=>$(`What financial risks and suppliers are linked to ${ie.label}?`),children:[ie.label," [",ie.uri,"]"]},ie.uri))})]})]}):x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"generated-block",children:[x.jsxs("div",{className:"layer-header",children:[x.jsx("span",{className:"layer-tag tag-generated",children:"GROUNDED ANSWER"}),x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",flexWrap:"wrap"},children:[x.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--ink-muted)"},children:[o.retrieval_strategy==="llm_sparql_validated"?"LLM SPARQL":"Template SPARQL"," · ",ne," Explicit / ",ce," Inferred"]}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:l,title:"View the exact SPARQL query, raw triples, and LLM prompt",children:"View SPARQL & Context"})]})]}),x.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--ink-muted)",marginBottom:"0.65rem",paddingBottom:"0.45rem",borderBottom:"1px dashed var(--ink-faint)"},children:[x.jsx("strong",{style:{color:"var(--ink)"},children:"QUERY:"})," ",o.question]}),x.jsx(ta,{text:o.answer,selectedFactId:E,onCitationClick:W})]}),o.paths.length>0&&x.jsxs("div",{style:{marginBottom:"1rem"},children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:["REASONING PATHS (",o.paths.length,")"]}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.35rem"},children:o.paths.slice(0,4).map((ie,Ae)=>x.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",padding:"0.42rem 0.65rem",background:"var(--bg-inset)",borderLeft:"3px solid var(--signal)",cursor:"pointer"},onClick:()=>{ee(!1),_(ie.nodes),L(ie.nodes[0]||null)},children:[x.jsxs("strong",{children:["[",ie.hops,"-HOP]"]})," ",ie.summary]},Ae))})]}),x.jsx("div",{className:"ledger-controls-row",children:x.jsxs("div",{style:{display:"flex",gap:"0.35rem",alignItems:"center",flexWrap:"wrap"},children:[x.jsx("span",{className:"sheet-filing-label",style:{marginRight:"0.2rem"},children:"EVIDENCE:"}),x.jsxs("button",{type:"button",className:`graph-mini-btn ${me==="ALL"?"on-explicit":""}`,onClick:()=>H("ALL"),children:["All (",o.facts.length,")"]}),x.jsxs("button",{type:"button",className:`graph-mini-btn ${me==="EXPLICIT"?"on-explicit":""}`,onClick:()=>H("EXPLICIT"),children:["Explicit (",ne,")"]}),x.jsxs("button",{type:"button",className:`graph-mini-btn ${me==="INFERRED"?"on-inferred":""}`,onClick:()=>H("INFERRED"),children:["Inferred (",ce,")"]})]})}),x.jsx("div",{className:"evidence-ledger",ref:Z,children:xe.map(ie=>{const Ae=ie.status==="INFERRED";return x.jsxs("div",{id:`slip-${ie.id}`,role:"button",tabIndex:0,className:`evidence-slip ${Ae?"slip-inferred":"slip-explicit"} ${E===ie.id?"selected":""}`,onClick:()=>Ce(ie),onKeyDown:Ye=>{(Ye.key==="Enter"||Ye.key===" ")&&(Ye.preventDefault(),Ce(ie))},children:[x.jsxs("div",{className:"slip-top-row",children:[x.jsxs("span",{className:"slip-id",children:["[",ie.id,"]"]}),x.jsx("span",{className:Ae?"stamp-inferred":"stamp-explicit",children:Ae?"INFERRED (OWL 2 RL)":"EXPLICIT"})]}),x.jsx("p",{className:"slip-text",children:ie.text}),x.jsx("div",{className:"slip-prov",children:ie.provenance})]},ie.id)})}),o.predictions.length>0&&x.jsxs("div",{style:{marginTop:"1.1rem"},children:[x.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.4rem",color:"var(--signal)"},children:"PREDICTED CANDIDATES (NOT CONFIRMED FACTS)"}),x.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.45rem"},children:o.predictions.slice(0,2).map(ie=>x.jsxs("div",{className:"evidence-slip slip-predicted",children:[x.jsxs("div",{className:"slip-top-row",children:[x.jsxs("span",{className:"slip-id",children:[ie.prediction_id," · Score ",ie.calibrated_score.toFixed(3)]}),x.jsx("span",{className:"stamp-predicted",children:"PREDICTED · NOT A FACT"})]}),x.jsxs("p",{className:"slip-text",children:[ie.subject_label," — ",x.jsx("code",{children:ie.relation})," → ",ie.object_label]})]},ie.prediction_id))})]})]}):x.jsxs("div",{className:"generated-block",children:[x.jsx("div",{className:"layer-header",children:x.jsx("span",{className:"layer-tag tag-generated",children:"READY"})}),x.jsx("p",{className:"prose-para",style:{fontFamily:"Fraunces, Georgia, serif",fontStyle:"italic"},children:"Select a sample question above or type your own. SPECTRE retrieves explicit triples and OWL 2 RL inferred facts from the knowledge graph before generating a cited answer."})]})}),x.jsxs("div",{className:"graph-stage-card",children:[x.jsxs("div",{className:"graph-stage-toolbar",children:[x.jsxs("div",{style:{display:"flex",gap:"0.3rem",flexWrap:"wrap",alignItems:"center"},children:[x.jsx("button",{type:"button",className:`graph-mini-btn ${N?"on-explicit":""}`,onClick:()=>R(ie=>!ie),children:"— Explicit"}),x.jsx("button",{type:"button",className:`graph-mini-btn ${z?"on-inferred":""}`,onClick:()=>I(ie=>!ie),children:"--- Inferred"}),x.jsx("button",{type:"button",className:`graph-mini-btn ${B?"on-predicted":""}`,onClick:()=>O(ie=>!ie),children:"··· Predicted"})]}),x.jsxs("div",{style:{display:"flex",gap:"0.3rem",alignItems:"center"},children:[!t&&x.jsx("button",{type:"button",className:`graph-mini-btn ${b?"on-explicit":""}`,"aria-pressed":b,onClick:()=>A(ie=>!ie),title:"Toggle automatic 3D orbital rotation",children:b?"Orbit: ON":"Orbit: OFF"}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>{M(null),_([]),L(null),ee(!0),j(ie=>ie+1)},title:"Return to full Spherical Backbone graph",children:"Reset"})]})]}),re.steps.length>0&&U&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"graph-story-bar",children:[x.jsx("div",{className:"graph-story-steps",children:re.steps.map((ie,Ae)=>{const tt=Ae===U.index?ie.badge==="EXPLICIT"?"active-explicit":ie.badge==="INFERRED"?"active-inferred":"active-path":"";return x.jsx("button",{type:"button",className:`story-step-btn ${tt}`,onClick:()=>ae(Ae),children:ie.shortLabel},ie.shortLabel)})}),x.jsxs("span",{className:"font-mono",style:{fontSize:"0.64rem",color:"var(--ink-muted)"},children:["STEP ",U.index+1,"/",re.steps.length]})]}),x.jsx("div",{className:"graph-story-narrator",children:x.jsxs("div",{children:[x.jsx("div",{className:"graph-story-title",children:U.title}),x.jsx("p",{className:"graph-story-caption",children:U.caption})]})})]}),x.jsx("div",{className:"graph-canvas-wrap",children:t?x.jsx(eT,{graph:r,story:re,activeStep:U,selectedFactNodes:T,pinnedNodeId:m,focusOnly:!0,showExplicit:N,showInferred:z,showPredicted:B,showLabels:!0,zoomScale:1,onSelectNode:X}):x.jsx(be.Suspense,{fallback:x.jsx("div",{style:{padding:"2rem",fontFamily:"IBM Plex Mono, monospace",fontSize:"0.78rem"},children:"Loading 3D Graph..."}),children:x.jsx(nT,{graph:r,theme:e,story:re,activeStep:U,selectedFactNodes:T,pinnedNodeId:m,focusOnly:!0,showExplicit:N,showInferred:z,showPredicted:B,showLabels:!0,autoOrbit:b,zoomStep:0,onSelectNode:X,pulseKey:Y})})})]})]})]})},Sd=[{label:"Indirect Geopolitical Risk",q:"Which major technology and industrial companies are indirectly exposed to China-US Geopolitical Tensions through upstream suppliers or parent companies?",isRedaction:!1},{label:"TSMC Supply-Chain Hops",q:"Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?",isRedaction:!1},{label:"AI Portfolio Choke Points",q:"In the AI & Semiconductor Infrastructure Model Portfolio, which upstream suppliers form correlated indirect risk choke points across the most holdings?",isRedaction:!1},{label:"Market Cap Comparison",q:"What is the average market capitalization of companies exposed (directly or indirectly) to Semiconductor Supply Shortage versus unexposed peers?",isRedaction:!1},{label:"Walmart CEO (Not in Graph)",q:"Who is the CEO of Walmart Inc. according to the SPECTRE knowledge graph?",isRedaction:!0}],rT=({onCompareResult:r})=>{const[e,t]=be.useState(Sd[0].q),[s,o]=be.useState(Sd[0].label),[l,u]=be.useState(!1),[d,h]=be.useState(null),[p,v]=be.useState(""),S=async(y,E="")=>{const M=y.trim();if(M){t(M),o(E),h(null),u(!0),v("");try{const T=await fetch("/api/compare",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:M})});if(!T.ok)throw new Error(`HTTP ${T.status}`);const _=await T.json();h(_),r(_)}catch(T){v(T instanceof Error?T.message:"Compare request failed")}finally{u(!1)}}};return x.jsxs("div",{children:[x.jsx("div",{className:"sheet-header-bar",children:x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",children:"SIDE-BY-SIDE COMPARISON"}),x.jsx("h2",{className:"sheet-title",children:"LLM-Only (A) vs. KG-Grounded (B)"})]})}),x.jsxs("form",{className:"ask-form-bar",onSubmit:y=>{y.preventDefault(),S(e)},children:[x.jsx("input",{className:"ask-input",value:e,onChange:y=>t(y.target.value),placeholder:"Enter any question to compare ungrounded LLM memory vs. KG-grounded SPECTRE...","aria-label":"Comparison question"}),e.length>0&&x.jsx("button",{type:"button",className:"ask-clear-btn",onClick:()=>t(""),title:"Clear question input","aria-label":"Clear question input",children:"Clear"}),x.jsx("button",{type:"submit",className:"ask-submit",disabled:l||!e.trim(),children:l?"RUNNING A + B...":"RUN SIDE-BY-SIDE"})]}),x.jsx("div",{className:"sample-prompts-row","aria-label":"Example comparison questions (click to prefill input)",children:Sd.map(y=>x.jsx("button",{type:"button",className:`sample-chip ${y.isRedaction?"chip-redaction":""}`,style:s===y.label?{borderColor:"var(--ink-strong)",fontWeight:700}:void 0,onClick:()=>{t(y.q),o(y.label)},disabled:l,title:"Click to prefill question input, then press RUN SIDE-BY-SIDE",children:y.label},y.label))}),l&&x.jsxs("div",{className:"loading-dossier-bar",role:"status","aria-live":"polite",children:[x.jsx("span",{className:"loading-pulse-dot"}),x.jsx("span",{children:"Running Condition A (LLM-only) and Condition B (KG-grounded SPECTRE) with identical settings…"})]}),p&&x.jsx("div",{className:"code-block",style:{color:"var(--signal)"},children:p}),!d&&!l&&x.jsxs("div",{className:"generated-block",children:[x.jsxs("div",{className:"layer-header",children:[x.jsx("span",{className:"layer-tag tag-generated",children:"READY TO COMPARE"}),x.jsx("span",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--ink-muted)"},children:"SAME MODEL · WITH AND WITHOUT GRAPH EVIDENCE"})]}),x.jsx("p",{className:"prose-para",style:{fontFamily:"Fraunces, Georgia, serif",fontStyle:"italic"},children:"Select a sample question above or type your own, then click Run Side-by-Side to compare an ungrounded LLM against SPECTRE’s knowledge-grounded response."})]}),d&&x.jsxs("div",{className:"compare-grid",children:[x.jsxs("div",{className:"compare-col",children:[x.jsxs("div",{className:"layer-header",children:[x.jsx("span",{className:"layer-tag",children:"CONDITION A // LLM ONLY (NO KG)"}),x.jsxs("span",{className:"font-mono",style:{fontSize:"0.68rem",color:"var(--ink-muted)"},children:[d.llm_only.glass_box.model," · ",d.llm_only.glass_box.llm_latency_ms,"ms"]})]}),x.jsx("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--signal)",marginBottom:"0.75rem"},children:"EVIDENCE AVAILABLE: NO · PARAMETRIC MEMORY ONLY"}),x.jsx(ta,{text:d.llm_only.answer})]}),x.jsxs("div",{className:"compare-col",style:{borderLeft:"4px solid var(--explicit)"},children:[x.jsxs("div",{className:"layer-header",children:[x.jsx("span",{className:"stamp-explicit",children:"CONDITION B // KG-GROUNDED SPECTRE"}),x.jsxs("span",{className:"font-mono",style:{fontSize:"0.68rem",color:"var(--ink-muted)"},children:[d.kg_grounded.glass_box.model," · ",d.kg_grounded.glass_box.llm_latency_ms,"ms"]})]}),x.jsx("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--explicit)",marginBottom:"0.75rem"},children:d.kg_grounded.insufficient_evidence?`GATE BLOCKED (${d.kg_grounded.gate_reason}) — NO EVIDENCE ON FILE`:`EVIDENCE AVAILABLE: YES · ${d.kg_grounded.facts.length} RETRIEVED FACTS (${d.kg_grounded.facts.filter(y=>y.status==="INFERRED").length} INFERRED)`}),x.jsx(ta,{text:d.kg_grounded.answer})]})]})]})},sT=()=>{var u,d,h,p,v,S,y,E,M,T,_,m,L,N,R,z,I,B,O,b,A;const[r,e]=be.useState(null),[t,s]=be.useState("ALL");if(be.useEffect(()=>{fetch("/api/reasoning").then(F=>F.json()).then(e).catch(()=>{})},[]),!r)return x.jsx("p",{className:"font-mono",style:{fontSize:"0.82rem"},children:"Loading Hybrid Reasoning results..."});const o=((u=r.embeddings)==null?void 0:u.results)||{},l=(((d=r.hybrid)==null?void 0:d.top_predictions_overall)||[]).filter(F=>t==="ALL"||F.relation===t);return x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[x.jsxs("div",{className:"sheet-header-bar",style:{marginBottom:0},children:[x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",children:"SYMBOLIC RULES + EMBEDDING LINK PREDICTION"}),x.jsx("h2",{className:"sheet-title",children:"Hybrid Reasoning"})]}),x.jsx("span",{className:"stamp-inferred",children:(h=r.symbolic.owlrl_vs_construct_parity)!=null&&h.exact_match?"116 / 116 RULES VERIFIED":"CHECK"})]}),x.jsxs("div",{className:"viz-panel",children:[x.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.55rem"},children:"WHEN EACH COMPONENT IS USED"}),x.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"0.75rem"},children:[x.jsxs("div",{className:"pipeline-stage-box stage-inferred",children:[x.jsx("div",{style:{marginBottom:"0.3rem"},children:x.jsx("span",{className:"stamp-inferred",children:"SYMBOLIC (OWL 2 RL)"})}),x.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Deterministic and sound. Used for logically entailed facts across Rules R1–R5 (supply-chain & subsidiary property chains, symmetric competitors, inverse links). Output is labelled ",x.jsx("strong",{children:"INFERRED"})," and passed to the LLM as confirmed evidence."]})]}),x.jsxs("div",{className:"pipeline-stage-box stage-predicted",children:[x.jsx("div",{style:{marginBottom:"0.3rem"},children:x.jsx("span",{className:"stamp-predicted",children:"EMBEDDING (ROTATE)"})}),x.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Statistical link scoring used to rank candidate relations that symbolic rules cannot derive. Output is labelled ",x.jsx("strong",{children:"PREDICTED · NOT A FACT"})," and is never fed to the LLM as confirmed evidence."]})]}),x.jsxs("div",{className:"pipeline-stage-box stage-explicit",children:[x.jsx("div",{style:{marginBottom:"0.3rem"},children:x.jsx("span",{className:"stamp-explicit",children:"COMBINED (HYBRID)"})}),x.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Embedding candidates are type-filtered using ontology ",x.jsx("code",{children:"rdfs:domain"})," / ",x.jsx("code",{children:"rdfs:range"})," (",((S=(v=(p=r.hybrid)==null?void 0:p.hybrid_filter_stats)==null?void 0:v.total_possible_pairs)==null?void 0:S.toLocaleString())||"38,416"," → ",((M=(E=(y=r.hybrid)==null?void 0:y.hybrid_filter_stats)==null?void 0:E.surviving_novel_candidates)==null?void 0:M.toLocaleString())||"1,231",") and deduplicated against all ",x.jsx("strong",{children:"EXPLICIT"})," and ",x.jsx("strong",{children:"INFERRED"})," triples."]})]})]})]}),((T=r.representative_io)==null?void 0:T.examples)&&r.representative_io.examples.length>0&&(()=>{var j,he;const F=r.representative_io.examples[0],ee=(j=F.symbolic_inferred_facts)==null?void 0:j[0],Y=(he=F.embedding_predicted_links)==null?void 0:he[0];return x.jsxs("div",{className:"viz-panel",children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.5rem"},children:["WORKED HYBRID EXAMPLE (",F.case_id,") — ",F.title]}),x.jsx("div",{className:"dossier-table-wrap",children:x.jsx("table",{className:"dossier-table",children:x.jsxs("tbody",{children:[x.jsxs("tr",{children:[x.jsx("td",{className:"font-mono",style:{width:"190px",fontWeight:700},children:"Input Entity & Facts"}),x.jsxs("td",{className:"font-mono",style:{fontSize:"0.77rem"},children:[x.jsx("strong",{children:F.input_entity})," · Explicit premises:"," ",F.explicit_facts.filter(ae=>ae.includes("dependsOnSupplier")).slice(0,3).join(" ; ")]})]}),ee&&x.jsxs("tr",{children:[x.jsxs("td",{className:"font-mono",style:{fontWeight:700},children:["Symbolic Output ",x.jsx("span",{className:"stamp-inferred",style:{marginLeft:"0.25rem"},children:"INFERRED"})]}),x.jsxs("td",{style:{fontSize:"0.81rem"},children:[x.jsx("code",{className:"font-mono",children:ee.triple}),x.jsxs("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--ink-muted)",marginTop:"0.2rem"},children:["Rule: ",ee.rule_id," (",ee.owl_construct,") · Premises: ",ee.premises.join(" + ")]})]})]}),Y&&x.jsxs("tr",{children:[x.jsxs("td",{className:"font-mono",style:{fontWeight:700},children:["Embedding Output ",x.jsx("span",{className:"stamp-predicted",style:{marginLeft:"0.25rem"},children:"PREDICTED"})]}),x.jsxs("td",{style:{fontSize:"0.81rem"},children:[x.jsxs("code",{className:"font-mono",children:[Y.subject," --[",Y.predicate,"]--> ",Y.object]})," ",x.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--signal)"},children:["(",Y.model,", score ",Y.calibrated_score.toFixed(3),", rank #",Y.rank_in_relation," · NOT A FACT)"]})]})]}),x.jsxs("tr",{children:[x.jsx("td",{className:"font-mono",style:{fontWeight:700},children:"Combined Result"}),x.jsxs("td",{style:{fontSize:"0.81rem"},children:["Symbolic closure supplies ",x.jsxs("strong",{children:[F.symbolic_inferred_facts.length," logically entailed indirect risks"]})," as confirmed evidence, while RotatE supplies ",x.jsxs("strong",{children:[F.embedding_predicted_links.length," ontology-valid, deduplicated candidate links"]})," strictly quarantined as unverified hypotheses."]})]})]})})})]})})(),x.jsxs("div",{className:"hero-metrics-strip",style:{flexWrap:"wrap"},children:[x.jsxs("div",{className:"hero-metric",children:[x.jsx("div",{className:"hero-metric-val",children:r.symbolic.explicit_triples}),x.jsx("div",{className:"hero-metric-label",children:"Explicit Triples"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{color:"var(--inferred)"},children:["+",r.symbolic.domain_inferred_object_triples]}),x.jsx("div",{className:"hero-metric-label",children:"OWL 2 RL Inferred"})]}),Object.entries(r.symbolic.counts_by_rule||{}).map(([F,ee])=>x.jsxs("div",{className:"hero-metric",children:[x.jsx("div",{className:"hero-metric-val",children:ee}),x.jsx("div",{className:"hero-metric-label",children:F.replace(/_/g," ")})]},F))]}),r.symbolic.sample_inferred&&r.symbolic.sample_inferred.length>0&&(()=>{const ee=["R1_SUPPLY_CHAIN_PROPAGATION","R2_SUBSIDIARY_INHERITANCE","R3_SYMMETRIC_COMPETITOR"].map(Y=>r.symbolic.sample_inferred.find(j=>j.rule_id===Y)).filter(Boolean);return ee.length===0?null:x.jsxs("div",{className:"viz-panel",children:[x.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.5rem"},children:"HOW 3 FACTS ARE INFERRED (NOT STORED EXPLICITLY IN THE GRAPH)"}),x.jsx("div",{className:"dossier-table-wrap",children:x.jsxs("table",{className:"dossier-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{style:{width:"34%"},children:"Stored Explicitly (Premises)"}),x.jsx("th",{style:{width:"28%"},children:"OWL 2 RL Rule Applied"}),x.jsx("th",{style:{width:"38%"},children:"Inferred Fact (Derived at Runtime)"})]})}),x.jsx("tbody",{children:ee.map((Y,j)=>x.jsxs("tr",{children:[x.jsxs("td",{style:{fontSize:"0.8rem"},children:[x.jsxs("strong",{children:[j+1,"."]})," ",Y.premises.map(he=>he.text).join(" + ")]}),x.jsxs("td",{className:"font-mono",style:{fontSize:"0.73rem"},children:[x.jsx("div",{children:x.jsx("strong",{children:Y.rule_id})}),x.jsx("div",{style:{color:"var(--ink-muted)",marginTop:"0.15rem"},children:Y.owl_construct})]}),x.jsxs("td",{style:{fontSize:"0.8rem"},children:[x.jsx("span",{className:"stamp-inferred",style:{marginRight:"0.4rem"},children:"INFERRED"}),x.jsxs("code",{className:"font-mono",children:[Y.subject_short," ",Y.predicate_short," ",Y.object_short]}),x.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--ink-muted)",marginTop:"0.18rem"},children:[Y.subject_label," → ",Y.object_label]})]})]},Y.rule_id))})]})})]})})(),x.jsxs("div",{children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.45rem"},children:["PYKEEN LINK PREDICTION — ",((m=(_=r.embeddings)==null?void 0:_.protocol)==null?void 0:m.cv_folds)||5,"-FOLD CV × ",((R=(N=(L=r.embeddings)==null?void 0:L.protocol)==null?void 0:N.seeds)==null?void 0:R.length)||3," SEEDS (",(I=(z=r.embeddings)==null?void 0:z.subgraph_stats)==null?void 0:I.num_entities," ENTITIES, ",(O=(B=r.embeddings)==null?void 0:B.subgraph_stats)==null?void 0:O.num_triples," TRIPLES)"]}),x.jsx("div",{className:"dossier-table-wrap",children:x.jsxs("table",{className:"dossier-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"Method"}),x.jsx("th",{children:"Filtered MRR (mean ± std)"}),x.jsx("th",{children:"Hits@1"}),x.jsx("th",{children:"Hits@3"}),x.jsx("th",{children:"Hits@10"})]})}),x.jsx("tbody",{children:Object.entries(o).map(([F,ee])=>{var j;const Y=F===((j=r.embeddings)==null?void 0:j.best_kge_model);return x.jsxs("tr",{style:Y?{background:"var(--inferred-soft)"}:void 0,children:[x.jsxs("td",{className:"font-mono",style:{fontWeight:Y?700:500},children:[F," ",Y?"★":""]}),x.jsxs("td",{className:"font-mono",children:[ee.metrics.mrr.mean.toFixed(4)," ± ",ee.metrics.mrr.std.toFixed(4)]}),x.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_1.mean.toFixed(4)}),x.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_3.mean.toFixed(4)}),x.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_10.mean.toFixed(4)})]},F)})})]})}),x.jsxs("p",{style:{fontSize:"0.82rem",color:"var(--ink-secondary)",margin:"0.55rem 0 0"},children:[x.jsx("strong",{children:"Takeaway:"})," ",x.jsx("strong",{children:"RotatE"})," achieves the highest filtered MRR (",x.jsx("strong",{children:"0.6803"}),"), outperforming TransE (0.5429) and the Popularity baseline (0.4801) because complex-plane rotation models both symmetric competitors and directional supply chains. ",((b=r.embeddings)==null?void 0:b.small_data_caveat)||""]})]}),x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.55rem",flexWrap:"wrap",gap:"0.5rem"},children:[x.jsxs("div",{className:"sheet-filing-label",style:{color:"var(--signal)"},children:["ONTOLOGY-FILTERED PREDICTIONS (",(A=r.hybrid)==null?void 0:A.embedding_model_used,") — STRICTLY NOT CONFIRMED FACTS"]}),x.jsx("div",{style:{display:"flex",gap:"0.3rem",flexWrap:"wrap"},children:["ALL","dependsOnSupplier","isCompetitorOf","isExposedToRisk","usesTechnology"].map(F=>x.jsx("button",{type:"button",className:`sample-chip ${t===F?"chip-redaction":""}`,onClick:()=>s(F),children:F},F))})]}),x.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))",gap:"0.65rem"},children:l.slice(0,6).map(F=>x.jsxs("div",{className:"evidence-slip slip-predicted",style:{cursor:"default"},children:[x.jsxs("div",{className:"slip-top-row",children:[x.jsxs("span",{className:"slip-id",children:[F.prediction_id," · Rank #",F.rank_in_relation]}),x.jsxs("span",{className:"stamp-predicted",children:["NOT A FACT · ",F.calibrated_score.toFixed(3)]})]}),x.jsxs("p",{className:"slip-text",children:[x.jsx("strong",{children:F.subject_label})," — ",x.jsx("code",{children:F.relation})," → ",x.jsx("strong",{children:F.object_label})]})]},F.prediction_id))})]})]})};function Sg(r,e=150){const t=(r||"").replace(/[\u00a0\u202f]/g," ").replace(/\u2011/g,"-").replace(/^[^\n]*\|[^\n]*\r?\n\s*\|?[\s:-]+(?:\|[\s:-]+)+\|?\s*$/gm," ").replace(/^\s*\|?[\s:-]+(?:\|[\s:-]+)+\|?\s*$/gm," ").replace(/<br\s*\/?>/gi," ").replace(/\*/g,"").replace(/__/g,"").replace(/`/g,"").replace(/#+/g,"").replace(/[•▪]/g,"").replace(/\|/g," · ").replace(/(?:\s*·\s*)+/g," · ").replace(/\s+/g," ").replace(/^(?:\s*·\s*)+|(?:\s*·\s*)+$/g,"").trim();if(t.length<=e)return t;const s=t.slice(0,e),o=s.lastIndexOf(" ");return`${(o>e*.6?s.slice(0,o):s).replace(/(?:\s*·\s*)+$/,"").trim()}…`}const oT=({onRunQuestion:r})=>{const[e,t]=be.useState(null),[s,o]=be.useState(null);if(be.useEffect(()=>{fetch("/api/evaluation").then(u=>u.json()).then(t).catch(()=>{})},[]),!e||!e.available||!e.summary)return x.jsx("p",{className:"font-mono",style:{fontSize:"0.82rem"},children:"Loading 10-CQ evaluation table..."});const l=e.summary;return x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.35rem"},children:[x.jsx("div",{className:"sheet-header-bar",style:{marginBottom:0},children:x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",children:"10-QUESTION BENCHMARK · CLICK ANY ROW TO EXPAND"}),x.jsx("h2",{className:"sheet-title",children:"Evaluation Results"})]})}),x.jsxs("div",{className:"hero-metrics-strip",style:{flexWrap:"wrap"},children:[x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{color:"var(--signal)"},children:[l.score_a," / ",l.total_questions]}),x.jsx("div",{className:"hero-metric-label",children:"Correctness — Condition A (LLM Only)"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{color:"var(--explicit)"},children:[l.score_b," / ",l.total_questions]}),x.jsx("div",{className:"hero-metric-label",children:"Correctness — Condition B (KG-Grounded)"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{fontSize:"1.02rem"},children:["A: ",l.evidence_available_a,"/",l.total_questions," · B: ",l.evidence_available_b,"/",l.total_questions]}),x.jsx("div",{className:"hero-metric-label",children:"Evidence Available (A vs. B)"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{fontSize:"1.02rem"},children:["A: ",l.unanswerable_unsupported_a,"/",l.unanswerable_total," · B: ",l.unanswerable_unsupported_b,"/",l.unanswerable_total]}),x.jsx("div",{className:"hero-metric-label",children:"Hallucinations on Unanswerable Suite (A vs. B)"})]})]}),x.jsx("div",{className:"dossier-table-wrap",children:x.jsxs("table",{className:"dossier-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{style:{width:"21%"},children:"CQ / Question"}),x.jsx("th",{style:{width:"19%"},children:"Expected Answer"}),x.jsx("th",{style:{width:"21%"},children:"LLM Only"}),x.jsx("th",{style:{width:"21%"},children:"KG-Grounded"}),x.jsx("th",{style:{width:"9%"},children:"Correct? A / B"}),x.jsx("th",{style:{width:"9%"},children:"Evidence? A / B"})]})}),x.jsx("tbody",{children:l.rows.map(u=>{const d=s===u.cq_id;return x.jsxs(ff.Fragment,{children:[x.jsxs("tr",{tabIndex:0,"aria-expanded":d,onClick:()=>o(d?null:u.cq_id),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),o(d?null:u.cq_id))},style:{cursor:"pointer",background:d?"var(--bg-inset)":void 0},children:[x.jsxs("td",{children:[x.jsxs("div",{className:"font-mono",style:{fontSize:"0.73rem",fontWeight:700},children:[d?"▾ ":"▸ ",u.cq_id]}),x.jsx("div",{style:{fontSize:"0.8rem",marginTop:"0.15rem"},children:u.question})]}),x.jsx("td",{style:{fontSize:"0.79rem"},children:u.expected_answer}),x.jsx("td",{style:{fontSize:"0.79rem"},children:Sg(u.llm_only_answer)}),x.jsx("td",{style:{fontSize:"0.79rem"},children:Sg(u.kg_grounded_answer)}),x.jsxs("td",{className:"font-mono",style:{whiteSpace:"nowrap"},children:[x.jsx("span",{className:u.correct_a?"mark-yes":"mark-no",children:u.correct_a?"Yes":"No"})," / ",x.jsx("span",{className:u.correct_b?"mark-yes":"mark-no",children:u.correct_b?"Yes":"No"})]}),x.jsxs("td",{className:"font-mono",style:{whiteSpace:"nowrap"},children:[x.jsx("span",{className:u.evidence_a?"mark-yes":"mark-no",children:u.evidence_a?"Yes":"No"})," / ",x.jsx("span",{className:u.evidence_b?"mark-yes":"mark-no",children:u.evidence_b?"Yes":"No"})]})]}),d&&x.jsx("tr",{children:x.jsx("td",{colSpan:6,style:{background:"var(--bg-paper-elevated)",padding:"1rem"},children:x.jsxs("div",{className:"compare-grid",style:{gridTemplateColumns:"minmax(0, 1fr) minmax(0, 1fr)"},children:[x.jsxs("div",{className:"compare-col",style:{minWidth:0,overflowX:"auto"},children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.45rem",color:"var(--signal)"},children:["CONDITION A — LLM ONLY (",u.cq_id,")"]}),x.jsx(ta,{text:u.llm_only_answer})]}),x.jsxs("div",{className:"compare-col",style:{borderLeft:"4px solid var(--explicit)",minWidth:0,overflowX:"auto"},children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.45rem"},children:[x.jsxs("span",{className:"sheet-filing-label",style:{color:"var(--explicit)"},children:["CONDITION B — KG-GROUNDED (",u.cq_id,")"]}),r&&x.jsx("button",{type:"button",className:"graph-mini-btn on-explicit",onClick:h=>{h.stopPropagation(),r(u.question)},children:"Ask Live →"})]}),x.jsx(ta,{text:u.kg_grounded_answer})]})]})})})]},u.cq_id)})})]})}),e.unanswerable&&e.unanswerable.length>0&&x.jsxs("div",{children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.4rem",color:"var(--signal)"},children:["UNANSWERABLE SUITE (",e.unanswerable.length," QUESTIONS)"]}),x.jsx("div",{className:"dossier-table-wrap",children:x.jsxs("table",{className:"dossier-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"ID"}),x.jsx("th",{children:"Question"}),x.jsx("th",{children:"Condition A (LLM Only)"}),x.jsx("th",{children:"Condition B (KG Gate)"})]})}),x.jsx("tbody",{children:e.unanswerable.map(u=>x.jsxs("tr",{children:[x.jsx("td",{className:"font-mono",style:{fontWeight:700},children:u.id}),x.jsx("td",{style:{fontSize:"0.82rem"},children:u.question}),x.jsx("td",{className:"font-mono",style:{fontSize:"0.74rem"},children:x.jsx("span",{className:u.llm_only_refused?"mark-yes":"mark-no",children:u.llm_only_refused?"REFUSED":"HALLUCINATED"})}),x.jsx("td",{className:"font-mono",style:{fontSize:"0.74rem"},children:x.jsx("span",{className:u.kg_grounded_refused?"mark-yes":"mark-no",children:u.kg_gate_blocked?`BLOCKED (${u.kg_gate_reason})`:"REFUSED"})})]},u.id))})]})})]}),x.jsxs("div",{className:"viz-panel",children:[x.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.55rem"},children:"KEY FINDINGS, ERRORS & SYSTEM LIMITATIONS"}),x.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(290px, 1fr))",gap:"0.85rem"},children:[x.jsxs("div",{className:"pipeline-stage-box stage-explicit",children:[x.jsx("div",{style:{marginBottom:"0.35rem"},children:x.jsx("span",{className:"stamp-explicit",children:"WHERE KG GROUNDING HELPED"})}),x.jsxs("ul",{style:{margin:0,paddingLeft:"1.1rem",fontSize:"0.82rem",color:"var(--ink-secondary)",display:"flex",flexDirection:"column",gap:"0.28rem"},children:[x.jsxs("li",{children:[x.jsx("strong",{children:"Exact aggregations:"})," Returned exact SPARQL market-cap averages (",x.jsx("strong",{children:"$1,995.17B vs. $543.98B"}),") where LLM-only guessed 100× too low."]}),x.jsxs("li",{children:[x.jsx("strong",{children:"Multi-hop & symbolic inference:"})," Traced exact 1–3 hop paths and 11 OWL 2 RL inferred risks with ",x.jsx("strong",{children:"10/10 verifiable evidence"})," (vs. 0/10 LLM-only)."]}),x.jsxs("li",{children:[x.jsx("strong",{children:"Zero hallucinations on missing data:"})," Blocked ",x.jsx("strong",{children:"6/6"})," unanswerable questions before calling the LLM (vs. 6/6 hallucinated by LLM-only)."]})]})]}),x.jsxs("div",{className:"pipeline-stage-box stage-inferred",children:[x.jsx("div",{style:{marginBottom:"0.35rem"},children:x.jsx("span",{className:"stamp-inferred",children:"HONEST ERRORS & LIMITATIONS"})}),x.jsxs("ul",{style:{margin:0,paddingLeft:"1.1rem",fontSize:"0.82rem",color:"var(--ink-secondary)",display:"flex",flexDirection:"column",gap:"0.28rem"},children:[x.jsxs("li",{children:[x.jsx("strong",{children:"Auto-grader formatting quirk (CQ3):"})," Condition B gave 100% exact facts & dates, but was scored ",x.jsx("code",{children:"No"})," by string matching due to a Unicode hyphen (human-reviewed: ",x.jsx("strong",{children:"10/10"}),")."]}),x.jsxs("li",{children:[x.jsx("strong",{children:"Closed-world coverage:"})," Tracks 20 public companies + 6 subsidiaries; real-world suppliers outside the graph (e.g., ASML, Foxconn) are intentionally unanswerable."]}),x.jsxs("li",{children:[x.jsx("strong",{children:"Static market snapshot & citation drift:"})," Prices reflect a fixed snapshot (TSMC has TWD financials only), and wide tables (e.g., CQ2) can occasionally omit inline ",x.jsx("code",{children:"[F#]"})," brackets."]})]})]})]})]})]})},aT=({open:r,onClose:e,askResult:t,lastGlassBox:s,onEditInSparqlLab:o})=>{const[l,u]=be.useState("");if(be.useEffect(()=>{if(!r)return;const p=v=>{v.key==="Escape"&&e()};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[r,e]),!r)return null;const d=(t==null?void 0:t.glass_box)||s,h=(p,v)=>{var S;(S=navigator.clipboard)==null||S.writeText(v).then(()=>{u(p),setTimeout(()=>u(""),1800)})};return x.jsx("div",{className:"glassbox-backdrop",onClick:e,role:"dialog","aria-modal":"true","aria-label":"Glass-Box Viva Audit Drawer",children:x.jsxs("div",{className:"glassbox-drawer",onClick:p=>p.stopPropagation(),children:[x.jsxs("div",{className:"sheet-header-bar",style:{marginBottom:"1rem"},children:[x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",children:"QUERY INSPECTOR"}),x.jsx("h2",{className:"sheet-title",style:{fontSize:"1.45rem"},children:"Glass-Box Inspection"})]}),x.jsx("button",{className:"ctrl-btn",onClick:e,children:"Close"})]}),d?x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.1rem"},children:[x.jsxs("div",{className:"hero-metrics-strip",style:{width:"100%",flexWrap:"wrap"},children:[x.jsxs("div",{className:"hero-metric",style:{flex:1},children:[x.jsx("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:d.model}),x.jsx("div",{className:"hero-metric-label",children:"Language model"})]}),x.jsxs("div",{className:"hero-metric",style:{flex:1},children:[x.jsxs("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:[d.llm_latency_ms," ms"]}),x.jsx("div",{className:"hero-metric-label",children:"Response time"})]}),x.jsxs("div",{className:"hero-metric",style:{flex:1},children:[x.jsx("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:d.graph_backend||"rdflib"}),x.jsx("div",{className:"hero-metric-label",children:"Graph backend"})]})]}),t&&x.jsxs("div",{children:[x.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:"1. RETRIEVAL STRATEGY & GATE STATUS"}),x.jsx("div",{className:"code-block",children:`Intent:   ${t.intent}
Strategy: ${t.retrieval_strategy}
Gate:     ${t.gate_reason} (insufficient_evidence=${t.insufficient_evidence})
Facts:    ${t.facts.length} confirmed (${t.facts.filter(p=>p.status==="EXPLICIT").length} explicit, ${t.facts.filter(p=>p.status==="INFERRED").length} inferred)`})]}),x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.35rem",gap:"0.4rem",flexWrap:"wrap"},children:[x.jsx("span",{className:"sheet-filing-label",children:"2. EXECUTED SPARQL 1.1 QUERY"}),d.sparql_executed&&x.jsxs("div",{style:{display:"flex",gap:"0.35rem",flexWrap:"wrap"},children:[o&&x.jsx("button",{type:"button",className:"graph-mini-btn on-explicit",onClick:()=>o(d.sparql_executed||"",t==null?void 0:t.question),children:"EDIT & RUN LIVE →"}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>h("sparql",d.sparql_executed||""),children:l==="sparql"?"COPIED ✓":"COPY FOR GRAPHDB"})]})]}),x.jsx("pre",{className:"code-block",children:d.sparql_executed||"(No SPARQL executed — gate short-circuited or LLM-only mode)"}),d.llm_sparql_validation_notes&&d.llm_sparql_validation_notes.length>0&&x.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--inferred)",marginTop:"0.35rem"},children:["Validator notes: ",d.llm_sparql_validation_notes.join(" | ")]})]}),t&&t.facts.length>0&&x.jsxs("div",{children:[x.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:["3. RAW RETRIEVED TRIPLES (",t.facts.length,")"]}),x.jsx("pre",{className:"code-block",style:{maxHeight:"200px"},children:JSON.stringify(t.facts.map(p=>({id:p.id,status:p.status,s:p.subject,p:p.predicate,o:p.object,provenance:p.provenance})),null,2)})]}),x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.35rem"},children:[x.jsx("span",{className:"sheet-filing-label",children:"4. FULL PROMPT SENT TO LLM"}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>h("prompt",d.prompt_sent||""),children:l==="prompt"?"COPIED ✓":"COPY PROMPT"})]}),x.jsx("pre",{className:"code-block",style:{maxHeight:"260px"},children:d.prompt_sent})]})]}):x.jsx("p",{className:"font-mono",style:{fontSize:"0.8rem",color:"var(--ink-muted)"},children:"No query executed yet. Ask a question in the Case File to inspect the exact SPARQL query, retrieved triples, prompt, model, and latency."})]})})},lT=[["http://spectre.kg/ontology#","spectre:"],["http://spectre.kg/company/","co:"],["http://spectre.kg/stock/","stock:"],["http://spectre.kg/sector/","sector:"],["http://spectre.kg/industry/","industry:"],["http://spectre.kg/risk/","risk:"],["http://spectre.kg/metric/","metric:"],["http://spectre.kg/event/","event:"],["http://spectre.kg/executive/","exec:"],["http://spectre.kg/region/","region:"],["http://spectre.kg/technology/","tech:"],["http://spectre.kg/portfolio/","portfolio:"],["http://spectre.kg/regulator/","reg:"],["http://www.w3.org/1999/02/22-rdf-syntax-ns#","rdf:"],["http://www.w3.org/2000/01/rdf-schema#","rdfs:"],["http://www.w3.org/2002/07/owl#","owl:"]];function cT(r){if(r==null)return{display:"—",full:""};for(const[e,t]of lT)if(r.startsWith(e))return{display:`${t}${r.slice(e.length)}`,full:r};return{display:r,full:r}}const uT=({externalQuery:r})=>{const[e,t]=be.useState([]),[s,o]=be.useState("ALL"),[l,u]=be.useState("CQ1"),[d,h]=be.useState(""),[p,v]=be.useState(""),[S,y]=be.useState(!0),[E,M]=be.useState(!1),[T,_]=be.useState(""),[m,L]=be.useState(null),[N,R]=be.useState(!1),z=be.useRef(!1),I=async(j,he)=>{const ae=j.trim();if(ae){M(!0),_("");try{const me=await fetch("/api/sparql/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:ae,include_inferred:he,max_rows:200})}),H=await me.json();me.ok?L(H):(_((H==null?void 0:H.detail)||`HTTP ${me.status}`),L(null))}catch(me){_(me instanceof Error?me.message:"Execution failed"),L(null)}finally{M(!1)}}};be.useEffect(()=>{fetch("/api/sparql/queries").then(j=>j.json()).then(j=>{const he=j.queries||[];if(t(he),!z.current&&!r&&he.length>0){z.current=!0;const ae=he[0];u(ae.id),h(ae.question),v(ae.sparql),I(ae.sparql,!0)}}).catch(()=>_("Could not load saved queries from /api/sparql/queries."))},[]),be.useEffect(()=>{r!=null&&r.sparql&&(z.current=!0,u("CUSTOM"),h(r.title||"Loaded from Glass-Box Inspector"),v(r.sparql),_(""),I(r.sparql,S))},[r==null?void 0:r.nonce]);const B=be.useMemo(()=>{const j=new Set(["ALL"]);return e.forEach(he=>j.add(he.category)),Array.from(j)},[e]),O=be.useMemo(()=>e.filter(j=>s==="ALL"||j.category===s),[e,s]),b=be.useMemo(()=>e.find(j=>j.id===l)||null,[e,l]),A=j=>{u(j.id),h(j.question),v(j.sparql),_(""),I(j.sparql,S)},F=j=>{y(j),p.trim()&&I(p,j)},ee=()=>{b?(v(b.sparql),h(b.question),_("")):r!=null&&r.sparql&&(v(r.sparql),_(""))},Y=()=>{var j;(j=navigator.clipboard)==null||j.writeText(p).then(()=>{R(!0),setTimeout(()=>R(!1),1600)})};return x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:[x.jsxs("div",{className:"sheet-header-bar",style:{marginBottom:0},children:[x.jsxs("div",{children:[x.jsxs("div",{className:"sheet-filing-label",children:["SPARQL 1.1 WORKBENCH · ",e.length," SAVED QUERIES IN REPOSITORY · READ-ONLY LIVE EXECUTION"]}),x.jsx("h2",{className:"sheet-title",children:"SPARQL Lab"})]}),x.jsxs("div",{style:{display:"flex",gap:"0.35rem",flexWrap:"wrap",alignItems:"center"},children:[x.jsx("button",{type:"button",className:`graph-mini-btn ${S?"on-explicit":""}`,"aria-pressed":S,onClick:()=>F(!0),title:"Run against Explicit + OWL 2 RL Materialized Graph (3,039 triples)",children:"Materialized · 3,039 triples"}),x.jsx("button",{type:"button",className:`graph-mini-btn ${S?"":"on-inferred"}`,"aria-pressed":!S,onClick:()=>F(!1),title:"Run against Explicit A-Box + T-Box Only (2,923 triples — compares OWL 2 RL lift)",children:"Explicit Only · 2,923 triples"})]})]}),x.jsxs("div",{className:"sparql-lab-grid",children:[x.jsxs("aside",{className:"sparql-catalog-panel","aria-label":"Saved repository SPARQL queries",children:[x.jsx("div",{className:"sparql-filter-row",role:"group","aria-label":"Filter queries by category",children:B.map(j=>x.jsx("button",{type:"button",className:`graph-mini-btn ${s===j?"on-explicit":""}`,"aria-pressed":s===j,onClick:()=>o(j),children:j},j))}),x.jsx("div",{className:"sparql-catalog",children:O.map(j=>{const he=l===j.id;return x.jsxs("button",{type:"button",className:`sparql-query-item ${he?"active":""}`,onClick:()=>A(j),children:[x.jsxs("div",{className:"sparql-item-top",children:[x.jsx("span",{className:"sparql-item-id",children:j.id}),x.jsx("span",{className:"sparql-item-cat",children:j.category})]}),x.jsx("div",{className:"sparql-item-question",children:j.question})]},j.id)})})]}),x.jsxs("div",{className:"sparql-editor-panel",children:[x.jsxs("div",{className:"sparql-active-header",children:[x.jsxs("span",{className:"sheet-filing-label",children:["ACTIVE: ",l==="CUSTOM"?"GLASS-BOX / CUSTOM":l]}),x.jsx("p",{className:"sparql-active-desc",children:d||"Edit any query and press Run SPARQL (or Ctrl+Enter)."})]}),x.jsx("textarea",{className:"sparql-editor-textarea",value:p,onChange:j=>v(j.target.value),onKeyDown:j=>{(j.ctrlKey||j.metaKey)&&j.key==="Enter"&&(j.preventDefault(),I(p,S))},spellCheck:!1,"aria-label":"Editable SPARQL 1.1 query",placeholder:"Write or edit a read-only SPARQL SELECT or ASK query..."}),x.jsxs("div",{className:"sparql-toolbar",children:[x.jsxs("div",{style:{display:"flex",gap:"0.45rem",flexWrap:"wrap",alignItems:"center"},children:[x.jsx("button",{type:"button",className:"ask-submit",style:{padding:"0.52rem 1.05rem",fontSize:"0.74rem"},disabled:E||!p.trim(),onClick:()=>I(p,S),children:E?"RUNNING...":"RUN SPARQL (CTRL+ENTER)"}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:ee,disabled:!b&&!(r!=null&&r.sparql),children:"Reset Query"}),x.jsx("button",{type:"button",className:"graph-mini-btn",onClick:Y,disabled:!p.trim(),children:N?"Copied ✓":"Copy SPARQL"})]}),m&&!T&&x.jsxs("span",{className:"font-mono sparql-status-meta",children:[m.query_type==="ASK"?`ASK -> ${m.ask_result?"TRUE":"FALSE"}`:`${m.row_count} ${m.row_count===1?"row":"rows"}${m.truncated?" (showing 200)":""}`," ","· ",m.latency_ms," ms · ",m.include_inferred?"MATERIALIZED":"EXPLICIT ONLY"," ·"," ",m.backend.toUpperCase()]})]}),T&&x.jsxs("div",{className:"sparql-error-banner",role:"alert",children:[x.jsx("strong",{children:"Execution Blocked / Syntax Error:"})," ",T]}),m&&!T&&m.query_type==="ASK"&&x.jsx("div",{className:"sparql-ask-banner",children:x.jsxs("span",{className:m.ask_result?"stamp-explicit":"stamp-predicted",children:["ASK RESULT: ",m.ask_result?"TRUE":"FALSE"]})}),m&&!T&&m.query_type==="SELECT"&&x.jsx("div",{className:"dossier-table-wrap sparql-results-wrap",children:m.rows.length===0?x.jsxs("div",{className:"font-mono",style:{padding:"1rem",fontSize:"0.78rem",color:"var(--ink-muted)"},children:["Query returned 0 rows under ",m.include_inferred?"Materialized":"Explicit Only"," mode.",!m.include_inferred&&" Tip: switch to Materialized (OWL 2 RL) to see inferred rows."]}):x.jsxs("table",{className:"dossier-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{style:{width:"44px"},children:"#"}),m.columns.map(j=>x.jsxs("th",{children:["?",j]},j))]})}),x.jsx("tbody",{children:m.rows.map((j,he)=>x.jsxs("tr",{children:[x.jsx("td",{className:"font-mono",style:{color:"var(--ink-muted)"},children:he+1}),m.columns.map(ae=>{const{display:me,full:H}=cT(j[ae]??null);return x.jsx("td",{className:"font-mono",title:H,children:me},ae)})]},he))})]})})]})]})]})},dT=[{id:"ask",code:"01",label:"Ask & Evidence"},{id:"compare",code:"02",label:"Compare A / B & Eval"},{id:"reasoning",code:"03",label:"Hybrid Reasoning"},{id:"sparql",code:"04",label:"SPARQL Lab"}],fT=()=>{const[r,e]=be.useState("light"),[t,s]=be.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),[o,l]=be.useState("ask"),[u,d]=be.useState(null),[h,p]=be.useState(null),[v,S]=be.useState(null),[y,E]=be.useState(null),[M,T]=be.useState(!1),[_,m]=be.useState(null),[L,N]=be.useState(null),R=be.useRef(null);be.useEffect(()=>{document.documentElement.setAttribute("data-theme",r)},[r]),be.useEffect(()=>{document.documentElement.setAttribute("data-mode",t?"2d":"3d")},[t]),be.useEffect(()=>{const O=b=>{(b.ctrlKey||b.metaKey)&&b.shiftKey&&b.key.toLowerCase()==="g"&&(b.preventDefault(),T(A=>!A))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[]),be.useEffect(()=>{fetch("/api/health").then(O=>O.json()).then(d).catch(()=>{}),fetch("/api/graph").then(O=>O.json()).then(p).catch(()=>{})},[]);const z=O=>{S(O.kg_grounded),E(O.kg_grounded.glass_box)},I=O=>{l("ask"),m({text:O,nonce:Date.now()}),setTimeout(()=>{var b;(b=R.current)==null||b.scrollIntoView({behavior:"smooth",block:"start"})},30)},B=(O,b)=>{T(!1),l("sparql"),N({sparql:O,title:b,nonce:Date.now()}),setTimeout(()=>{var A;(A=R.current)==null||A.scrollIntoView({behavior:"smooth",block:"start"})},30)};return x.jsxs("div",{children:[x.jsx("a",{href:"#spectre-workspace",className:"skip-link",children:"Skip to workspace"}),x.jsxs("header",{className:"masthead",children:[x.jsxs("div",{className:"masthead-left",children:[x.jsx("span",{className:"masthead-brand",children:"SPECTRE"}),x.jsx("span",{className:"masthead-file-code",children:"FINANCIAL RISK GRAPH"})]}),x.jsxs("div",{className:"masthead-controls",children:[u&&x.jsxs("span",{className:"status-pill",title:`Graph backend: ${u.active_graph_backend.toUpperCase()}`,children:[x.jsx("span",{className:"status-dot"}),u.explicit_triples.toLocaleString()," Facts · +",u.inferred_domain_triples," Inferred"]}),x.jsx("button",{type:"button",className:"ctrl-btn","aria-pressed":t,onClick:()=>s(O=>!O),children:t?"2D View":"3D View"}),x.jsx("button",{type:"button",className:"ctrl-btn","aria-pressed":r==="dark",onClick:()=>e(O=>O==="light"?"dark":"light"),children:r==="light"?"Night Desk":"Paper File"}),x.jsx("button",{type:"button",className:"ctrl-btn active-signal","aria-expanded":M,onClick:()=>T(!0),title:"Inspect SPARQL query, raw triples, and LLM prompt (Ctrl+Shift+G)",children:"Glass-Box"})]})]}),x.jsxs("section",{className:"hero-stage",children:[x.jsx("div",{className:"hero-canvas-layer",children:x.jsx(q1,{graph:h,theme:r,reduced2D:t})}),x.jsxs("div",{className:"hero-foreground",children:[x.jsx("div",{className:"hero-kicker",children:x.jsx("span",{children:"KNOWLEDGE-GROUNDED FINANCIAL RISK ENGINE"})}),x.jsxs("div",{className:"hero-title-block",children:[x.jsxs("h1",{className:"hero-title",children:["Financial Contagion, ",x.jsx("em",{children:"Proven on the Record."})]}),x.jsx("p",{className:"hero-deck",children:"Stock & Portfolio Exposure, Connections, Threat Reasoning Engine. Every claim is separated by epistemic layer: stored explicit assertions, logically entailed OWL 2 RL rules, and unverified embedding predictions."})]}),x.jsxs("div",{className:"hero-bottom-bar",children:[x.jsxs("div",{className:"hero-metrics-strip",children:[x.jsxs("div",{className:"hero-metric",children:[x.jsx("div",{className:"hero-metric-val",children:((u==null?void 0:u.explicit_triples)??2923).toLocaleString()}),x.jsx("div",{className:"hero-metric-label",children:"Explicit Triples"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsxs("div",{className:"hero-metric-val",style:{color:"var(--inferred)"},children:["+",(u==null?void 0:u.inferred_domain_triples)??116]}),x.jsx("div",{className:"hero-metric-label",children:"OWL 2 RL Inferred"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsx("div",{className:"hero-metric-val",style:{color:"var(--signal)"},children:(u==null?void 0:u.predicted_hypotheses)??25}),x.jsx("div",{className:"hero-metric-label",children:"Scored Predictions"})]}),x.jsxs("div",{className:"hero-metric",children:[x.jsx("div",{className:"hero-metric-val",children:"15 / 15"}),x.jsx("div",{className:"hero-metric-label",children:"Verified Queries"})]})]}),x.jsx("button",{type:"button",className:"hero-cta-btn",onClick:()=>{var O;return(O=R.current)==null?void 0:O.scrollIntoView({behavior:"smooth"})},children:"OPEN WORKSPACE ↓"})]})]})]}),x.jsxs("main",{id:"spectre-workspace",className:"desk-container",ref:R,children:[x.jsx("nav",{className:"folder-tabs-row",role:"tablist","aria-label":"SPECTRE Views",children:dT.map(O=>x.jsxs("button",{type:"button",role:"tab","aria-selected":o===O.id,className:`folder-tab ${o===O.id?"active":""}`,onClick:()=>l(O.id),children:[x.jsx("span",{className:"tab-index",children:O.code}),x.jsx("span",{children:O.label})]},O.id))}),x.jsx("div",{className:"dossier-stack-frame",children:x.jsxs("div",{className:"dossier-sheet",role:"tabpanel",children:[o==="ask"&&x.jsx(iT,{graph:h,theme:r,reduced2D:t,currentResult:v,externalQuestion:_,onResult:O=>{S(O),E(O.glass_box)},onOpenGlassBox:()=>T(!0)}),o==="compare"&&x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2.25rem"},children:[x.jsx(rT,{onCompareResult:z}),x.jsx("div",{style:{borderTop:"1.5px solid var(--ink-rule)",paddingTop:"1.75rem"},children:x.jsx(oT,{onRunQuestion:I})})]}),o==="reasoning"&&x.jsx(sT,{}),o==="sparql"&&x.jsx(uT,{externalQuery:L})]})})]}),x.jsx(aT,{open:M,onClose:()=>T(!1),askResult:v,lastGlassBox:y,onEditInSparqlLab:B})]})};X_.createRoot(document.getElementById("root")).render(x.jsx(ff.StrictMode,{children:x.jsx(fT,{})}));export{En as B,Kg as C,_T as D,pT as E,Xg as F,Yo as G,vT as H,Zg as I,Jl as L,Qo as M,Af as O,ei as P,hT as Q,Rf as R,Mx as S,Q as V,T1 as W,Bm as a,yi as b,Wn as c,Cf as d,X1 as e,qg as f,wx as g,mT as h,gT as i,Nx as j,xT as k,x as l,Q1 as m,lt as n,be as r};
