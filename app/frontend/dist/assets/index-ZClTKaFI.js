(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=n(a);fetch(a.href,l)}})();function rg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Mu={exports:{}},Po={},Tu={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function v_(){if(Up)return ht;Up=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=y&&F[y]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,T={};function v(F,q,Re){this.props=F,this.context=q,this.refs=T,this.updater=Re||E}v.prototype.isReactComponent={},v.prototype.setState=function(F,q){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,q,"setState")},v.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function m(){}m.prototype=v.prototype;function L(F,q,Re){this.props=F,this.context=q,this.refs=T,this.updater=Re||E}var P=L.prototype=new m;P.constructor=L,M(P,v.prototype),P.isPureReactComponent=!0;var C=Array.isArray,O=Object.prototype.hasOwnProperty,D={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function z(F,q,Re){var j,W={},ce=null,fe=null;if(q!=null)for(j in q.ref!==void 0&&(fe=q.ref),q.key!==void 0&&(ce=""+q.key),q)O.call(q,j)&&!U.hasOwnProperty(j)&&(W[j]=q[j]);var ie=arguments.length-2;if(ie===1)W.children=Re;else if(1<ie){for(var pe=Array(ie),Ce=0;Ce<ie;Ce++)pe[Ce]=arguments[Ce+2];W.children=pe}if(F&&F.defaultProps)for(j in ie=F.defaultProps,ie)W[j]===void 0&&(W[j]=ie[j]);return{$$typeof:s,type:F,key:ce,ref:fe,props:W,_owner:D.current}}function N(F,q){return{$$typeof:s,type:F.type,key:q,ref:F.ref,props:F.props,_owner:F._owner}}function A(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function k(F){var q={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Re){return q[Re]})}var ee=/\/+/g;function X(F,q){return typeof F=="object"&&F!==null&&F.key!=null?k(""+F.key):q.toString(36)}function re(F,q,Re,j,W){var ce=typeof F;(ce==="undefined"||ce==="boolean")&&(F=null);var fe=!1;if(F===null)fe=!0;else switch(ce){case"string":case"number":fe=!0;break;case"object":switch(F.$$typeof){case s:case e:fe=!0}}if(fe)return fe=F,W=W(fe),F=j===""?"."+X(fe,0):j,C(W)?(Re="",F!=null&&(Re=F.replace(ee,"$&/")+"/"),re(W,q,Re,"",function(Ce){return Ce})):W!=null&&(A(W)&&(W=N(W,Re+(!W.key||fe&&fe.key===W.key?"":(""+W.key).replace(ee,"$&/")+"/")+F)),q.push(W)),1;if(fe=0,j=j===""?".":j+":",C(F))for(var ie=0;ie<F.length;ie++){ce=F[ie];var pe=j+X(ce,ie);fe+=re(ce,q,Re,pe,W)}else if(pe=x(F),typeof pe=="function")for(F=pe.call(F),ie=0;!(ce=F.next()).done;)ce=ce.value,pe=j+X(ce,ie++),fe+=re(ce,q,Re,pe,W);else if(ce==="object")throw q=String(F),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.");return fe}function me(F,q,Re){if(F==null)return F;var j=[],W=0;return re(F,j,"","",function(ce){return q.call(Re,ce,W++)}),j}function ae(F){if(F._status===-1){var q=F._result;q=q(),q.then(function(Re){(F._status===0||F._status===-1)&&(F._status=1,F._result=Re)},function(Re){(F._status===0||F._status===-1)&&(F._status=2,F._result=Re)}),F._status===-1&&(F._status=0,F._result=q)}if(F._status===1)return F._result.default;throw F._result}var ge={current:null},V={transition:null},K={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:V,ReactCurrentOwner:D};function se(){throw Error("act(...) is not supported in production builds of React.")}return ht.Children={map:me,forEach:function(F,q,Re){me(F,function(){q.apply(this,arguments)},Re)},count:function(F){var q=0;return me(F,function(){q++}),q},toArray:function(F){return me(F,function(q){return q})||[]},only:function(F){if(!A(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},ht.Component=v,ht.Fragment=n,ht.Profiler=a,ht.PureComponent=L,ht.StrictMode=r,ht.Suspense=h,ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,ht.act=se,ht.cloneElement=function(F,q,Re){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var j=M({},F.props),W=F.key,ce=F.ref,fe=F._owner;if(q!=null){if(q.ref!==void 0&&(ce=q.ref,fe=D.current),q.key!==void 0&&(W=""+q.key),F.type&&F.type.defaultProps)var ie=F.type.defaultProps;for(pe in q)O.call(q,pe)&&!U.hasOwnProperty(pe)&&(j[pe]=q[pe]===void 0&&ie!==void 0?ie[pe]:q[pe])}var pe=arguments.length-2;if(pe===1)j.children=Re;else if(1<pe){ie=Array(pe);for(var Ce=0;Ce<pe;Ce++)ie[Ce]=arguments[Ce+2];j.children=ie}return{$$typeof:s,type:F.type,key:W,ref:ce,props:j,_owner:fe}},ht.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},ht.createElement=z,ht.createFactory=function(F){var q=z.bind(null,F);return q.type=F,q},ht.createRef=function(){return{current:null}},ht.forwardRef=function(F){return{$$typeof:d,render:F}},ht.isValidElement=A,ht.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:ae}},ht.memo=function(F,q){return{$$typeof:g,type:F,compare:q===void 0?null:q}},ht.startTransition=function(F){var q=V.transition;V.transition={};try{F()}finally{V.transition=q}},ht.unstable_act=se,ht.useCallback=function(F,q){return ge.current.useCallback(F,q)},ht.useContext=function(F){return ge.current.useContext(F)},ht.useDebugValue=function(){},ht.useDeferredValue=function(F){return ge.current.useDeferredValue(F)},ht.useEffect=function(F,q){return ge.current.useEffect(F,q)},ht.useId=function(){return ge.current.useId()},ht.useImperativeHandle=function(F,q,Re){return ge.current.useImperativeHandle(F,q,Re)},ht.useInsertionEffect=function(F,q){return ge.current.useInsertionEffect(F,q)},ht.useLayoutEffect=function(F,q){return ge.current.useLayoutEffect(F,q)},ht.useMemo=function(F,q){return ge.current.useMemo(F,q)},ht.useReducer=function(F,q,Re){return ge.current.useReducer(F,q,Re)},ht.useRef=function(F){return ge.current.useRef(F)},ht.useState=function(F){return ge.current.useState(F)},ht.useSyncExternalStore=function(F,q,Re){return ge.current.useSyncExternalStore(F,q,Re)},ht.useTransition=function(){return ge.current.useTransition()},ht.version="18.3.1",ht}var Fp;function Kd(){return Fp||(Fp=1,Tu.exports=v_()),Tu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function __(){if(Op)return Po;Op=1;var s=Kd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,g){var _,y={},x=null,E=null;g!==void 0&&(x=""+g),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(E=h.ref);for(_ in h)r.call(h,_)&&!l.hasOwnProperty(_)&&(y[_]=h[_]);if(d&&d.defaultProps)for(_ in h=d.defaultProps,h)y[_]===void 0&&(y[_]=h[_]);return{$$typeof:e,type:d,key:x,ref:E,props:y,_owner:a.current}}return Po.Fragment=n,Po.jsx=u,Po.jsxs=u,Po}var kp;function x_(){return kp||(kp=1,Mu.exports=__()),Mu.exports}var S=x_(),qe=Kd();const Zd=rg(qe);var el={},wu={exports:{}},Dn={},Au={exports:{}},Ru={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function y_(){return Bp||(Bp=1,(function(s){function e(V,K){var se=V.length;V.push(K);e:for(;0<se;){var F=se-1>>>1,q=V[F];if(0<a(q,K))V[F]=K,V[se]=q,se=F;else break e}}function n(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var K=V[0],se=V.pop();if(se!==K){V[0]=se;e:for(var F=0,q=V.length,Re=q>>>1;F<Re;){var j=2*(F+1)-1,W=V[j],ce=j+1,fe=V[ce];if(0>a(W,se))ce<q&&0>a(fe,W)?(V[F]=fe,V[ce]=se,F=ce):(V[F]=W,V[j]=se,F=j);else if(ce<q&&0>a(fe,se))V[F]=fe,V[ce]=se,F=ce;else break e}}return K}function a(V,K){var se=V.sortIndex-K.sortIndex;return se!==0?se:V.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],g=[],_=1,y=null,x=3,E=!1,M=!1,T=!1,v=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var K=n(g);K!==null;){if(K.callback===null)r(g);else if(K.startTime<=V)r(g),K.sortIndex=K.expirationTime,e(h,K);else break;K=n(g)}}function C(V){if(T=!1,P(V),!M)if(n(h)!==null)M=!0,ae(O);else{var K=n(g);K!==null&&ge(C,K.startTime-V)}}function O(V,K){M=!1,T&&(T=!1,m(z),z=-1),E=!0;var se=x;try{for(P(K),y=n(h);y!==null&&(!(y.expirationTime>K)||V&&!k());){var F=y.callback;if(typeof F=="function"){y.callback=null,x=y.priorityLevel;var q=F(y.expirationTime<=K);K=s.unstable_now(),typeof q=="function"?y.callback=q:y===n(h)&&r(h),P(K)}else r(h);y=n(h)}if(y!==null)var Re=!0;else{var j=n(g);j!==null&&ge(C,j.startTime-K),Re=!1}return Re}finally{y=null,x=se,E=!1}}var D=!1,U=null,z=-1,N=5,A=-1;function k(){return!(s.unstable_now()-A<N)}function ee(){if(U!==null){var V=s.unstable_now();A=V;var K=!0;try{K=U(!0,V)}finally{K?X():(D=!1,U=null)}}else D=!1}var X;if(typeof L=="function")X=function(){L(ee)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,me=re.port2;re.port1.onmessage=ee,X=function(){me.postMessage(null)}}else X=function(){v(ee,0)};function ae(V){U=V,D||(D=!0,X())}function ge(V,K){z=v(function(){V(s.unstable_now())},K)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){M||E||(M=!0,ae(O))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return n(h)},s.unstable_next=function(V){switch(x){case 1:case 2:case 3:var K=3;break;default:K=x}var se=x;x=K;try{return V()}finally{x=se}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,K){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var se=x;x=V;try{return K()}finally{x=se}},s.unstable_scheduleCallback=function(V,K,se){var F=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?F+se:F):se=F,V){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=se+q,V={id:_++,callback:K,priorityLevel:V,startTime:se,expirationTime:q,sortIndex:-1},se>F?(V.sortIndex=se,e(g,V),n(h)===null&&V===n(g)&&(T?(m(z),z=-1):T=!0,ge(C,se-F))):(V.sortIndex=q,e(h,V),M||E||(M=!0,ae(O))),V},s.unstable_shouldYield=k,s.unstable_wrapCallback=function(V){var K=x;return function(){var se=x;x=K;try{return V.apply(this,arguments)}finally{x=se}}}})(Ru)),Ru}var zp;function S_(){return zp||(zp=1,Au.exports=y_()),Au.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function E_(){if(Hp)return Dn;Hp=1;var s=Kd(),e=S_();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},y={};function x(t){return h.call(y,t)?!0:h.call(_,t)?!1:g.test(t)?y[t]=!0:(_[t]=!0,!1)}function E(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function M(t,i,o,c){if(i===null||typeof i>"u"||E(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(t,i,o,c,f,p,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=w}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){v[t]=new T(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];v[i]=new T(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){v[t]=new T(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){v[t]=new T(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){v[t]=new T(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){v[t]=new T(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){v[t]=new T(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){v[t]=new T(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){v[t]=new T(t,5,!1,t.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function L(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(m,L);v[i]=new T(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(m,L);v[i]=new T(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(m,L);v[i]=new T(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){v[t]=new T(t,1,!1,t.toLowerCase(),null,!1,!1)}),v.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){v[t]=new T(t,1,!1,t.toLowerCase(),null,!0,!0)});function P(t,i,o,c){var f=v.hasOwnProperty(i)?v[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,f,c)&&(o=null),c||f===null?x(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),D=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),k=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),me=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),V=Symbol.iterator;function K(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var se=Object.assign,F;function q(t){if(F===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+t}var Re=!1;function j(t,i){if(!t||Re)return"";Re=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(de){var c=de}Reflect.construct(t,[],i)}else{try{i.call()}catch(de){c=de}t.call(i.prototype)}else{try{throw Error()}catch(de){c=de}t()}}catch(de){if(de&&c&&typeof de.stack=="string"){for(var f=de.stack.split(`
`),p=c.stack.split(`
`),w=f.length-1,B=p.length-1;1<=w&&0<=B&&f[w]!==p[B];)B--;for(;1<=w&&0<=B;w--,B--)if(f[w]!==p[B]){if(w!==1||B!==1)do if(w--,B--,0>B||f[w]!==p[B]){var H=`
`+f[w].replace(" at new "," at ");return t.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",t.displayName)),H}while(1<=w&&0<=B);break}}}finally{Re=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?q(t):""}function W(t){switch(t.tag){case 5:return q(t.type);case 16:return q("Lazy");case 13:return q("Suspense");case 19:return q("SuspenseList");case 0:case 2:case 15:return t=j(t.type,!1),t;case 11:return t=j(t.type.render,!1),t;case 1:return t=j(t.type,!0),t;default:return""}}function ce(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case U:return"Fragment";case D:return"Portal";case N:return"Profiler";case z:return"StrictMode";case X:return"Suspense";case re:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case k:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case ee:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case me:return i=t.displayName||null,i!==null?i:ce(t.type)||"Memo";case ae:i=t._payload,t=t._init;try{return ce(t(i))}catch{}}return null}function fe(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ce(i);case 8:return i===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ie(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function pe(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ce(t){var i=pe(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,p=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(w){c=""+w,p.call(this,w)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function pt(t){t._valueTracker||(t._valueTracker=Ce(t))}function at(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=pe(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function wt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function G(t,i){var o=i.checked;return se({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function ln(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=ie(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(t,i){i=i.checked,i!=null&&P(t,"checked",i,!1)}function dt(t,i){mt(t,i);var o=ie(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?bt(t,i.type,o):i.hasOwnProperty("defaultValue")&&bt(t,i.type,ie(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ye(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function bt(t,i,o){(i!=="number"||wt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var je=Array.isArray;function I(t,i,o,c){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&c&&(t[o].defaultSelected=!0)}else{for(o=""+ie(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,c&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function R(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return se({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function le(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(je(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:ie(o)}}function xe(t,i){var o=ie(i.value),c=ie(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function Se(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function ve(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?ve(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var be,Oe=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=be.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ut(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(t){Be.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),we[i]=we[t]})});function Ze(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||we.hasOwnProperty(t)&&we[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=Ze(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,f):t[o]=f}}var ze=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(t,i){if(i){if(ze[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function rt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function Y(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pe=null,he=null,_e=null;function Ie(t){if(t=mo(t)){if(typeof Pe!="function")throw Error(n(280));var i=t.stateNode;i&&(i=ma(i),Pe(t.stateNode,t.type,i))}}function De(t){he?_e?_e.push(t):_e=[t]:he=t}function st(){if(he){var t=he,i=_e;if(_e=he=null,Ie(t),i)for(t=0;t<i.length;t++)Ie(i[t])}}function It(t,i){return t(i)}function Yt(){}var Et=!1;function Rn(t,i,o){if(Et)return t(i,o);Et=!0;try{return It(t,i,o)}finally{Et=!1,(he!==null||_e!==null)&&(Yt(),st())}}function yn(t,i){var o=t.stateNode;if(o===null)return null;var c=ma(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var Kr=!1;if(d)try{var Vi={};Object.defineProperty(Vi,"passive",{get:function(){Kr=!0}}),window.addEventListener("test",Vi,Vi),window.removeEventListener("test",Vi,Vi)}catch{Kr=!1}function Ei(t,i,o,c,f,p,w,B,H){var de=Array.prototype.slice.call(arguments,3);try{i.apply(o,de)}catch(Ee){this.onError(Ee)}}var Mi=!1,Sr=null,Er=!1,Gi=null,$o={onError:function(t){Mi=!0,Sr=t}};function Zr(t,i,o,c,f,p,w,B,H){Mi=!1,Sr=null,Ei.apply($o,arguments)}function qo(t,i,o,c,f,p,w,B,H){if(Zr.apply(this,arguments),Mi){if(Mi){var de=Sr;Mi=!1,Sr=null}else throw Error(n(198));Er||(Er=!0,Gi=de)}}function di(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function Yo(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ko(t){if(di(t)!==t)throw Error(n(188))}function Xl(t){var i=t.alternate;if(!i){if(i=di(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var f=o.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===o)return Ko(f),t;if(p===c)return Ko(f),i;p=p.sibling}throw Error(n(188))}if(o.return!==c.return)o=f,c=p;else{for(var w=!1,B=f.child;B;){if(B===o){w=!0,o=f,c=p;break}if(B===c){w=!0,c=f,o=p;break}B=B.sibling}if(!w){for(B=p.child;B;){if(B===o){w=!0,o=p,c=f;break}if(B===c){w=!0,c=p,o=f;break}B=B.sibling}if(!w)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function Zo(t){return t=Xl(t),t!==null?Qo(t):null}function Qo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=Qo(t);if(i!==null)return i;t=t.sibling}return null}var Jo=e.unstable_scheduleCallback,b=e.unstable_cancelCallback,Z=e.unstable_shouldYield,ue=e.unstable_requestPaint,ne=e.unstable_now,Q=e.unstable_getCurrentPriorityLevel,Te=e.unstable_ImmediatePriority,Ne=e.unstable_UserBlockingPriority,Ue=e.unstable_NormalPriority,He=e.unstable_LowPriority,nt=e.unstable_IdlePriority,et=null,Ge=null;function xt(t){if(Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(et,t,void 0,(t.current.flags&128)===128)}catch{}}var ot=Math.clz32?Math.clz32:yt,Vt=Math.log,Ot=Math.LN2;function yt(t){return t>>>=0,t===0?32:31-(Vt(t)/Ot|0)|0}var Ke=64,Gt=4194304;function vt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function fn(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,p=t.pingedLanes,w=o&268435455;if(w!==0){var B=w&~f;B!==0?c=vt(B):(p&=w,p!==0&&(c=vt(p)))}else w=o&~f,w!==0?c=vt(w):p!==0&&(c=vt(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-ot(i),f=1<<o,c|=t[o],i&=~f;return c}function Wi(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sn(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,f=t.expirationTimes,p=t.pendingLanes;0<p;){var w=31-ot(p),B=1<<w,H=f[w];H===-1?((B&o)===0||(B&c)!==0)&&(f[w]=Wi(B,i)):H<=i&&(t.expiredLanes|=B),p&=~B}}function Ti(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Lt(){var t=Ke;return Ke<<=1,(Ke&4194240)===0&&(Ke=64),t}function hn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function tn(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ot(i),t[i]=o}function cn(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-ot(o),p=1<<f;i[f]=0,c[f]=-1,t[f]=-1,o&=~p}}function nn(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-ot(o),f=1<<c;f&i|t[c]&i&&(t[c]|=i),o&=~f}}var Mt=0;function fi(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var pf,$l,mf,gf,vf,ql=!1,ea=[],ji=null,Xi=null,$i=null,Qs=new Map,Js=new Map,qi=[],Bg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _f(t,i){switch(t){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":Xi=null;break;case"mouseover":case"mouseout":$i=null;break;case"pointerover":case"pointerout":Qs.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Js.delete(i.pointerId)}}function eo(t,i,o,c,f,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=mo(i),i!==null&&$l(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function zg(t,i,o,c,f){switch(i){case"focusin":return ji=eo(ji,t,i,o,c,f),!0;case"dragenter":return Xi=eo(Xi,t,i,o,c,f),!0;case"mouseover":return $i=eo($i,t,i,o,c,f),!0;case"pointerover":var p=f.pointerId;return Qs.set(p,eo(Qs.get(p)||null,t,i,o,c,f)),!0;case"gotpointercapture":return p=f.pointerId,Js.set(p,eo(Js.get(p)||null,t,i,o,c,f)),!0}return!1}function xf(t){var i=Mr(t.target);if(i!==null){var o=di(i);if(o!==null){if(i=o.tag,i===13){if(i=Yo(o),i!==null){t.blockedOn=i,vf(t.priority,function(){mf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ta(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=Kl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);Ct=c,o.target.dispatchEvent(c),Ct=null}else return i=mo(o),i!==null&&$l(i),t.blockedOn=o,!1;i.shift()}return!0}function yf(t,i,o){ta(t)&&o.delete(i)}function Hg(){ql=!1,ji!==null&&ta(ji)&&(ji=null),Xi!==null&&ta(Xi)&&(Xi=null),$i!==null&&ta($i)&&($i=null),Qs.forEach(yf),Js.forEach(yf)}function to(t,i){t.blockedOn===i&&(t.blockedOn=null,ql||(ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Hg)))}function no(t){function i(f){return to(f,t)}if(0<ea.length){to(ea[0],t);for(var o=1;o<ea.length;o++){var c=ea[o];c.blockedOn===t&&(c.blockedOn=null)}}for(ji!==null&&to(ji,t),Xi!==null&&to(Xi,t),$i!==null&&to($i,t),Qs.forEach(i),Js.forEach(i),o=0;o<qi.length;o++)c=qi[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<qi.length&&(o=qi[0],o.blockedOn===null);)xf(o),o.blockedOn===null&&qi.shift()}var Qr=C.ReactCurrentBatchConfig,na=!0;function Vg(t,i,o,c){var f=Mt,p=Qr.transition;Qr.transition=null;try{Mt=1,Yl(t,i,o,c)}finally{Mt=f,Qr.transition=p}}function Gg(t,i,o,c){var f=Mt,p=Qr.transition;Qr.transition=null;try{Mt=4,Yl(t,i,o,c)}finally{Mt=f,Qr.transition=p}}function Yl(t,i,o,c){if(na){var f=Kl(t,i,o,c);if(f===null)hc(t,i,c,ia,o),_f(t,c);else if(zg(f,t,i,o,c))c.stopPropagation();else if(_f(t,c),i&4&&-1<Bg.indexOf(t)){for(;f!==null;){var p=mo(f);if(p!==null&&pf(p),p=Kl(t,i,o,c),p===null&&hc(t,i,c,ia,o),p===f)break;f=p}f!==null&&c.stopPropagation()}else hc(t,i,c,null,o)}}var ia=null;function Kl(t,i,o,c){if(ia=null,t=Y(c),t=Mr(t),t!==null)if(i=di(t),i===null)t=null;else if(o=i.tag,o===13){if(t=Yo(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ia=t,null}function Sf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Q()){case Te:return 1;case Ne:return 4;case Ue:case He:return 16;case nt:return 536870912;default:return 16}default:return 16}}var Yi=null,Zl=null,ra=null;function Ef(){if(ra)return ra;var t,i=Zl,o=i.length,c,f="value"in Yi?Yi.value:Yi.textContent,p=f.length;for(t=0;t<o&&i[t]===f[t];t++);var w=o-t;for(c=1;c<=w&&i[o-c]===f[p-c];c++);return ra=f.slice(t,1<c?1-c:void 0)}function sa(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oa(){return!0}function Mf(){return!1}function Fn(t){function i(o,c,f,p,w){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=w,this.currentTarget=null;for(var B in t)t.hasOwnProperty(B)&&(o=t[B],this[B]=o?o(p):p[B]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?oa:Mf,this.isPropagationStopped=Mf,this}return se(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=oa)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=oa)},persist:function(){},isPersistent:oa}),i}var Jr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=Fn(Jr),io=se({},Jr,{view:0,detail:0}),Wg=Fn(io),Jl,ec,ro,aa=se({},io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ro&&(ro&&t.type==="mousemove"?(Jl=t.screenX-ro.screenX,ec=t.screenY-ro.screenY):ec=Jl=0,ro=t),Jl)},movementY:function(t){return"movementY"in t?t.movementY:ec}}),Tf=Fn(aa),jg=se({},aa,{dataTransfer:0}),Xg=Fn(jg),$g=se({},io,{relatedTarget:0}),tc=Fn($g),qg=se({},Jr,{animationName:0,elapsedTime:0,pseudoElement:0}),Yg=Fn(qg),Kg=se({},Jr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Zg=Fn(Kg),Qg=se({},Jr,{data:0}),wf=Fn(Qg),Jg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ev={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nv(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=tv[t])?!!i[t]:!1}function nc(){return nv}var iv=se({},io,{key:function(t){if(t.key){var i=Jg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=sa(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ev[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nc,charCode:function(t){return t.type==="keypress"?sa(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?sa(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rv=Fn(iv),sv=se({},aa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Af=Fn(sv),ov=se({},io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nc}),av=Fn(ov),lv=se({},Jr,{propertyName:0,elapsedTime:0,pseudoElement:0}),cv=Fn(lv),uv=se({},aa,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dv=Fn(uv),fv=[9,13,27,32],ic=d&&"CompositionEvent"in window,so=null;d&&"documentMode"in document&&(so=document.documentMode);var hv=d&&"TextEvent"in window&&!so,Rf=d&&(!ic||so&&8<so&&11>=so),Cf=" ",bf=!1;function Pf(t,i){switch(t){case"keyup":return fv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var es=!1;function pv(t,i){switch(t){case"compositionend":return Nf(i);case"keypress":return i.which!==32?null:(bf=!0,Cf);case"textInput":return t=i.data,t===Cf&&bf?null:t;default:return null}}function mv(t,i){if(es)return t==="compositionend"||!ic&&Pf(t,i)?(t=Ef(),ra=Zl=Yi=null,es=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Rf&&i.locale!=="ko"?null:i.data;default:return null}}var gv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!gv[t.type]:i==="textarea"}function Df(t,i,o,c){De(c),i=fa(i,"onChange"),0<i.length&&(o=new Ql("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var oo=null,ao=null;function vv(t){Zf(t,0)}function la(t){var i=ss(t);if(at(i))return t}function _v(t,i){if(t==="change")return i}var If=!1;if(d){var rc;if(d){var sc="oninput"in document;if(!sc){var Uf=document.createElement("div");Uf.setAttribute("oninput","return;"),sc=typeof Uf.oninput=="function"}rc=sc}else rc=!1;If=rc&&(!document.documentMode||9<document.documentMode)}function Ff(){oo&&(oo.detachEvent("onpropertychange",Of),ao=oo=null)}function Of(t){if(t.propertyName==="value"&&la(ao)){var i=[];Df(i,ao,t,Y(t)),Rn(vv,i)}}function xv(t,i,o){t==="focusin"?(Ff(),oo=i,ao=o,oo.attachEvent("onpropertychange",Of)):t==="focusout"&&Ff()}function yv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return la(ao)}function Sv(t,i){if(t==="click")return la(i)}function Ev(t,i){if(t==="input"||t==="change")return la(i)}function Mv(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ei=typeof Object.is=="function"?Object.is:Mv;function lo(t,i){if(ei(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!h.call(i,f)||!ei(t[f],i[f]))return!1}return!0}function kf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bf(t,i){var o=kf(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=kf(o)}}function zf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?zf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Hf(){for(var t=window,i=wt();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=wt(t.document)}return i}function oc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Tv(t){var i=Hf(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&zf(o.ownerDocument.documentElement,o)){if(c!==null&&oc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!t.extend&&p>c&&(f=c,c=p,p=f),f=Bf(o,p);var w=Bf(o,c);f&&w&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==w.node||t.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),p>c?(t.addRange(i),t.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var wv=d&&"documentMode"in document&&11>=document.documentMode,ts=null,ac=null,co=null,lc=!1;function Vf(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;lc||ts==null||ts!==wt(c)||(c=ts,"selectionStart"in c&&oc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),co&&lo(co,c)||(co=c,c=fa(ac,"onSelect"),0<c.length&&(i=new Ql("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=ts)))}function ca(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var ns={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionend:ca("Transition","TransitionEnd")},cc={},Gf={};d&&(Gf=document.createElement("div").style,"AnimationEvent"in window||(delete ns.animationend.animation,delete ns.animationiteration.animation,delete ns.animationstart.animation),"TransitionEvent"in window||delete ns.transitionend.transition);function ua(t){if(cc[t])return cc[t];if(!ns[t])return t;var i=ns[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in Gf)return cc[t]=i[o];return t}var Wf=ua("animationend"),jf=ua("animationiteration"),Xf=ua("animationstart"),$f=ua("transitionend"),qf=new Map,Yf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ki(t,i){qf.set(t,i),l(i,[t])}for(var uc=0;uc<Yf.length;uc++){var dc=Yf[uc],Av=dc.toLowerCase(),Rv=dc[0].toUpperCase()+dc.slice(1);Ki(Av,"on"+Rv)}Ki(Wf,"onAnimationEnd"),Ki(jf,"onAnimationIteration"),Ki(Xf,"onAnimationStart"),Ki("dblclick","onDoubleClick"),Ki("focusin","onFocus"),Ki("focusout","onBlur"),Ki($f,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cv=new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));function Kf(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,qo(c,i,void 0,t),t.currentTarget=null}function Zf(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var w=c.length-1;0<=w;w--){var B=c[w],H=B.instance,de=B.currentTarget;if(B=B.listener,H!==p&&f.isPropagationStopped())break e;Kf(f,B,de),p=H}else for(w=0;w<c.length;w++){if(B=c[w],H=B.instance,de=B.currentTarget,B=B.listener,H!==p&&f.isPropagationStopped())break e;Kf(f,B,de),p=H}}}if(Er)throw t=Gi,Er=!1,Gi=null,t}function Ut(t,i){var o=i[xc];o===void 0&&(o=i[xc]=new Set);var c=t+"__bubble";o.has(c)||(Qf(i,t,2,!1),o.add(c))}function fc(t,i,o){var c=0;i&&(c|=4),Qf(o,t,c,i)}var da="_reactListening"+Math.random().toString(36).slice(2);function fo(t){if(!t[da]){t[da]=!0,r.forEach(function(o){o!=="selectionchange"&&(Cv.has(o)||fc(o,!1,t),fc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[da]||(i[da]=!0,fc("selectionchange",!1,i))}}function Qf(t,i,o,c){switch(Sf(i)){case 1:var f=Vg;break;case 4:f=Gg;break;default:f=Yl}o=f.bind(null,i,o,t),f=void 0,!Kr||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function hc(t,i,o,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var B=c.stateNode.containerInfo;if(B===f||B.nodeType===8&&B.parentNode===f)break;if(w===4)for(w=c.return;w!==null;){var H=w.tag;if((H===3||H===4)&&(H=w.stateNode.containerInfo,H===f||H.nodeType===8&&H.parentNode===f))return;w=w.return}for(;B!==null;){if(w=Mr(B),w===null)return;if(H=w.tag,H===5||H===6){c=p=w;continue e}B=B.parentNode}}c=c.return}Rn(function(){var de=p,Ee=Y(o),Me=[];e:{var ye=qf.get(t);if(ye!==void 0){var Fe=Ql,Ve=t;switch(t){case"keypress":if(sa(o)===0)break e;case"keydown":case"keyup":Fe=rv;break;case"focusin":Ve="focus",Fe=tc;break;case"focusout":Ve="blur",Fe=tc;break;case"beforeblur":case"afterblur":Fe=tc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=Tf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=Xg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=av;break;case Wf:case jf:case Xf:Fe=Yg;break;case $f:Fe=cv;break;case"scroll":Fe=Wg;break;case"wheel":Fe=dv;break;case"copy":case"cut":case"paste":Fe=Zg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=Af}var We=(i&4)!==0,Xt=!We&&t==="scroll",te=We?ye!==null?ye+"Capture":null:ye;We=[];for(var $=de,oe;$!==null;){oe=$;var Ae=oe.stateNode;if(oe.tag===5&&Ae!==null&&(oe=Ae,te!==null&&(Ae=yn($,te),Ae!=null&&We.push(ho($,Ae,oe)))),Xt)break;$=$.return}0<We.length&&(ye=new Fe(ye,Ve,null,o,Ee),Me.push({event:ye,listeners:We}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",Fe=t==="mouseout"||t==="pointerout",ye&&o!==Ct&&(Ve=o.relatedTarget||o.fromElement)&&(Mr(Ve)||Ve[wi]))break e;if((Fe||ye)&&(ye=Ee.window===Ee?Ee:(ye=Ee.ownerDocument)?ye.defaultView||ye.parentWindow:window,Fe?(Ve=o.relatedTarget||o.toElement,Fe=de,Ve=Ve?Mr(Ve):null,Ve!==null&&(Xt=di(Ve),Ve!==Xt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Fe=null,Ve=de),Fe!==Ve)){if(We=Tf,Ae="onMouseLeave",te="onMouseEnter",$="mouse",(t==="pointerout"||t==="pointerover")&&(We=Af,Ae="onPointerLeave",te="onPointerEnter",$="pointer"),Xt=Fe==null?ye:ss(Fe),oe=Ve==null?ye:ss(Ve),ye=new We(Ae,$+"leave",Fe,o,Ee),ye.target=Xt,ye.relatedTarget=oe,Ae=null,Mr(Ee)===de&&(We=new We(te,$+"enter",Ve,o,Ee),We.target=oe,We.relatedTarget=Xt,Ae=We),Xt=Ae,Fe&&Ve)t:{for(We=Fe,te=Ve,$=0,oe=We;oe;oe=is(oe))$++;for(oe=0,Ae=te;Ae;Ae=is(Ae))oe++;for(;0<$-oe;)We=is(We),$--;for(;0<oe-$;)te=is(te),oe--;for(;$--;){if(We===te||te!==null&&We===te.alternate)break t;We=is(We),te=is(te)}We=null}else We=null;Fe!==null&&Jf(Me,ye,Fe,We,!1),Ve!==null&&Xt!==null&&Jf(Me,Xt,Ve,We,!0)}}e:{if(ye=de?ss(de):window,Fe=ye.nodeName&&ye.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&ye.type==="file")var $e=_v;else if(Lf(ye))if(If)$e=Ev;else{$e=yv;var Qe=xv}else(Fe=ye.nodeName)&&Fe.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&($e=Sv);if($e&&($e=$e(t,de))){Df(Me,$e,o,Ee);break e}Qe&&Qe(t,ye,de),t==="focusout"&&(Qe=ye._wrapperState)&&Qe.controlled&&ye.type==="number"&&bt(ye,"number",ye.value)}switch(Qe=de?ss(de):window,t){case"focusin":(Lf(Qe)||Qe.contentEditable==="true")&&(ts=Qe,ac=de,co=null);break;case"focusout":co=ac=ts=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,Vf(Me,o,Ee);break;case"selectionchange":if(wv)break;case"keydown":case"keyup":Vf(Me,o,Ee)}var Je;if(ic)e:{switch(t){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else es?Pf(t,o)&&(it="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(it="onCompositionStart");it&&(Rf&&o.locale!=="ko"&&(es||it!=="onCompositionStart"?it==="onCompositionEnd"&&es&&(Je=Ef()):(Yi=Ee,Zl="value"in Yi?Yi.value:Yi.textContent,es=!0)),Qe=fa(de,it),0<Qe.length&&(it=new wf(it,t,null,o,Ee),Me.push({event:it,listeners:Qe}),Je?it.data=Je:(Je=Nf(o),Je!==null&&(it.data=Je)))),(Je=hv?pv(t,o):mv(t,o))&&(de=fa(de,"onBeforeInput"),0<de.length&&(Ee=new wf("onBeforeInput","beforeinput",null,o,Ee),Me.push({event:Ee,listeners:de}),Ee.data=Je))}Zf(Me,i)})}function ho(t,i,o){return{instance:t,listener:i,currentTarget:o}}function fa(t,i){for(var o=i+"Capture",c=[];t!==null;){var f=t,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=yn(t,o),p!=null&&c.unshift(ho(t,p,f)),p=yn(t,i),p!=null&&c.push(ho(t,p,f))),t=t.return}return c}function is(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jf(t,i,o,c,f){for(var p=i._reactName,w=[];o!==null&&o!==c;){var B=o,H=B.alternate,de=B.stateNode;if(H!==null&&H===c)break;B.tag===5&&de!==null&&(B=de,f?(H=yn(o,p),H!=null&&w.unshift(ho(o,H,B))):f||(H=yn(o,p),H!=null&&w.push(ho(o,H,B)))),o=o.return}w.length!==0&&t.push({event:i,listeners:w})}var bv=/\r\n?/g,Pv=/\u0000|\uFFFD/g;function eh(t){return(typeof t=="string"?t:""+t).replace(bv,`
`).replace(Pv,"")}function ha(t,i,o){if(i=eh(i),eh(t)!==i&&o)throw Error(n(425))}function pa(){}var pc=null,mc=null;function gc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var vc=typeof setTimeout=="function"?setTimeout:void 0,Nv=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,Lv=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(t){return th.resolve(null).then(t).catch(Dv)}:vc;function Dv(t){setTimeout(function(){throw t})}function _c(t,i){var o=i,c=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){t.removeChild(f),no(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);no(i)}function Zi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function nh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var rs=Math.random().toString(36).slice(2),hi="__reactFiber$"+rs,po="__reactProps$"+rs,wi="__reactContainer$"+rs,xc="__reactEvents$"+rs,Iv="__reactListeners$"+rs,Uv="__reactHandles$"+rs;function Mr(t){var i=t[hi];if(i)return i;for(var o=t.parentNode;o;){if(i=o[wi]||o[hi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=nh(t);t!==null;){if(o=t[hi])return o;t=nh(t)}return i}t=o,o=t.parentNode}return null}function mo(t){return t=t[hi]||t[wi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ss(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function ma(t){return t[po]||null}var yc=[],os=-1;function Qi(t){return{current:t}}function Ft(t){0>os||(t.current=yc[os],yc[os]=null,os--)}function Dt(t,i){os++,yc[os]=t.current,t.current=i}var Ji={},pn=Qi(Ji),Cn=Qi(!1),Tr=Ji;function as(t,i){var o=t.type.contextTypes;if(!o)return Ji;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in o)f[p]=i[p];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function bn(t){return t=t.childContextTypes,t!=null}function ga(){Ft(Cn),Ft(pn)}function ih(t,i,o){if(pn.current!==Ji)throw Error(n(168));Dt(pn,i),Dt(Cn,o)}function rh(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(n(108,fe(t)||"Unknown",f));return se({},o,c)}function va(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ji,Tr=pn.current,Dt(pn,t),Dt(Cn,Cn.current),!0}function sh(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=rh(t,i,Tr),c.__reactInternalMemoizedMergedChildContext=t,Ft(Cn),Ft(pn),Dt(pn,t)):Ft(Cn),Dt(Cn,o)}var Ai=null,_a=!1,Sc=!1;function oh(t){Ai===null?Ai=[t]:Ai.push(t)}function Fv(t){_a=!0,oh(t)}function er(){if(!Sc&&Ai!==null){Sc=!0;var t=0,i=Mt;try{var o=Ai;for(Mt=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Ai=null,_a=!1}catch(f){throw Ai!==null&&(Ai=Ai.slice(t+1)),Jo(Te,er),f}finally{Mt=i,Sc=!1}}return null}var ls=[],cs=0,xa=null,ya=0,Wn=[],jn=0,wr=null,Ri=1,Ci="";function Ar(t,i){ls[cs++]=ya,ls[cs++]=xa,xa=t,ya=i}function ah(t,i,o){Wn[jn++]=Ri,Wn[jn++]=Ci,Wn[jn++]=wr,wr=t;var c=Ri;t=Ci;var f=32-ot(c)-1;c&=~(1<<f),o+=1;var p=32-ot(i)+f;if(30<p){var w=f-f%5;p=(c&(1<<w)-1).toString(32),c>>=w,f-=w,Ri=1<<32-ot(i)+f|o<<f|c,Ci=p+t}else Ri=1<<p|o<<f|c,Ci=t}function Ec(t){t.return!==null&&(Ar(t,1),ah(t,1,0))}function Mc(t){for(;t===xa;)xa=ls[--cs],ls[cs]=null,ya=ls[--cs],ls[cs]=null;for(;t===wr;)wr=Wn[--jn],Wn[jn]=null,Ci=Wn[--jn],Wn[jn]=null,Ri=Wn[--jn],Wn[jn]=null}var On=null,kn=null,kt=!1,ti=null;function lh(t,i){var o=Yn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function ch(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,On=t,kn=Zi(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,On=t,kn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=wr!==null?{id:Ri,overflow:Ci}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Yn(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,On=t,kn=null,!0):!1;default:return!1}}function Tc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function wc(t){if(kt){var i=kn;if(i){var o=i;if(!ch(t,i)){if(Tc(t))throw Error(n(418));i=Zi(o.nextSibling);var c=On;i&&ch(t,i)?lh(c,o):(t.flags=t.flags&-4097|2,kt=!1,On=t)}}else{if(Tc(t))throw Error(n(418));t.flags=t.flags&-4097|2,kt=!1,On=t}}}function uh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Sa(t){if(t!==On)return!1;if(!kt)return uh(t),kt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!gc(t.type,t.memoizedProps)),i&&(i=kn)){if(Tc(t))throw dh(),Error(n(418));for(;i;)lh(t,i),i=Zi(i.nextSibling)}if(uh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){kn=Zi(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}kn=null}}else kn=On?Zi(t.stateNode.nextSibling):null;return!0}function dh(){for(var t=kn;t;)t=Zi(t.nextSibling)}function us(){kn=On=null,kt=!1}function Ac(t){ti===null?ti=[t]:ti.push(t)}var Ov=C.ReactCurrentBatchConfig;function go(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var f=c,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(w){var B=f.refs;w===null?delete B[p]:B[p]=w},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function Ea(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function fh(t){var i=t._init;return i(t._payload)}function hh(t){function i(te,$){if(t){var oe=te.deletions;oe===null?(te.deletions=[$],te.flags|=16):oe.push($)}}function o(te,$){if(!t)return null;for(;$!==null;)i(te,$),$=$.sibling;return null}function c(te,$){for(te=new Map;$!==null;)$.key!==null?te.set($.key,$):te.set($.index,$),$=$.sibling;return te}function f(te,$){return te=lr(te,$),te.index=0,te.sibling=null,te}function p(te,$,oe){return te.index=oe,t?(oe=te.alternate,oe!==null?(oe=oe.index,oe<$?(te.flags|=2,$):oe):(te.flags|=2,$)):(te.flags|=1048576,$)}function w(te){return t&&te.alternate===null&&(te.flags|=2),te}function B(te,$,oe,Ae){return $===null||$.tag!==6?($=vu(oe,te.mode,Ae),$.return=te,$):($=f($,oe),$.return=te,$)}function H(te,$,oe,Ae){var $e=oe.type;return $e===U?Ee(te,$,oe.props.children,Ae,oe.key):$!==null&&($.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&fh($e)===$.type)?(Ae=f($,oe.props),Ae.ref=go(te,$,oe),Ae.return=te,Ae):(Ae=Xa(oe.type,oe.key,oe.props,null,te.mode,Ae),Ae.ref=go(te,$,oe),Ae.return=te,Ae)}function de(te,$,oe,Ae){return $===null||$.tag!==4||$.stateNode.containerInfo!==oe.containerInfo||$.stateNode.implementation!==oe.implementation?($=_u(oe,te.mode,Ae),$.return=te,$):($=f($,oe.children||[]),$.return=te,$)}function Ee(te,$,oe,Ae,$e){return $===null||$.tag!==7?($=Ir(oe,te.mode,Ae,$e),$.return=te,$):($=f($,oe),$.return=te,$)}function Me(te,$,oe){if(typeof $=="string"&&$!==""||typeof $=="number")return $=vu(""+$,te.mode,oe),$.return=te,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case O:return oe=Xa($.type,$.key,$.props,null,te.mode,oe),oe.ref=go(te,null,$),oe.return=te,oe;case D:return $=_u($,te.mode,oe),$.return=te,$;case ae:var Ae=$._init;return Me(te,Ae($._payload),oe)}if(je($)||K($))return $=Ir($,te.mode,oe,null),$.return=te,$;Ea(te,$)}return null}function ye(te,$,oe,Ae){var $e=$!==null?$.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return $e!==null?null:B(te,$,""+oe,Ae);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:return oe.key===$e?H(te,$,oe,Ae):null;case D:return oe.key===$e?de(te,$,oe,Ae):null;case ae:return $e=oe._init,ye(te,$,$e(oe._payload),Ae)}if(je(oe)||K(oe))return $e!==null?null:Ee(te,$,oe,Ae,null);Ea(te,oe)}return null}function Fe(te,$,oe,Ae,$e){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return te=te.get(oe)||null,B($,te,""+Ae,$e);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case O:return te=te.get(Ae.key===null?oe:Ae.key)||null,H($,te,Ae,$e);case D:return te=te.get(Ae.key===null?oe:Ae.key)||null,de($,te,Ae,$e);case ae:var Qe=Ae._init;return Fe(te,$,oe,Qe(Ae._payload),$e)}if(je(Ae)||K(Ae))return te=te.get(oe)||null,Ee($,te,Ae,$e,null);Ea($,Ae)}return null}function Ve(te,$,oe,Ae){for(var $e=null,Qe=null,Je=$,it=$=0,on=null;Je!==null&&it<oe.length;it++){Je.index>it?(on=Je,Je=null):on=Je.sibling;var At=ye(te,Je,oe[it],Ae);if(At===null){Je===null&&(Je=on);break}t&&Je&&At.alternate===null&&i(te,Je),$=p(At,$,it),Qe===null?$e=At:Qe.sibling=At,Qe=At,Je=on}if(it===oe.length)return o(te,Je),kt&&Ar(te,it),$e;if(Je===null){for(;it<oe.length;it++)Je=Me(te,oe[it],Ae),Je!==null&&($=p(Je,$,it),Qe===null?$e=Je:Qe.sibling=Je,Qe=Je);return kt&&Ar(te,it),$e}for(Je=c(te,Je);it<oe.length;it++)on=Fe(Je,te,it,oe[it],Ae),on!==null&&(t&&on.alternate!==null&&Je.delete(on.key===null?it:on.key),$=p(on,$,it),Qe===null?$e=on:Qe.sibling=on,Qe=on);return t&&Je.forEach(function(cr){return i(te,cr)}),kt&&Ar(te,it),$e}function We(te,$,oe,Ae){var $e=K(oe);if(typeof $e!="function")throw Error(n(150));if(oe=$e.call(oe),oe==null)throw Error(n(151));for(var Qe=$e=null,Je=$,it=$=0,on=null,At=oe.next();Je!==null&&!At.done;it++,At=oe.next()){Je.index>it?(on=Je,Je=null):on=Je.sibling;var cr=ye(te,Je,At.value,Ae);if(cr===null){Je===null&&(Je=on);break}t&&Je&&cr.alternate===null&&i(te,Je),$=p(cr,$,it),Qe===null?$e=cr:Qe.sibling=cr,Qe=cr,Je=on}if(At.done)return o(te,Je),kt&&Ar(te,it),$e;if(Je===null){for(;!At.done;it++,At=oe.next())At=Me(te,At.value,Ae),At!==null&&($=p(At,$,it),Qe===null?$e=At:Qe.sibling=At,Qe=At);return kt&&Ar(te,it),$e}for(Je=c(te,Je);!At.done;it++,At=oe.next())At=Fe(Je,te,it,At.value,Ae),At!==null&&(t&&At.alternate!==null&&Je.delete(At.key===null?it:At.key),$=p(At,$,it),Qe===null?$e=At:Qe.sibling=At,Qe=At);return t&&Je.forEach(function(g_){return i(te,g_)}),kt&&Ar(te,it),$e}function Xt(te,$,oe,Ae){if(typeof oe=="object"&&oe!==null&&oe.type===U&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:e:{for(var $e=oe.key,Qe=$;Qe!==null;){if(Qe.key===$e){if($e=oe.type,$e===U){if(Qe.tag===7){o(te,Qe.sibling),$=f(Qe,oe.props.children),$.return=te,te=$;break e}}else if(Qe.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&fh($e)===Qe.type){o(te,Qe.sibling),$=f(Qe,oe.props),$.ref=go(te,Qe,oe),$.return=te,te=$;break e}o(te,Qe);break}else i(te,Qe);Qe=Qe.sibling}oe.type===U?($=Ir(oe.props.children,te.mode,Ae,oe.key),$.return=te,te=$):(Ae=Xa(oe.type,oe.key,oe.props,null,te.mode,Ae),Ae.ref=go(te,$,oe),Ae.return=te,te=Ae)}return w(te);case D:e:{for(Qe=oe.key;$!==null;){if($.key===Qe)if($.tag===4&&$.stateNode.containerInfo===oe.containerInfo&&$.stateNode.implementation===oe.implementation){o(te,$.sibling),$=f($,oe.children||[]),$.return=te,te=$;break e}else{o(te,$);break}else i(te,$);$=$.sibling}$=_u(oe,te.mode,Ae),$.return=te,te=$}return w(te);case ae:return Qe=oe._init,Xt(te,$,Qe(oe._payload),Ae)}if(je(oe))return Ve(te,$,oe,Ae);if(K(oe))return We(te,$,oe,Ae);Ea(te,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,$!==null&&$.tag===6?(o(te,$.sibling),$=f($,oe),$.return=te,te=$):(o(te,$),$=vu(oe,te.mode,Ae),$.return=te,te=$),w(te)):o(te,$)}return Xt}var ds=hh(!0),ph=hh(!1),Ma=Qi(null),Ta=null,fs=null,Rc=null;function Cc(){Rc=fs=Ta=null}function bc(t){var i=Ma.current;Ft(Ma),t._currentValue=i}function Pc(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function hs(t,i){Ta=t,Rc=fs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Pn=!0),t.firstContext=null)}function Xn(t){var i=t._currentValue;if(Rc!==t)if(t={context:t,memoizedValue:i,next:null},fs===null){if(Ta===null)throw Error(n(308));fs=t,Ta.dependencies={lanes:0,firstContext:t}}else fs=fs.next=t;return i}var Rr=null;function Nc(t){Rr===null?Rr=[t]:Rr.push(t)}function mh(t,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Nc(i)):(o.next=f.next,f.next=o),i.interleaved=o,bi(t,c)}function bi(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var tr=!1;function Lc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Pi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function nr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,bi(t,o)}return f=c.interleaved,f===null?(i.next=i,Nc(c)):(i.next=f.next,f.next=i),c.interleaved=i,bi(t,o)}function wa(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,nn(t,o)}}function vh(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var w={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?f=p=w:p=p.next=w,o=o.next}while(o!==null);p===null?f=p=i:p=p.next=i}else f=p=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function Aa(t,i,o,c){var f=t.updateQueue;tr=!1;var p=f.firstBaseUpdate,w=f.lastBaseUpdate,B=f.shared.pending;if(B!==null){f.shared.pending=null;var H=B,de=H.next;H.next=null,w===null?p=de:w.next=de,w=H;var Ee=t.alternate;Ee!==null&&(Ee=Ee.updateQueue,B=Ee.lastBaseUpdate,B!==w&&(B===null?Ee.firstBaseUpdate=de:B.next=de,Ee.lastBaseUpdate=H))}if(p!==null){var Me=f.baseState;w=0,Ee=de=H=null,B=p;do{var ye=B.lane,Fe=B.eventTime;if((c&ye)===ye){Ee!==null&&(Ee=Ee.next={eventTime:Fe,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var Ve=t,We=B;switch(ye=i,Fe=o,We.tag){case 1:if(Ve=We.payload,typeof Ve=="function"){Me=Ve.call(Fe,Me,ye);break e}Me=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=We.payload,ye=typeof Ve=="function"?Ve.call(Fe,Me,ye):Ve,ye==null)break e;Me=se({},Me,ye);break e;case 2:tr=!0}}B.callback!==null&&B.lane!==0&&(t.flags|=64,ye=f.effects,ye===null?f.effects=[B]:ye.push(B))}else Fe={eventTime:Fe,lane:ye,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Ee===null?(de=Ee=Fe,H=Me):Ee=Ee.next=Fe,w|=ye;if(B=B.next,B===null){if(B=f.shared.pending,B===null)break;ye=B,B=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Ee===null&&(H=Me),f.baseState=H,f.firstBaseUpdate=de,f.lastBaseUpdate=Ee,i=f.shared.interleaved,i!==null){f=i;do w|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Pr|=w,t.lanes=w,t.memoizedState=Me}}function _h(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(n(191,f));f.call(c)}}}var vo={},pi=Qi(vo),_o=Qi(vo),xo=Qi(vo);function Cr(t){if(t===vo)throw Error(n(174));return t}function Dc(t,i){switch(Dt(xo,i),Dt(_o,t),Dt(pi,vo),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Xe(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Xe(i,t)}Ft(pi),Dt(pi,i)}function ps(){Ft(pi),Ft(_o),Ft(xo)}function xh(t){Cr(xo.current);var i=Cr(pi.current),o=Xe(i,t.type);i!==o&&(Dt(_o,t),Dt(pi,o))}function Ic(t){_o.current===t&&(Ft(pi),Ft(_o))}var zt=Qi(0);function Ra(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Uc=[];function Fc(){for(var t=0;t<Uc.length;t++)Uc[t]._workInProgressVersionPrimary=null;Uc.length=0}var Ca=C.ReactCurrentDispatcher,Oc=C.ReactCurrentBatchConfig,br=0,Ht=null,Kt=null,rn=null,ba=!1,yo=!1,So=0,kv=0;function mn(){throw Error(n(321))}function kc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!ei(t[o],i[o]))return!1;return!0}function Bc(t,i,o,c,f,p){if(br=p,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ca.current=t===null||t.memoizedState===null?Vv:Gv,t=o(c,f),yo){p=0;do{if(yo=!1,So=0,25<=p)throw Error(n(301));p+=1,rn=Kt=null,i.updateQueue=null,Ca.current=Wv,t=o(c,f)}while(yo)}if(Ca.current=La,i=Kt!==null&&Kt.next!==null,br=0,rn=Kt=Ht=null,ba=!1,i)throw Error(n(300));return t}function zc(){var t=So!==0;return So=0,t}function mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ht.memoizedState=rn=t:rn=rn.next=t,rn}function $n(){if(Kt===null){var t=Ht.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var i=rn===null?Ht.memoizedState:rn.next;if(i!==null)rn=i,Kt=t;else{if(t===null)throw Error(n(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},rn===null?Ht.memoizedState=rn=t:rn=rn.next=t}return rn}function Eo(t,i){return typeof i=="function"?i(t):i}function Hc(t){var i=$n(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=Kt,f=c.baseQueue,p=o.pending;if(p!==null){if(f!==null){var w=f.next;f.next=p.next,p.next=w}c.baseQueue=f=p,o.pending=null}if(f!==null){p=f.next,c=c.baseState;var B=w=null,H=null,de=p;do{var Ee=de.lane;if((br&Ee)===Ee)H!==null&&(H=H.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),c=de.hasEagerState?de.eagerState:t(c,de.action);else{var Me={lane:Ee,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};H===null?(B=H=Me,w=c):H=H.next=Me,Ht.lanes|=Ee,Pr|=Ee}de=de.next}while(de!==null&&de!==p);H===null?w=c:H.next=B,ei(c,i.memoizedState)||(Pn=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=H,o.lastRenderedState=c}if(t=o.interleaved,t!==null){f=t;do p=f.lane,Ht.lanes|=p,Pr|=p,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Vc(t){var i=$n(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,f=o.pending,p=i.memoizedState;if(f!==null){o.pending=null;var w=f=f.next;do p=t(p,w.action),w=w.next;while(w!==f);ei(p,i.memoizedState)||(Pn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,c]}function yh(){}function Sh(t,i){var o=Ht,c=$n(),f=i(),p=!ei(c.memoizedState,f);if(p&&(c.memoizedState=f,Pn=!0),c=c.queue,Gc(Th.bind(null,o,c,t),[t]),c.getSnapshot!==i||p||rn!==null&&rn.memoizedState.tag&1){if(o.flags|=2048,Mo(9,Mh.bind(null,o,c,f,i),void 0,null),sn===null)throw Error(n(349));(br&30)!==0||Eh(o,i,f)}return f}function Eh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Mh(t,i,o,c){i.value=o,i.getSnapshot=c,wh(i)&&Ah(t)}function Th(t,i,o){return o(function(){wh(i)&&Ah(t)})}function wh(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!ei(t,o)}catch{return!0}}function Ah(t){var i=bi(t,1);i!==null&&si(i,t,1,-1)}function Rh(t){var i=mi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Eo,lastRenderedState:t},i.queue=t,t=t.dispatch=Hv.bind(null,Ht,t),[i.memoizedState,t]}function Mo(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function Ch(){return $n().memoizedState}function Pa(t,i,o,c){var f=mi();Ht.flags|=t,f.memoizedState=Mo(1|i,o,void 0,c===void 0?null:c)}function Na(t,i,o,c){var f=$n();c=c===void 0?null:c;var p=void 0;if(Kt!==null){var w=Kt.memoizedState;if(p=w.destroy,c!==null&&kc(c,w.deps)){f.memoizedState=Mo(i,o,p,c);return}}Ht.flags|=t,f.memoizedState=Mo(1|i,o,p,c)}function bh(t,i){return Pa(8390656,8,t,i)}function Gc(t,i){return Na(2048,8,t,i)}function Ph(t,i){return Na(4,2,t,i)}function Nh(t,i){return Na(4,4,t,i)}function Lh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Dh(t,i,o){return o=o!=null?o.concat([t]):null,Na(4,4,Lh.bind(null,i,t),o)}function Wc(){}function Ih(t,i){var o=$n();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&kc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function Uh(t,i){var o=$n();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&kc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function Fh(t,i,o){return(br&21)===0?(t.baseState&&(t.baseState=!1,Pn=!0),t.memoizedState=o):(ei(o,i)||(o=Lt(),Ht.lanes|=o,Pr|=o,t.baseState=!0),i)}function Bv(t,i){var o=Mt;Mt=o!==0&&4>o?o:4,t(!0);var c=Oc.transition;Oc.transition={};try{t(!1),i()}finally{Mt=o,Oc.transition=c}}function Oh(){return $n().memoizedState}function zv(t,i,o){var c=or(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},kh(t))Bh(i,o);else if(o=mh(t,i,o,c),o!==null){var f=Mn();si(o,t,c,f),zh(o,i,c)}}function Hv(t,i,o){var c=or(t),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(kh(t))Bh(i,f);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var w=i.lastRenderedState,B=p(w,o);if(f.hasEagerState=!0,f.eagerState=B,ei(B,w)){var H=i.interleaved;H===null?(f.next=f,Nc(i)):(f.next=H.next,H.next=f),i.interleaved=f;return}}catch{}finally{}o=mh(t,i,f,c),o!==null&&(f=Mn(),si(o,t,c,f),zh(o,i,c))}}function kh(t){var i=t.alternate;return t===Ht||i!==null&&i===Ht}function Bh(t,i){yo=ba=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function zh(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,nn(t,o)}}var La={readContext:Xn,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},Vv={readContext:Xn,useCallback:function(t,i){return mi().memoizedState=[t,i===void 0?null:i],t},useContext:Xn,useEffect:bh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Pa(4194308,4,Lh.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Pa(4194308,4,t,i)},useInsertionEffect:function(t,i){return Pa(4,2,t,i)},useMemo:function(t,i){var o=mi();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=mi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=zv.bind(null,Ht,t),[c.memoizedState,t]},useRef:function(t){var i=mi();return t={current:t},i.memoizedState=t},useState:Rh,useDebugValue:Wc,useDeferredValue:function(t){return mi().memoizedState=t},useTransition:function(){var t=Rh(!1),i=t[0];return t=Bv.bind(null,t[1]),mi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=Ht,f=mi();if(kt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),sn===null)throw Error(n(349));(br&30)!==0||Eh(c,i,o)}f.memoizedState=o;var p={value:o,getSnapshot:i};return f.queue=p,bh(Th.bind(null,c,p,t),[t]),c.flags|=2048,Mo(9,Mh.bind(null,c,p,o,i),void 0,null),o},useId:function(){var t=mi(),i=sn.identifierPrefix;if(kt){var o=Ci,c=Ri;o=(c&~(1<<32-ot(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=So++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=kv++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Gv={readContext:Xn,useCallback:Ih,useContext:Xn,useEffect:Gc,useImperativeHandle:Dh,useInsertionEffect:Ph,useLayoutEffect:Nh,useMemo:Uh,useReducer:Hc,useRef:Ch,useState:function(){return Hc(Eo)},useDebugValue:Wc,useDeferredValue:function(t){var i=$n();return Fh(i,Kt.memoizedState,t)},useTransition:function(){var t=Hc(Eo)[0],i=$n().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:Oh,unstable_isNewReconciler:!1},Wv={readContext:Xn,useCallback:Ih,useContext:Xn,useEffect:Gc,useImperativeHandle:Dh,useInsertionEffect:Ph,useLayoutEffect:Nh,useMemo:Uh,useReducer:Vc,useRef:Ch,useState:function(){return Vc(Eo)},useDebugValue:Wc,useDeferredValue:function(t){var i=$n();return Kt===null?i.memoizedState=t:Fh(i,Kt.memoizedState,t)},useTransition:function(){var t=Vc(Eo)[0],i=$n().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:Oh,unstable_isNewReconciler:!1};function ni(t,i){if(t&&t.defaultProps){i=se({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function jc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:se({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Da={isMounted:function(t){return(t=t._reactInternals)?di(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=Mn(),f=or(t),p=Pi(c,f);p.payload=i,o!=null&&(p.callback=o),i=nr(t,p,f),i!==null&&(si(i,t,f,c),wa(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=Mn(),f=or(t),p=Pi(c,f);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=nr(t,p,f),i!==null&&(si(i,t,f,c),wa(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=Mn(),c=or(t),f=Pi(o,c);f.tag=2,i!=null&&(f.callback=i),i=nr(t,f,c),i!==null&&(si(i,t,c,o),wa(i,t,c))}};function Hh(t,i,o,c,f,p,w){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,p,w):i.prototype&&i.prototype.isPureReactComponent?!lo(o,c)||!lo(f,p):!0}function Vh(t,i,o){var c=!1,f=Ji,p=i.contextType;return typeof p=="object"&&p!==null?p=Xn(p):(f=bn(i)?Tr:pn.current,c=i.contextTypes,p=(c=c!=null)?as(t,f):Ji),i=new i(o,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Da,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=p),i}function Gh(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&Da.enqueueReplaceState(i,i.state,null)}function Xc(t,i,o,c){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Lc(t);var p=i.contextType;typeof p=="object"&&p!==null?f.context=Xn(p):(p=bn(i)?Tr:pn.current,f.context=as(t,p)),f.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(jc(t,i,p,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Da.enqueueReplaceState(f,f.state,null),Aa(t,o,f,c),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function ms(t,i){try{var o="",c=i;do o+=W(c),c=c.return;while(c);var f=o}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:f,digest:null}}function $c(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function qc(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var jv=typeof WeakMap=="function"?WeakMap:Map;function Wh(t,i,o){o=Pi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){za||(za=!0,cu=c),qc(t,i)},o}function jh(t,i,o){o=Pi(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){qc(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){qc(t,i),typeof c!="function"&&(rr===null?rr=new Set([this]):rr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),o}function Xh(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new jv;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),t=s_.bind(null,t,i,o),i.then(t,t))}function $h(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function qh(t,i,o,c,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Pi(-1,1),i.tag=2,nr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var Xv=C.ReactCurrentOwner,Pn=!1;function En(t,i,o,c){i.child=t===null?ph(i,null,o,c):ds(i,t.child,o,c)}function Yh(t,i,o,c,f){o=o.render;var p=i.ref;return hs(i,f),c=Bc(t,i,o,c,p,f),o=zc(),t!==null&&!Pn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ni(t,i,f)):(kt&&o&&Ec(i),i.flags|=1,En(t,i,c,f),i.child)}function Kh(t,i,o,c,f){if(t===null){var p=o.type;return typeof p=="function"&&!gu(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,Zh(t,i,p,c,f)):(t=Xa(o.type,null,c,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&f)===0){var w=p.memoizedProps;if(o=o.compare,o=o!==null?o:lo,o(w,c)&&t.ref===i.ref)return Ni(t,i,f)}return i.flags|=1,t=lr(p,c),t.ref=i.ref,t.return=i,i.child=t}function Zh(t,i,o,c,f){if(t!==null){var p=t.memoizedProps;if(lo(p,c)&&t.ref===i.ref)if(Pn=!1,i.pendingProps=c=p,(t.lanes&f)!==0)(t.flags&131072)!==0&&(Pn=!0);else return i.lanes=t.lanes,Ni(t,i,f)}return Yc(t,i,o,c,f)}function Qh(t,i,o){var c=i.pendingProps,f=c.children,p=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(vs,Bn),Bn|=o;else{if((o&1073741824)===0)return t=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Dt(vs,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:o,Dt(vs,Bn),Bn|=c}else p!==null?(c=p.baseLanes|o,i.memoizedState=null):c=o,Dt(vs,Bn),Bn|=c;return En(t,i,f,o),i.child}function Jh(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Yc(t,i,o,c,f){var p=bn(o)?Tr:pn.current;return p=as(i,p),hs(i,f),o=Bc(t,i,o,c,p,f),c=zc(),t!==null&&!Pn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ni(t,i,f)):(kt&&c&&Ec(i),i.flags|=1,En(t,i,o,f),i.child)}function ep(t,i,o,c,f){if(bn(o)){var p=!0;va(i)}else p=!1;if(hs(i,f),i.stateNode===null)Ua(t,i),Vh(i,o,c),Xc(i,o,c,f),c=!0;else if(t===null){var w=i.stateNode,B=i.memoizedProps;w.props=B;var H=w.context,de=o.contextType;typeof de=="object"&&de!==null?de=Xn(de):(de=bn(o)?Tr:pn.current,de=as(i,de));var Ee=o.getDerivedStateFromProps,Me=typeof Ee=="function"||typeof w.getSnapshotBeforeUpdate=="function";Me||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(B!==c||H!==de)&&Gh(i,w,c,de),tr=!1;var ye=i.memoizedState;w.state=ye,Aa(i,c,w,f),H=i.memoizedState,B!==c||ye!==H||Cn.current||tr?(typeof Ee=="function"&&(jc(i,o,Ee,c),H=i.memoizedState),(B=tr||Hh(i,o,B,c,ye,H,de))?(Me||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),w.props=c,w.state=H,w.context=de,c=B):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,gh(t,i),B=i.memoizedProps,de=i.type===i.elementType?B:ni(i.type,B),w.props=de,Me=i.pendingProps,ye=w.context,H=o.contextType,typeof H=="object"&&H!==null?H=Xn(H):(H=bn(o)?Tr:pn.current,H=as(i,H));var Fe=o.getDerivedStateFromProps;(Ee=typeof Fe=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(B!==Me||ye!==H)&&Gh(i,w,c,H),tr=!1,ye=i.memoizedState,w.state=ye,Aa(i,c,w,f);var Ve=i.memoizedState;B!==Me||ye!==Ve||Cn.current||tr?(typeof Fe=="function"&&(jc(i,o,Fe,c),Ve=i.memoizedState),(de=tr||Hh(i,o,de,c,ye,Ve,H)||!1)?(Ee||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ve,H),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ve,H)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||B===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||B===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),w.props=c,w.state=Ve,w.context=H,c=de):(typeof w.componentDidUpdate!="function"||B===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||B===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return Kc(t,i,o,c,p,f)}function Kc(t,i,o,c,f,p){Jh(t,i);var w=(i.flags&128)!==0;if(!c&&!w)return f&&sh(i,o,!1),Ni(t,i,p);c=i.stateNode,Xv.current=i;var B=w&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&w?(i.child=ds(i,t.child,null,p),i.child=ds(i,null,B,p)):En(t,i,B,p),i.memoizedState=c.state,f&&sh(i,o,!0),i.child}function tp(t){var i=t.stateNode;i.pendingContext?ih(t,i.pendingContext,i.pendingContext!==i.context):i.context&&ih(t,i.context,!1),Dc(t,i.containerInfo)}function np(t,i,o,c,f){return us(),Ac(f),i.flags|=256,En(t,i,o,c),i.child}var Zc={dehydrated:null,treeContext:null,retryLane:0};function Qc(t){return{baseLanes:t,cachePool:null,transitions:null}}function ip(t,i,o){var c=i.pendingProps,f=zt.current,p=!1,w=(i.flags&128)!==0,B;if((B=w)||(B=t!==null&&t.memoizedState===null?!1:(f&2)!==0),B?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Dt(zt,f&1),t===null)return wc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,t=c.fallback,p?(c=i.mode,p=i.child,w={mode:"hidden",children:w},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=w):p=$a(w,c,0,null),t=Ir(t,c,o,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=Qc(o),i.memoizedState=Zc,t):Jc(i,w));if(f=t.memoizedState,f!==null&&(B=f.dehydrated,B!==null))return $v(t,i,w,c,B,f,o);if(p){p=c.fallback,w=i.mode,f=t.child,B=f.sibling;var H={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=lr(f,H),c.subtreeFlags=f.subtreeFlags&14680064),B!==null?p=lr(B,p):(p=Ir(p,w,o,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,w=t.child.memoizedState,w=w===null?Qc(o):{baseLanes:w.baseLanes|o,cachePool:null,transitions:w.transitions},p.memoizedState=w,p.childLanes=t.childLanes&~o,i.memoizedState=Zc,c}return p=t.child,t=p.sibling,c=lr(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function Jc(t,i){return i=$a({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Ia(t,i,o,c){return c!==null&&Ac(c),ds(i,t.child,null,o),t=Jc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function $v(t,i,o,c,f,p,w){if(o)return i.flags&256?(i.flags&=-257,c=$c(Error(n(422))),Ia(t,i,w,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=$a({mode:"visible",children:c.children},f,0,null),p=Ir(p,f,w,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&ds(i,t.child,null,w),i.child.memoizedState=Qc(w),i.memoizedState=Zc,p);if((i.mode&1)===0)return Ia(t,i,w,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var B=c.dgst;return c=B,p=Error(n(419)),c=$c(p,c,void 0),Ia(t,i,w,c)}if(B=(w&t.childLanes)!==0,Pn||B){if(c=sn,c!==null){switch(w&-w){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|w))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,bi(t,f),si(c,t,f,-1))}return mu(),c=$c(Error(n(421))),Ia(t,i,w,c)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=o_.bind(null,t),f._reactRetry=i,null):(t=p.treeContext,kn=Zi(f.nextSibling),On=i,kt=!0,ti=null,t!==null&&(Wn[jn++]=Ri,Wn[jn++]=Ci,Wn[jn++]=wr,Ri=t.id,Ci=t.overflow,wr=i),i=Jc(i,c.children),i.flags|=4096,i)}function rp(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Pc(t.return,i,o)}function eu(t,i,o,c,f){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=o,p.tailMode=f)}function sp(t,i,o){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(En(t,i,c.children,o),c=zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rp(t,o,i);else if(t.tag===19)rp(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(Dt(zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Ra(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),eu(i,!1,f,o,p);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Ra(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}eu(i,!0,o,null,p);break;case"together":eu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ua(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ni(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),Pr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=lr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=lr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function qv(t,i,o){switch(i.tag){case 3:tp(i),us();break;case 5:xh(i);break;case 1:bn(i.type)&&va(i);break;case 4:Dc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Dt(Ma,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Dt(zt,zt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?ip(t,i,o):(Dt(zt,zt.current&1),t=Ni(t,i,o),t!==null?t.sibling:null);Dt(zt,zt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return sp(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Dt(zt,zt.current),c)break;return null;case 22:case 23:return i.lanes=0,Qh(t,i,o)}return Ni(t,i,o)}var op,tu,ap,lp;op=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},tu=function(){},ap=function(t,i,o,c){var f=t.memoizedProps;if(f!==c){t=i.stateNode,Cr(pi.current);var p=null;switch(o){case"input":f=G(t,f),c=G(t,c),p=[];break;case"select":f=se({},f,{value:void 0}),c=se({},c,{value:void 0}),p=[];break;case"textarea":f=R(t,f),c=R(t,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=pa)}ft(o,c);var w;o=null;for(de in f)if(!c.hasOwnProperty(de)&&f.hasOwnProperty(de)&&f[de]!=null)if(de==="style"){var B=f[de];for(w in B)B.hasOwnProperty(w)&&(o||(o={}),o[w]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(a.hasOwnProperty(de)?p||(p=[]):(p=p||[]).push(de,null));for(de in c){var H=c[de];if(B=f!=null?f[de]:void 0,c.hasOwnProperty(de)&&H!==B&&(H!=null||B!=null))if(de==="style")if(B){for(w in B)!B.hasOwnProperty(w)||H&&H.hasOwnProperty(w)||(o||(o={}),o[w]="");for(w in H)H.hasOwnProperty(w)&&B[w]!==H[w]&&(o||(o={}),o[w]=H[w])}else o||(p||(p=[]),p.push(de,o)),o=H;else de==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,B=B?B.__html:void 0,H!=null&&B!==H&&(p=p||[]).push(de,H)):de==="children"?typeof H!="string"&&typeof H!="number"||(p=p||[]).push(de,""+H):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(a.hasOwnProperty(de)?(H!=null&&de==="onScroll"&&Ut("scroll",t),p||B===H||(p=[])):(p=p||[]).push(de,H))}o&&(p=p||[]).push("style",o);var de=p;(i.updateQueue=de)&&(i.flags|=4)}},lp=function(t,i,o,c){o!==c&&(i.flags|=4)};function To(t,i){if(!kt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function gn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function Yv(t,i,o){var c=i.pendingProps;switch(Mc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(i),null;case 1:return bn(i.type)&&ga(),gn(i),null;case 3:return c=i.stateNode,ps(),Ft(Cn),Ft(pn),Fc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Sa(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ti!==null&&(fu(ti),ti=null))),tu(t,i),gn(i),null;case 5:Ic(i);var f=Cr(xo.current);if(o=i.type,t!==null&&i.stateNode!=null)ap(t,i,o,c,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return gn(i),null}if(t=Cr(pi.current),Sa(i)){c=i.stateNode,o=i.type;var p=i.memoizedProps;switch(c[hi]=i,c[po]=p,t=(i.mode&1)!==0,o){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(f=0;f<uo.length;f++)Ut(uo[f],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":ln(c,p),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},Ut("invalid",c);break;case"textarea":le(c,p),Ut("invalid",c)}ft(o,p),f=null;for(var w in p)if(p.hasOwnProperty(w)){var B=p[w];w==="children"?typeof B=="string"?c.textContent!==B&&(p.suppressHydrationWarning!==!0&&ha(c.textContent,B,t),f=["children",B]):typeof B=="number"&&c.textContent!==""+B&&(p.suppressHydrationWarning!==!0&&ha(c.textContent,B,t),f=["children",""+B]):a.hasOwnProperty(w)&&B!=null&&w==="onScroll"&&Ut("scroll",c)}switch(o){case"input":pt(c),Ye(c,p,!0);break;case"textarea":pt(c),Se(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=pa)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ve(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=w.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=w.createElement(o,{is:c.is}):(t=w.createElement(o),o==="select"&&(w=t,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):t=w.createElementNS(t,o),t[hi]=i,t[po]=c,op(t,i,!1,!1),i.stateNode=t;e:{switch(w=rt(o,c),o){case"dialog":Ut("cancel",t),Ut("close",t),f=c;break;case"iframe":case"object":case"embed":Ut("load",t),f=c;break;case"video":case"audio":for(f=0;f<uo.length;f++)Ut(uo[f],t);f=c;break;case"source":Ut("error",t),f=c;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),f=c;break;case"details":Ut("toggle",t),f=c;break;case"input":ln(t,c),f=G(t,c),Ut("invalid",t);break;case"option":f=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},f=se({},c,{value:void 0}),Ut("invalid",t);break;case"textarea":le(t,c),f=R(t,c),Ut("invalid",t);break;default:f=c}ft(o,f),B=f;for(p in B)if(B.hasOwnProperty(p)){var H=B[p];p==="style"?tt(t,H):p==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Oe(t,H)):p==="children"?typeof H=="string"?(o!=="textarea"||H!=="")&&ut(t,H):typeof H=="number"&&ut(t,""+H):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?H!=null&&p==="onScroll"&&Ut("scroll",t):H!=null&&P(t,p,H,w))}switch(o){case"input":pt(t),Ye(t,c,!1);break;case"textarea":pt(t),Se(t);break;case"option":c.value!=null&&t.setAttribute("value",""+ie(c.value));break;case"select":t.multiple=!!c.multiple,p=c.value,p!=null?I(t,!!c.multiple,p,!1):c.defaultValue!=null&&I(t,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=pa)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return gn(i),null;case 6:if(t&&i.stateNode!=null)lp(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Cr(xo.current),Cr(pi.current),Sa(i)){if(c=i.stateNode,o=i.memoizedProps,c[hi]=i,(p=c.nodeValue!==o)&&(t=On,t!==null))switch(t.tag){case 3:ha(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ha(c.nodeValue,o,(t.mode&1)!==0)}p&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[hi]=i,i.stateNode=c}return gn(i),null;case 13:if(Ft(zt),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&kn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)dh(),us(),i.flags|=98560,p=!1;else if(p=Sa(i),c!==null&&c.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[hi]=i}else us(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gn(i),p=!1}else ti!==null&&(fu(ti),ti=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(zt.current&1)!==0?Zt===0&&(Zt=3):mu())),i.updateQueue!==null&&(i.flags|=4),gn(i),null);case 4:return ps(),tu(t,i),t===null&&fo(i.stateNode.containerInfo),gn(i),null;case 10:return bc(i.type._context),gn(i),null;case 17:return bn(i.type)&&ga(),gn(i),null;case 19:if(Ft(zt),p=i.memoizedState,p===null)return gn(i),null;if(c=(i.flags&128)!==0,w=p.rendering,w===null)if(c)To(p,!1);else{if(Zt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(w=Ra(t),w!==null){for(i.flags|=128,To(p,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)p=o,t=c,p.flags&=14680066,w=p.alternate,w===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=w.childLanes,p.lanes=w.lanes,p.child=w.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=w.memoizedProps,p.memoizedState=w.memoizedState,p.updateQueue=w.updateQueue,p.type=w.type,t=w.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Dt(zt,zt.current&1|2),i.child}t=t.sibling}p.tail!==null&&ne()>_s&&(i.flags|=128,c=!0,To(p,!1),i.lanes=4194304)}else{if(!c)if(t=Ra(w),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),To(p,!0),p.tail===null&&p.tailMode==="hidden"&&!w.alternate&&!kt)return gn(i),null}else 2*ne()-p.renderingStartTime>_s&&o!==1073741824&&(i.flags|=128,c=!0,To(p,!1),i.lanes=4194304);p.isBackwards?(w.sibling=i.child,i.child=w):(o=p.last,o!==null?o.sibling=w:i.child=w,p.last=w)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=ne(),i.sibling=null,o=zt.current,Dt(zt,c?o&1|2:o&1),i):(gn(i),null);case 22:case 23:return pu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(gn(i),i.subtreeFlags&6&&(i.flags|=8192)):gn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Kv(t,i){switch(Mc(i),i.tag){case 1:return bn(i.type)&&ga(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ps(),Ft(Cn),Ft(pn),Fc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Ic(i),null;case 13:if(Ft(zt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));us()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Ft(zt),null;case 4:return ps(),null;case 10:return bc(i.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Fa=!1,vn=!1,Zv=typeof WeakSet=="function"?WeakSet:Set,ke=null;function gs(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Wt(t,i,c)}else o.current=null}function nu(t,i,o){try{o()}catch(c){Wt(t,i,c)}}var cp=!1;function Qv(t,i){if(pc=na,t=Hf(),oc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var w=0,B=-1,H=-1,de=0,Ee=0,Me=t,ye=null;t:for(;;){for(var Fe;Me!==o||f!==0&&Me.nodeType!==3||(B=w+f),Me!==p||c!==0&&Me.nodeType!==3||(H=w+c),Me.nodeType===3&&(w+=Me.nodeValue.length),(Fe=Me.firstChild)!==null;)ye=Me,Me=Fe;for(;;){if(Me===t)break t;if(ye===o&&++de===f&&(B=w),ye===p&&++Ee===c&&(H=w),(Fe=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=Fe}o=B===-1||H===-1?null:{start:B,end:H}}else o=null}o=o||{start:0,end:0}}else o=null;for(mc={focusedElem:t,selectionRange:o},na=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var We=Ve.memoizedProps,Xt=Ve.memoizedState,te=i.stateNode,$=te.getSnapshotBeforeUpdate(i.elementType===i.type?We:ni(i.type,We),Xt);te.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){Wt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return Ve=cp,cp=!1,Ve}function wo(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&t)===t){var p=f.destroy;f.destroy=void 0,p!==void 0&&nu(i,o,p)}f=f.next}while(f!==c)}}function Oa(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function iu(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function up(t){var i=t.alternate;i!==null&&(t.alternate=null,up(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[hi],delete i[po],delete i[xc],delete i[Iv],delete i[Uv])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function dp(t){return t.tag===5||t.tag===3||t.tag===4}function fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||dp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ru(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=pa));else if(c!==4&&(t=t.child,t!==null))for(ru(t,i,o),t=t.sibling;t!==null;)ru(t,i,o),t=t.sibling}function su(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(su(t,i,o),t=t.sibling;t!==null;)su(t,i,o),t=t.sibling}var un=null,ii=!1;function ir(t,i,o){for(o=o.child;o!==null;)hp(t,i,o),o=o.sibling}function hp(t,i,o){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(et,o)}catch{}switch(o.tag){case 5:vn||gs(o,i);case 6:var c=un,f=ii;un=null,ir(t,i,o),un=c,ii=f,un!==null&&(ii?(t=un,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):un.removeChild(o.stateNode));break;case 18:un!==null&&(ii?(t=un,o=o.stateNode,t.nodeType===8?_c(t.parentNode,o):t.nodeType===1&&_c(t,o),no(t)):_c(un,o.stateNode));break;case 4:c=un,f=ii,un=o.stateNode.containerInfo,ii=!0,ir(t,i,o),un=c,ii=f;break;case 0:case 11:case 14:case 15:if(!vn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,w=p.destroy;p=p.tag,w!==void 0&&((p&2)!==0||(p&4)!==0)&&nu(o,i,w),f=f.next}while(f!==c)}ir(t,i,o);break;case 1:if(!vn&&(gs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(B){Wt(o,i,B)}ir(t,i,o);break;case 21:ir(t,i,o);break;case 22:o.mode&1?(vn=(c=vn)||o.memoizedState!==null,ir(t,i,o),vn=c):ir(t,i,o);break;default:ir(t,i,o)}}function pp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Zv),i.forEach(function(c){var f=a_.bind(null,t,c);o.has(c)||(o.add(c),c.then(f,f))})}}function ri(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var p=t,w=i,B=w;e:for(;B!==null;){switch(B.tag){case 5:un=B.stateNode,ii=!1;break e;case 3:un=B.stateNode.containerInfo,ii=!0;break e;case 4:un=B.stateNode.containerInfo,ii=!0;break e}B=B.return}if(un===null)throw Error(n(160));hp(p,w,f),un=null,ii=!1;var H=f.alternate;H!==null&&(H.return=null),f.return=null}catch(de){Wt(f,i,de)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)mp(i,t),i=i.sibling}function mp(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ri(i,t),gi(t),c&4){try{wo(3,t,t.return),Oa(3,t)}catch(We){Wt(t,t.return,We)}try{wo(5,t,t.return)}catch(We){Wt(t,t.return,We)}}break;case 1:ri(i,t),gi(t),c&512&&o!==null&&gs(o,o.return);break;case 5:if(ri(i,t),gi(t),c&512&&o!==null&&gs(o,o.return),t.flags&32){var f=t.stateNode;try{ut(f,"")}catch(We){Wt(t,t.return,We)}}if(c&4&&(f=t.stateNode,f!=null)){var p=t.memoizedProps,w=o!==null?o.memoizedProps:p,B=t.type,H=t.updateQueue;if(t.updateQueue=null,H!==null)try{B==="input"&&p.type==="radio"&&p.name!=null&&mt(f,p),rt(B,w);var de=rt(B,p);for(w=0;w<H.length;w+=2){var Ee=H[w],Me=H[w+1];Ee==="style"?tt(f,Me):Ee==="dangerouslySetInnerHTML"?Oe(f,Me):Ee==="children"?ut(f,Me):P(f,Ee,Me,de)}switch(B){case"input":dt(f,p);break;case"textarea":xe(f,p);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Fe=p.value;Fe!=null?I(f,!!p.multiple,Fe,!1):ye!==!!p.multiple&&(p.defaultValue!=null?I(f,!!p.multiple,p.defaultValue,!0):I(f,!!p.multiple,p.multiple?[]:"",!1))}f[po]=p}catch(We){Wt(t,t.return,We)}}break;case 6:if(ri(i,t),gi(t),c&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,p=t.memoizedProps;try{f.nodeValue=p}catch(We){Wt(t,t.return,We)}}break;case 3:if(ri(i,t),gi(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{no(i.containerInfo)}catch(We){Wt(t,t.return,We)}break;case 4:ri(i,t),gi(t);break;case 13:ri(i,t),gi(t),f=t.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(lu=ne())),c&4&&pp(t);break;case 22:if(Ee=o!==null&&o.memoizedState!==null,t.mode&1?(vn=(de=vn)||Ee,ri(i,t),vn=de):ri(i,t),gi(t),c&8192){if(de=t.memoizedState!==null,(t.stateNode.isHidden=de)&&!Ee&&(t.mode&1)!==0)for(ke=t,Ee=t.child;Ee!==null;){for(Me=ke=Ee;ke!==null;){switch(ye=ke,Fe=ye.child,ye.tag){case 0:case 11:case 14:case 15:wo(4,ye,ye.return);break;case 1:gs(ye,ye.return);var Ve=ye.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(We){Wt(c,o,We)}}break;case 5:gs(ye,ye.return);break;case 22:if(ye.memoizedState!==null){_p(Me);continue}}Fe!==null?(Fe.return=ye,ke=Fe):_p(Me)}Ee=Ee.sibling}e:for(Ee=null,Me=t;;){if(Me.tag===5){if(Ee===null){Ee=Me;try{f=Me.stateNode,de?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(B=Me.stateNode,H=Me.memoizedProps.style,w=H!=null&&H.hasOwnProperty("display")?H.display:null,B.style.display=Ze("display",w))}catch(We){Wt(t,t.return,We)}}}else if(Me.tag===6){if(Ee===null)try{Me.stateNode.nodeValue=de?"":Me.memoizedProps}catch(We){Wt(t,t.return,We)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;Ee===Me&&(Ee=null),Me=Me.return}Ee===Me&&(Ee=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ri(i,t),gi(t),c&4&&pp(t);break;case 21:break;default:ri(i,t),gi(t)}}function gi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(dp(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ut(f,""),c.flags&=-33);var p=fp(t);su(t,p,f);break;case 3:case 4:var w=c.stateNode.containerInfo,B=fp(t);ru(t,B,w);break;default:throw Error(n(161))}}catch(H){Wt(t,t.return,H)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Jv(t,i,o){ke=t,gp(t)}function gp(t,i,o){for(var c=(t.mode&1)!==0;ke!==null;){var f=ke,p=f.child;if(f.tag===22&&c){var w=f.memoizedState!==null||Fa;if(!w){var B=f.alternate,H=B!==null&&B.memoizedState!==null||vn;B=Fa;var de=vn;if(Fa=w,(vn=H)&&!de)for(ke=f;ke!==null;)w=ke,H=w.child,w.tag===22&&w.memoizedState!==null?xp(f):H!==null?(H.return=w,ke=H):xp(f);for(;p!==null;)ke=p,gp(p),p=p.sibling;ke=f,Fa=B,vn=de}vp(t)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,ke=p):vp(t)}}function vp(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Oa(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ni(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&_h(i,p,c);break;case 3:var w=i.updateQueue;if(w!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}_h(i,w,o)}break;case 5:var B=i.stateNode;if(o===null&&i.flags&4){o=B;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&o.focus();break;case"img":H.src&&(o.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var de=i.alternate;if(de!==null){var Ee=de.memoizedState;if(Ee!==null){var Me=Ee.dehydrated;Me!==null&&no(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}vn||i.flags&512&&iu(i)}catch(ye){Wt(i,i.return,ye)}}if(i===t){ke=null;break}if(o=i.sibling,o!==null){o.return=i.return,ke=o;break}ke=i.return}}function _p(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ke=o;break}ke=i.return}}function xp(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Oa(4,i)}catch(H){Wt(i,o,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(H){Wt(i,f,H)}}var p=i.return;try{iu(i)}catch(H){Wt(i,p,H)}break;case 5:var w=i.return;try{iu(i)}catch(H){Wt(i,w,H)}}}catch(H){Wt(i,i.return,H)}if(i===t){ke=null;break}var B=i.sibling;if(B!==null){B.return=i.return,ke=B;break}ke=i.return}}var e_=Math.ceil,ka=C.ReactCurrentDispatcher,ou=C.ReactCurrentOwner,qn=C.ReactCurrentBatchConfig,Tt=0,sn=null,$t=null,dn=0,Bn=0,vs=Qi(0),Zt=0,Ao=null,Pr=0,Ba=0,au=0,Ro=null,Nn=null,lu=0,_s=1/0,Li=null,za=!1,cu=null,rr=null,Ha=!1,sr=null,Va=0,Co=0,uu=null,Ga=-1,Wa=0;function Mn(){return(Tt&6)!==0?ne():Ga!==-1?Ga:Ga=ne()}function or(t){return(t.mode&1)===0?1:(Tt&2)!==0&&dn!==0?dn&-dn:Ov.transition!==null?(Wa===0&&(Wa=Lt()),Wa):(t=Mt,t!==0||(t=window.event,t=t===void 0?16:Sf(t.type)),t)}function si(t,i,o,c){if(50<Co)throw Co=0,uu=null,Error(n(185));tn(t,o,c),((Tt&2)===0||t!==sn)&&(t===sn&&((Tt&2)===0&&(Ba|=o),Zt===4&&ar(t,dn)),Ln(t,c),o===1&&Tt===0&&(i.mode&1)===0&&(_s=ne()+500,_a&&er()))}function Ln(t,i){var o=t.callbackNode;Sn(t,i);var c=fn(t,t===sn?dn:0);if(c===0)o!==null&&b(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&b(o),i===1)t.tag===0?Fv(Sp.bind(null,t)):oh(Sp.bind(null,t)),Lv(function(){(Tt&6)===0&&er()}),o=null;else{switch(fi(c)){case 1:o=Te;break;case 4:o=Ne;break;case 16:o=Ue;break;case 536870912:o=nt;break;default:o=Ue}o=bp(o,yp.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function yp(t,i){if(Ga=-1,Wa=0,(Tt&6)!==0)throw Error(n(327));var o=t.callbackNode;if(xs()&&t.callbackNode!==o)return null;var c=fn(t,t===sn?dn:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=ja(t,c);else{i=c;var f=Tt;Tt|=2;var p=Mp();(sn!==t||dn!==i)&&(Li=null,_s=ne()+500,Lr(t,i));do try{i_();break}catch(B){Ep(t,B)}while(!0);Cc(),ka.current=p,Tt=f,$t!==null?i=0:(sn=null,dn=0,i=Zt)}if(i!==0){if(i===2&&(f=Ti(t),f!==0&&(c=f,i=du(t,f))),i===1)throw o=Ao,Lr(t,0),ar(t,c),Ln(t,ne()),o;if(i===6)ar(t,c);else{if(f=t.current.alternate,(c&30)===0&&!t_(f)&&(i=ja(t,c),i===2&&(p=Ti(t),p!==0&&(c=p,i=du(t,p))),i===1))throw o=Ao,Lr(t,0),ar(t,c),Ln(t,ne()),o;switch(t.finishedWork=f,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Dr(t,Nn,Li);break;case 3:if(ar(t,c),(c&130023424)===c&&(i=lu+500-ne(),10<i)){if(fn(t,0)!==0)break;if(f=t.suspendedLanes,(f&c)!==c){Mn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=vc(Dr.bind(null,t,Nn,Li),i);break}Dr(t,Nn,Li);break;case 4:if(ar(t,c),(c&4194240)===c)break;for(i=t.eventTimes,f=-1;0<c;){var w=31-ot(c);p=1<<w,w=i[w],w>f&&(f=w),c&=~p}if(c=f,c=ne()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*e_(c/1960))-c,10<c){t.timeoutHandle=vc(Dr.bind(null,t,Nn,Li),c);break}Dr(t,Nn,Li);break;case 5:Dr(t,Nn,Li);break;default:throw Error(n(329))}}}return Ln(t,ne()),t.callbackNode===o?yp.bind(null,t):null}function du(t,i){var o=Ro;return t.current.memoizedState.isDehydrated&&(Lr(t,i).flags|=256),t=ja(t,i),t!==2&&(i=Nn,Nn=o,i!==null&&fu(i)),t}function fu(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function t_(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],p=f.getSnapshot;f=f.value;try{if(!ei(p(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ar(t,i){for(i&=~au,i&=~Ba,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-ot(i),c=1<<o;t[o]=-1,i&=~c}}function Sp(t){if((Tt&6)!==0)throw Error(n(327));xs();var i=fn(t,0);if((i&1)===0)return Ln(t,ne()),null;var o=ja(t,i);if(t.tag!==0&&o===2){var c=Ti(t);c!==0&&(i=c,o=du(t,c))}if(o===1)throw o=Ao,Lr(t,0),ar(t,i),Ln(t,ne()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Dr(t,Nn,Li),Ln(t,ne()),null}function hu(t,i){var o=Tt;Tt|=1;try{return t(i)}finally{Tt=o,Tt===0&&(_s=ne()+500,_a&&er())}}function Nr(t){sr!==null&&sr.tag===0&&(Tt&6)===0&&xs();var i=Tt;Tt|=1;var o=qn.transition,c=Mt;try{if(qn.transition=null,Mt=1,t)return t()}finally{Mt=c,qn.transition=o,Tt=i,(Tt&6)===0&&er()}}function pu(){Bn=vs.current,Ft(vs)}function Lr(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Nv(o)),$t!==null)for(o=$t.return;o!==null;){var c=o;switch(Mc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ga();break;case 3:ps(),Ft(Cn),Ft(pn),Fc();break;case 5:Ic(c);break;case 4:ps();break;case 13:Ft(zt);break;case 19:Ft(zt);break;case 10:bc(c.type._context);break;case 22:case 23:pu()}o=o.return}if(sn=t,$t=t=lr(t.current,null),dn=Bn=i,Zt=0,Ao=null,au=Ba=Pr=0,Nn=Ro=null,Rr!==null){for(i=0;i<Rr.length;i++)if(o=Rr[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,p=o.pending;if(p!==null){var w=p.next;p.next=f,c.next=w}o.pending=c}Rr=null}return t}function Ep(t,i){do{var o=$t;try{if(Cc(),Ca.current=La,ba){for(var c=Ht.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}ba=!1}if(br=0,rn=Kt=Ht=null,yo=!1,So=0,ou.current=null,o===null||o.return===null){Zt=1,Ao=i,$t=null;break}e:{var p=t,w=o.return,B=o,H=i;if(i=dn,B.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var de=H,Ee=B,Me=Ee.tag;if((Ee.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=Ee.alternate;ye?(Ee.updateQueue=ye.updateQueue,Ee.memoizedState=ye.memoizedState,Ee.lanes=ye.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Fe=$h(w);if(Fe!==null){Fe.flags&=-257,qh(Fe,w,B,p,i),Fe.mode&1&&Xh(p,de,i),i=Fe,H=de;var Ve=i.updateQueue;if(Ve===null){var We=new Set;We.add(H),i.updateQueue=We}else Ve.add(H);break e}else{if((i&1)===0){Xh(p,de,i),mu();break e}H=Error(n(426))}}else if(kt&&B.mode&1){var Xt=$h(w);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),qh(Xt,w,B,p,i),Ac(ms(H,B));break e}}p=H=ms(H,B),Zt!==4&&(Zt=2),Ro===null?Ro=[p]:Ro.push(p),p=w;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var te=Wh(p,H,i);vh(p,te);break e;case 1:B=H;var $=p.type,oe=p.stateNode;if((p.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(rr===null||!rr.has(oe)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=jh(p,B,i);vh(p,Ae);break e}}p=p.return}while(p!==null)}wp(o)}catch($e){i=$e,$t===o&&o!==null&&($t=o=o.return);continue}break}while(!0)}function Mp(){var t=ka.current;return ka.current=La,t===null?La:t}function mu(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||(Pr&268435455)===0&&(Ba&268435455)===0||ar(sn,dn)}function ja(t,i){var o=Tt;Tt|=2;var c=Mp();(sn!==t||dn!==i)&&(Li=null,Lr(t,i));do try{n_();break}catch(f){Ep(t,f)}while(!0);if(Cc(),Tt=o,ka.current=c,$t!==null)throw Error(n(261));return sn=null,dn=0,Zt}function n_(){for(;$t!==null;)Tp($t)}function i_(){for(;$t!==null&&!Z();)Tp($t)}function Tp(t){var i=Cp(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?wp(t):$t=i,ou.current=null}function wp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=Yv(o,i,Bn),o!==null){$t=o;return}}else{if(o=Kv(o,i),o!==null){o.flags&=32767,$t=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=t}while(i!==null);Zt===0&&(Zt=5)}function Dr(t,i,o){var c=Mt,f=qn.transition;try{qn.transition=null,Mt=1,r_(t,i,o,c)}finally{qn.transition=f,Mt=c}return null}function r_(t,i,o,c){do xs();while(sr!==null);if((Tt&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=o.lanes|o.childLanes;if(cn(t,p),t===sn&&($t=sn=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ha||(Ha=!0,bp(Ue,function(){return xs(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=qn.transition,qn.transition=null;var w=Mt;Mt=1;var B=Tt;Tt|=4,ou.current=null,Qv(t,o),mp(o,t),Tv(mc),na=!!pc,mc=pc=null,t.current=o,Jv(o),ue(),Tt=B,Mt=w,qn.transition=p}else t.current=o;if(Ha&&(Ha=!1,sr=t,Va=f),p=t.pendingLanes,p===0&&(rr=null),xt(o.stateNode),Ln(t,ne()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(za)throw za=!1,t=cu,cu=null,t;return(Va&1)!==0&&t.tag!==0&&xs(),p=t.pendingLanes,(p&1)!==0?t===uu?Co++:(Co=0,uu=t):Co=0,er(),null}function xs(){if(sr!==null){var t=fi(Va),i=qn.transition,o=Mt;try{if(qn.transition=null,Mt=16>t?16:t,sr===null)var c=!1;else{if(t=sr,sr=null,Va=0,(Tt&6)!==0)throw Error(n(331));var f=Tt;for(Tt|=4,ke=t.current;ke!==null;){var p=ke,w=p.child;if((ke.flags&16)!==0){var B=p.deletions;if(B!==null){for(var H=0;H<B.length;H++){var de=B[H];for(ke=de;ke!==null;){var Ee=ke;switch(Ee.tag){case 0:case 11:case 15:wo(8,Ee,p)}var Me=Ee.child;if(Me!==null)Me.return=Ee,ke=Me;else for(;ke!==null;){Ee=ke;var ye=Ee.sibling,Fe=Ee.return;if(up(Ee),Ee===de){ke=null;break}if(ye!==null){ye.return=Fe,ke=ye;break}ke=Fe}}}var Ve=p.alternate;if(Ve!==null){var We=Ve.child;if(We!==null){Ve.child=null;do{var Xt=We.sibling;We.sibling=null,We=Xt}while(We!==null)}}ke=p}}if((p.subtreeFlags&2064)!==0&&w!==null)w.return=p,ke=w;else e:for(;ke!==null;){if(p=ke,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:wo(9,p,p.return)}var te=p.sibling;if(te!==null){te.return=p.return,ke=te;break e}ke=p.return}}var $=t.current;for(ke=$;ke!==null;){w=ke;var oe=w.child;if((w.subtreeFlags&2064)!==0&&oe!==null)oe.return=w,ke=oe;else e:for(w=$;ke!==null;){if(B=ke,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Oa(9,B)}}catch($e){Wt(B,B.return,$e)}if(B===w){ke=null;break e}var Ae=B.sibling;if(Ae!==null){Ae.return=B.return,ke=Ae;break e}ke=B.return}}if(Tt=f,er(),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(et,t)}catch{}c=!0}return c}finally{Mt=o,qn.transition=i}}return!1}function Ap(t,i,o){i=ms(o,i),i=Wh(t,i,1),t=nr(t,i,1),i=Mn(),t!==null&&(tn(t,1,i),Ln(t,i))}function Wt(t,i,o){if(t.tag===3)Ap(t,t,o);else for(;i!==null;){if(i.tag===3){Ap(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(rr===null||!rr.has(c))){t=ms(o,t),t=jh(i,t,1),i=nr(i,t,1),t=Mn(),i!==null&&(tn(i,1,t),Ln(i,t));break}}i=i.return}}function s_(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=Mn(),t.pingedLanes|=t.suspendedLanes&o,sn===t&&(dn&o)===o&&(Zt===4||Zt===3&&(dn&130023424)===dn&&500>ne()-lu?Lr(t,0):au|=o),Ln(t,i)}function Rp(t,i){i===0&&((t.mode&1)===0?i=1:(i=Gt,Gt<<=1,(Gt&130023424)===0&&(Gt=4194304)));var o=Mn();t=bi(t,i),t!==null&&(tn(t,i,o),Ln(t,o))}function o_(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Rp(t,o)}function a_(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Rp(t,o)}var Cp;Cp=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Cn.current)Pn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return Pn=!1,qv(t,i,o);Pn=(t.flags&131072)!==0}else Pn=!1,kt&&(i.flags&1048576)!==0&&ah(i,ya,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ua(t,i),t=i.pendingProps;var f=as(i,pn.current);hs(i,o),f=Bc(null,i,c,t,f,o);var p=zc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,bn(c)?(p=!0,va(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Lc(i),f.updater=Da,i.stateNode=f,f._reactInternals=i,Xc(i,c,t,o),i=Kc(null,i,c,!0,p,o)):(i.tag=0,kt&&p&&Ec(i),En(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ua(t,i),t=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=c_(c),t=ni(c,t),f){case 0:i=Yc(null,i,c,t,o);break e;case 1:i=ep(null,i,c,t,o);break e;case 11:i=Yh(null,i,c,t,o);break e;case 14:i=Kh(null,i,c,ni(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ni(c,f),Yc(t,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ni(c,f),ep(t,i,c,f,o);case 3:e:{if(tp(i),t===null)throw Error(n(387));c=i.pendingProps,p=i.memoizedState,f=p.element,gh(t,i),Aa(i,c,null,o);var w=i.memoizedState;if(c=w.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=ms(Error(n(423)),i),i=np(t,i,c,o,f);break e}else if(c!==f){f=ms(Error(n(424)),i),i=np(t,i,c,o,f);break e}else for(kn=Zi(i.stateNode.containerInfo.firstChild),On=i,kt=!0,ti=null,o=ph(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(us(),c===f){i=Ni(t,i,o);break e}En(t,i,c,o)}i=i.child}return i;case 5:return xh(i),t===null&&wc(i),c=i.type,f=i.pendingProps,p=t!==null?t.memoizedProps:null,w=f.children,gc(c,f)?w=null:p!==null&&gc(c,p)&&(i.flags|=32),Jh(t,i),En(t,i,w,o),i.child;case 6:return t===null&&wc(i),null;case 13:return ip(t,i,o);case 4:return Dc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=ds(i,null,c,o):En(t,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ni(c,f),Yh(t,i,c,f,o);case 7:return En(t,i,i.pendingProps,o),i.child;case 8:return En(t,i,i.pendingProps.children,o),i.child;case 12:return En(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,w=f.value,Dt(Ma,c._currentValue),c._currentValue=w,p!==null)if(ei(p.value,w)){if(p.children===f.children&&!Cn.current){i=Ni(t,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var B=p.dependencies;if(B!==null){w=p.child;for(var H=B.firstContext;H!==null;){if(H.context===c){if(p.tag===1){H=Pi(-1,o&-o),H.tag=2;var de=p.updateQueue;if(de!==null){de=de.shared;var Ee=de.pending;Ee===null?H.next=H:(H.next=Ee.next,Ee.next=H),de.pending=H}}p.lanes|=o,H=p.alternate,H!==null&&(H.lanes|=o),Pc(p.return,o,i),B.lanes|=o;break}H=H.next}}else if(p.tag===10)w=p.type===i.type?null:p.child;else if(p.tag===18){if(w=p.return,w===null)throw Error(n(341));w.lanes|=o,B=w.alternate,B!==null&&(B.lanes|=o),Pc(w,o,i),w=p.sibling}else w=p.child;if(w!==null)w.return=p;else for(w=p;w!==null;){if(w===i){w=null;break}if(p=w.sibling,p!==null){p.return=w.return,w=p;break}w=w.return}p=w}En(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,hs(i,o),f=Xn(f),c=c(f),i.flags|=1,En(t,i,c,o),i.child;case 14:return c=i.type,f=ni(c,i.pendingProps),f=ni(c.type,f),Kh(t,i,c,f,o);case 15:return Zh(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ni(c,f),Ua(t,i),i.tag=1,bn(c)?(t=!0,va(i)):t=!1,hs(i,o),Vh(i,c,f),Xc(i,c,f,o),Kc(null,i,c,!0,t,o);case 19:return sp(t,i,o);case 22:return Qh(t,i,o)}throw Error(n(156,i.tag))};function bp(t,i){return Jo(t,i)}function l_(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,i,o,c){return new l_(t,i,o,c)}function gu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function c_(t){if(typeof t=="function")return gu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ee)return 11;if(t===me)return 14}return 2}function lr(t,i){var o=t.alternate;return o===null?(o=Yn(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Xa(t,i,o,c,f,p){var w=2;if(c=t,typeof t=="function")gu(t)&&(w=1);else if(typeof t=="string")w=5;else e:switch(t){case U:return Ir(o.children,f,p,i);case z:w=8,f|=8;break;case N:return t=Yn(12,o,i,f|2),t.elementType=N,t.lanes=p,t;case X:return t=Yn(13,o,i,f),t.elementType=X,t.lanes=p,t;case re:return t=Yn(19,o,i,f),t.elementType=re,t.lanes=p,t;case ge:return $a(o,f,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:w=10;break e;case k:w=9;break e;case ee:w=11;break e;case me:w=14;break e;case ae:w=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Yn(w,o,i,f),i.elementType=t,i.type=c,i.lanes=p,i}function Ir(t,i,o,c){return t=Yn(7,t,c,i),t.lanes=o,t}function $a(t,i,o,c){return t=Yn(22,t,c,i),t.elementType=ge,t.lanes=o,t.stateNode={isHidden:!1},t}function vu(t,i,o){return t=Yn(6,t,null,i),t.lanes=o,t}function _u(t,i,o){return i=Yn(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function u_(t,i,o,c,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=hn(0),this.expirationTimes=hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function xu(t,i,o,c,f,p,w,B,H){return t=new u_(t,i,o,B,H),i===1?(i=1,p===!0&&(i|=8)):i=0,p=Yn(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lc(p),t}function d_(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function Pp(t){if(!t)return Ji;t=t._reactInternals;e:{if(di(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(bn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(bn(o))return rh(t,o,i)}return i}function Np(t,i,o,c,f,p,w,B,H){return t=xu(o,c,!0,t,f,p,w,B,H),t.context=Pp(null),o=t.current,c=Mn(),f=or(o),p=Pi(c,f),p.callback=i??null,nr(o,p,f),t.current.lanes=f,tn(t,f,c),Ln(t,c),t}function qa(t,i,o,c){var f=i.current,p=Mn(),w=or(f);return o=Pp(o),i.context===null?i.context=o:i.pendingContext=o,i=Pi(p,w),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=nr(f,i,w),t!==null&&(si(t,f,w,p),wa(t,f,w)),w}function Ya(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Lp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function yu(t,i){Lp(t,i),(t=t.alternate)&&Lp(t,i)}function f_(){return null}var Dp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Su(t){this._internalRoot=t}Ka.prototype.render=Su.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));qa(t,i,null,null)},Ka.prototype.unmount=Su.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Nr(function(){qa(null,t,null,null)}),i[wi]=null}};function Ka(t){this._internalRoot=t}Ka.prototype.unstable_scheduleHydration=function(t){if(t){var i=gf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<qi.length&&i!==0&&i<qi[o].priority;o++);qi.splice(o,0,t),o===0&&xf(t)}};function Eu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Za(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ip(){}function h_(t,i,o,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var de=Ya(w);p.call(de)}}var w=Np(i,c,t,0,null,!1,!1,"",Ip);return t._reactRootContainer=w,t[wi]=w.current,fo(t.nodeType===8?t.parentNode:t),Nr(),w}for(;f=t.lastChild;)t.removeChild(f);if(typeof c=="function"){var B=c;c=function(){var de=Ya(H);B.call(de)}}var H=xu(t,0,!1,null,null,!1,!1,"",Ip);return t._reactRootContainer=H,t[wi]=H.current,fo(t.nodeType===8?t.parentNode:t),Nr(function(){qa(i,H,o,c)}),H}function Qa(t,i,o,c,f){var p=o._reactRootContainer;if(p){var w=p;if(typeof f=="function"){var B=f;f=function(){var H=Ya(w);B.call(H)}}qa(i,w,t,f)}else w=h_(o,i,t,f,c);return Ya(w)}pf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=vt(i.pendingLanes);o!==0&&(nn(i,o|1),Ln(i,ne()),(Tt&6)===0&&(_s=ne()+500,er()))}break;case 13:Nr(function(){var c=bi(t,1);if(c!==null){var f=Mn();si(c,t,1,f)}}),yu(t,1)}},$l=function(t){if(t.tag===13){var i=bi(t,134217728);if(i!==null){var o=Mn();si(i,t,134217728,o)}yu(t,134217728)}},mf=function(t){if(t.tag===13){var i=or(t),o=bi(t,i);if(o!==null){var c=Mn();si(o,t,i,c)}yu(t,i)}},gf=function(){return Mt},vf=function(t,i){var o=Mt;try{return Mt=t,i()}finally{Mt=o}},Pe=function(t,i,o){switch(i){case"input":if(dt(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var f=ma(c);if(!f)throw Error(n(90));at(c),dt(c,f)}}}break;case"textarea":xe(t,o);break;case"select":i=o.value,i!=null&&I(t,!!o.multiple,i,!1)}},It=hu,Yt=Nr;var p_={usingClientEntryPoint:!1,Events:[mo,ss,ma,De,st,hu]},bo={findFiberByHostInstance:Mr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},m_={bundleType:bo.bundleType,version:bo.version,rendererPackageName:bo.rendererPackageName,rendererConfig:bo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Zo(t),t===null?null:t.stateNode},findFiberByHostInstance:bo.findFiberByHostInstance||f_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ja=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ja.isDisabled&&Ja.supportsFiber)try{et=Ja.inject(m_),Ge=Ja}catch{}}return Dn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=p_,Dn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Eu(i))throw Error(n(200));return d_(t,i,null,o)},Dn.createRoot=function(t,i){if(!Eu(t))throw Error(n(299));var o=!1,c="",f=Dp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=xu(t,1,!1,null,null,o,!1,c,f),t[wi]=i.current,fo(t.nodeType===8?t.parentNode:t),new Su(i)},Dn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Zo(i),t=t===null?null:t.stateNode,t},Dn.flushSync=function(t){return Nr(t)},Dn.hydrate=function(t,i,o){if(!Za(i))throw Error(n(200));return Qa(null,t,i,!0,o)},Dn.hydrateRoot=function(t,i,o){if(!Eu(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,f=!1,p="",w=Dp;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(w=o.onRecoverableError)),i=Np(i,null,t,1,o??null,f,!1,p,w),t[wi]=i.current,fo(t),c)for(t=0;t<c.length;t++)o=c[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Ka(i)},Dn.render=function(t,i,o){if(!Za(i))throw Error(n(200));return Qa(null,t,i,!1,o)},Dn.unmountComponentAtNode=function(t){if(!Za(t))throw Error(n(40));return t._reactRootContainer?(Nr(function(){Qa(null,null,t,!1,function(){t._reactRootContainer=null,t[wi]=null})}),!0):!1},Dn.unstable_batchedUpdates=hu,Dn.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!Za(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Qa(t,i,o,!1,c)},Dn.version="18.3.1-next-f1338f8080-20240426",Dn}var Vp;function M_(){if(Vp)return wu.exports;Vp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),wu.exports=E_(),wu.exports}var Gp;function T_(){if(Gp)return el;Gp=1;var s=M_();return el.createRoot=s.createRoot,el.hydrateRoot=s.hydrateRoot,el}var w_=T_();const A_=rg(w_);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qd="172",R_=0,Wp=1,C_=2,sg=1,b_=2,ki=3,xr=0,Un=1,_i=2,vr=0,ks=1,jp=2,Xp=3,$p=4,P_=5,Gr=100,N_=101,L_=102,D_=103,I_=104,U_=200,F_=201,O_=202,k_=203,ld=204,cd=205,B_=206,z_=207,H_=208,V_=209,G_=210,W_=211,j_=212,X_=213,$_=214,ud=0,dd=1,fd=2,Hs=3,hd=4,pd=5,md=6,gd=7,og=0,q_=1,Y_=2,_r=0,K_=1,Z_=2,Q_=3,J_=4,e0=5,t0=6,n0=7,ag=300,Vs=301,Gs=302,vd=303,_d=304,Vl=306,xd=1e3,jr=1001,yd=1002,Gn=1003,i0=1004,tl=1005,xi=1006,Cu=1007,Xr=1008,Hi=1009,lg=1010,cg=1011,Ho=1012,Jd=1013,$r=1014,yi=1015,Go=1016,ef=1017,tf=1018,Ws=1020,ug=35902,dg=1021,fg=1022,ci=1023,hg=1024,pg=1025,Bs=1026,js=1027,nf=1028,rf=1029,mg=1030,sf=1031,of=1033,Cl=33776,bl=33777,Pl=33778,Nl=33779,Sd=35840,Ed=35841,Md=35842,Td=35843,wd=36196,Ad=37492,Rd=37496,Cd=37808,bd=37809,Pd=37810,Nd=37811,Ld=37812,Dd=37813,Id=37814,Ud=37815,Fd=37816,Od=37817,kd=37818,Bd=37819,zd=37820,Hd=37821,Ll=36492,Vd=36494,Gd=36495,gg=36283,Wd=36284,jd=36285,Xd=36286,r0=3200,s0=3201,vg=0,o0=1,gr="",Zn="srgb",Xs="srgb-linear",Ul="linear",Pt="srgb",ys=7680,qp=519,a0=512,l0=513,c0=514,_g=515,u0=516,d0=517,f0=518,h0=519,Yp=35044,Kp="300 es",Bi=2e3,Fl=2001;class qs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(n);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dl=Math.PI/180,$d=180/Math.PI;function Wo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function gt(s,e,n){return Math.max(e,Math.min(n,s))}function p0(s,e){return(s%e+e)%e}function bu(s,e,n){return(1-n)*s+n*e}function No(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class _t{constructor(e=0,n=0){_t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,n,r,a,l,u,d,h,g){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,u,d,h,g)}set(e,n,r,a,l,u,d,h,g){const _=this.elements;return _[0]=e,_[1]=a,_[2]=d,_[3]=n,_[4]=l,_[5]=h,_[6]=r,_[7]=u,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,u=r[0],d=r[3],h=r[6],g=r[1],_=r[4],y=r[7],x=r[2],E=r[5],M=r[8],T=a[0],v=a[3],m=a[6],L=a[1],P=a[4],C=a[7],O=a[2],D=a[5],U=a[8];return l[0]=u*T+d*L+h*O,l[3]=u*v+d*P+h*D,l[6]=u*m+d*C+h*U,l[1]=g*T+_*L+y*O,l[4]=g*v+_*P+y*D,l[7]=g*m+_*C+y*U,l[2]=x*T+E*L+M*O,l[5]=x*v+E*P+M*D,l[8]=x*m+E*C+M*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],_=e[8];return n*u*_-n*d*g-r*l*_+r*d*h+a*l*g-a*u*h}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],_=e[8],y=_*u-d*g,x=d*h-_*l,E=g*l-u*h,M=n*y+r*x+a*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(a*g-_*r)*T,e[2]=(d*r-a*u)*T,e[3]=x*T,e[4]=(_*n-a*h)*T,e[5]=(a*l-d*n)*T,e[6]=E*T,e[7]=(r*h-g*n)*T,e[8]=(u*n-r*l)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,l,u,d){const h=Math.cos(l),g=Math.sin(l);return this.set(r*h,r*g,-r*(h*u+g*d)+u+e,-a*g,a*h,-a*(-g*u+h*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(Pu.makeScale(e,n)),this}rotate(e){return this.premultiply(Pu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pu=new lt;function xg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ol(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function m0(){const s=Ol("canvas");return s.style.display="block",s}const Zp={};function Us(s){s in Zp||(Zp[s]=!0,console.warn(s))}function g0(s,e,n){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,n);break;default:r()}}setTimeout(l,n)})}function v0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){const s={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Pt&&(a.r=zi(a.r),a.g=zi(a.g),a.b=zi(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Pt&&(a.r=zs(a.r),a.g=zs(a.g),a.b=zs(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===gr?Ul:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Xs]:{primaries:e,whitePoint:r,transfer:Ul,toXYZ:Qp,fromXYZ:Jp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:Qp,fromXYZ:Jp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),s}const Rt=x0();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ss;class y0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Ol("canvas")),Ss.width=e.width,Ss.height=e.height;const r=Ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ss}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ol("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=zi(l[u]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(zi(n[r]/255)*255):n[r]=zi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let S0=0;class yg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Nu(a[u].image)):l.push(Nu(a[u]))}else l=Nu(a);r.url=l}return n||(e.images[this.uuid]=r),r}}function Nu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?y0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let E0=0;class wn extends qs{constructor(e=wn.DEFAULT_IMAGE,n=wn.DEFAULT_MAPPING,r=jr,a=jr,l=xi,u=Xr,d=ci,h=Hi,g=wn.DEFAULT_ANISOTROPY,_=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Wo(),this.name="",this.source=new yg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=h,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xd:e.x=e.x-Math.floor(e.x);break;case jr:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xd:e.y=e.y-Math.floor(e.y);break;case jr:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=ag;wn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,n=0,r=0,a=1){jt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*n+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*n+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*n+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,l;const h=e.elements,g=h[0],_=h[4],y=h[8],x=h[1],E=h[5],M=h[9],T=h[2],v=h[6],m=h[10];if(Math.abs(_-x)<.01&&Math.abs(y-T)<.01&&Math.abs(M-v)<.01){if(Math.abs(_+x)<.1&&Math.abs(y+T)<.1&&Math.abs(M+v)<.1&&Math.abs(g+E+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(g+1)/2,C=(E+1)/2,O=(m+1)/2,D=(_+x)/4,U=(y+T)/4,z=(M+v)/4;return P>C&&P>O?P<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(P),a=D/r,l=U/r):C>O?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=D/a,l=z/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=U/l,a=z/l),this.set(r,a,l,n),this}let L=Math.sqrt((v-M)*(v-M)+(y-T)*(y-T)+(x-_)*(x-_));return Math.abs(L)<.001&&(L=1),this.x=(v-M)/L,this.y=(y-T)/L,this.z=(x-_)/L,this.w=Math.acos((g+E+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this.w=gt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this.w=gt(this.w,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M0 extends qs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new jt(0,0,e,n),this.scissorTest=!1,this.viewport=new jt(0,0,e,n);const a={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new wn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const n=Object.assign({},e.texture.image);return this.texture.source=new yg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qr extends M0{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Sg extends wn{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class T0 extends wn{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jo{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,l,u,d){let h=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];const x=l[u+0],E=l[u+1],M=l[u+2],T=l[u+3];if(d===0){e[n+0]=h,e[n+1]=g,e[n+2]=_,e[n+3]=y;return}if(d===1){e[n+0]=x,e[n+1]=E,e[n+2]=M,e[n+3]=T;return}if(y!==T||h!==x||g!==E||_!==M){let v=1-d;const m=h*x+g*E+_*M+y*T,L=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){const O=Math.sqrt(P),D=Math.atan2(O,m*L);v=Math.sin(v*D)/O,d=Math.sin(d*D)/O}const C=d*L;if(h=h*v+x*C,g=g*v+E*C,_=_*v+M*C,y=y*v+T*C,v===1-d){const O=1/Math.sqrt(h*h+g*g+_*_+y*y);h*=O,g*=O,_*=O,y*=O}}e[n]=h,e[n+1]=g,e[n+2]=_,e[n+3]=y}static multiplyQuaternionsFlat(e,n,r,a,l,u){const d=r[a],h=r[a+1],g=r[a+2],_=r[a+3],y=l[u],x=l[u+1],E=l[u+2],M=l[u+3];return e[n]=d*M+_*y+h*E-g*x,e[n+1]=h*M+_*x+g*y-d*E,e[n+2]=g*M+_*E+d*x-h*y,e[n+3]=_*M-d*y-h*x-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,g=d(r/2),_=d(a/2),y=d(l/2),x=h(r/2),E=h(a/2),M=h(l/2);switch(u){case"XYZ":this._x=x*_*y+g*E*M,this._y=g*E*y-x*_*M,this._z=g*_*M+x*E*y,this._w=g*_*y-x*E*M;break;case"YXZ":this._x=x*_*y+g*E*M,this._y=g*E*y-x*_*M,this._z=g*_*M-x*E*y,this._w=g*_*y+x*E*M;break;case"ZXY":this._x=x*_*y-g*E*M,this._y=g*E*y+x*_*M,this._z=g*_*M+x*E*y,this._w=g*_*y-x*E*M;break;case"ZYX":this._x=x*_*y-g*E*M,this._y=g*E*y+x*_*M,this._z=g*_*M-x*E*y,this._w=g*_*y+x*E*M;break;case"YZX":this._x=x*_*y+g*E*M,this._y=g*E*y+x*_*M,this._z=g*_*M-x*E*y,this._w=g*_*y-x*E*M;break;case"XZY":this._x=x*_*y-g*E*M,this._y=g*E*y-x*_*M,this._z=g*_*M+x*E*y,this._w=g*_*y+x*E*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],l=n[8],u=n[1],d=n[5],h=n[9],g=n[2],_=n[6],y=n[10],x=r+d+y;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-h)*E,this._y=(l-g)*E,this._z=(u-a)*E}else if(r>d&&r>y){const E=2*Math.sqrt(1+r-d-y);this._w=(_-h)/E,this._x=.25*E,this._y=(a+u)/E,this._z=(l+g)/E}else if(d>y){const E=2*Math.sqrt(1+d-r-y);this._w=(l-g)/E,this._x=(a+u)/E,this._y=.25*E,this._z=(h+_)/E}else{const E=2*Math.sqrt(1+y-r-d);this._w=(u-a)/E,this._x=(l+g)/E,this._y=(h+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,l=e._z,u=e._w,d=n._x,h=n._y,g=n._z,_=n._w;return this._x=r*_+u*d+a*g-l*h,this._y=a*_+u*h+l*d-r*g,this._z=l*_+u*g+r*h-a*d,this._w=u*_-r*d-a*h-l*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const E=1-n;return this._w=E*u+n*this._w,this._x=E*r+n*this._x,this._y=E*a+n*this._y,this._z=E*l+n*this._z,this.normalize(),this}const g=Math.sqrt(h),_=Math.atan2(g,d),y=Math.sin((1-n)*_)/g,x=Math.sin(n*_)/g;return this._w=u*y+this._w*x,this._x=r*y+this._x*x,this._y=a*y+this._y*x,this._z=l*y+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(n),l*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(em.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6]*a,this.y=l[1]*n+l[4]*r+l[7]*a,this.z=l[2]*n+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*n+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*n+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*n+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*n+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,h=e.w,g=2*(u*a-d*r),_=2*(d*n-l*a),y=2*(l*r-u*n);return this.x=n+h*g+u*y-d*_,this.y=r+h*_+d*g-l*y,this.z=a+h*y+l*_-u*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[4]*r+l[8]*a,this.y=l[1]*n+l[5]*r+l[9]*a,this.z=l[2]*n+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,l=e.z,u=n.x,d=n.y,h=n.z;return this.x=a*h-l*d,this.y=l*u-r*h,this.z=r*d-a*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Lu.copy(this).projectOnVector(e),this.sub(Lu)}reflect(e){return this.sub(Lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lu=new J,em=new jo;class Yr{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(n===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,oi):oi.fromBufferAttribute(l,u),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),nl.copy(r.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),il.subVectors(this.max,Lo),Es.subVectors(e.a,Lo),Ms.subVectors(e.b,Lo),Ts.subVectors(e.c,Lo),ur.subVectors(Ms,Es),dr.subVectors(Ts,Ms),Ur.subVectors(Es,Ts);let n=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-Ur.z,Ur.y,ur.z,0,-ur.x,dr.z,0,-dr.x,Ur.z,0,-Ur.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-Ur.y,Ur.x,0];return!Du(n,Es,Ms,Ts,il)||(n=[1,0,0,0,1,0,0,0,1],!Du(n,Es,Ms,Ts,il))?!1:(rl.crossVectors(ur,dr),n=[rl.x,rl.y,rl.z],Du(n,Es,Ms,Ts,il))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Di=[new J,new J,new J,new J,new J,new J,new J,new J],oi=new J,nl=new Yr,Es=new J,Ms=new J,Ts=new J,ur=new J,dr=new J,Ur=new J,Lo=new J,il=new J,rl=new J,Fr=new J;function Du(s,e,n,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Fr.fromArray(s,l);const d=a.x*Math.abs(Fr.x)+a.y*Math.abs(Fr.y)+a.z*Math.abs(Fr.z),h=e.dot(Fr),g=n.dot(Fr),_=r.dot(Fr);if(Math.max(-Math.max(h,g,_),Math.min(h,g,_))>d)return!1}return!0}const w0=new Yr,Do=new J,Iu=new J;class Ys{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):w0.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);const n=Do.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(Do,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Iu)),this.expandByPoint(Do.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new J,Uu=new J,sl=new J,fr=new J,Fu=new J,ol=new J,Ou=new J;class af{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ii.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,n),Ii.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Uu.copy(e).add(n).multiplyScalar(.5),sl.copy(n).sub(e).normalize(),fr.copy(this.origin).sub(Uu);const l=e.distanceTo(n)*.5,u=-this.direction.dot(sl),d=fr.dot(this.direction),h=-fr.dot(sl),g=fr.lengthSq(),_=Math.abs(1-u*u);let y,x,E,M;if(_>0)if(y=u*h-d,x=u*d-h,M=l*_,y>=0)if(x>=-M)if(x<=M){const T=1/_;y*=T,x*=T,E=y*(y+u*x+2*d)+x*(u*y+x+2*h)+g}else x=l,y=Math.max(0,-(u*x+d)),E=-y*y+x*(x+2*h)+g;else x=-l,y=Math.max(0,-(u*x+d)),E=-y*y+x*(x+2*h)+g;else x<=-M?(y=Math.max(0,-(-u*l+d)),x=y>0?-l:Math.min(Math.max(-l,-h),l),E=-y*y+x*(x+2*h)+g):x<=M?(y=0,x=Math.min(Math.max(-l,-h),l),E=x*(x+2*h)+g):(y=Math.max(0,-(u*l+d)),x=y>0?l:Math.min(Math.max(-l,-h),l),E=-y*y+x*(x+2*h)+g);else x=u>0?-l:l,y=Math.max(0,-(u*x+d)),E=-y*y+x*(x+2*h)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,y),a&&a.copy(Uu).addScaledVector(sl,x),E}intersectSphere(e,n){Ii.subVectors(e.center,this.origin);const r=Ii.dot(this.direction),a=Ii.dot(Ii)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,n):this.at(d,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,l,u,d,h;const g=1/this.direction.x,_=1/this.direction.y,y=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,a=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,a=(e.min.x-x.x)*g),_>=0?(l=(e.min.y-x.y)*_,u=(e.max.y-x.y)*_):(l=(e.max.y-x.y)*_,u=(e.min.y-x.y)*_),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),y>=0?(d=(e.min.z-x.z)*y,h=(e.max.z-x.z)*y):(d=(e.max.z-x.z)*y,h=(e.min.z-x.z)*y),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,n,r,a,l){Fu.subVectors(n,e),ol.subVectors(r,e),Ou.crossVectors(Fu,ol);let u=this.direction.dot(Ou),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;fr.subVectors(this.origin,e);const h=d*this.direction.dot(ol.crossVectors(fr,ol));if(h<0)return null;const g=d*this.direction.dot(Fu.cross(fr));if(g<0||h+g>u)return null;const _=-d*fr.dot(Ou);return _<0?null:this.at(_/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,n,r,a,l,u,d,h,g,_,y,x,E,M,T,v){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,u,d,h,g,_,y,x,E,M,T,v)}set(e,n,r,a,l,u,d,h,g,_,y,x,E,M,T,v){const m=this.elements;return m[0]=e,m[4]=n,m[8]=r,m[12]=a,m[1]=l,m[5]=u,m[9]=d,m[13]=h,m[2]=g,m[6]=_,m[10]=y,m[14]=x,m[3]=E,m[7]=M,m[11]=T,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,a=1/ws.setFromMatrixColumn(e,0).length(),l=1/ws.setFromMatrixColumn(e,1).length(),u=1/ws.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*l,n[5]=r[5]*l,n[6]=r[6]*l,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(a),g=Math.sin(a),_=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const x=u*_,E=u*y,M=d*_,T=d*y;n[0]=h*_,n[4]=-h*y,n[8]=g,n[1]=E+M*g,n[5]=x-T*g,n[9]=-d*h,n[2]=T-x*g,n[6]=M+E*g,n[10]=u*h}else if(e.order==="YXZ"){const x=h*_,E=h*y,M=g*_,T=g*y;n[0]=x+T*d,n[4]=M*d-E,n[8]=u*g,n[1]=u*y,n[5]=u*_,n[9]=-d,n[2]=E*d-M,n[6]=T+x*d,n[10]=u*h}else if(e.order==="ZXY"){const x=h*_,E=h*y,M=g*_,T=g*y;n[0]=x-T*d,n[4]=-u*y,n[8]=M+E*d,n[1]=E+M*d,n[5]=u*_,n[9]=T-x*d,n[2]=-u*g,n[6]=d,n[10]=u*h}else if(e.order==="ZYX"){const x=u*_,E=u*y,M=d*_,T=d*y;n[0]=h*_,n[4]=M*g-E,n[8]=x*g+T,n[1]=h*y,n[5]=T*g+x,n[9]=E*g-M,n[2]=-g,n[6]=d*h,n[10]=u*h}else if(e.order==="YZX"){const x=u*h,E=u*g,M=d*h,T=d*g;n[0]=h*_,n[4]=T-x*y,n[8]=M*y+E,n[1]=y,n[5]=u*_,n[9]=-d*_,n[2]=-g*_,n[6]=E*y+M,n[10]=x-T*y}else if(e.order==="XZY"){const x=u*h,E=u*g,M=d*h,T=d*g;n[0]=h*_,n[4]=-y,n[8]=g*_,n[1]=x*y+T,n[5]=u*_,n[9]=E*y-M,n[2]=M*y-E,n[6]=d*_,n[10]=T*y+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,n,r){const a=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),hr.crossVectors(r,zn),hr.lengthSq()===0&&(Math.abs(r.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),hr.crossVectors(r,zn)),hr.normalize(),al.crossVectors(zn,hr),a[0]=hr.x,a[4]=al.x,a[8]=zn.x,a[1]=hr.y,a[5]=al.y,a[9]=zn.y,a[2]=hr.z,a[6]=al.z,a[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,u=r[0],d=r[4],h=r[8],g=r[12],_=r[1],y=r[5],x=r[9],E=r[13],M=r[2],T=r[6],v=r[10],m=r[14],L=r[3],P=r[7],C=r[11],O=r[15],D=a[0],U=a[4],z=a[8],N=a[12],A=a[1],k=a[5],ee=a[9],X=a[13],re=a[2],me=a[6],ae=a[10],ge=a[14],V=a[3],K=a[7],se=a[11],F=a[15];return l[0]=u*D+d*A+h*re+g*V,l[4]=u*U+d*k+h*me+g*K,l[8]=u*z+d*ee+h*ae+g*se,l[12]=u*N+d*X+h*ge+g*F,l[1]=_*D+y*A+x*re+E*V,l[5]=_*U+y*k+x*me+E*K,l[9]=_*z+y*ee+x*ae+E*se,l[13]=_*N+y*X+x*ge+E*F,l[2]=M*D+T*A+v*re+m*V,l[6]=M*U+T*k+v*me+m*K,l[10]=M*z+T*ee+v*ae+m*se,l[14]=M*N+T*X+v*ge+m*F,l[3]=L*D+P*A+C*re+O*V,l[7]=L*U+P*k+C*me+O*K,l[11]=L*z+P*ee+C*ae+O*se,l[15]=L*N+P*X+C*ge+O*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],h=e[9],g=e[13],_=e[2],y=e[6],x=e[10],E=e[14],M=e[3],T=e[7],v=e[11],m=e[15];return M*(+l*h*y-a*g*y-l*d*x+r*g*x+a*d*E-r*h*E)+T*(+n*h*E-n*g*x+l*u*x-a*u*E+a*g*_-l*h*_)+v*(+n*g*y-n*d*E-l*u*y+r*u*E+l*d*_-r*g*_)+m*(-a*d*_-n*h*y+n*d*x+a*u*y-r*u*x+r*h*_)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],_=e[8],y=e[9],x=e[10],E=e[11],M=e[12],T=e[13],v=e[14],m=e[15],L=y*v*g-T*x*g+T*h*E-d*v*E-y*h*m+d*x*m,P=M*x*g-_*v*g-M*h*E+u*v*E+_*h*m-u*x*m,C=_*T*g-M*y*g+M*d*E-u*T*E-_*d*m+u*y*m,O=M*y*h-_*T*h-M*d*x+u*T*x+_*d*v-u*y*v,D=n*L+r*P+a*C+l*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/D;return e[0]=L*U,e[1]=(T*x*l-y*v*l-T*a*E+r*v*E+y*a*m-r*x*m)*U,e[2]=(d*v*l-T*h*l+T*a*g-r*v*g-d*a*m+r*h*m)*U,e[3]=(y*h*l-d*x*l-y*a*g+r*x*g+d*a*E-r*h*E)*U,e[4]=P*U,e[5]=(_*v*l-M*x*l+M*a*E-n*v*E-_*a*m+n*x*m)*U,e[6]=(M*h*l-u*v*l-M*a*g+n*v*g+u*a*m-n*h*m)*U,e[7]=(u*x*l-_*h*l+_*a*g-n*x*g-u*a*E+n*h*E)*U,e[8]=C*U,e[9]=(M*y*l-_*T*l-M*r*E+n*T*E+_*r*m-n*y*m)*U,e[10]=(u*T*l-M*d*l+M*r*g-n*T*g-u*r*m+n*d*m)*U,e[11]=(_*d*l-u*y*l-_*r*g+n*y*g+u*r*E-n*d*E)*U,e[12]=O*U,e[13]=(_*T*a-M*y*a+M*r*x-n*T*x-_*r*v+n*y*v)*U,e[14]=(M*d*a-u*T*a-M*r*h+n*T*h+u*r*v-n*d*v)*U,e[15]=(u*y*a-_*d*a+_*r*h-n*y*h-u*r*x+n*d*x)*U,this}scale(e){const n=this.elements,r=e.x,a=e.y,l=e.z;return n[0]*=r,n[4]*=a,n[8]*=l,n[1]*=r,n[5]*=a,n[9]*=l,n[2]*=r,n[6]*=a,n[10]*=l,n[3]*=r,n[7]*=a,n[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),l=1-r,u=e.x,d=e.y,h=e.z,g=l*u,_=l*d;return this.set(g*u+r,g*d-a*h,g*h+a*d,0,g*d+a*h,_*d+r,_*h-a*u,0,g*h-a*d,_*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,l=n._x,u=n._y,d=n._z,h=n._w,g=l+l,_=u+u,y=d+d,x=l*g,E=l*_,M=l*y,T=u*_,v=u*y,m=d*y,L=h*g,P=h*_,C=h*y,O=r.x,D=r.y,U=r.z;return a[0]=(1-(T+m))*O,a[1]=(E+C)*O,a[2]=(M-P)*O,a[3]=0,a[4]=(E-C)*D,a[5]=(1-(x+m))*D,a[6]=(v+L)*D,a[7]=0,a[8]=(M+P)*U,a[9]=(v-L)*U,a[10]=(1-(x+T))*U,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;let l=ws.set(a[0],a[1],a[2]).length();const u=ws.set(a[4],a[5],a[6]).length(),d=ws.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],ai.copy(this);const g=1/l,_=1/u,y=1/d;return ai.elements[0]*=g,ai.elements[1]*=g,ai.elements[2]*=g,ai.elements[4]*=_,ai.elements[5]*=_,ai.elements[6]*=_,ai.elements[8]*=y,ai.elements[9]*=y,ai.elements[10]*=y,n.setFromRotationMatrix(ai),r.x=l,r.y=u,r.z=d,this}makePerspective(e,n,r,a,l,u,d=Bi){const h=this.elements,g=2*l/(n-e),_=2*l/(r-a),y=(n+e)/(n-e),x=(r+a)/(r-a);let E,M;if(d===Bi)E=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(d===Fl)E=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=_,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,r,a,l,u,d=Bi){const h=this.elements,g=1/(n-e),_=1/(r-a),y=1/(u-l),x=(n+e)*g,E=(r+a)*_;let M,T;if(d===Bi)M=(u+l)*y,T=-2*y;else if(d===Fl)M=l*y,T=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*g,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*_,h[9]=0,h[13]=-E,h[2]=0,h[6]=0,h[10]=T,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const ws=new J,ai=new Nt,A0=new J(0,0,0),R0=new J(1,1,1),hr=new J,al=new J,zn=new J,tm=new Nt,nm=new jo;class Si{constructor(e=0,n=0,r=0,a=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],h=a[1],g=a[5],_=a[9],y=a[2],x=a[6],E=a[10];switch(n){case"XYZ":this._y=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(h,g)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(gt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,E),this._z=Math.atan2(-u,g)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-gt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,g));break;case"YZX":this._z=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-_,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class lf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let C0=0;const im=new J,As=new jo,Ui=new Nt,ll=new J,Io=new J,b0=new J,P0=new jo,rm=new J(1,0,0),sm=new J(0,1,0),om=new J(0,0,1),am={type:"added"},N0={type:"removed"},Rs={type:"childadded",child:null},ku={type:"childremoved",child:null};class Qt extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new J,n=new Si,r=new jo,a=new J(1,1,1);function l(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Nt},normalMatrix:{value:new lt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,n){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?ll.copy(e):ll.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Io,ll,this.up):Ui.lookAt(ll,Io,this.up),this.quaternion.setFromRotationMatrix(Ui),a&&(Ui.extractRotation(a.matrixWorld),As.setFromRotationMatrix(Ui),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(N0),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,P0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let g=0,_=h.length;g<_;g++){const y=h[g];l(e.shapes,y)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,g=this.material.length;h<g;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(n){const d=u(e.geometries),h=u(e.materials),g=u(e.textures),_=u(e.images),y=u(e.shapes),x=u(e.skeletons),E=u(e.animations),M=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),g.length>0&&(r.textures=g),_.length>0&&(r.images=_),y.length>0&&(r.shapes=y),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=a,r;function u(d){const h=[];for(const g in d){const _=d[g];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}Qt.DEFAULT_UP=new J(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new J,Fi=new J,Bu=new J,Oi=new J,Cs=new J,bs=new J,lm=new J,zu=new J,Hu=new J,Vu=new J,Gu=new jt,Wu=new jt,ju=new jt;class Jn{constructor(e=new J,n=new J,r=new J){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),li.subVectors(e,n),a.cross(li);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,n,r,a,l){li.subVectors(a,n),Fi.subVectors(r,n),Bu.subVectors(e,n);const u=li.dot(li),d=li.dot(Fi),h=li.dot(Bu),g=Fi.dot(Fi),_=Fi.dot(Bu),y=u*g-d*d;if(y===0)return l.set(0,0,0),null;const x=1/y,E=(g*h-d*_)*x,M=(u*_-d*h)*x;return l.set(1-E-M,M,E)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,n,r,a,l,u,d,h){return this.getBarycoord(e,n,r,a,Oi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Oi.x),h.addScaledVector(u,Oi.y),h.addScaledVector(d,Oi.z),h)}static getInterpolatedAttribute(e,n,r,a,l,u){return Gu.setScalar(0),Wu.setScalar(0),ju.setScalar(0),Gu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,r),ju.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Gu,l.x),u.addScaledVector(Wu,l.y),u.addScaledVector(ju,l.z),u}static isFrontFacing(e,n,r,a){return li.subVectors(r,n),Fi.subVectors(e,n),li.cross(Fi).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Jn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,l){return Jn.getInterpolation(e,this.a,this.b,this.c,n,r,a,l)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,l=this.c;let u,d;Cs.subVectors(a,r),bs.subVectors(l,r),zu.subVectors(e,r);const h=Cs.dot(zu),g=bs.dot(zu);if(h<=0&&g<=0)return n.copy(r);Hu.subVectors(e,a);const _=Cs.dot(Hu),y=bs.dot(Hu);if(_>=0&&y<=_)return n.copy(a);const x=h*y-_*g;if(x<=0&&h>=0&&_<=0)return u=h/(h-_),n.copy(r).addScaledVector(Cs,u);Vu.subVectors(e,l);const E=Cs.dot(Vu),M=bs.dot(Vu);if(M>=0&&E<=M)return n.copy(l);const T=E*g-h*M;if(T<=0&&g>=0&&M<=0)return d=g/(g-M),n.copy(r).addScaledVector(bs,d);const v=_*M-E*y;if(v<=0&&y-_>=0&&E-M>=0)return lm.subVectors(l,a),d=(y-_)/(y-_+(E-M)),n.copy(a).addScaledVector(lm,d);const m=1/(v+T+x);return u=T*m,d=x*m,n.copy(r).addScaledVector(Cs,u).addScaledVector(bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},cl={h:0,s:0,l:0};function Xu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class St{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,a=Rt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Rt.toWorkingColorSpace(this,a),this}setHSL(e,n,r,a=Rt.workingColorSpace){if(e=p0(e,1),n=gt(n,0,1),r=gt(r,0,1),n===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+n):r+n-r*n,u=2*r-l;this.r=Xu(u,l,e+1/3),this.g=Xu(u,l,e),this.b=Xu(u,l,e-1/3)}return Rt.toWorkingColorSpace(this,a),this}setStyle(e,n=Zn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,n);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,n);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(l,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zn){const r=Eg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Rt.fromWorkingColorSpace(xn.copy(this),e),Math.round(gt(xn.r*255,0,255))*65536+Math.round(gt(xn.g*255,0,255))*256+Math.round(gt(xn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Rt.workingColorSpace){Rt.fromWorkingColorSpace(xn.copy(this),n);const r=xn.r,a=xn.g,l=xn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let h,g;const _=(d+u)/2;if(d===u)h=0,g=0;else{const y=u-d;switch(g=_<=.5?y/(u+d):y/(2-u-d),u){case r:h=(a-l)/y+(a<l?6:0);break;case a:h=(l-r)/y+2;break;case l:h=(r-a)/y+4;break}h/=6}return e.h=h,e.s=g,e.l=_,e}getRGB(e,n=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Zn){Rt.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,r=xn.g,a=xn.b;return e!==Zn?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+n,pr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(pr),e.getHSL(cl);const r=bu(pr.h,cl.h,n),a=bu(pr.s,cl.s,n),l=bu(pr.l,cl.l,n);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*n+l[3]*r+l[6]*a,this.g=l[1]*n+l[4]*r+l[7]*a,this.b=l[2]*n+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new St;St.NAMES=Eg;let L0=0;class Ks extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=ks,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ld,this.blendDst=cd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(r.blending=this.blending),this.side!==xr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ld&&(r.blendSrc=this.blendSrc),this.blendDst!==cd&&(r.blendDst=this.blendDst),this.blendEquation!==Gr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(n){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=n[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fs extends Ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=og,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new J,ul=new _t;class ui{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Yp,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)ul.fromBufferAttribute(this,n),ul.applyMatrix3(e),this.setXY(n,ul.x,ul.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=No(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=No(n,this.array)),n}setX(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=No(n,this.array)),n}setY(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=No(n,this.array)),n}setZ(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=No(n,this.array)),n}setW(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array),a=In(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,l){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array),a=In(a,this.array),l=In(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yp&&(e.usage=this.usage),e}}class Mg extends ui{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Tg extends ui{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Bt extends ui{constructor(e,n,r){super(new Float32Array(e),n,r)}}let D0=0;const Kn=new Nt,$u=new Qt,Ps=new J,Hn=new Yr,Uo=new Yr,an=new J;class An extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xg(e)?Tg:Mg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new lt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,n,r){return Kn.makeTranslation(e,n,r),this.applyMatrix4(Kn),this}scale(e,n,r){return Kn.makeScale(e,n,r),this.applyMatrix4(Kn),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Bt(r,3))}else{const r=Math.min(e.length,n.count);for(let a=0;a<r;a++){const l=e[a];n.setXYZ(a,l.x,l.y,l.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const l=n[r];Hn.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let l=0,u=n.length;l<u;l++){const d=n[l];Uo.setFromBufferAttribute(d),this.morphTargetsRelative?(an.addVectors(Hn.min,Uo.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Uo.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Uo.min),Hn.expandByPoint(Uo.max))}Hn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)an.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(an));if(n)for(let l=0,u=n.length;l<u;l++){const d=n[l],h=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)an.fromBufferAttribute(d,g),h&&(Ps.fromBufferAttribute(e,g),an.add(Ps)),a=Math.max(a,r.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,l=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let z=0;z<r.count;z++)d[z]=new J,h[z]=new J;const g=new J,_=new J,y=new J,x=new _t,E=new _t,M=new _t,T=new J,v=new J;function m(z,N,A){g.fromBufferAttribute(r,z),_.fromBufferAttribute(r,N),y.fromBufferAttribute(r,A),x.fromBufferAttribute(l,z),E.fromBufferAttribute(l,N),M.fromBufferAttribute(l,A),_.sub(g),y.sub(g),E.sub(x),M.sub(x);const k=1/(E.x*M.y-M.x*E.y);isFinite(k)&&(T.copy(_).multiplyScalar(M.y).addScaledVector(y,-E.y).multiplyScalar(k),v.copy(y).multiplyScalar(E.x).addScaledVector(_,-M.x).multiplyScalar(k),d[z].add(T),d[N].add(T),d[A].add(T),h[z].add(v),h[N].add(v),h[A].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let z=0,N=L.length;z<N;++z){const A=L[z],k=A.start,ee=A.count;for(let X=k,re=k+ee;X<re;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const P=new J,C=new J,O=new J,D=new J;function U(z){O.fromBufferAttribute(a,z),D.copy(O);const N=d[z];P.copy(N),P.sub(O.multiplyScalar(O.dot(N))).normalize(),C.crossVectors(D,N);const k=C.dot(h[z])<0?-1:1;u.setXYZW(z,P.x,P.y,P.z,k)}for(let z=0,N=L.length;z<N;++z){const A=L[z],k=A.start,ee=A.count;for(let X=k,re=k+ee;X<re;X+=3)U(e.getX(X+0)),U(e.getX(X+1)),U(e.getX(X+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ui(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const a=new J,l=new J,u=new J,d=new J,h=new J,g=new J,_=new J,y=new J;if(e)for(let x=0,E=e.count;x<E;x+=3){const M=e.getX(x+0),T=e.getX(x+1),v=e.getX(x+2);a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,v),_.subVectors(u,l),y.subVectors(a,l),_.cross(y),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,v),d.add(_),h.add(_),g.add(_),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(v,g.x,g.y,g.z)}else for(let x=0,E=n.count;x<E;x+=3)a.fromBufferAttribute(n,x+0),l.fromBufferAttribute(n,x+1),u.fromBufferAttribute(n,x+2),_.subVectors(u,l),y.subVectors(a,l),_.cross(y),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(d,h){const g=d.array,_=d.itemSize,y=d.normalized,x=new g.constructor(h.length*_);let E=0,M=0;for(let T=0,v=h.length;T<v;T++){d.isInterleavedBufferAttribute?E=h[T]*d.data.stride+d.offset:E=h[T]*_;for(let m=0;m<_;m++)x[M++]=g[E++]}return new ui(x,_,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new An,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],g=e(h,r);n.setAttribute(d,g)}const l=this.morphAttributes;for(const d in l){const h=[],g=l[d];for(let _=0,y=g.length;_<y;_++){const x=g[_],E=e(x,r);h.push(E)}n.morphAttributes[d]=h}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const g=u[d];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const g in h)h[g]!==void 0&&(e[g]=h[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const g=r[h];e.data.attributes[h]=g.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const g=this.morphAttributes[h],_=[];for(let y=0,x=g.length;y<x;y++){const E=g[y];_.push(E.toJSON(e.data))}_.length>0&&(a[h]=_,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const a=e.attributes;for(const g in a){const _=a[g];this.setAttribute(g,_.clone(n))}const l=e.morphAttributes;for(const g in l){const _=[],y=l[g];for(let x=0,E=y.length;x<E;x++)_.push(y[x].clone(n));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let g=0,_=u.length;g<_;g++){const y=u[g];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cm=new Nt,Or=new af,dl=new Ys,um=new J,fl=new J,hl=new J,pl=new J,qu=new J,ml=new J,dm=new J,gl=new J;class Vn extends Qt{constructor(e=new An,n=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){ml.set(0,0,0);for(let h=0,g=l.length;h<g;h++){const _=d[h],y=l[h];_!==0&&(qu.fromBufferAttribute(y,e),u?ml.addScaledVector(qu,_):ml.addScaledVector(qu.sub(n),_))}n.add(ml)}return n}raycast(e,n){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),dl.copy(r.boundingSphere),dl.applyMatrix4(l),Or.copy(e.ray).recast(e.near),!(dl.containsPoint(Or.origin)===!1&&(Or.intersectSphere(dl,um)===null||Or.origin.distanceToSquared(um)>(e.far-e.near)**2))&&(cm.copy(l).invert(),Or.copy(e.ray).applyMatrix4(cm),!(r.boundingBox!==null&&Or.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Or)))}_computeIntersections(e,n,r){let a;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,g=l.attributes.uv,_=l.attributes.uv1,y=l.attributes.normal,x=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,T=x.length;M<T;M++){const v=x[M],m=u[v.materialIndex],L=Math.max(v.start,E.start),P=Math.min(d.count,Math.min(v.start+v.count,E.start+E.count));for(let C=L,O=P;C<O;C+=3){const D=d.getX(C),U=d.getX(C+1),z=d.getX(C+2);a=vl(this,m,e,r,g,_,y,D,U,z),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const M=Math.max(0,E.start),T=Math.min(d.count,E.start+E.count);for(let v=M,m=T;v<m;v+=3){const L=d.getX(v),P=d.getX(v+1),C=d.getX(v+2);a=vl(this,u,e,r,g,_,y,L,P,C),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,T=x.length;M<T;M++){const v=x[M],m=u[v.materialIndex],L=Math.max(v.start,E.start),P=Math.min(h.count,Math.min(v.start+v.count,E.start+E.count));for(let C=L,O=P;C<O;C+=3){const D=C,U=C+1,z=C+2;a=vl(this,m,e,r,g,_,y,D,U,z),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const M=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let v=M,m=T;v<m;v+=3){const L=v,P=v+1,C=v+2;a=vl(this,u,e,r,g,_,y,L,P,C),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}}}function I0(s,e,n,r,a,l,u,d){let h;if(e.side===Un?h=r.intersectTriangle(u,l,a,!0,d):h=r.intersectTriangle(a,l,u,e.side===xr,d),h===null)return null;gl.copy(d),gl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(gl);return g<n.near||g>n.far?null:{distance:g,point:gl.clone(),object:s}}function vl(s,e,n,r,a,l,u,d,h,g){s.getVertexPosition(d,fl),s.getVertexPosition(h,hl),s.getVertexPosition(g,pl);const _=I0(s,e,n,r,fl,hl,pl,dm);if(_){const y=new J;Jn.getBarycoord(dm,fl,hl,pl,y),a&&(_.uv=Jn.getInterpolatedAttribute(a,d,h,g,y,new _t)),l&&(_.uv1=Jn.getInterpolatedAttribute(l,d,h,g,y,new _t)),u&&(_.normal=Jn.getInterpolatedAttribute(u,d,h,g,y,new J),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:h,c:g,normal:new J,materialIndex:0};Jn.getNormal(fl,hl,pl,x.normal),_.face=x,_.barycoord=y}return _}class Xo extends An{constructor(e=1,n=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],g=[],_=[],y=[];let x=0,E=0;M("z","y","x",-1,-1,r,n,e,u,l,0),M("z","y","x",1,-1,r,n,-e,u,l,1),M("x","z","y",1,1,e,r,n,a,u,2),M("x","z","y",1,-1,e,r,-n,a,u,3),M("x","y","z",1,-1,e,n,r,a,l,4),M("x","y","z",-1,-1,e,n,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(y,2));function M(T,v,m,L,P,C,O,D,U,z,N){const A=C/U,k=O/z,ee=C/2,X=O/2,re=D/2,me=U+1,ae=z+1;let ge=0,V=0;const K=new J;for(let se=0;se<ae;se++){const F=se*k-X;for(let q=0;q<me;q++){const Re=q*A-ee;K[T]=Re*L,K[v]=F*P,K[m]=re,g.push(K.x,K.y,K.z),K[T]=0,K[v]=0,K[m]=D>0?1:-1,_.push(K.x,K.y,K.z),y.push(q/U),y.push(1-se/z),ge+=1}}for(let se=0;se<z;se++)for(let F=0;F<U;F++){const q=x+F+me*se,Re=x+F+me*(se+1),j=x+(F+1)+me*(se+1),W=x+(F+1)+me*se;h.push(q,Re,W),h.push(Re,j,W),V+=6}d.addGroup(E,V,N),E+=V,x+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $s(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const a=s[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function Tn(s){const e={};for(let n=0;n<s.length;n++){const r=$s(s[n]);for(const a in r)e[a]=r[a]}return e}function U0(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function wg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const F0={clone:$s,merge:Tn};var O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yr extends Ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?n.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[a]={type:"m4",value:u.toArray()}:n.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Ag extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new J,fm=new _t,hm=new _t;class Qn extends Ag{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$d*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $d*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,n){return this.getViewBounds(e,fm,hm),n.subVectors(hm,fm)}setViewOffset(e,n,r,a,l,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Dl*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,g=u.fullHeight;l+=u.offsetX*a/h,n-=u.offsetY*r/g,a*=u.width/h,r*=u.height/g}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ns=-90,Ls=1;class B0 extends Qt{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qn(Ns,Ls,e,n);a.layers=this.layers,this.add(a);const l=new Qn(Ns,Ls,e,n);l.layers=this.layers,this.add(l);const u=new Qn(Ns,Ls,e,n);u.layers=this.layers,this.add(u);const d=new Qn(Ns,Ls,e,n);d.layers=this.layers,this.add(d);const h=new Qn(Ns,Ls,e,n);h.layers=this.layers,this.add(h);const g=new Qn(Ns,Ls,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,l,u,d,h]=n;for(const g of n)this.remove(g);if(e===Bi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,g,_]=this.children,y=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,l),e.setRenderTarget(r,1,a),e.render(n,u),e.setRenderTarget(r,2,a),e.render(n,d),e.setRenderTarget(r,3,a),e.render(n,h),e.setRenderTarget(r,4,a),e.render(n,g),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,a),e.render(n,_),e.setRenderTarget(y,x,E),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Rg extends wn{constructor(e,n,r,a,l,u,d,h,g,_){e=e!==void 0?e:[],n=n!==void 0?n:Vs,super(e,n,r,a,l,u,d,h,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class z0 extends qr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Rg(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:xi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Xo(5,5,5),l=new yr({name:"CubemapFromEquirect",uniforms:$s(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Un,blending:vr});l.uniforms.tEquirect.value=n;const u=new Vn(a,l),d=n.minFilter;return n.minFilter===Xr&&(n.minFilter=xi),new B0(1,10,this).update(e,u),n.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,a);e.setRenderTarget(l)}}class Cg{constructor(e,n=1,r=1e3){this.isFog=!0,this.name="",this.color=new St(e),this.near=n,this.far=r}clone(){return new Cg(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class H0 extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class V0 extends wn{constructor(e=null,n=1,r=1,a,l,u,d,h,g=Gn,_=Gn,y,x){super(null,u,d,h,g,_,a,l,y,x),this.isDataTexture=!0,this.image={data:e,width:n,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pm extends ui{constructor(e,n,r,a=1){super(e,n,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new Nt,mm=new Nt,_l=[],gm=new Yr,G0=new Nt,Fo=new Vn,Oo=new Ys;class vm extends Vn{constructor(e,n,r){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new pm(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,G0)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<n;r++)this.getMatrixAt(r,Ds),gm.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(gm)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<n;r++)this.getMatrixAt(r,Ds),Oo.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Oo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const r=n.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let d=0;d<r.length;d++)r[d]=a[u+d]}raycast(e,n){const r=this.matrixWorld,a=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(r),e.ray.intersectsSphere(Oo)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,Ds),mm.multiplyMatrices(r,Ds),Fo.matrixWorld=mm,Fo.raycast(e,_l);for(let u=0,d=_l.length;u<d;u++){const h=_l[u];h.instanceId=l,h.object=this,n.push(h)}_l.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new pm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const r=n.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new V0(new Float32Array(a*this.count),a,this.count,nf,yi));const l=this.morphTexture.source.data.data;let u=0;for(let g=0;g<r.length;g++)u+=r[g];const d=this.geometry.morphTargetsRelative?1:1-u,h=a*e;l[h]=d,l.set(r,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Yu=new J,W0=new J,j0=new lt;class Hr{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=Yu.subVectors(r,n).cross(W0.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Yu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:n.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||j0.getNormalMatrix(e),a=this.coplanarPoint(Yu).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kr=new Ys,xl=new J;class cf{constructor(e=new Hr,n=new Hr,r=new Hr,a=new Hr,l=new Hr,u=new Hr){this.planes=[e,n,r,a,l,u]}set(e,n,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Bi){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],h=a[3],g=a[4],_=a[5],y=a[6],x=a[7],E=a[8],M=a[9],T=a[10],v=a[11],m=a[12],L=a[13],P=a[14],C=a[15];if(r[0].setComponents(h-l,x-g,v-E,C-m).normalize(),r[1].setComponents(h+l,x+g,v+E,C+m).normalize(),r[2].setComponents(h+u,x+_,v+M,C+L).normalize(),r[3].setComponents(h-u,x-_,v-M,C-L).normalize(),r[4].setComponents(h-d,x-y,v-T,C-P).normalize(),n===Bi)r[5].setComponents(h+d,x+y,v+T,C+P).normalize();else if(n===Fl)r[5].setComponents(d,y,T,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(xl.x=a.normal.x>0?e.max.x:e.min.x,xl.y=a.normal.y>0?e.max.y:e.min.y,xl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kl extends Ks{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bl=new J,zl=new J,_m=new Nt,ko=new af,yl=new Ys,Ku=new J,xm=new J;class X0 extends Qt{constructor(e=new An,n=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let a=1,l=n.count;a<l;a++)Bl.fromBufferAttribute(n,a-1),zl.fromBufferAttribute(n,a),r[a]=r[a-1],r[a]+=Bl.distanceTo(zl);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),yl.copy(r.boundingSphere),yl.applyMatrix4(a),yl.radius+=l,e.ray.intersectsSphere(yl)===!1)return;_m.copy(a).invert(),ko.copy(e.ray).applyMatrix4(_m);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,g=this.isLineSegments?2:1,_=r.index,x=r.attributes.position;if(_!==null){const E=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let T=E,v=M-1;T<v;T+=g){const m=_.getX(T),L=_.getX(T+1),P=Sl(this,e,ko,h,m,L);P&&n.push(P)}if(this.isLineLoop){const T=_.getX(M-1),v=_.getX(E),m=Sl(this,e,ko,h,T,v);m&&n.push(m)}}else{const E=Math.max(0,u.start),M=Math.min(x.count,u.start+u.count);for(let T=E,v=M-1;T<v;T+=g){const m=Sl(this,e,ko,h,T,T+1);m&&n.push(m)}if(this.isLineLoop){const T=Sl(this,e,ko,h,M-1,E);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Sl(s,e,n,r,a,l){const u=s.geometry.attributes.position;if(Bl.fromBufferAttribute(u,a),zl.fromBufferAttribute(u,l),n.distanceSqToSegment(Bl,zl,Ku,xm)>r)return;Ku.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ku);if(!(h<e.near||h>e.far))return{distance:h,point:xm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const ym=new J,Sm=new J;class Em extends X0{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let a=0,l=n.count;a<l;a+=2)ym.fromBufferAttribute(n,a),Sm.fromBufferAttribute(n,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+ym.distanceTo(Sm);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bo extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class bg extends wn{constructor(e,n,r,a,l,u,d,h,g,_=Bs){if(_!==Bs&&_!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===Bs&&(r=$r),r===void 0&&_===js&&(r=Ws),super(null,a,l,u,d,h,_,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=d!==void 0?d:Gn,this.minFilter=h!==void 0?h:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class $0{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const r=this.getUtoTmapping(e);return this.getPoint(r,n)}getPoints(e=5){const n=[];for(let r=0;r<=e;r++)n.push(this.getPoint(r/e));return n}getSpacedPoints(e=5){const n=[];for(let r=0;r<=e;r++)n.push(this.getPointAt(r/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let r,a=this.getPoint(0),l=0;n.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),n.push(l),a=r;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const r=this.getLengths();let a=0;const l=r.length;let u;n?u=n:u=e*r[l-1];let d=0,h=l-1,g;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),g=r[a]-u,g<0)d=a+1;else if(g>0)h=a-1;else{h=a;break}if(a=h,r[a]===u)return a/(l-1);const _=r[a],x=r[a+1]-_,E=(u-_)/x;return(a+E)/(l-1)}getTangent(e,n){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),d=this.getPoint(l),h=n||(u.isVector2?new _t:new J);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,n){const r=this.getUtoTmapping(e);return this.getTangent(r,n)}computeFrenetFrames(e,n){const r=new J,a=[],l=[],u=[],d=new J,h=new Nt;for(let E=0;E<=e;E++){const M=E/e;a[E]=this.getTangentAt(M,new J)}l[0]=new J,u[0]=new J;let g=Number.MAX_VALUE;const _=Math.abs(a[0].x),y=Math.abs(a[0].y),x=Math.abs(a[0].z);_<=g&&(g=_,r.set(1,0,0)),y<=g&&(g=y,r.set(0,1,0)),x<=g&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),u[0].crossVectors(a[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),u[E]=u[E-1].clone(),d.crossVectors(a[E-1],a[E]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(gt(a[E-1].dot(a[E]),-1,1));l[E].applyMatrix4(h.makeRotationAxis(d,M))}u[E].crossVectors(a[E],l[E])}if(n===!0){let E=Math.acos(gt(l[0].dot(l[e]),-1,1));E/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(E=-E);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(a[M],E*M)),u[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function q0(s,e){const n=1-s;return n*n*e}function Y0(s,e){return 2*(1-s)*s*e}function K0(s,e){return s*s*e}function Zu(s,e,n,r){return q0(s,e)+Y0(s,n)+K0(s,r)}class nT extends $0{constructor(e=new J,n=new J,r=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=r}getPoint(e,n=new J){const r=n,a=this.v0,l=this.v1,u=this.v2;return r.set(Zu(e,a.x,l.x,u.x),Zu(e,a.y,l.y,u.y),Zu(e,a.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uf extends An{constructor(e=1,n=1,r=1,a=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const g=this;a=Math.floor(a),l=Math.floor(l);const _=[],y=[],x=[],E=[];let M=0;const T=[],v=r/2;let m=0;L(),u===!1&&(e>0&&P(!0),n>0&&P(!1)),this.setIndex(_),this.setAttribute("position",new Bt(y,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(E,2));function L(){const C=new J,O=new J;let D=0;const U=(n-e)/r;for(let z=0;z<=l;z++){const N=[],A=z/l,k=A*(n-e)+e;for(let ee=0;ee<=a;ee++){const X=ee/a,re=X*h+d,me=Math.sin(re),ae=Math.cos(re);O.x=k*me,O.y=-A*r+v,O.z=k*ae,y.push(O.x,O.y,O.z),C.set(me,U,ae).normalize(),x.push(C.x,C.y,C.z),E.push(X,1-A),N.push(M++)}T.push(N)}for(let z=0;z<a;z++)for(let N=0;N<l;N++){const A=T[N][z],k=T[N+1][z],ee=T[N+1][z+1],X=T[N][z+1];(e>0||N!==0)&&(_.push(A,k,X),D+=3),(n>0||N!==l-1)&&(_.push(k,ee,X),D+=3)}g.addGroup(m,D,0),m+=D}function P(C){const O=M,D=new _t,U=new J;let z=0;const N=C===!0?e:n,A=C===!0?1:-1;for(let ee=1;ee<=a;ee++)y.push(0,v*A,0),x.push(0,A,0),E.push(.5,.5),M++;const k=M;for(let ee=0;ee<=a;ee++){const re=ee/a*h+d,me=Math.cos(re),ae=Math.sin(re);U.x=N*ae,U.y=v*A,U.z=N*me,y.push(U.x,U.y,U.z),x.push(0,A,0),D.x=me*.5+.5,D.y=ae*.5*A+.5,E.push(D.x,D.y),M++}for(let ee=0;ee<a;ee++){const X=O+ee,re=k+ee;C===!0?_.push(re,re+1,X):_.push(re+1,re,X),z+=3}g.addGroup(m,z,C===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pg extends uf{constructor(e=1,n=1,r=32,a=1,l=!1,u=0,d=Math.PI*2){super(0,e,n,r,a,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Pg(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gl extends An{constructor(e=[],n=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:a};const l=[],u=[];d(a),g(r),_(),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(l.slice(),3)),this.setAttribute("uv",new Bt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const P=new J,C=new J,O=new J;for(let D=0;D<n.length;D+=3)E(n[D+0],P),E(n[D+1],C),E(n[D+2],O),h(P,C,O,L)}function h(L,P,C,O){const D=O+1,U=[];for(let z=0;z<=D;z++){U[z]=[];const N=L.clone().lerp(C,z/D),A=P.clone().lerp(C,z/D),k=D-z;for(let ee=0;ee<=k;ee++)ee===0&&z===D?U[z][ee]=N:U[z][ee]=N.clone().lerp(A,ee/k)}for(let z=0;z<D;z++)for(let N=0;N<2*(D-z)-1;N++){const A=Math.floor(N/2);N%2===0?(x(U[z][A+1]),x(U[z+1][A]),x(U[z][A])):(x(U[z][A+1]),x(U[z+1][A+1]),x(U[z+1][A]))}}function g(L){const P=new J;for(let C=0;C<l.length;C+=3)P.x=l[C+0],P.y=l[C+1],P.z=l[C+2],P.normalize().multiplyScalar(L),l[C+0]=P.x,l[C+1]=P.y,l[C+2]=P.z}function _(){const L=new J;for(let P=0;P<l.length;P+=3){L.x=l[P+0],L.y=l[P+1],L.z=l[P+2];const C=v(L)/2/Math.PI+.5,O=m(L)/Math.PI+.5;u.push(C,1-O)}M(),y()}function y(){for(let L=0;L<u.length;L+=6){const P=u[L+0],C=u[L+2],O=u[L+4],D=Math.max(P,C,O),U=Math.min(P,C,O);D>.9&&U<.1&&(P<.2&&(u[L+0]+=1),C<.2&&(u[L+2]+=1),O<.2&&(u[L+4]+=1))}}function x(L){l.push(L.x,L.y,L.z)}function E(L,P){const C=L*3;P.x=e[C+0],P.y=e[C+1],P.z=e[C+2]}function M(){const L=new J,P=new J,C=new J,O=new J,D=new _t,U=new _t,z=new _t;for(let N=0,A=0;N<l.length;N+=9,A+=6){L.set(l[N+0],l[N+1],l[N+2]),P.set(l[N+3],l[N+4],l[N+5]),C.set(l[N+6],l[N+7],l[N+8]),D.set(u[A+0],u[A+1]),U.set(u[A+2],u[A+3]),z.set(u[A+4],u[A+5]),O.copy(L).add(P).add(C).divideScalar(3);const k=v(O);T(D,A+0,L,k),T(U,A+2,P,k),T(z,A+4,C,k)}}function T(L,P,C,O){O<0&&L.x===1&&(u[P]=L.x-1),C.x===0&&C.z===0&&(u[P]=O/2/Math.PI+.5)}function v(L){return Math.atan2(L.z,-L.x)}function m(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.vertices,e.indices,e.radius,e.details)}}const El=new J,Ml=new J,Qu=new J,Tl=new Jn;class iT extends An{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const a=Math.pow(10,4),l=Math.cos(Dl*n),u=e.getIndex(),d=e.getAttribute("position"),h=u?u.count:d.count,g=[0,0,0],_=["a","b","c"],y=new Array(3),x={},E=[];for(let M=0;M<h;M+=3){u?(g[0]=u.getX(M),g[1]=u.getX(M+1),g[2]=u.getX(M+2)):(g[0]=M,g[1]=M+1,g[2]=M+2);const{a:T,b:v,c:m}=Tl;if(T.fromBufferAttribute(d,g[0]),v.fromBufferAttribute(d,g[1]),m.fromBufferAttribute(d,g[2]),Tl.getNormal(Qu),y[0]=`${Math.round(T.x*a)},${Math.round(T.y*a)},${Math.round(T.z*a)}`,y[1]=`${Math.round(v.x*a)},${Math.round(v.y*a)},${Math.round(v.z*a)}`,y[2]=`${Math.round(m.x*a)},${Math.round(m.y*a)},${Math.round(m.z*a)}`,!(y[0]===y[1]||y[1]===y[2]||y[2]===y[0]))for(let L=0;L<3;L++){const P=(L+1)%3,C=y[L],O=y[P],D=Tl[_[L]],U=Tl[_[P]],z=`${C}_${O}`,N=`${O}_${C}`;N in x&&x[N]?(Qu.dot(x[N].normal)<=l&&(E.push(D.x,D.y,D.z),E.push(U.x,U.y,U.z)),x[N]=null):z in x||(x[z]={index0:g[L],index1:g[P],normal:Qu.clone()})}}for(const M in x)if(x[M]){const{index0:T,index1:v}=x[M];El.fromBufferAttribute(d,T),Ml.fromBufferAttribute(d,v),E.push(El.x,El.y,El.z),E.push(Ml.x,Ml.y,Ml.z)}this.setAttribute("position",new Bt(E,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ng extends Gl{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,l,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Ng(e.radius,e.detail)}}class df extends Gl{constructor(e=1,n=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new df(e.radius,e.detail)}}class Wl extends An{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const l=e/2,u=n/2,d=Math.floor(r),h=Math.floor(a),g=d+1,_=h+1,y=e/d,x=n/h,E=[],M=[],T=[],v=[];for(let m=0;m<_;m++){const L=m*x-u;for(let P=0;P<g;P++){const C=P*y-l;M.push(C,-L,0),T.push(0,0,1),v.push(P/d),v.push(1-m/h)}}for(let m=0;m<h;m++)for(let L=0;L<d;L++){const P=L+g*m,C=L+g*(m+1),O=L+1+g*(m+1),D=L+1+g*m;E.push(P,C,D),E.push(C,O,D)}this.setIndex(E),this.setAttribute("position",new Bt(M,3)),this.setAttribute("normal",new Bt(T,3)),this.setAttribute("uv",new Bt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.width,e.height,e.widthSegments,e.heightSegments)}}class ff extends An{constructor(e=.5,n=1,r=32,a=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:u},r=Math.max(3,r),a=Math.max(1,a);const d=[],h=[],g=[],_=[];let y=e;const x=(n-e)/a,E=new J,M=new _t;for(let T=0;T<=a;T++){for(let v=0;v<=r;v++){const m=l+v/r*u;E.x=y*Math.cos(m),E.y=y*Math.sin(m),h.push(E.x,E.y,E.z),g.push(0,0,1),M.x=(E.x/n+1)/2,M.y=(E.y/n+1)/2,_.push(M.x,M.y)}y+=x}for(let T=0;T<a;T++){const v=T*(r+1);for(let m=0;m<r;m++){const L=m+v,P=L,C=L+r+1,O=L+r+2,D=L+1;d.push(P,C,D),d.push(C,O,D)}}this.setIndex(d),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Hl extends An{constructor(e=1,n=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let g=0;const _=[],y=new J,x=new J,E=[],M=[],T=[],v=[];for(let m=0;m<=r;m++){const L=[],P=m/r;let C=0;m===0&&u===0?C=.5/n:m===r&&h===Math.PI&&(C=-.5/n);for(let O=0;O<=n;O++){const D=O/n;y.x=-e*Math.cos(a+D*l)*Math.sin(u+P*d),y.y=e*Math.cos(u+P*d),y.z=e*Math.sin(a+D*l)*Math.sin(u+P*d),M.push(y.x,y.y,y.z),x.copy(y).normalize(),T.push(x.x,x.y,x.z),v.push(D+C,1-P),L.push(g++)}_.push(L)}for(let m=0;m<r;m++)for(let L=0;L<n;L++){const P=_[m][L+1],C=_[m][L],O=_[m+1][L],D=_[m+1][L+1];(m!==0||u>0)&&E.push(P,C,D),(m!==r-1||h<Math.PI)&&E.push(C,O,D)}this.setIndex(E),this.setAttribute("position",new Bt(M,3)),this.setAttribute("normal",new Bt(T,3)),this.setAttribute("uv",new Bt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rT extends Ks{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vg,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Z0 extends Ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Q0 extends Ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sT extends kl{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Lg extends Qt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class oT extends Lg{constructor(e,n,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Ju=new Nt,Mm=new J,Tm=new J;class J0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cf,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Mm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mm),Tm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Tm),n.updateMatrixWorld(),Ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dg extends Ag{constructor(e=-1,n=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+n,h=a-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,u=l+g*this.view.width,d-=_*this.view.offsetY,h=d-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class ex extends J0{constructor(){super(new Dg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class aT extends Lg{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new ex}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tx extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const wm=new Nt;class lT{constructor(e,n,r=0,a=1/0){this.ray=new af(e,n),this.near=r,this.far=a,this.camera=null,this.layers=new lf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return wm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wm),this}intersectObject(e,n=!0,r=[]){return qd(e,this,r,n),r.sort(Am),r}intersectObjects(e,n=!0,r=[]){for(let a=0,l=e.length;a<l;a++)qd(e[a],this,r,n);return r.sort(Am),r}}function Am(s,e){return s.distance-e.distance}function qd(s,e,n,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)qd(l[u],e,n,!0)}}function Rm(s,e,n,r){const a=nx(r);switch(n){case dg:return s*e;case hg:return s*e;case pg:return s*e*2;case nf:return s*e/a.components*a.byteLength;case rf:return s*e/a.components*a.byteLength;case mg:return s*e*2/a.components*a.byteLength;case sf:return s*e*2/a.components*a.byteLength;case fg:return s*e*3/a.components*a.byteLength;case ci:return s*e*4/a.components*a.byteLength;case of:return s*e*4/a.components*a.byteLength;case Cl:case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Td:return Math.max(s,16)*Math.max(e,8)/4;case Sd:case Md:return Math.max(s,8)*Math.max(e,8)/2;case wd:case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Vd:case Gd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gg:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jd:case Xd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function nx(s){switch(s){case Hi:case lg:return{byteLength:1,components:1};case Ho:case cg:case Go:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case $r:case Jd:case yi:return{byteLength:4,components:1};case ug:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qd);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ig(){let s=null,e=!1,n=null,r=null;function a(l,u){n(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){n=l},setContext:function(l){s=l}}}function ix(s){const e=new WeakMap;function n(d,h){const g=d.array,_=d.usage,y=g.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,g,_),d.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,h,g){const _=h.array,y=h.updateRanges;if(s.bindBuffer(g,d),y.length===0)s.bufferSubData(g,0,_);else{y.sort((E,M)=>E.start-M.start);let x=0;for(let E=1;E<y.length;E++){const M=y[x],T=y[E];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++x,y[x]=T)}y.length=x+1;for(let E=0,M=y.length;E<M;E++){const T=y[E];s.bufferSubData(g,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,n(d,h));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,h),g.version=d.version}}return{get:a,remove:l,update:u}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ny=`struct PhysicalMaterial {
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
}`,iy=`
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rS=`uniform sampler2D t2D;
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
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,aS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cS=`#include <common>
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
}`,uS=`#if DEPTH_PACKING == 3200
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
}`,dS=`#define DISTANCE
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
}`,fS=`#define DISTANCE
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`uniform float scale;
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
}`,gS=`uniform vec3 diffuse;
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
}`,vS=`#include <common>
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
}`,_S=`uniform vec3 diffuse;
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
}`,xS=`#define LAMBERT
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
}`,yS=`#define LAMBERT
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
}`,SS=`#define MATCAP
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
}`,ES=`#define MATCAP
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
}`,MS=`#define NORMAL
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
}`,TS=`#define NORMAL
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
}`,wS=`#define PHONG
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
}`,AS=`#define PHONG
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
}`,RS=`#define STANDARD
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
}`,CS=`#define STANDARD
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
}`,bS=`#define TOON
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
}`,PS=`#define TOON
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
}`,NS=`uniform float size;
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
}`,LS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,IS=`uniform vec3 color;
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
}`,US=`uniform float rotation;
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
}`,FS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:rx,alphahash_pars_fragment:sx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:ux,aomap_pars_fragment:dx,batching_pars_vertex:fx,batching_vertex:hx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:vx,bumpmap_pars_fragment:_x,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:Ex,color_fragment:Mx,color_pars_fragment:Tx,color_pars_vertex:wx,color_vertex:Ax,common:Rx,cube_uv_reflection_fragment:Cx,defaultnormal_vertex:bx,displacementmap_pars_vertex:Px,displacementmap_vertex:Nx,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ix,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:kx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Kx,envmap_vertex:zx,fog_vertex:Hx,fog_pars_vertex:Vx,fog_fragment:Gx,fog_pars_fragment:Wx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Xx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Qx,lights_phong_fragment:Jx,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:ry,lights_fragment_end:sy,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ay,logdepthbuf_pars_vertex:ly,logdepthbuf_vertex:cy,map_fragment:uy,map_pars_fragment:dy,map_particle_fragment:fy,map_particle_pars_fragment:hy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:vy,morphnormal_vertex:_y,morphtarget_pars_vertex:xy,morphtarget_vertex:yy,normal_fragment_begin:Sy,normal_fragment_maps:Ey,normal_pars_fragment:My,normal_pars_vertex:Ty,normal_vertex:wy,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:by,iridescence_pars_fragment:Py,opaque_fragment:Ny,packing:Ly,premultiplied_alpha_fragment:Dy,project_vertex:Iy,dithering_fragment:Uy,dithering_pars_fragment:Fy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:By,shadowmap_pars_vertex:zy,shadowmap_vertex:Hy,shadowmask_pars_fragment:Vy,skinbase_vertex:Gy,skinning_pars_vertex:Wy,skinning_vertex:jy,skinnormal_vertex:Xy,specularmap_fragment:$y,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Ky,transmission_fragment:Zy,transmission_pars_fragment:Qy,uv_pars_fragment:Jy,uv_pars_vertex:eS,uv_vertex:tS,worldpos_vertex:nS,background_vert:iS,background_frag:rS,backgroundCube_vert:sS,backgroundCube_frag:oS,cube_vert:aS,cube_frag:lS,depth_vert:cS,depth_frag:uS,distanceRGBA_vert:dS,distanceRGBA_frag:fS,equirect_vert:hS,equirect_frag:pS,linedashed_vert:mS,linedashed_frag:gS,meshbasic_vert:vS,meshbasic_frag:_S,meshlambert_vert:xS,meshlambert_frag:yS,meshmatcap_vert:SS,meshmatcap_frag:ES,meshnormal_vert:MS,meshnormal_frag:TS,meshphong_vert:wS,meshphong_frag:AS,meshphysical_vert:RS,meshphysical_frag:CS,meshtoon_vert:bS,meshtoon_frag:PS,points_vert:NS,points_frag:LS,shadow_vert:DS,shadow_frag:IS,sprite_vert:US,sprite_frag:FS},Le={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},vi={basic:{uniforms:Tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Tn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Tn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Tn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Tn([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Tn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Tn([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Tn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Tn([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Tn([Le.common,Le.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Tn([Le.lights,Le.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};vi.physical={uniforms:Tn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const wl={r:0,b:0,g:0},Br=new Si,OS=new Nt;function kS(s,e,n,r,a,l,u){const d=new St(0);let h=l===!0?0:1,g,_,y=null,x=0,E=null;function M(P){let C=P.isScene===!0?P.background:null;return C&&C.isTexture&&(C=(P.backgroundBlurriness>0?n:e).get(C)),C}function T(P){let C=!1;const O=M(P);O===null?m(d,h):O&&O.isColor&&(m(O,1),C=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?r.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(P,C){const O=M(C);O&&(O.isCubeTexture||O.mapping===Vl)?(_===void 0&&(_=new Vn(new Xo(1,1,1),new yr({name:"BackgroundCubeMaterial",uniforms:$s(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(D,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),Br.copy(C.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),_.material.uniforms.envMap.value=O,_.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(OS.makeRotationFromEuler(Br)),_.material.toneMapped=Rt.getTransfer(O.colorSpace)!==Pt,(y!==O||x!==O.version||E!==s.toneMapping)&&(_.material.needsUpdate=!0,y=O,x=O.version,E=s.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):O&&O.isTexture&&(g===void 0&&(g=new Vn(new Wl(2,2),new yr({name:"BackgroundMaterial",uniforms:$s(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(g)),g.material.uniforms.t2D.value=O,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.toneMapped=Rt.getTransfer(O.colorSpace)!==Pt,O.matrixAutoUpdate===!0&&O.updateMatrix(),g.material.uniforms.uvTransform.value.copy(O.matrix),(y!==O||x!==O.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,y=O,x=O.version,E=s.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function m(P,C){P.getRGB(wl,wg(s)),r.buffers.color.setClear(wl.r,wl.g,wl.b,C,u)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose()),g!==void 0&&(g.geometry.dispose(),g.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(P,C=1){d.set(P),h=C,m(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,m(d,h)},render:T,addToRenderList:v,dispose:L}}function BS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(A,k,ee,X,re){let me=!1;const ae=y(X,ee,k);l!==ae&&(l=ae,g(l.object)),me=E(A,X,ee,re),me&&M(A,X,ee,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(me||u)&&(u=!1,C(A,k,ee,X),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function h(){return s.createVertexArray()}function g(A){return s.bindVertexArray(A)}function _(A){return s.deleteVertexArray(A)}function y(A,k,ee){const X=ee.wireframe===!0;let re=r[A.id];re===void 0&&(re={},r[A.id]=re);let me=re[k.id];me===void 0&&(me={},re[k.id]=me);let ae=me[X];return ae===void 0&&(ae=x(h()),me[X]=ae),ae}function x(A){const k=[],ee=[],X=[];for(let re=0;re<n;re++)k[re]=0,ee[re]=0,X[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:ee,attributeDivisors:X,object:A,attributes:{},index:null}}function E(A,k,ee,X){const re=l.attributes,me=k.attributes;let ae=0;const ge=ee.getAttributes();for(const V in ge)if(ge[V].location>=0){const se=re[V];let F=me[V];if(F===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),se===void 0||se.attribute!==F||F&&se.data!==F.data)return!0;ae++}return l.attributesNum!==ae||l.index!==X}function M(A,k,ee,X){const re={},me=k.attributes;let ae=0;const ge=ee.getAttributes();for(const V in ge)if(ge[V].location>=0){let se=me[V];se===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(se=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(se=A.instanceColor));const F={};F.attribute=se,se&&se.data&&(F.data=se.data),re[V]=F,ae++}l.attributes=re,l.attributesNum=ae,l.index=X}function T(){const A=l.newAttributes;for(let k=0,ee=A.length;k<ee;k++)A[k]=0}function v(A){m(A,0)}function m(A,k){const ee=l.newAttributes,X=l.enabledAttributes,re=l.attributeDivisors;ee[A]=1,X[A]===0&&(s.enableVertexAttribArray(A),X[A]=1),re[A]!==k&&(s.vertexAttribDivisor(A,k),re[A]=k)}function L(){const A=l.newAttributes,k=l.enabledAttributes;for(let ee=0,X=k.length;ee<X;ee++)k[ee]!==A[ee]&&(s.disableVertexAttribArray(ee),k[ee]=0)}function P(A,k,ee,X,re,me,ae){ae===!0?s.vertexAttribIPointer(A,k,ee,re,me):s.vertexAttribPointer(A,k,ee,X,re,me)}function C(A,k,ee,X){T();const re=X.attributes,me=ee.getAttributes(),ae=k.defaultAttributeValues;for(const ge in me){const V=me[ge];if(V.location>=0){let K=re[ge];if(K===void 0&&(ge==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),ge==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),K!==void 0){const se=K.normalized,F=K.itemSize,q=e.get(K);if(q===void 0)continue;const Re=q.buffer,j=q.type,W=q.bytesPerElement,ce=j===s.INT||j===s.UNSIGNED_INT||K.gpuType===Jd;if(K.isInterleavedBufferAttribute){const fe=K.data,ie=fe.stride,pe=K.offset;if(fe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce,fe.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)v(V.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Ce=0;Ce<V.locationSize;Ce++)P(V.location+Ce,F/V.locationSize,j,se,ie*W,(pe+F/V.locationSize*Ce)*W,ce)}else{if(K.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe,K.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<V.locationSize;fe++)v(V.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let fe=0;fe<V.locationSize;fe++)P(V.location+fe,F/V.locationSize,j,se,F*W,F/V.locationSize*fe*W,ce)}}else if(ae!==void 0){const se=ae[ge];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(V.location,se);break;case 3:s.vertexAttrib3fv(V.location,se);break;case 4:s.vertexAttrib4fv(V.location,se);break;default:s.vertexAttrib1fv(V.location,se)}}}}L()}function O(){z();for(const A in r){const k=r[A];for(const ee in k){const X=k[ee];for(const re in X)_(X[re].object),delete X[re];delete k[ee]}delete r[A]}}function D(A){if(r[A.id]===void 0)return;const k=r[A.id];for(const ee in k){const X=k[ee];for(const re in X)_(X[re].object),delete X[re];delete k[ee]}delete r[A.id]}function U(A){for(const k in r){const ee=r[k];if(ee[A.id]===void 0)continue;const X=ee[A.id];for(const re in X)_(X[re].object),delete X[re];delete ee[A.id]}}function z(){N(),u=!0,l!==a&&(l=a,g(l.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:z,resetDefaultState:N,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:v,disableUnusedAttributes:L}}function zS(s,e,n){let r;function a(g){r=g}function l(g,_){s.drawArrays(r,g,_),n.update(_,r,1)}function u(g,_,y){y!==0&&(s.drawArraysInstanced(r,g,_,y),n.update(_,r,y))}function d(g,_,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,_,0,y);let E=0;for(let M=0;M<y;M++)E+=_[M];n.update(E,r,1)}function h(g,_,y,x){if(y===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<g.length;M++)u(g[M],_[M],x[M]);else{E.multiDrawArraysInstancedWEBGL(r,g,0,_,0,x,0,y);let M=0;for(let T=0;T<y;T++)M+=_[T]*x[T];n.update(M,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function HS(s,e,n,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(U){return!(U!==ci&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const z=U===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Hi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==yi&&!z)}function h(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const _=h(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const y=n.logarithmicDepthBuffer===!0,x=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,D=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:y,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:C,vertexTextures:O,maxSamples:D}}function VS(s){const e=this;let n=null,r=0,a=!1,l=!1;const u=new Hr,d=new lt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){const E=y.length!==0||x||r!==0||a;return a=x,r=y.length,E},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,x){n=_(y,x,0)},this.setState=function(y,x,E){const M=y.clippingPlanes,T=y.clipIntersection,v=y.clipShadows,m=s.get(y);if(!a||M===null||M.length===0||l&&!v)l?_(null):g();else{const L=l?0:r,P=L*4;let C=m.clippingState||null;h.value=C,C=_(M,x,P,E);for(let O=0;O!==P;++O)C[O]=n[O];m.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function g(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(y,x,E,M){const T=y!==null?y.length:0;let v=null;if(T!==0){if(v=h.value,M!==!0||v===null){const m=E+T*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(v===null||v.length<m)&&(v=new Float32Array(m));for(let P=0,C=E;P!==T;++P,C+=4)u.copy(y[P]).applyMatrix4(L,d),u.normal.toArray(v,C),v[C+3]=u.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}function GS(s){let e=new WeakMap;function n(u,d){return d===vd?u.mapping=Vs:d===_d&&(u.mapping=Gs),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===vd||d===_d)if(e.has(u)){const h=e.get(u).texture;return n(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const g=new z0(h.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",a),n(g.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Os=4,Cm=[.125,.215,.35,.446,.526,.582],Wr=20,ed=new Dg,bm=new St;let td=null,nd=0,id=0,rd=!1;const Vr=(1+Math.sqrt(5))/2,Is=1/Vr,Pm=[new J(-Vr,Is,0),new J(Vr,Is,0),new J(-Is,0,Vr),new J(Is,0,Vr),new J(0,Vr,-Is),new J(0,Vr,Is),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Nm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,a=100){td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(td,nd,id),this._renderer.xr.enabled=rd,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Go,format:ci,colorSpace:Xs,depthBuffer:!1},a=Lm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,n,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=WS(l)),this._blurMaterial=jS(l,e,n)}return a}_compileMaterial(e){const n=new Vn(this._lodPlanes[0],e);this._renderer.compile(n,ed)}_sceneToCubeUV(e,n,r,a){const d=new Qn(90,1,n,r),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,x=_.toneMapping;_.getClearColor(bm),_.toneMapping=_r,_.autoClear=!1;const E=new Fs({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),M=new Vn(new Xo,E);let T=!1;const v=e.background;v?v.isColor&&(E.color.copy(v),e.background=null,T=!0):(E.color.copy(bm),T=!0);for(let m=0;m<6;m++){const L=m%3;L===0?(d.up.set(0,h[m],0),d.lookAt(g[m],0,0)):L===1?(d.up.set(0,0,h[m]),d.lookAt(0,g[m],0)):(d.up.set(0,h[m],0),d.lookAt(0,0,g[m]));const P=this._cubeSize;Al(a,L*P,m>2?P:0,P,P),_.setRenderTarget(a),T&&_.render(M,d),_.render(e,d)}M.geometry.dispose(),M.material.dispose(),_.toneMapping=x,_.autoClear=y,e.background=v}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===Vs||e.mapping===Gs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dm());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Vn(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Al(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(u,ed)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Pm[(a-l-1)%Pm.length];this._blur(e,l-1,l,u,d)}n.autoClear=r}_blur(e,n,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,n,r,a,l,u,d){const h=this._renderer,g=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,y=new Vn(this._lodPlanes[a],g),x=g.uniforms,E=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*Wr-1),T=l/M,v=isFinite(l)?1+Math.floor(_*T):Wr;v>Wr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Wr}`);const m=[];let L=0;for(let U=0;U<Wr;++U){const z=U/T,N=Math.exp(-z*z/2);m.push(N),U===0?L+=N:U<v&&(L+=2*N)}for(let U=0;U<m.length;U++)m[U]=m[U]/L;x.envMap.value=e.texture,x.samples.value=v,x.weights.value=m,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=M,x.mipInt.value=P-r;const C=this._sizeLods[a],O=3*C*(a>P-Os?a-P+Os:0),D=4*(this._cubeSize-C);Al(n,O,D,3*C,2*C),h.setRenderTarget(n),h.render(y,ed)}}function WS(s){const e=[],n=[],r=[];let a=s;const l=s-Os+1+Cm.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);n.push(d);let h=1/d;u>s-Os?h=Cm[u-s+Os-1]:u===0&&(h=0),r.push(h);const g=1/(d-2),_=-g,y=1+g,x=[_,_,y,_,y,y,_,_,y,y,_,y],E=6,M=6,T=3,v=2,m=1,L=new Float32Array(T*M*E),P=new Float32Array(v*M*E),C=new Float32Array(m*M*E);for(let D=0;D<E;D++){const U=D%3*2/3-1,z=D>2?0:-1,N=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];L.set(N,T*M*D),P.set(x,v*M*D);const A=[D,D,D,D,D,D];C.set(A,m*M*D)}const O=new An;O.setAttribute("position",new ui(L,T)),O.setAttribute("uv",new ui(P,v)),O.setAttribute("faceIndex",new ui(C,m)),e.push(O),a>Os&&a--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Lm(s,e,n){const r=new qr(s,e,n);return r.texture.mapping=Vl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Al(s,e,n,r,a){s.viewport.set(e,n,r,a),s.scissor.set(e,n,r,a)}function jS(s,e,n){const r=new Float32Array(Wr),a=new J(0,1,0);return new yr({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:hf(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Dm(){return new yr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Im(){return new yr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function XS(s){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const h=d.mapping,g=h===vd||h===_d,_=h===Vs||h===Gs;if(g||_){let y=e.get(d);const x=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Nm(s)),y=g?n.fromEquirectangular(d,y):n.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{const E=d.image;return g&&E&&E.height>0||_&&E&&a(E)?(n===null&&(n=new Nm(s)),y=g?n.fromEquirectangular(d):n.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",l),y.texture):null}}}return d}function a(d){let h=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&h++;return h===g}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function $S(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&Us("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function qS(s,e,n,r){const a={},l=new WeakMap;function u(y){const x=y.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",u),delete a[x.id];const E=l.get(x);E&&(e.remove(E),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function d(y,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,n.memory.geometries++),x}function h(y){const x=y.attributes;for(const E in x)e.update(x[E],s.ARRAY_BUFFER)}function g(y){const x=[],E=y.index,M=y.attributes.position;let T=0;if(E!==null){const L=E.array;T=E.version;for(let P=0,C=L.length;P<C;P+=3){const O=L[P+0],D=L[P+1],U=L[P+2];x.push(O,D,D,U,U,O)}}else if(M!==void 0){const L=M.array;T=M.version;for(let P=0,C=L.length/3-1;P<C;P+=3){const O=P+0,D=P+1,U=P+2;x.push(O,D,D,U,U,O)}}else return;const v=new(xg(x)?Tg:Mg)(x,1);v.version=T;const m=l.get(y);m&&e.remove(m),l.set(y,v)}function _(y){const x=l.get(y);if(x){const E=y.index;E!==null&&x.version<E.version&&g(y)}else g(y);return l.get(y)}return{get:d,update:h,getWireframeAttribute:_}}function YS(s,e,n){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function h(x,E){s.drawElements(r,E,l,x*u),n.update(E,r,1)}function g(x,E,M){M!==0&&(s.drawElementsInstanced(r,E,l,x*u,M),n.update(E,r,M))}function _(x,E,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,l,x,0,M);let v=0;for(let m=0;m<M;m++)v+=E[m];n.update(v,r,1)}function y(x,E,M,T){if(M===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<x.length;m++)g(x[m]/u,E[m],T[m]);else{v.multiDrawElementsInstancedWEBGL(r,E,0,l,x,0,T,0,M);let m=0;for(let L=0;L<M;L++)m+=E[L]*T[L];n.update(m,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=y}function KS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=d*(l/3);break;case s.LINES:n.lines+=d*(l/2);break;case s.LINE_STRIP:n.lines+=d*(l-1);break;case s.LINE_LOOP:n.lines+=d*l;break;case s.POINTS:n.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function ZS(s,e,n){const r=new WeakMap,a=new jt;function l(u,d,h){const g=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==y){let N=function(){U.dispose(),r.delete(d),d.removeEventListener("dispose",N)};x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],m=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let P=0;E===!0&&(P=1),M===!0&&(P=2),T===!0&&(P=3);let C=d.attributes.position.count*P,O=1;C>e.maxTextureSize&&(O=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const D=new Float32Array(C*O*4*y),U=new Sg(D,C,O,y);U.type=yi,U.needsUpdate=!0;const z=P*4;for(let A=0;A<y;A++){const k=v[A],ee=m[A],X=L[A],re=C*O*4*A;for(let me=0;me<k.count;me++){const ae=me*z;E===!0&&(a.fromBufferAttribute(k,me),D[re+ae+0]=a.x,D[re+ae+1]=a.y,D[re+ae+2]=a.z,D[re+ae+3]=0),M===!0&&(a.fromBufferAttribute(ee,me),D[re+ae+4]=a.x,D[re+ae+5]=a.y,D[re+ae+6]=a.z,D[re+ae+7]=0),T===!0&&(a.fromBufferAttribute(X,me),D[re+ae+8]=a.x,D[re+ae+9]=a.y,D[re+ae+10]=a.z,D[re+ae+11]=X.itemSize===4?a.w:1)}}x={count:y,texture:U,size:new _t(C,O)},r.set(d,x),d.addEventListener("dispose",N)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let E=0;for(let T=0;T<g.length;T++)E+=g[T];const M=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",M),h.getUniforms().setValue(s,"morphTargetInfluences",g)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,n),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function QS(s,e,n,r){let a=new WeakMap;function l(h){const g=r.render.frame,_=h.geometry,y=e.get(h,_);if(a.get(y)!==g&&(e.update(y),a.set(y,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==g&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,g))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==g&&(x.update(),a.set(x,g))}return y}function u(){a=new WeakMap}function d(h){const g=h.target;g.removeEventListener("dispose",d),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:l,dispose:u}}const Ug=new wn,Um=new bg(1,1),Fg=new Sg,Og=new T0,kg=new Rg,Fm=[],Om=[],km=new Float32Array(16),Bm=new Float32Array(9),zm=new Float32Array(4);function Zs(s,e,n){const r=s[0];if(r<=0||r>0)return s;const a=e*n;let l=Fm[a];if(l===void 0&&(l=new Float32Array(a),Fm[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=n,s[u].toArray(l,d)}return l}function Jt(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function en(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function jl(s,e){let n=Om[e];n===void 0&&(n=new Int32Array(e),Om[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function JS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function eE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2fv(this.addr,e),en(n,e)}}function tE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;s.uniform3fv(this.addr,e),en(n,e)}}function nE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4fv(this.addr,e),en(n,e)}}function iE(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;zm.set(r),s.uniformMatrix2fv(this.addr,!1,zm),en(n,r)}}function rE(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;Bm.set(r),s.uniformMatrix3fv(this.addr,!1,Bm),en(n,r)}}function sE(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;km.set(r),s.uniformMatrix4fv(this.addr,!1,km),en(n,r)}}function oE(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function aE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2iv(this.addr,e),en(n,e)}}function lE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;s.uniform3iv(this.addr,e),en(n,e)}}function cE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4iv(this.addr,e),en(n,e)}}function uE(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function dE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2uiv(this.addr,e),en(n,e)}}function fE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;s.uniform3uiv(this.addr,e),en(n,e)}}function hE(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4uiv(this.addr,e),en(n,e)}}function pE(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Um.compareFunction=_g,l=Um):l=Ug,n.setTexture2D(e||l,a)}function mE(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||Og,a)}function gE(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||kg,a)}function vE(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||Fg,a)}function _E(s){switch(s){case 5126:return JS;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return rE;case 35676:return sE;case 5124:case 35670:return oE;case 35667:case 35671:return aE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return uE;case 36294:return dE;case 36295:return fE;case 36296:return hE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return vE}}function xE(s,e){s.uniform1fv(this.addr,e)}function yE(s,e){const n=Zs(e,this.size,2);s.uniform2fv(this.addr,n)}function SE(s,e){const n=Zs(e,this.size,3);s.uniform3fv(this.addr,n)}function EE(s,e){const n=Zs(e,this.size,4);s.uniform4fv(this.addr,n)}function ME(s,e){const n=Zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function TE(s,e){const n=Zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function wE(s,e){const n=Zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function AE(s,e){s.uniform1iv(this.addr,e)}function RE(s,e){s.uniform2iv(this.addr,e)}function CE(s,e){s.uniform3iv(this.addr,e)}function bE(s,e){s.uniform4iv(this.addr,e)}function PE(s,e){s.uniform1uiv(this.addr,e)}function NE(s,e){s.uniform2uiv(this.addr,e)}function LE(s,e){s.uniform3uiv(this.addr,e)}function DE(s,e){s.uniform4uiv(this.addr,e)}function IE(s,e,n){const r=this.cache,a=e.length,l=jl(n,a);Jt(r,l)||(s.uniform1iv(this.addr,l),en(r,l));for(let u=0;u!==a;++u)n.setTexture2D(e[u]||Ug,l[u])}function UE(s,e,n){const r=this.cache,a=e.length,l=jl(n,a);Jt(r,l)||(s.uniform1iv(this.addr,l),en(r,l));for(let u=0;u!==a;++u)n.setTexture3D(e[u]||Og,l[u])}function FE(s,e,n){const r=this.cache,a=e.length,l=jl(n,a);Jt(r,l)||(s.uniform1iv(this.addr,l),en(r,l));for(let u=0;u!==a;++u)n.setTextureCube(e[u]||kg,l[u])}function OE(s,e,n){const r=this.cache,a=e.length,l=jl(n,a);Jt(r,l)||(s.uniform1iv(this.addr,l),en(r,l));for(let u=0;u!==a;++u)n.setTexture2DArray(e[u]||Fg,l[u])}function kE(s){switch(s){case 5126:return xE;case 35664:return yE;case 35665:return SE;case 35666:return EE;case 35674:return ME;case 35675:return TE;case 35676:return wE;case 5124:case 35670:return AE;case 35667:case 35671:return RE;case 35668:case 35672:return CE;case 35669:case 35673:return bE;case 5125:return PE;case 36294:return NE;case 36295:return LE;case 36296:return DE;case 35678:case 36198:case 36298:case 36306:case 35682:return IE;case 35679:case 36299:case 36307:return UE;case 35680:case 36300:case 36308:case 36293:return FE;case 36289:case 36303:case 36311:case 36292:return OE}}class BE{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=_E(n.type)}}class zE{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=kE(n.type)}}class HE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,n[d.id],r)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function Hm(s,e){s.seq.push(e),s.map[e.id]=e}function VE(s,e,n){const r=s.name,a=r.length;for(sd.lastIndex=0;;){const l=sd.exec(r),u=sd.lastIndex;let d=l[1];const h=l[2]==="]",g=l[3];if(h&&(d=d|0),g===void 0||g==="["&&u+2===a){Hm(n,g===void 0?new BE(d,s,e):new zE(d,s,e));break}else{let y=n.map[d];y===void 0&&(y=new HE(d),Hm(n,y)),n=y}}}class Il{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(n,a),u=e.getUniformLocation(n,l.name);VE(l,u,this)}}setValue(e,n,r,a){const l=this.map[n];l!==void 0&&l.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let l=0,u=n.length;l!==u;++l){const d=n[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in n&&r.push(u)}return r}}function Vm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const GE=37297;let WE=0;function jE(s,e){const n=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,n.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${n[u]}`)}return r.join(`
`)}const Gm=new lt;function XE(s){Rt._getMatrix(Gm,Rt.workingColorSpace,s);const e=`mat3( ${Gm.elements.map(n=>n.toFixed(4))} )`;switch(Rt.getTransfer(s)){case Ul:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wm(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return n.toUpperCase()+`

`+a+`

`+jE(s.getShaderSource(e),u)}else return a}function $E(s,e){const n=XE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function qE(s,e){let n;switch(e){case K_:n="Linear";break;case Z_:n="Reinhard";break;case Q_:n="Cineon";break;case J_:n="ACESFilmic";break;case t0:n="AgX";break;case n0:n="Neutral";break;case e0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Rl=new J;function YE(){Rt.getLuminanceCoefficients(Rl);const s=Rl.x.toFixed(4),e=Rl.y.toFixed(4),n=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function ZE(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function QE(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),n[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return n}function zo(s){return s!==""}function jm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(s){return s.replace(JE,tM)}const eM=new Map;function tM(s,e){let n=ct[e];if(n===void 0){const r=eM.get(e);if(r!==void 0)n=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Yd(n)}const nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(s){return s.replace(nM,iM)}function iM(s,e,n,r){let a="";for(let l=parseInt(e);l<parseInt(n);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function qm(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===sg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===b_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function sM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function aM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case og:e="ENVMAP_BLENDING_MULTIPLY";break;case q_:e="ENVMAP_BLENDING_MIX";break;case Y_:e="ENVMAP_BLENDING_ADD";break}return e}function lM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function cM(s,e,n,r){const a=s.getContext(),l=n.defines;let u=n.vertexShader,d=n.fragmentShader;const h=rM(n),g=sM(n),_=oM(n),y=aM(n),x=lM(n),E=KE(n),M=ZE(l),T=a.createProgram();let v,m,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(zo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(v=[qm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[qm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",n.envMap?"#define "+y:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?ct.tonemapping_pars_fragment:"",n.toneMapping!==_r?qE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,$E("linearToOutputTexel",n.outputColorSpace),YE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zo).join(`
`)),u=Yd(u),u=jm(u,n),u=Xm(u,n),d=Yd(d),d=jm(d,n),d=Xm(d,n),u=$m(u),d=$m(d),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",n.glslVersion===Kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const P=L+v+u,C=L+m+d,O=Vm(a,a.VERTEX_SHADER,P),D=Vm(a,a.FRAGMENT_SHADER,C);a.attachShader(T,O),a.attachShader(T,D),n.index0AttributeName!==void 0?a.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function U(k){if(s.debug.checkShaderErrors){const ee=a.getProgramInfoLog(T).trim(),X=a.getShaderInfoLog(O).trim(),re=a.getShaderInfoLog(D).trim();let me=!0,ae=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(me=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,T,O,D);else{const ge=Wm(a,O,"vertex"),V=Wm(a,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ee+`
`+ge+`
`+V)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(X===""||re==="")&&(ae=!1);ae&&(k.diagnostics={runnable:me,programLog:ee,vertexShader:{log:X,prefix:v},fragmentShader:{log:re,prefix:m}})}a.deleteShader(O),a.deleteShader(D),z=new Il(a,T),N=QE(a,T)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let N;this.getAttributes=function(){return N===void 0&&U(this),N};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(T,GE)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=WE++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=D,this}let uM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new fM(e),n.set(e,r)),r}}class fM{constructor(e){this.id=uM++,this.code=e,this.usedTimes=0}}function hM(s,e,n,r,a,l,u){const d=new lf,h=new dM,g=new Set,_=[],y=a.logarithmicDepthBuffer,x=a.vertexTextures;let E=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return g.add(N),N===0?"uv":`uv${N}`}function v(N,A,k,ee,X){const re=ee.fog,me=X.geometry,ae=N.isMeshStandardMaterial?ee.environment:null,ge=(N.isMeshStandardMaterial?n:e).get(N.envMap||ae),V=ge&&ge.mapping===Vl?ge.image.height:null,K=M[N.type];N.precision!==null&&(E=a.getMaxPrecision(N.precision),E!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",E,"instead."));const se=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,F=se!==void 0?se.length:0;let q=0;me.morphAttributes.position!==void 0&&(q=1),me.morphAttributes.normal!==void 0&&(q=2),me.morphAttributes.color!==void 0&&(q=3);let Re,j,W,ce;if(K){const Et=vi[K];Re=Et.vertexShader,j=Et.fragmentShader}else Re=N.vertexShader,j=N.fragmentShader,h.update(N),W=h.getVertexShaderID(N),ce=h.getFragmentShaderID(N);const fe=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),pe=X.isInstancedMesh===!0,Ce=X.isBatchedMesh===!0,pt=!!N.map,at=!!N.matcap,wt=!!ge,G=!!N.aoMap,ln=!!N.lightMap,mt=!!N.bumpMap,dt=!!N.normalMap,Ye=!!N.displacementMap,bt=!!N.emissiveMap,je=!!N.metalnessMap,I=!!N.roughnessMap,R=N.anisotropy>0,le=N.clearcoat>0,xe=N.dispersion>0,Se=N.iridescence>0,ve=N.sheen>0,Xe=N.transmission>0,be=R&&!!N.anisotropyMap,Oe=le&&!!N.clearcoatMap,ut=le&&!!N.clearcoatNormalMap,we=le&&!!N.clearcoatRoughnessMap,Be=Se&&!!N.iridescenceMap,Ze=Se&&!!N.iridescenceThicknessMap,tt=ve&&!!N.sheenColorMap,ze=ve&&!!N.sheenRoughnessMap,ft=!!N.specularMap,rt=!!N.specularColorMap,Ct=!!N.specularIntensityMap,Y=Xe&&!!N.transmissionMap,Pe=Xe&&!!N.thicknessMap,he=!!N.gradientMap,_e=!!N.alphaMap,Ie=N.alphaTest>0,De=!!N.alphaHash,st=!!N.extensions;let It=_r;N.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(It=s.toneMapping);const Yt={shaderID:K,shaderType:N.type,shaderName:N.name,vertexShader:Re,fragmentShader:j,defines:N.defines,customVertexShaderID:W,customFragmentShaderID:ce,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:E,batching:Ce,batchingColor:Ce&&X._colorsTexture!==null,instancing:pe,instancingColor:pe&&X.instanceColor!==null,instancingMorph:pe&&X.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Xs,alphaToCoverage:!!N.alphaToCoverage,map:pt,matcap:at,envMap:wt,envMapMode:wt&&ge.mapping,envMapCubeUVHeight:V,aoMap:G,lightMap:ln,bumpMap:mt,normalMap:dt,displacementMap:x&&Ye,emissiveMap:bt,normalMapObjectSpace:dt&&N.normalMapType===o0,normalMapTangentSpace:dt&&N.normalMapType===vg,metalnessMap:je,roughnessMap:I,anisotropy:R,anisotropyMap:be,clearcoat:le,clearcoatMap:Oe,clearcoatNormalMap:ut,clearcoatRoughnessMap:we,dispersion:xe,iridescence:Se,iridescenceMap:Be,iridescenceThicknessMap:Ze,sheen:ve,sheenColorMap:tt,sheenRoughnessMap:ze,specularMap:ft,specularColorMap:rt,specularIntensityMap:Ct,transmission:Xe,transmissionMap:Y,thicknessMap:Pe,gradientMap:he,opaque:N.transparent===!1&&N.blending===ks&&N.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ie,alphaHash:De,combine:N.combine,mapUv:pt&&T(N.map.channel),aoMapUv:G&&T(N.aoMap.channel),lightMapUv:ln&&T(N.lightMap.channel),bumpMapUv:mt&&T(N.bumpMap.channel),normalMapUv:dt&&T(N.normalMap.channel),displacementMapUv:Ye&&T(N.displacementMap.channel),emissiveMapUv:bt&&T(N.emissiveMap.channel),metalnessMapUv:je&&T(N.metalnessMap.channel),roughnessMapUv:I&&T(N.roughnessMap.channel),anisotropyMapUv:be&&T(N.anisotropyMap.channel),clearcoatMapUv:Oe&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:ut&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:ze&&T(N.sheenRoughnessMap.channel),specularMapUv:ft&&T(N.specularMap.channel),specularColorMapUv:rt&&T(N.specularColorMap.channel),specularIntensityMapUv:Ct&&T(N.specularIntensityMap.channel),transmissionMapUv:Y&&T(N.transmissionMap.channel),thicknessMapUv:Pe&&T(N.thicknessMap.channel),alphaMapUv:_e&&T(N.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(dt||R),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!me.attributes.uv&&(pt||_e),fog:!!re,useFog:N.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:ie,skinning:X.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:pt&&N.map.isVideoTexture===!0&&Rt.getTransfer(N.map.colorSpace)===Pt,decodeVideoTextureEmissive:bt&&N.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(N.emissiveMap.colorSpace)===Pt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===_i,flipSided:N.side===Un,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:st&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&N.extensions.multiDraw===!0||Ce)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Yt.vertexUv1s=g.has(1),Yt.vertexUv2s=g.has(2),Yt.vertexUv3s=g.has(3),g.clear(),Yt}function m(N){const A=[];if(N.shaderID?A.push(N.shaderID):(A.push(N.customVertexShaderID),A.push(N.customFragmentShaderID)),N.defines!==void 0)for(const k in N.defines)A.push(k),A.push(N.defines[k]);return N.isRawShaderMaterial===!1&&(L(A,N),P(A,N),A.push(s.outputColorSpace)),A.push(N.customProgramCacheKey),A.join()}function L(N,A){N.push(A.precision),N.push(A.outputColorSpace),N.push(A.envMapMode),N.push(A.envMapCubeUVHeight),N.push(A.mapUv),N.push(A.alphaMapUv),N.push(A.lightMapUv),N.push(A.aoMapUv),N.push(A.bumpMapUv),N.push(A.normalMapUv),N.push(A.displacementMapUv),N.push(A.emissiveMapUv),N.push(A.metalnessMapUv),N.push(A.roughnessMapUv),N.push(A.anisotropyMapUv),N.push(A.clearcoatMapUv),N.push(A.clearcoatNormalMapUv),N.push(A.clearcoatRoughnessMapUv),N.push(A.iridescenceMapUv),N.push(A.iridescenceThicknessMapUv),N.push(A.sheenColorMapUv),N.push(A.sheenRoughnessMapUv),N.push(A.specularMapUv),N.push(A.specularColorMapUv),N.push(A.specularIntensityMapUv),N.push(A.transmissionMapUv),N.push(A.thicknessMapUv),N.push(A.combine),N.push(A.fogExp2),N.push(A.sizeAttenuation),N.push(A.morphTargetsCount),N.push(A.morphAttributeCount),N.push(A.numDirLights),N.push(A.numPointLights),N.push(A.numSpotLights),N.push(A.numSpotLightMaps),N.push(A.numHemiLights),N.push(A.numRectAreaLights),N.push(A.numDirLightShadows),N.push(A.numPointLightShadows),N.push(A.numSpotLightShadows),N.push(A.numSpotLightShadowsWithMaps),N.push(A.numLightProbes),N.push(A.shadowMapType),N.push(A.toneMapping),N.push(A.numClippingPlanes),N.push(A.numClipIntersection),N.push(A.depthPacking)}function P(N,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),N.push(d.mask)}function C(N){const A=M[N.type];let k;if(A){const ee=vi[A];k=F0.clone(ee.uniforms)}else k=N.uniforms;return k}function O(N,A){let k;for(let ee=0,X=_.length;ee<X;ee++){const re=_[ee];if(re.cacheKey===A){k=re,++k.usedTimes;break}}return k===void 0&&(k=new cM(s,A,N,l),_.push(k)),k}function D(N){if(--N.usedTimes===0){const A=_.indexOf(N);_[A]=_[_.length-1],_.pop(),N.destroy()}}function U(N){h.remove(N)}function z(){h.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:C,acquireProgram:O,releaseProgram:D,releaseShaderCache:U,programs:_,dispose:z}}function pM(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:n,remove:r,update:a,dispose:l}}function mM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Km(){const s=[];let e=0;const n=[],r=[],a=[];function l(){e=0,n.length=0,r.length=0,a.length=0}function u(y,x,E,M,T,v){let m=s[e];return m===void 0?(m={id:y.id,object:y,geometry:x,material:E,groupOrder:M,renderOrder:y.renderOrder,z:T,group:v},s[e]=m):(m.id=y.id,m.object=y,m.geometry=x,m.material=E,m.groupOrder=M,m.renderOrder=y.renderOrder,m.z=T,m.group=v),e++,m}function d(y,x,E,M,T,v){const m=u(y,x,E,M,T,v);E.transmission>0?r.push(m):E.transparent===!0?a.push(m):n.push(m)}function h(y,x,E,M,T,v){const m=u(y,x,E,M,T,v);E.transmission>0?r.unshift(m):E.transparent===!0?a.unshift(m):n.unshift(m)}function g(y,x){n.length>1&&n.sort(y||mM),r.length>1&&r.sort(x||Ym),a.length>1&&a.sort(x||Ym)}function _(){for(let y=e,x=s.length;y<x;y++){const E=s[y];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:r,transparent:a,init:l,push:d,unshift:h,finish:_,sort:g}}function gM(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new Km,s.set(r,[u])):a>=l.length?(u=new Km,l.push(u)):u=l[a],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function vM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new St};break;case"SpotLight":n={position:new J,direction:new J,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new St,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new St,groundColor:new St};break;case"RectAreaLight":n={color:new St,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=n,n}}}function _M(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let xM=0;function yM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function SM(s){const e=new vM,n=_M(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new J);const a=new J,l=new Nt,u=new Nt;function d(g){let _=0,y=0,x=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let E=0,M=0,T=0,v=0,m=0,L=0,P=0,C=0,O=0,D=0,U=0;g.sort(yM);for(let N=0,A=g.length;N<A;N++){const k=g[N],ee=k.color,X=k.intensity,re=k.distance,me=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)_+=ee.r*X,y+=ee.g*X,x+=ee.b*X;else if(k.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(k.sh.coefficients[ae],X);U++}else if(k.isDirectionalLight){const ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ge=k.shadow,V=n.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,r.directionalShadow[E]=V,r.directionalShadowMap[E]=me,r.directionalShadowMatrix[E]=k.shadow.matrix,L++}r.directional[E]=ae,E++}else if(k.isSpotLight){const ae=e.get(k);ae.position.setFromMatrixPosition(k.matrixWorld),ae.color.copy(ee).multiplyScalar(X),ae.distance=re,ae.coneCos=Math.cos(k.angle),ae.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ae.decay=k.decay,r.spot[T]=ae;const ge=k.shadow;if(k.map&&(r.spotLightMap[O]=k.map,O++,ge.updateMatrices(k),k.castShadow&&D++),r.spotLightMatrix[T]=ge.matrix,k.castShadow){const V=n.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,r.spotShadow[T]=V,r.spotShadowMap[T]=me,C++}T++}else if(k.isRectAreaLight){const ae=e.get(k);ae.color.copy(ee).multiplyScalar(X),ae.halfWidth.set(k.width*.5,0,0),ae.halfHeight.set(0,k.height*.5,0),r.rectArea[v]=ae,v++}else if(k.isPointLight){const ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),ae.distance=k.distance,ae.decay=k.decay,k.castShadow){const ge=k.shadow,V=n.get(k);V.shadowIntensity=ge.intensity,V.shadowBias=ge.bias,V.shadowNormalBias=ge.normalBias,V.shadowRadius=ge.radius,V.shadowMapSize=ge.mapSize,V.shadowCameraNear=ge.camera.near,V.shadowCameraFar=ge.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=me,r.pointShadowMatrix[M]=k.shadow.matrix,P++}r.point[M]=ae,M++}else if(k.isHemisphereLight){const ae=e.get(k);ae.skyColor.copy(k.color).multiplyScalar(X),ae.groundColor.copy(k.groundColor).multiplyScalar(X),r.hemi[m]=ae,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=y,r.ambient[2]=x;const z=r.hash;(z.directionalLength!==E||z.pointLength!==M||z.spotLength!==T||z.rectAreaLength!==v||z.hemiLength!==m||z.numDirectionalShadows!==L||z.numPointShadows!==P||z.numSpotShadows!==C||z.numSpotMaps!==O||z.numLightProbes!==U)&&(r.directional.length=E,r.spot.length=T,r.rectArea.length=v,r.point.length=M,r.hemi.length=m,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=C+O-D,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=D,r.numLightProbes=U,z.directionalLength=E,z.pointLength=M,z.spotLength=T,z.rectAreaLength=v,z.hemiLength=m,z.numDirectionalShadows=L,z.numPointShadows=P,z.numSpotShadows=C,z.numSpotMaps=O,z.numLightProbes=U,r.version=xM++)}function h(g,_){let y=0,x=0,E=0,M=0,T=0;const v=_.matrixWorldInverse;for(let m=0,L=g.length;m<L;m++){const P=g[m];if(P.isDirectionalLight){const C=r.directional[y];C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(v),y++}else if(P.isSpotLight){const C=r.spot[E];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(v),C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(v),E++}else if(P.isRectAreaLight){const C=r.rectArea[M];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(v),u.identity(),l.copy(P.matrixWorld),l.premultiply(v),u.extractRotation(l),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),M++}else if(P.isPointLight){const C=r.point[x];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(v),x++}else if(P.isHemisphereLight){const C=r.hemi[T];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(v),T++}}}return{setup:d,setupView:h,state:r}}function Zm(s){const e=new SM(s),n=[],r=[];function a(_){g.camera=_,n.length=0,r.length=0}function l(_){n.push(_)}function u(_){r.push(_)}function d(){e.setup(n)}function h(_){e.setupView(n,_)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:g,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function EM(s){let e=new WeakMap;function n(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Zm(s),e.set(a,[d])):l>=u.length?(d=new Zm(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:n,dispose:r}}const MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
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
}`;function wM(s,e,n){let r=new cf;const a=new _t,l=new _t,u=new jt,d=new Z0({depthPacking:s0}),h=new Q0,g={},_=n.maxTextureSize,y={[xr]:Un,[Un]:xr,[_i]:_i},x=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:MM,fragmentShader:TM}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const M=new An;M.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Vn(M,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sg;let m=this.type;this.render=function(D,U,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;const N=s.getRenderTarget(),A=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(vr),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const X=m!==ki&&this.type===ki,re=m===ki&&this.type!==ki;for(let me=0,ae=D.length;me<ae;me++){const ge=D[me],V=ge.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const K=V.getFrameExtents();if(a.multiply(K),l.copy(V.mapSize),(a.x>_||a.y>_)&&(a.x>_&&(l.x=Math.floor(_/K.x),a.x=l.x*K.x,V.mapSize.x=l.x),a.y>_&&(l.y=Math.floor(_/K.y),a.y=l.y*K.y,V.mapSize.y=l.y)),V.map===null||X===!0||re===!0){const F=this.type!==ki?{minFilter:Gn,magFilter:Gn}:{};V.map!==null&&V.map.dispose(),V.map=new qr(a.x,a.y,F),V.map.texture.name=ge.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const se=V.getViewportCount();for(let F=0;F<se;F++){const q=V.getViewport(F);u.set(l.x*q.x,l.y*q.y,l.x*q.z,l.y*q.w),ee.viewport(u),V.updateMatrices(ge,F),r=V.getFrustum(),C(U,z,V.camera,ge,this.type)}V.isPointLightShadow!==!0&&this.type===ki&&L(V,z),V.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(N,A,k)};function L(D,U){const z=e.update(T);x.defines.VSM_SAMPLES!==D.blurSamples&&(x.defines.VSM_SAMPLES=D.blurSamples,E.defines.VSM_SAMPLES=D.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new qr(a.x,a.y)),x.uniforms.shadow_pass.value=D.map.texture,x.uniforms.resolution.value=D.mapSize,x.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(U,null,z,x,T,null),E.uniforms.shadow_pass.value=D.mapPass.texture,E.uniforms.resolution.value=D.mapSize,E.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(U,null,z,E,T,null)}function P(D,U,z,N){let A=null;const k=z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(k!==void 0)A=k;else if(A=z.isPointLight===!0?h:d,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const ee=A.uuid,X=U.uuid;let re=g[ee];re===void 0&&(re={},g[ee]=re);let me=re[X];me===void 0&&(me=A.clone(),re[X]=me,U.addEventListener("dispose",O)),A=me}if(A.visible=U.visible,A.wireframe=U.wireframe,N===ki?A.side=U.shadowSide!==null?U.shadowSide:U.side:A.side=U.shadowSide!==null?U.shadowSide:y[U.side],A.alphaMap=U.alphaMap,A.alphaTest=U.alphaTest,A.map=U.map,A.clipShadows=U.clipShadows,A.clippingPlanes=U.clippingPlanes,A.clipIntersection=U.clipIntersection,A.displacementMap=U.displacementMap,A.displacementScale=U.displacementScale,A.displacementBias=U.displacementBias,A.wireframeLinewidth=U.wireframeLinewidth,A.linewidth=U.linewidth,z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ee=s.properties.get(A);ee.light=z}return A}function C(D,U,z,N,A){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&A===ki)&&(!D.frustumCulled||r.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,D.matrixWorld);const X=e.update(D),re=D.material;if(Array.isArray(re)){const me=X.groups;for(let ae=0,ge=me.length;ae<ge;ae++){const V=me[ae],K=re[V.materialIndex];if(K&&K.visible){const se=P(D,K,N,A);D.onBeforeShadow(s,D,U,z,X,se,V),s.renderBufferDirect(z,null,X,se,D,V),D.onAfterShadow(s,D,U,z,X,se,V)}}}else if(re.visible){const me=P(D,re,N,A);D.onBeforeShadow(s,D,U,z,X,me,null),s.renderBufferDirect(z,null,X,me,D,null),D.onAfterShadow(s,D,U,z,X,me,null)}}const ee=D.children;for(let X=0,re=ee.length;X<re;X++)C(ee[X],U,z,N,A)}function O(D){D.target.removeEventListener("dispose",O);for(const z in g){const N=g[z],A=D.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}const AM={[ud]:dd,[fd]:md,[hd]:gd,[Hs]:pd,[dd]:ud,[md]:fd,[gd]:hd,[pd]:Hs};function RM(s,e){function n(){let Y=!1;const Pe=new jt;let he=null;const _e=new jt(0,0,0,0);return{setMask:function(Ie){he!==Ie&&!Y&&(s.colorMask(Ie,Ie,Ie,Ie),he=Ie)},setLocked:function(Ie){Y=Ie},setClear:function(Ie,De,st,It,Yt){Yt===!0&&(Ie*=It,De*=It,st*=It),Pe.set(Ie,De,st,It),_e.equals(Pe)===!1&&(s.clearColor(Ie,De,st,It),_e.copy(Pe))},reset:function(){Y=!1,he=null,_e.set(-1,0,0,0)}}}function r(){let Y=!1,Pe=!1,he=null,_e=null,Ie=null;return{setReversed:function(De){if(Pe!==De){const st=e.get("EXT_clip_control");Pe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const It=Ie;Ie=null,this.setClear(It)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?fe(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(De){he!==De&&!Y&&(s.depthMask(De),he=De)},setFunc:function(De){if(Pe&&(De=AM[De]),_e!==De){switch(De){case ud:s.depthFunc(s.NEVER);break;case dd:s.depthFunc(s.ALWAYS);break;case fd:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case hd:s.depthFunc(s.EQUAL);break;case pd:s.depthFunc(s.GEQUAL);break;case md:s.depthFunc(s.GREATER);break;case gd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=De}},setLocked:function(De){Y=De},setClear:function(De){Ie!==De&&(Pe&&(De=1-De),s.clearDepth(De),Ie=De)},reset:function(){Y=!1,he=null,_e=null,Ie=null,Pe=!1}}}function a(){let Y=!1,Pe=null,he=null,_e=null,Ie=null,De=null,st=null,It=null,Yt=null;return{setTest:function(Et){Y||(Et?fe(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(Et){Pe!==Et&&!Y&&(s.stencilMask(Et),Pe=Et)},setFunc:function(Et,Rn,yn){(he!==Et||_e!==Rn||Ie!==yn)&&(s.stencilFunc(Et,Rn,yn),he=Et,_e=Rn,Ie=yn)},setOp:function(Et,Rn,yn){(De!==Et||st!==Rn||It!==yn)&&(s.stencilOp(Et,Rn,yn),De=Et,st=Rn,It=yn)},setLocked:function(Et){Y=Et},setClear:function(Et){Yt!==Et&&(s.clearStencil(Et),Yt=Et)},reset:function(){Y=!1,Pe=null,he=null,_e=null,Ie=null,De=null,st=null,It=null,Yt=null}}}const l=new n,u=new r,d=new a,h=new WeakMap,g=new WeakMap;let _={},y={},x=new WeakMap,E=[],M=null,T=!1,v=null,m=null,L=null,P=null,C=null,O=null,D=null,U=new St(0,0,0),z=0,N=!1,A=null,k=null,ee=null,X=null,re=null;const me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,ge=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(V)[1]),ae=ge>=1):V.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ae=ge>=2);let K=null,se={};const F=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Re=new jt().fromArray(F),j=new jt().fromArray(q);function W(Y,Pe,he,_e){const Ie=new Uint8Array(4),De=s.createTexture();s.bindTexture(Y,De),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<he;st++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Pe+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return De}const ce={};ce[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),fe(s.DEPTH_TEST),u.setFunc(Hs),mt(!1),dt(Wp),fe(s.CULL_FACE),G(vr);function fe(Y){_[Y]!==!0&&(s.enable(Y),_[Y]=!0)}function ie(Y){_[Y]!==!1&&(s.disable(Y),_[Y]=!1)}function pe(Y,Pe){return y[Y]!==Pe?(s.bindFramebuffer(Y,Pe),y[Y]=Pe,Y===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=Pe),Y===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ce(Y,Pe){let he=E,_e=!1;if(Y){he=x.get(Pe),he===void 0&&(he=[],x.set(Pe,he));const Ie=Y.textures;if(he.length!==Ie.length||he[0]!==s.COLOR_ATTACHMENT0){for(let De=0,st=Ie.length;De<st;De++)he[De]=s.COLOR_ATTACHMENT0+De;he.length=Ie.length,_e=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,_e=!0);_e&&s.drawBuffers(he)}function pt(Y){return M!==Y?(s.useProgram(Y),M=Y,!0):!1}const at={[Gr]:s.FUNC_ADD,[N_]:s.FUNC_SUBTRACT,[L_]:s.FUNC_REVERSE_SUBTRACT};at[D_]=s.MIN,at[I_]=s.MAX;const wt={[U_]:s.ZERO,[F_]:s.ONE,[O_]:s.SRC_COLOR,[ld]:s.SRC_ALPHA,[G_]:s.SRC_ALPHA_SATURATE,[H_]:s.DST_COLOR,[B_]:s.DST_ALPHA,[k_]:s.ONE_MINUS_SRC_COLOR,[cd]:s.ONE_MINUS_SRC_ALPHA,[V_]:s.ONE_MINUS_DST_COLOR,[z_]:s.ONE_MINUS_DST_ALPHA,[W_]:s.CONSTANT_COLOR,[j_]:s.ONE_MINUS_CONSTANT_COLOR,[X_]:s.CONSTANT_ALPHA,[$_]:s.ONE_MINUS_CONSTANT_ALPHA};function G(Y,Pe,he,_e,Ie,De,st,It,Yt,Et){if(Y===vr){T===!0&&(ie(s.BLEND),T=!1);return}if(T===!1&&(fe(s.BLEND),T=!0),Y!==P_){if(Y!==v||Et!==N){if((m!==Gr||C!==Gr)&&(s.blendEquation(s.FUNC_ADD),m=Gr,C=Gr),Et)switch(Y){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jp:s.blendFunc(s.ONE,s.ONE);break;case Xp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,P=null,O=null,D=null,U.set(0,0,0),z=0,v=Y,N=Et}return}Ie=Ie||Pe,De=De||he,st=st||_e,(Pe!==m||Ie!==C)&&(s.blendEquationSeparate(at[Pe],at[Ie]),m=Pe,C=Ie),(he!==L||_e!==P||De!==O||st!==D)&&(s.blendFuncSeparate(wt[he],wt[_e],wt[De],wt[st]),L=he,P=_e,O=De,D=st),(It.equals(U)===!1||Yt!==z)&&(s.blendColor(It.r,It.g,It.b,Yt),U.copy(It),z=Yt),v=Y,N=!1}function ln(Y,Pe){Y.side===_i?ie(s.CULL_FACE):fe(s.CULL_FACE);let he=Y.side===Un;Pe&&(he=!he),mt(he),Y.blending===ks&&Y.transparent===!1?G(vr):G(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const _e=Y.stencilWrite;d.setTest(_e),_e&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),bt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(Y){A!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),A=Y)}function dt(Y){Y!==R_?(fe(s.CULL_FACE),Y!==k&&(Y===Wp?s.cullFace(s.BACK):Y===C_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),k=Y}function Ye(Y){Y!==ee&&(ae&&s.lineWidth(Y),ee=Y)}function bt(Y,Pe,he){Y?(fe(s.POLYGON_OFFSET_FILL),(X!==Pe||re!==he)&&(s.polygonOffset(Pe,he),X=Pe,re=he)):ie(s.POLYGON_OFFSET_FILL)}function je(Y){Y?fe(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=s.TEXTURE0+me-1),K!==Y&&(s.activeTexture(Y),K=Y)}function R(Y,Pe,he){he===void 0&&(K===null?he=s.TEXTURE0+me-1:he=K);let _e=se[he];_e===void 0&&(_e={type:void 0,texture:void 0},se[he]=_e),(_e.type!==Y||_e.texture!==Pe)&&(K!==he&&(s.activeTexture(he),K=he),s.bindTexture(Y,Pe||ce[Y]),_e.type=Y,_e.texture=Pe)}function le(){const Y=se[K];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ze(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(Y){Re.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Re.copy(Y))}function ze(Y){j.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function ft(Y,Pe){let he=g.get(Pe);he===void 0&&(he=new WeakMap,g.set(Pe,he));let _e=he.get(Y);_e===void 0&&(_e=s.getUniformBlockIndex(Pe,Y.name),he.set(Y,_e))}function rt(Y,Pe){const _e=g.get(Pe).get(Y);h.get(Pe)!==_e&&(s.uniformBlockBinding(Pe,_e,Y.__bindingPointIndex),h.set(Pe,_e))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},K=null,se={},y={},x=new WeakMap,E=[],M=null,T=!1,v=null,m=null,L=null,P=null,C=null,O=null,D=null,U=new St(0,0,0),z=0,N=!1,A=null,k=null,ee=null,X=null,re=null,Re.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:fe,disable:ie,bindFramebuffer:pe,drawBuffers:Ce,useProgram:pt,setBlending:G,setMaterial:ln,setFlipSided:mt,setCullFace:dt,setLineWidth:Ye,setPolygonOffset:bt,setScissorTest:je,activeTexture:I,bindTexture:R,unbindTexture:le,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:Be,texImage3D:Ze,updateUBOMapping:ft,uniformBlockBinding:rt,texStorage2D:ut,texStorage3D:we,texSubImage2D:ve,texSubImage3D:Xe,compressedTexSubImage2D:be,compressedTexSubImage3D:Oe,scissor:tt,viewport:ze,reset:Ct}}function CM(s,e,n,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new _t,_=new WeakMap;let y;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,R){return E?new OffscreenCanvas(I,R):Ol("canvas")}function T(I,R,le){let xe=1;const Se=je(I);if((Se.width>le||Se.height>le)&&(xe=le/Math.max(Se.width,Se.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ve=Math.floor(xe*Se.width),Xe=Math.floor(xe*Se.height);y===void 0&&(y=M(ve,Xe));const be=R?M(ve,Xe):y;return be.width=ve,be.height=Xe,be.getContext("2d").drawImage(I,0,0,ve,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ve+"x"+Xe+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),I;return I}function v(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(I,R,le,xe,Se=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve=R;if(R===s.RED&&(le===s.FLOAT&&(ve=s.R32F),le===s.HALF_FLOAT&&(ve=s.R16F),le===s.UNSIGNED_BYTE&&(ve=s.R8)),R===s.RED_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.R8UI),le===s.UNSIGNED_SHORT&&(ve=s.R16UI),le===s.UNSIGNED_INT&&(ve=s.R32UI),le===s.BYTE&&(ve=s.R8I),le===s.SHORT&&(ve=s.R16I),le===s.INT&&(ve=s.R32I)),R===s.RG&&(le===s.FLOAT&&(ve=s.RG32F),le===s.HALF_FLOAT&&(ve=s.RG16F),le===s.UNSIGNED_BYTE&&(ve=s.RG8)),R===s.RG_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RG8UI),le===s.UNSIGNED_SHORT&&(ve=s.RG16UI),le===s.UNSIGNED_INT&&(ve=s.RG32UI),le===s.BYTE&&(ve=s.RG8I),le===s.SHORT&&(ve=s.RG16I),le===s.INT&&(ve=s.RG32I)),R===s.RGB_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),le===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),le===s.UNSIGNED_INT&&(ve=s.RGB32UI),le===s.BYTE&&(ve=s.RGB8I),le===s.SHORT&&(ve=s.RGB16I),le===s.INT&&(ve=s.RGB32I)),R===s.RGBA_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),le===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),le===s.UNSIGNED_INT&&(ve=s.RGBA32UI),le===s.BYTE&&(ve=s.RGBA8I),le===s.SHORT&&(ve=s.RGBA16I),le===s.INT&&(ve=s.RGBA32I)),R===s.RGB&&le===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),R===s.RGBA){const Xe=Se?Ul:Rt.getTransfer(xe);le===s.FLOAT&&(ve=s.RGBA32F),le===s.HALF_FLOAT&&(ve=s.RGBA16F),le===s.UNSIGNED_BYTE&&(ve=Xe===Pt?s.SRGB8_ALPHA8:s.RGBA8),le===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),le===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function C(I,R){let le;return I?R===null||R===$r||R===Ws?le=s.DEPTH24_STENCIL8:R===yi?le=s.DEPTH32F_STENCIL8:R===Ho&&(le=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===$r||R===Ws?le=s.DEPTH_COMPONENT24:R===yi?le=s.DEPTH_COMPONENT32F:R===Ho&&(le=s.DEPTH_COMPONENT16),le}function O(I,R){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==xi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function D(I){const R=I.target;R.removeEventListener("dispose",D),z(R),R.isVideoTexture&&_.delete(R)}function U(I){const R=I.target;R.removeEventListener("dispose",U),A(R)}function z(I){const R=r.get(I);if(R.__webglInit===void 0)return;const le=I.source,xe=x.get(le);if(xe){const Se=xe[R.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&N(I),Object.keys(xe).length===0&&x.delete(le)}r.remove(I)}function N(I){const R=r.get(I);s.deleteTexture(R.__webglTexture);const le=I.source,xe=x.get(le);delete xe[R.__cacheKey],u.memory.textures--}function A(I){const R=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(R.__webglFramebuffer[xe]))for(let Se=0;Se<R.__webglFramebuffer[xe].length;Se++)s.deleteFramebuffer(R.__webglFramebuffer[xe][Se]);else s.deleteFramebuffer(R.__webglFramebuffer[xe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[xe])}else{if(Array.isArray(R.__webglFramebuffer))for(let xe=0;xe<R.__webglFramebuffer.length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[xe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xe=0;xe<R.__webglColorRenderbuffer.length;xe++)R.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[xe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const le=I.textures;for(let xe=0,Se=le.length;xe<Se;xe++){const ve=r.get(le[xe]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),u.memory.textures--),r.remove(le[xe])}r.remove(I)}let k=0;function ee(){k=0}function X(){const I=k;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),k+=1,I}function re(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function me(I,R){const le=r.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.version>0&&le.__version!==I.version){const xe=I.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(le,I,R);return}}n.bindTexture(s.TEXTURE_2D,le.__webglTexture,s.TEXTURE0+R)}function ae(I,R){const le=r.get(I);if(I.version>0&&le.__version!==I.version){j(le,I,R);return}n.bindTexture(s.TEXTURE_2D_ARRAY,le.__webglTexture,s.TEXTURE0+R)}function ge(I,R){const le=r.get(I);if(I.version>0&&le.__version!==I.version){j(le,I,R);return}n.bindTexture(s.TEXTURE_3D,le.__webglTexture,s.TEXTURE0+R)}function V(I,R){const le=r.get(I);if(I.version>0&&le.__version!==I.version){W(le,I,R);return}n.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture,s.TEXTURE0+R)}const K={[xd]:s.REPEAT,[jr]:s.CLAMP_TO_EDGE,[yd]:s.MIRRORED_REPEAT},se={[Gn]:s.NEAREST,[i0]:s.NEAREST_MIPMAP_NEAREST,[tl]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[Cu]:s.LINEAR_MIPMAP_NEAREST,[Xr]:s.LINEAR_MIPMAP_LINEAR},F={[a0]:s.NEVER,[h0]:s.ALWAYS,[l0]:s.LESS,[_g]:s.LEQUAL,[c0]:s.EQUAL,[f0]:s.GEQUAL,[u0]:s.GREATER,[d0]:s.NOTEQUAL};function q(I,R){if(R.type===yi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xi||R.magFilter===Cu||R.magFilter===tl||R.magFilter===Xr||R.minFilter===xi||R.minFilter===Cu||R.minFilter===tl||R.minFilter===Xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,K[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,K[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,K[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,se[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,se[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,F[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==tl&&R.minFilter!==Xr||R.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Re(I,R){let le=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",D));const xe=R.source;let Se=x.get(xe);Se===void 0&&(Se={},x.set(xe,Se));const ve=re(R);if(ve!==I.__cacheKey){Se[ve]===void 0&&(Se[ve]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,le=!0),Se[ve].usedTimes++;const Xe=Se[I.__cacheKey];Xe!==void 0&&(Se[I.__cacheKey].usedTimes--,Xe.usedTimes===0&&N(R)),I.__cacheKey=ve,I.__webglTexture=Se[ve].texture}return le}function j(I,R,le){let xe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=s.TEXTURE_3D);const Se=Re(I,R),ve=R.source;n.bindTexture(xe,I.__webglTexture,s.TEXTURE0+le);const Xe=r.get(ve);if(ve.version!==Xe.__version||Se===!0){n.activeTexture(s.TEXTURE0+le);const be=Rt.getPrimaries(Rt.workingColorSpace),Oe=R.colorSpace===gr?null:Rt.getPrimaries(R.colorSpace),ut=R.colorSpace===gr||be===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let we=T(R.image,!1,a.maxTextureSize);we=bt(R,we);const Be=l.convert(R.format,R.colorSpace),Ze=l.convert(R.type);let tt=P(R.internalFormat,Be,Ze,R.colorSpace,R.isVideoTexture);q(xe,R);let ze;const ft=R.mipmaps,rt=R.isVideoTexture!==!0,Ct=Xe.__version===void 0||Se===!0,Y=ve.dataReady,Pe=O(R,we);if(R.isDepthTexture)tt=C(R.format===js,R.type),Ct&&(rt?n.texStorage2D(s.TEXTURE_2D,1,tt,we.width,we.height):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,Be,Ze,null));else if(R.isDataTexture)if(ft.length>0){rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,tt,ft[0].width,ft[0].height);for(let he=0,_e=ft.length;he<_e;he++)ze=ft[he],rt?Y&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Be,Ze,ze.data):n.texImage2D(s.TEXTURE_2D,he,tt,ze.width,ze.height,0,Be,Ze,ze.data);R.generateMipmaps=!1}else rt?(Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,tt,we.width,we.height),Y&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,Be,Ze,we.data)):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,Be,Ze,we.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){rt&&Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,tt,ft[0].width,ft[0].height,we.depth);for(let he=0,_e=ft.length;he<_e;he++)if(ze=ft[he],R.format!==ci)if(Be!==null)if(rt){if(Y)if(R.layerUpdates.size>0){const Ie=Rm(ze.width,ze.height,R.format,R.type);for(const De of R.layerUpdates){const st=ze.data.subarray(De*Ie/ze.data.BYTES_PER_ELEMENT,(De+1)*Ie/ze.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,De,ze.width,ze.height,1,Be,st)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ze.width,ze.height,we.depth,Be,ze.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,tt,ze.width,ze.height,we.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Y&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ze.width,ze.height,we.depth,Be,Ze,ze.data):n.texImage3D(s.TEXTURE_2D_ARRAY,he,tt,ze.width,ze.height,we.depth,0,Be,Ze,ze.data)}else{rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,tt,ft[0].width,ft[0].height);for(let he=0,_e=ft.length;he<_e;he++)ze=ft[he],R.format!==ci?Be!==null?rt?Y&&n.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Be,ze.data):n.compressedTexImage2D(s.TEXTURE_2D,he,tt,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Y&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Be,Ze,ze.data):n.texImage2D(s.TEXTURE_2D,he,tt,ze.width,ze.height,0,Be,Ze,ze.data)}else if(R.isDataArrayTexture)if(rt){if(Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,tt,we.width,we.height,we.depth),Y)if(R.layerUpdates.size>0){const he=Rm(we.width,we.height,R.format,R.type);for(const _e of R.layerUpdates){const Ie=we.data.subarray(_e*he/we.data.BYTES_PER_ELEMENT,(_e+1)*he/we.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,we.width,we.height,1,Be,Ze,Ie)}R.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Be,Ze,we.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,we.width,we.height,we.depth,0,Be,Ze,we.data);else if(R.isData3DTexture)rt?(Ct&&n.texStorage3D(s.TEXTURE_3D,Pe,tt,we.width,we.height,we.depth),Y&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Be,Ze,we.data)):n.texImage3D(s.TEXTURE_3D,0,tt,we.width,we.height,we.depth,0,Be,Ze,we.data);else if(R.isFramebufferTexture){if(Ct)if(rt)n.texStorage2D(s.TEXTURE_2D,Pe,tt,we.width,we.height);else{let he=we.width,_e=we.height;for(let Ie=0;Ie<Pe;Ie++)n.texImage2D(s.TEXTURE_2D,Ie,tt,he,_e,0,Be,Ze,null),he>>=1,_e>>=1}}else if(ft.length>0){if(rt&&Ct){const he=je(ft[0]);n.texStorage2D(s.TEXTURE_2D,Pe,tt,he.width,he.height)}for(let he=0,_e=ft.length;he<_e;he++)ze=ft[he],rt?Y&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,Be,Ze,ze):n.texImage2D(s.TEXTURE_2D,he,tt,Be,Ze,ze);R.generateMipmaps=!1}else if(rt){if(Ct){const he=je(we);n.texStorage2D(s.TEXTURE_2D,Pe,tt,he.width,he.height)}Y&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,Ze,we)}else n.texImage2D(s.TEXTURE_2D,0,tt,Be,Ze,we);v(R)&&m(xe),Xe.__version=ve.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function W(I,R,le){if(R.image.length!==6)return;const xe=Re(I,R),Se=R.source;n.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+le);const ve=r.get(Se);if(Se.version!==ve.__version||xe===!0){n.activeTexture(s.TEXTURE0+le);const Xe=Rt.getPrimaries(Rt.workingColorSpace),be=R.colorSpace===gr?null:Rt.getPrimaries(R.colorSpace),Oe=R.colorSpace===gr||Xe===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const ut=R.isCompressedTexture||R.image[0].isCompressedTexture,we=R.image[0]&&R.image[0].isDataTexture,Be=[];for(let _e=0;_e<6;_e++)!ut&&!we?Be[_e]=T(R.image[_e],!0,a.maxCubemapSize):Be[_e]=we?R.image[_e].image:R.image[_e],Be[_e]=bt(R,Be[_e]);const Ze=Be[0],tt=l.convert(R.format,R.colorSpace),ze=l.convert(R.type),ft=P(R.internalFormat,tt,ze,R.colorSpace),rt=R.isVideoTexture!==!0,Ct=ve.__version===void 0||xe===!0,Y=Se.dataReady;let Pe=O(R,Ze);q(s.TEXTURE_CUBE_MAP,R);let he;if(ut){rt&&Ct&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ft,Ze.width,Ze.height);for(let _e=0;_e<6;_e++){he=Be[_e].mipmaps;for(let Ie=0;Ie<he.length;Ie++){const De=he[Ie];R.format!==ci?tt!==null?rt?Y&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,0,0,De.width,De.height,tt,De.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,ft,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Y&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,0,0,De.width,De.height,tt,ze,De.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,ft,De.width,De.height,0,tt,ze,De.data)}}}else{if(he=R.mipmaps,rt&&Ct){he.length>0&&Pe++;const _e=je(Be[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ft,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){rt?Y&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Be[_e].width,Be[_e].height,tt,ze,Be[_e].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,Be[_e].width,Be[_e].height,0,tt,ze,Be[_e].data);for(let Ie=0;Ie<he.length;Ie++){const st=he[Ie].image[_e].image;rt?Y&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,0,0,st.width,st.height,tt,ze,st.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,ft,st.width,st.height,0,tt,ze,st.data)}}else{rt?Y&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,tt,ze,Be[_e]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,tt,ze,Be[_e]);for(let Ie=0;Ie<he.length;Ie++){const De=he[Ie];rt?Y&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,0,0,tt,ze,De.image[_e]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,ft,tt,ze,De.image[_e])}}}v(R)&&m(s.TEXTURE_CUBE_MAP),ve.__version=Se.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ce(I,R,le,xe,Se,ve){const Xe=l.convert(le.format,le.colorSpace),be=l.convert(le.type),Oe=P(le.internalFormat,Xe,be,le.colorSpace),ut=r.get(R),we=r.get(le);if(we.__renderTarget=R,!ut.__hasExternalTextures){const Be=Math.max(1,R.width>>ve),Ze=Math.max(1,R.height>>ve);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?n.texImage3D(Se,ve,Oe,Be,Ze,R.depth,0,Xe,be,null):n.texImage2D(Se,ve,Oe,Be,Ze,0,Xe,be,null)}n.bindFramebuffer(s.FRAMEBUFFER,I),dt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,Se,we.__webglTexture,0,mt(R)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,Se,we.__webglTexture,ve),n.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(I,R,le){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){const xe=R.depthTexture,Se=xe&&xe.isDepthTexture?xe.type:null,ve=C(R.stencilBuffer,Se),Xe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=mt(R);dt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,ve,R.width,R.height):le?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,ve,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ve,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,I)}else{const xe=R.textures;for(let Se=0;Se<xe.length;Se++){const ve=xe[Se],Xe=l.convert(ve.format,ve.colorSpace),be=l.convert(ve.type),Oe=P(ve.internalFormat,Xe,be,ve.colorSpace),ut=mt(R);le&&dt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Oe,R.width,R.height):dt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Oe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Oe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(R.depthTexture);xe.__renderTarget=R,(!xe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),me(R.depthTexture,0);const Se=xe.__webglTexture,ve=mt(R);if(R.depthTexture.format===Bs)dt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0);else if(R.depthTexture.format===js)dt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function pe(I){const R=r.get(I),le=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const xe=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){const Se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",Se)};xe.addEventListener("dispose",Se),R.__depthDisposeCallback=Se}R.__boundDepthTexture=xe}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");ie(R.__webglFramebuffer,I)}else if(le){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=s.createRenderbuffer(),fe(R.__webglDepthbuffer[xe],I,!1);else{const Se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,ve)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),fe(R.__webglDepthbuffer,I,!1);else{const xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Se)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(I,R,le){const xe=r.get(I);R!==void 0&&ce(xe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),le!==void 0&&pe(I)}function pt(I){const R=I.texture,le=r.get(I),xe=r.get(R);I.addEventListener("dispose",U);const Se=I.textures,ve=I.isWebGLCubeRenderTarget===!0,Xe=Se.length>1;if(Xe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=R.version,u.memory.textures++),ve){le.__webglFramebuffer=[];for(let be=0;be<6;be++)if(R.mipmaps&&R.mipmaps.length>0){le.__webglFramebuffer[be]=[];for(let Oe=0;Oe<R.mipmaps.length;Oe++)le.__webglFramebuffer[be][Oe]=s.createFramebuffer()}else le.__webglFramebuffer[be]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){le.__webglFramebuffer=[];for(let be=0;be<R.mipmaps.length;be++)le.__webglFramebuffer[be]=s.createFramebuffer()}else le.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let be=0,Oe=Se.length;be<Oe;be++){const ut=r.get(Se[be]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&dt(I)===!1){le.__webglMultisampledFramebuffer=s.createFramebuffer(),le.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let be=0;be<Se.length;be++){const Oe=Se[be];le.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,le.__webglColorRenderbuffer[be]);const ut=l.convert(Oe.format,Oe.colorSpace),we=l.convert(Oe.type),Be=P(Oe.internalFormat,ut,we,Oe.colorSpace,I.isXRRenderTarget===!0),Ze=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Be,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,le.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(le.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(le.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){n.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),q(s.TEXTURE_CUBE_MAP,R);for(let be=0;be<6;be++)if(R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)ce(le.__webglFramebuffer[be][Oe],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe);else ce(le.__webglFramebuffer[be],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(R)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Xe){for(let be=0,Oe=Se.length;be<Oe;be++){const ut=Se[be],we=r.get(ut);n.bindTexture(s.TEXTURE_2D,we.__webglTexture),q(s.TEXTURE_2D,ut),ce(le.__webglFramebuffer,I,ut,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,0),v(ut)&&m(s.TEXTURE_2D)}n.unbindTexture()}else{let be=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(be,xe.__webglTexture),q(be,R),R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)ce(le.__webglFramebuffer[Oe],I,R,s.COLOR_ATTACHMENT0,be,Oe);else ce(le.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,be,0);v(R)&&m(be),n.unbindTexture()}I.depthBuffer&&pe(I)}function at(I){const R=I.textures;for(let le=0,xe=R.length;le<xe;le++){const Se=R[le];if(v(Se)){const ve=L(I),Xe=r.get(Se).__webglTexture;n.bindTexture(ve,Xe),m(ve),n.unbindTexture()}}}const wt=[],G=[];function ln(I){if(I.samples>0){if(dt(I)===!1){const R=I.textures,le=I.width,xe=I.height;let Se=s.COLOR_BUFFER_BIT;const ve=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=r.get(I),be=R.length>1;if(be)for(let Oe=0;Oe<R.length;Oe++)n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Oe]);const ut=r.get(R[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,le,xe,0,0,le,xe,Se,s.NEAREST),h===!0&&(wt.length=0,G.length=0,wt.push(s.COLOR_ATTACHMENT0+Oe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(wt.push(ve),G.push(ve),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,wt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Oe=0;Oe<R.length;Oe++){n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Oe]);const ut=r.get(R[Oe]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,ut,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function mt(I){return Math.min(a.maxSamples,I.samples)}function dt(I){const R=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ye(I){const R=u.render.frame;_.get(I)!==R&&(_.set(I,R),I.update())}function bt(I,R){const le=I.colorSpace,xe=I.format,Se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||le!==Xs&&le!==gr&&(Rt.getTransfer(le)===Pt?(xe!==ci||Se!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),R}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=X,this.resetTextureUnits=ee,this.setTexture2D=me,this.setTexture2DArray=ae,this.setTexture3D=ge,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=dt}function bM(s,e){function n(r,a=gr){let l;const u=Rt.getTransfer(a);if(r===Hi)return s.UNSIGNED_BYTE;if(r===ef)return s.UNSIGNED_SHORT_4_4_4_4;if(r===tf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===ug)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===lg)return s.BYTE;if(r===cg)return s.SHORT;if(r===Ho)return s.UNSIGNED_SHORT;if(r===Jd)return s.INT;if(r===$r)return s.UNSIGNED_INT;if(r===yi)return s.FLOAT;if(r===Go)return s.HALF_FLOAT;if(r===dg)return s.ALPHA;if(r===fg)return s.RGB;if(r===ci)return s.RGBA;if(r===hg)return s.LUMINANCE;if(r===pg)return s.LUMINANCE_ALPHA;if(r===Bs)return s.DEPTH_COMPONENT;if(r===js)return s.DEPTH_STENCIL;if(r===nf)return s.RED;if(r===rf)return s.RED_INTEGER;if(r===mg)return s.RG;if(r===sf)return s.RG_INTEGER;if(r===of)return s.RGBA_INTEGER;if(r===Cl||r===bl||r===Pl||r===Nl)if(u===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Cl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Cl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sd||r===Ed||r===Md||r===Td)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Sd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ed)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Md)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Td)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wd||r===Ad||r===Rd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===wd||r===Ad)return u===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Rd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cd||r===bd||r===Pd||r===Nd||r===Ld||r===Dd||r===Id||r===Ud||r===Fd||r===Od||r===kd||r===Bd||r===zd||r===Hd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Cd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ld)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Od)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ll||r===Vd||r===Gd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ll)return u===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gg||r===Wd||r===jd||r===Xd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ll)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Wd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ws?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}const PM={type:"move"};class od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,l=null,u=null;const d=this._targetRay,h=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){u=!0;for(const T of e.hand.values()){const v=n.getJointPose(T,r),m=this._getHandJoint(g,T);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const _=g.joints["index-finger-tip"],y=g.joints["thumb-tip"],x=_.position.distanceTo(y.position),E=.02,M=.005;g.inputState.pinching&&x>E+M?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=E-M&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=n.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),g!==null&&(g.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Bo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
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

}`;class DM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const a=new wn,l=e.properties.get(a);l.__webglTexture=n.texture,(n.depthNear!==r.depthNear||n.depthFar!==r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new yr({vertexShader:NM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Vn(new Wl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IM extends qs{constructor(e,n){super();const r=this;let a=null,l=1,u=null,d="local-floor",h=1,g=null,_=null,y=null,x=null,E=null,M=null;const T=new DM,v=n.getContextAttributes();let m=null,L=null;const P=[],C=[],O=new _t;let D=null;const U=new Qn;U.viewport=new jt;const z=new Qn;z.viewport=new jt;const N=[U,z],A=new tx;let k=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let W=P[j];return W===void 0&&(W=new od,P[j]=W),W.getTargetRaySpace()},this.getControllerGrip=function(j){let W=P[j];return W===void 0&&(W=new od,P[j]=W),W.getGripSpace()},this.getHand=function(j){let W=P[j];return W===void 0&&(W=new od,P[j]=W),W.getHandSpace()};function X(j){const W=C.indexOf(j.inputSource);if(W===-1)return;const ce=P[W];ce!==void 0&&(ce.update(j.inputSource,j.frame,g||u),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function re(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",re),a.removeEventListener("inputsourceschange",me);for(let j=0;j<P.length;j++){const W=C[j];W!==null&&(C[j]=null,P[j].disconnect(W))}k=null,ee=null,T.reset(),e.setRenderTarget(m),E=null,x=null,y=null,a=null,L=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){l=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){d=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||u},this.setReferenceSpace=function(j){g=j},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return y},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",re),a.addEventListener("inputsourceschange",me),v.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(O),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let ce=null,fe=null,ie=null;v.depth&&(ie=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=v.stencil?js:Bs,fe=v.stencil?Ws:$r);const pe={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:l};y=new XRWebGLBinding(a,n),x=y.createProjectionLayer(pe),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new qr(x.textureWidth,x.textureHeight,{format:ci,type:Hi,depthTexture:new bg(x.textureWidth,x.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(a,n,ce),a.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new qr(E.framebufferWidth,E.framebufferHeight,{format:ci,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}L.isXRRenderTarget=!0,this.setFoveation(h),g=null,u=await a.requestReferenceSpace(d),Re.setContext(a),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function me(j){for(let W=0;W<j.removed.length;W++){const ce=j.removed[W],fe=C.indexOf(ce);fe>=0&&(C[fe]=null,P[fe].disconnect(ce))}for(let W=0;W<j.added.length;W++){const ce=j.added[W];let fe=C.indexOf(ce);if(fe===-1){for(let pe=0;pe<P.length;pe++)if(pe>=C.length){C.push(ce),fe=pe;break}else if(C[pe]===null){C[pe]=ce,fe=pe;break}if(fe===-1)break}const ie=P[fe];ie&&ie.connect(ce)}}const ae=new J,ge=new J;function V(j,W,ce){ae.setFromMatrixPosition(W.matrixWorld),ge.setFromMatrixPosition(ce.matrixWorld);const fe=ae.distanceTo(ge),ie=W.projectionMatrix.elements,pe=ce.projectionMatrix.elements,Ce=ie[14]/(ie[10]-1),pt=ie[14]/(ie[10]+1),at=(ie[9]+1)/ie[5],wt=(ie[9]-1)/ie[5],G=(ie[8]-1)/ie[0],ln=(pe[8]+1)/pe[0],mt=Ce*G,dt=Ce*ln,Ye=fe/(-G+ln),bt=Ye*-G;if(W.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(bt),j.translateZ(Ye),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ie[10]===-1)j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const je=Ce+Ye,I=pt+Ye,R=mt-bt,le=dt+(fe-bt),xe=at*pt/I*je,Se=wt*pt/I*je;j.projectionMatrix.makePerspective(R,le,xe,Se,je,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,W){W===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(W.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let W=j.near,ce=j.far;T.texture!==null&&(T.depthNear>0&&(W=T.depthNear),T.depthFar>0&&(ce=T.depthFar)),A.near=z.near=U.near=W,A.far=z.far=U.far=ce,(k!==A.near||ee!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),k=A.near,ee=A.far),U.layers.mask=j.layers.mask|2,z.layers.mask=j.layers.mask|4,A.layers.mask=U.layers.mask|z.layers.mask;const fe=j.parent,ie=A.cameras;K(A,fe);for(let pe=0;pe<ie.length;pe++)K(ie[pe],fe);ie.length===2?V(A,U,z):A.projectionMatrix.copy(U.projectionMatrix),se(j,A,fe)};function se(j,W,ce){ce===null?j.matrix.copy(W.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(W.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$d*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&E===null))return h},this.setFoveation=function(j){h=j,x!==null&&(x.fixedFoveation=j),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=j)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let F=null;function q(j,W){if(_=W.getViewerPose(g||u),M=W,_!==null){const ce=_.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let fe=!1;ce.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let pe=0;pe<ce.length;pe++){const Ce=ce[pe];let pt=null;if(E!==null)pt=E.getViewport(Ce);else{const wt=y.getViewSubImage(x,Ce);pt=wt.viewport,pe===0&&(e.setRenderTargetTextures(L,wt.colorTexture,x.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(L))}let at=N[pe];at===void 0&&(at=new Qn,at.layers.enable(pe),at.viewport=new jt,N[pe]=at),at.matrix.fromArray(Ce.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ce.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(pt.x,pt.y,pt.width,pt.height),pe===0&&(A.matrix.copy(at.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(at)}const ie=a.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const pe=y.getDepthInformation(ce[0]);pe&&pe.isValid&&pe.texture&&T.init(e,pe,a.renderState)}}for(let ce=0;ce<P.length;ce++){const fe=C[ce],ie=P[ce];fe!==null&&ie!==void 0&&ie.update(fe,W,g||u)}F&&F(j,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),M=null}const Re=new Ig;Re.setAnimationLoop(q),this.setAnimationLoop=function(j){F=j},this.dispose=function(){}}}const zr=new Si,UM=new Nt;function FM(s,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function r(v,m){m.color.getRGB(v.fogColor.value,wg(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function a(v,m,L,P,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(v,m):m.isMeshToonMaterial?(l(v,m),y(v,m)):m.isMeshPhongMaterial?(l(v,m),_(v,m)):m.isMeshStandardMaterial?(l(v,m),x(v,m),m.isMeshPhysicalMaterial&&E(v,m,C)):m.isMeshMatcapMaterial?(l(v,m),M(v,m)):m.isMeshDepthMaterial?l(v,m):m.isMeshDistanceMaterial?(l(v,m),T(v,m)):m.isMeshNormalMaterial?l(v,m):m.isLineBasicMaterial?(u(v,m),m.isLineDashedMaterial&&d(v,m)):m.isPointsMaterial?h(v,m,L,P):m.isSpriteMaterial?g(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Un&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Un&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const L=e.get(m),P=L.envMap,C=L.envMapRotation;P&&(v.envMap.value=P,zr.copy(C),zr.x*=-1,zr.y*=-1,zr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),v.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(zr)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function d(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function h(v,m,L,P){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*L,v.scale.value=P*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function g(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function _(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function y(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function x(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function E(v,m,L){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,m){m.matcap&&(v.matcap.value=m.matcap)}function T(v,m){const L=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function OM(s,e,n,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,P){const C=P.program;r.uniformBlockBinding(L,C)}function g(L,P){let C=a[L.id];C===void 0&&(M(L),C=_(L),a[L.id]=C,L.addEventListener("dispose",v));const O=P.program;r.updateUBOMapping(L,O);const D=e.render.frame;l[L.id]!==D&&(x(L),l[L.id]=D)}function _(L){const P=y();L.__bindingPointIndex=P;const C=s.createBuffer(),O=L.__size,D=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,O,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,C),C}function y(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const P=a[L.id],C=L.uniforms,O=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let D=0,U=C.length;D<U;D++){const z=Array.isArray(C[D])?C[D]:[C[D]];for(let N=0,A=z.length;N<A;N++){const k=z[N];if(E(k,D,N,O)===!0){const ee=k.__offset,X=Array.isArray(k.value)?k.value:[k.value];let re=0;for(let me=0;me<X.length;me++){const ae=X[me],ge=T(ae);typeof ae=="number"||typeof ae=="boolean"?(k.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ee+re,k.__data)):ae.isMatrix3?(k.__data[0]=ae.elements[0],k.__data[1]=ae.elements[1],k.__data[2]=ae.elements[2],k.__data[3]=0,k.__data[4]=ae.elements[3],k.__data[5]=ae.elements[4],k.__data[6]=ae.elements[5],k.__data[7]=0,k.__data[8]=ae.elements[6],k.__data[9]=ae.elements[7],k.__data[10]=ae.elements[8],k.__data[11]=0):(ae.toArray(k.__data,re),re+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ee,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(L,P,C,O){const D=L.value,U=P+"_"+C;if(O[U]===void 0)return typeof D=="number"||typeof D=="boolean"?O[U]=D:O[U]=D.clone(),!0;{const z=O[U];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return O[U]=D,!0}else if(z.equals(D)===!1)return z.copy(D),!0}return!1}function M(L){const P=L.uniforms;let C=0;const O=16;for(let U=0,z=P.length;U<z;U++){const N=Array.isArray(P[U])?P[U]:[P[U]];for(let A=0,k=N.length;A<k;A++){const ee=N[A],X=Array.isArray(ee.value)?ee.value:[ee.value];for(let re=0,me=X.length;re<me;re++){const ae=X[re],ge=T(ae),V=C%O,K=V%ge.boundary,se=V+K;C+=K,se!==0&&O-se<ge.storage&&(C+=O-se),ee.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=C,C+=ge.storage}}}const D=C%O;return D>0&&(C+=O-D),L.__size=C,L.__cache={},this}function T(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function v(L){const P=L.target;P.removeEventListener("dispose",v);const C=u.indexOf(P.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(a[P.id]),delete a[P.id],delete l[P.id]}function m(){for(const L in a)s.deleteBuffer(a[L]);u=[],a={},l={}}return{bind:h,update:g,dispose:m}}class kM{constructor(e={}){const{canvas:n=m0(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const M=new Uint32Array(4),T=new Int32Array(4);let v=null,m=null;const L=[],P=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=_r,this.toneMappingExposure=1;const C=this;let O=!1,D=0,U=0,z=null,N=-1,A=null;const k=new jt,ee=new jt;let X=null;const re=new St(0);let me=0,ae=n.width,ge=n.height,V=1,K=null,se=null;const F=new jt(0,0,ae,ge),q=new jt(0,0,ae,ge);let Re=!1;const j=new cf;let W=!1,ce=!1;this.transmissionResolutionScale=1;const fe=new Nt,ie=new Nt,pe=new J,Ce=new jt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function wt(){return z===null?V:1}let G=r;function ln(b,Z){return n.getContext(b,Z)}try{const b={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:y};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qd}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Ie,!1),n.addEventListener("webglcontextcreationerror",De,!1),G===null){const Z="webgl2";if(G=ln(Z,b),G===null)throw ln(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let mt,dt,Ye,bt,je,I,R,le,xe,Se,ve,Xe,be,Oe,ut,we,Be,Ze,tt,ze,ft,rt,Ct,Y;function Pe(){mt=new $S(G),mt.init(),rt=new bM(G,mt),dt=new HS(G,mt,e,rt),Ye=new RM(G,mt),dt.reverseDepthBuffer&&x&&Ye.buffers.depth.setReversed(!0),bt=new KS(G),je=new pM,I=new CM(G,mt,Ye,je,dt,rt,bt),R=new GS(C),le=new XS(C),xe=new ix(G),Ct=new BS(G,xe),Se=new qS(G,xe,bt,Ct),ve=new QS(G,Se,xe,bt),tt=new ZS(G,dt,I),we=new VS(je),Xe=new hM(C,R,le,mt,dt,Ct,we),be=new FM(C,je),Oe=new gM,ut=new EM(mt),Ze=new kS(C,R,le,Ye,ve,E,h),Be=new wM(C,ve,dt),Y=new OM(G,bt,dt,Ye),ze=new zS(G,mt,bt),ft=new YS(G,mt,bt),bt.programs=Xe.programs,C.capabilities=dt,C.extensions=mt,C.properties=je,C.renderLists=Oe,C.shadowMap=Be,C.state=Ye,C.info=bt}Pe();const he=new IM(C,G);this.xr=he,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(ae,ge,!1))},this.getSize=function(b){return b.set(ae,ge)},this.setSize=function(b,Z,ue=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,ge=Z,n.width=Math.floor(b*V),n.height=Math.floor(Z*V),ue===!0&&(n.style.width=b+"px",n.style.height=Z+"px"),this.setViewport(0,0,b,Z)},this.getDrawingBufferSize=function(b){return b.set(ae*V,ge*V).floor()},this.setDrawingBufferSize=function(b,Z,ue){ae=b,ge=Z,V=ue,n.width=Math.floor(b*ue),n.height=Math.floor(Z*ue),this.setViewport(0,0,b,Z)},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(F)},this.setViewport=function(b,Z,ue,ne){b.isVector4?F.set(b.x,b.y,b.z,b.w):F.set(b,Z,ue,ne),Ye.viewport(k.copy(F).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(q)},this.setScissor=function(b,Z,ue,ne){b.isVector4?q.set(b.x,b.y,b.z,b.w):q.set(b,Z,ue,ne),Ye.scissor(ee.copy(q).multiplyScalar(V).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(b){Ye.setScissorTest(Re=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){se=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(b=!0,Z=!0,ue=!0){let ne=0;if(b){let Q=!1;if(z!==null){const Te=z.texture.format;Q=Te===of||Te===sf||Te===rf}if(Q){const Te=z.texture.type,Ne=Te===Hi||Te===$r||Te===Ho||Te===Ws||Te===ef||Te===tf,Ue=Ze.getClearColor(),He=Ze.getClearAlpha(),nt=Ue.r,et=Ue.g,Ge=Ue.b;Ne?(M[0]=nt,M[1]=et,M[2]=Ge,M[3]=He,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=nt,T[1]=et,T[2]=Ge,T[3]=He,G.clearBufferiv(G.COLOR,0,T))}else ne|=G.COLOR_BUFFER_BIT}Z&&(ne|=G.DEPTH_BUFFER_BIT),ue&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Ie,!1),n.removeEventListener("webglcontextcreationerror",De,!1),Ze.dispose(),Oe.dispose(),ut.dispose(),je.dispose(),R.dispose(),le.dispose(),ve.dispose(),Ct.dispose(),Y.dispose(),Xe.dispose(),he.dispose(),he.removeEventListener("sessionstart",Kr),he.removeEventListener("sessionend",Vi),Ei.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const b=bt.autoReset,Z=Be.enabled,ue=Be.autoUpdate,ne=Be.needsUpdate,Q=Be.type;Pe(),bt.autoReset=b,Be.enabled=Z,Be.autoUpdate=ue,Be.needsUpdate=ne,Be.type=Q}function De(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){const Z=b.target;Z.removeEventListener("dispose",st),It(Z)}function It(b){Yt(b),je.remove(b)}function Yt(b){const Z=je.get(b).programs;Z!==void 0&&(Z.forEach(function(ue){Xe.releaseProgram(ue)}),b.isShaderMaterial&&Xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,Z,ue,ne,Q,Te){Z===null&&(Z=pt);const Ne=Q.isMesh&&Q.matrixWorld.determinant()<0,Ue=Yo(b,Z,ue,ne,Q);Ye.setMaterial(ne,Ne);let He=ue.index,nt=1;if(ne.wireframe===!0){if(He=Se.getWireframeAttribute(ue),He===void 0)return;nt=2}const et=ue.drawRange,Ge=ue.attributes.position;let xt=et.start*nt,ot=(et.start+et.count)*nt;Te!==null&&(xt=Math.max(xt,Te.start*nt),ot=Math.min(ot,(Te.start+Te.count)*nt)),He!==null?(xt=Math.max(xt,0),ot=Math.min(ot,He.count)):Ge!=null&&(xt=Math.max(xt,0),ot=Math.min(ot,Ge.count));const Vt=ot-xt;if(Vt<0||Vt===1/0)return;Ct.setup(Q,ne,Ue,ue,He);let Ot,yt=ze;if(He!==null&&(Ot=xe.get(He),yt=ft,yt.setIndex(Ot)),Q.isMesh)ne.wireframe===!0?(Ye.setLineWidth(ne.wireframeLinewidth*wt()),yt.setMode(G.LINES)):yt.setMode(G.TRIANGLES);else if(Q.isLine){let Ke=ne.linewidth;Ke===void 0&&(Ke=1),Ye.setLineWidth(Ke*wt()),Q.isLineSegments?yt.setMode(G.LINES):Q.isLineLoop?yt.setMode(G.LINE_LOOP):yt.setMode(G.LINE_STRIP)}else Q.isPoints?yt.setMode(G.POINTS):Q.isSprite&&yt.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)yt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Ke=Q._multiDrawStarts,Gt=Q._multiDrawCounts,vt=Q._multiDrawCount,fn=He?xe.get(He).bytesPerElement:1,Wi=je.get(ne).currentProgram.getUniforms();for(let Sn=0;Sn<vt;Sn++)Wi.setValue(G,"_gl_DrawID",Sn),yt.render(Ke[Sn]/fn,Gt[Sn])}else if(Q.isInstancedMesh)yt.renderInstances(xt,Vt,Q.count);else if(ue.isInstancedBufferGeometry){const Ke=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Gt=Math.min(ue.instanceCount,Ke);yt.renderInstances(xt,Vt,Gt)}else yt.render(xt,Vt)};function Et(b,Z,ue){b.transparent===!0&&b.side===_i&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Zr(b,Z,ue),b.side=xr,b.needsUpdate=!0,Zr(b,Z,ue),b.side=_i):Zr(b,Z,ue)}this.compile=function(b,Z,ue=null){ue===null&&(ue=b),m=ut.get(ue),m.init(Z),P.push(m),ue.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),b!==ue&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights();const ne=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Ue=Te[Ne];Et(Ue,ue,Q),ne.add(Ue)}else Et(Te,ue,Q),ne.add(Te)}),P.pop(),m=null,ne},this.compileAsync=function(b,Z,ue=null){const ne=this.compile(b,Z,ue);return new Promise(Q=>{function Te(){if(ne.forEach(function(Ne){je.get(Ne).currentProgram.isReady()&&ne.delete(Ne)}),ne.size===0){Q(b);return}setTimeout(Te,10)}mt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Rn=null;function yn(b){Rn&&Rn(b)}function Kr(){Ei.stop()}function Vi(){Ei.start()}const Ei=new Ig;Ei.setAnimationLoop(yn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(b){Rn=b,he.setAnimationLoop(b),b===null?Ei.stop():Ei.start()},he.addEventListener("sessionstart",Kr),he.addEventListener("sessionend",Vi),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,Z,z),m=ut.get(b,P.length),m.init(Z),P.push(m),ie.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(ie),ce=this.localClippingEnabled,W=we.init(this.clippingPlanes,ce),v=Oe.get(b,L.length),v.init(),L.push(v),he.enabled===!0&&he.isPresenting===!0){const Te=C.xr.getDepthSensingMesh();Te!==null&&Mi(Te,Z,-1/0,C.sortObjects)}Mi(b,Z,0,C.sortObjects),v.finish(),C.sortObjects===!0&&v.sort(K,se),at=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,at&&Ze.addToRenderList(v,b),this.info.render.frame++,W===!0&&we.beginShadows();const ue=m.state.shadowsArray;Be.render(ue,b,Z),W===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=v.opaque,Q=v.transmissive;if(m.setupLights(),Z.isArrayCamera){const Te=Z.cameras;if(Q.length>0)for(let Ne=0,Ue=Te.length;Ne<Ue;Ne++){const He=Te[Ne];Er(ne,Q,b,He)}at&&Ze.render(b);for(let Ne=0,Ue=Te.length;Ne<Ue;Ne++){const He=Te[Ne];Sr(v,b,He,He.viewport)}}else Q.length>0&&Er(ne,Q,b,Z),at&&Ze.render(b),Sr(v,b,Z);z!==null&&U===0&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),b.isScene===!0&&b.onAfterRender(C,b,Z),Ct.resetDefaultState(),N=-1,A=null,P.pop(),P.length>0?(m=P[P.length-1],W===!0&&we.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?v=L[L.length-1]:v=null};function Mi(b,Z,ue,ne){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)ue=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){ne&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ie);const Ne=ve.update(b),Ue=b.material;Ue.visible&&v.push(b,Ne,Ue,ue,Ce.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const Ne=ve.update(b),Ue=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ce.copy(Ne.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(ie)),Array.isArray(Ue)){const He=Ne.groups;for(let nt=0,et=He.length;nt<et;nt++){const Ge=He[nt],xt=Ue[Ge.materialIndex];xt&&xt.visible&&v.push(b,Ne,xt,ue,Ce.z,Ge)}}else Ue.visible&&v.push(b,Ne,Ue,ue,Ce.z,null)}}const Te=b.children;for(let Ne=0,Ue=Te.length;Ne<Ue;Ne++)Mi(Te[Ne],Z,ue,ne)}function Sr(b,Z,ue,ne){const Q=b.opaque,Te=b.transmissive,Ne=b.transparent;m.setupLightsView(ue),W===!0&&we.setGlobalState(C.clippingPlanes,ue),ne&&Ye.viewport(k.copy(ne)),Q.length>0&&Gi(Q,Z,ue),Te.length>0&&Gi(Te,Z,ue),Ne.length>0&&Gi(Ne,Z,ue),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function Er(b,Z,ue,ne){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new qr(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Go:Hi,minFilter:Xr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const Te=m.state.transmissionRenderTarget[ne.id],Ne=ne.viewport||k;Te.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);const Ue=C.getRenderTarget();C.setRenderTarget(Te),C.getClearColor(re),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),at&&Ze.render(ue);const He=C.toneMapping;C.toneMapping=_r;const nt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),W===!0&&we.setGlobalState(C.clippingPlanes,ne),Gi(b,ue,ne),I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te),mt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ge=0,xt=Z.length;Ge<xt;Ge++){const ot=Z[Ge],Vt=ot.object,Ot=ot.geometry,yt=ot.material,Ke=ot.group;if(yt.side===_i&&Vt.layers.test(ne.layers)){const Gt=yt.side;yt.side=Un,yt.needsUpdate=!0,$o(Vt,ue,ne,Ot,yt,Ke),yt.side=Gt,yt.needsUpdate=!0,et=!0}}et===!0&&(I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te))}C.setRenderTarget(Ue),C.setClearColor(re,me),nt!==void 0&&(ne.viewport=nt),C.toneMapping=He}function Gi(b,Z,ue){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Te=b.length;Q<Te;Q++){const Ne=b[Q],Ue=Ne.object,He=Ne.geometry,nt=ne===null?Ne.material:ne,et=Ne.group;Ue.layers.test(ue.layers)&&$o(Ue,Z,ue,He,nt,et)}}function $o(b,Z,ue,ne,Q,Te){b.onBeforeRender(C,Z,ue,ne,Q,Te),b.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(C,Z,ue,ne,b,Te),Q.transparent===!0&&Q.side===_i&&Q.forceSinglePass===!1?(Q.side=Un,Q.needsUpdate=!0,C.renderBufferDirect(ue,Z,ne,Q,b,Te),Q.side=xr,Q.needsUpdate=!0,C.renderBufferDirect(ue,Z,ne,Q,b,Te),Q.side=_i):C.renderBufferDirect(ue,Z,ne,Q,b,Te),b.onAfterRender(C,Z,ue,ne,Q,Te)}function Zr(b,Z,ue){Z.isScene!==!0&&(Z=pt);const ne=je.get(b),Q=m.state.lights,Te=m.state.shadowsArray,Ne=Q.state.version,Ue=Xe.getParameters(b,Q.state,Te,Z,ue),He=Xe.getProgramCacheKey(Ue);let nt=ne.programs;ne.environment=b.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(b.isMeshStandardMaterial?le:R).get(b.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,nt===void 0&&(b.addEventListener("dispose",st),nt=new Map,ne.programs=nt);let et=nt.get(He);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===Ne)return di(b,Ue),et}else Ue.uniforms=Xe.getUniforms(b),b.onBeforeCompile(Ue,C),et=Xe.acquireProgram(Ue,He),nt.set(He,et),ne.uniforms=Ue.uniforms;const Ge=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=we.uniform),di(b,Ue),ne.needsLights=Xl(b),ne.lightsStateVersion=Ne,ne.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.lightProbe.value=Q.state.probe,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.directionalShadowMap.value=Q.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotShadowMap.value=Q.state.spotShadowMap,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMap.value=Q.state.pointShadowMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),ne.currentProgram=et,ne.uniformsList=null,et}function qo(b){if(b.uniformsList===null){const Z=b.currentProgram.getUniforms();b.uniformsList=Il.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function di(b,Z){const ue=je.get(b);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function Yo(b,Z,ue,ne,Q){Z.isScene!==!0&&(Z=pt),I.resetTextureUnits();const Te=Z.fog,Ne=ne.isMeshStandardMaterial?Z.environment:null,Ue=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Xs,He=(ne.isMeshStandardMaterial?le:R).get(ne.envMap||Ne),nt=ne.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,et=!!ue.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!ue.morphAttributes.position,xt=!!ue.morphAttributes.normal,ot=!!ue.morphAttributes.color;let Vt=_r;ne.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=C.toneMapping);const Ot=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,yt=Ot!==void 0?Ot.length:0,Ke=je.get(ne),Gt=m.state.lights;if(W===!0&&(ce===!0||b!==A)){const cn=b===A&&ne.id===N;we.setState(ne,b,cn)}let vt=!1;ne.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Gt.state.version||Ke.outputColorSpace!==Ue||Q.isBatchedMesh&&Ke.batching===!1||!Q.isBatchedMesh&&Ke.batching===!0||Q.isBatchedMesh&&Ke.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ke.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ke.instancing===!1||!Q.isInstancedMesh&&Ke.instancing===!0||Q.isSkinnedMesh&&Ke.skinning===!1||!Q.isSkinnedMesh&&Ke.skinning===!0||Q.isInstancedMesh&&Ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ke.instancingMorph===!1&&Q.morphTexture!==null||Ke.envMap!==He||ne.fog===!0&&Ke.fog!==Te||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==we.numPlanes||Ke.numIntersection!==we.numIntersection)||Ke.vertexAlphas!==nt||Ke.vertexTangents!==et||Ke.morphTargets!==Ge||Ke.morphNormals!==xt||Ke.morphColors!==ot||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==yt)&&(vt=!0):(vt=!0,Ke.__version=ne.version);let fn=Ke.currentProgram;vt===!0&&(fn=Zr(ne,Z,Q));let Wi=!1,Sn=!1,Ti=!1;const Lt=fn.getUniforms(),hn=Ke.uniforms;if(Ye.useProgram(fn.program)&&(Wi=!0,Sn=!0,Ti=!0),ne.id!==N&&(N=ne.id,Sn=!0),Wi||A!==b){Ye.buffers.depth.getReversed()?(fe.copy(b.projectionMatrix),v0(fe),_0(fe),Lt.setValue(G,"projectionMatrix",fe)):Lt.setValue(G,"projectionMatrix",b.projectionMatrix),Lt.setValue(G,"viewMatrix",b.matrixWorldInverse);const nn=Lt.map.cameraPosition;nn!==void 0&&nn.setValue(G,pe.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&Lt.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Lt.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),A!==b&&(A=b,Sn=!0,Ti=!0)}if(Q.isSkinnedMesh){Lt.setOptional(G,Q,"bindMatrix"),Lt.setOptional(G,Q,"bindMatrixInverse");const cn=Q.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Lt.setValue(G,"boneTexture",cn.boneTexture,I))}Q.isBatchedMesh&&(Lt.setOptional(G,Q,"batchingTexture"),Lt.setValue(G,"batchingTexture",Q._matricesTexture,I),Lt.setOptional(G,Q,"batchingIdTexture"),Lt.setValue(G,"batchingIdTexture",Q._indirectTexture,I),Lt.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Lt.setValue(G,"batchingColorTexture",Q._colorsTexture,I));const tn=ue.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&tt.update(Q,ue,fn),(Sn||Ke.receiveShadow!==Q.receiveShadow)&&(Ke.receiveShadow=Q.receiveShadow,Lt.setValue(G,"receiveShadow",Q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(hn.envMap.value=He,hn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(hn.envMapIntensity.value=Z.environmentIntensity),Sn&&(Lt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ke.needsLights&&Ko(hn,Ti),Te&&ne.fog===!0&&be.refreshFogUniforms(hn,Te),be.refreshMaterialUniforms(hn,ne,V,ge,m.state.transmissionRenderTarget[b.id]),Il.upload(G,qo(Ke),hn,I)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Il.upload(G,qo(Ke),hn,I),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Lt.setValue(G,"center",Q.center),Lt.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Lt.setValue(G,"normalMatrix",Q.normalMatrix),Lt.setValue(G,"modelMatrix",Q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const cn=ne.uniformsGroups;for(let nn=0,Mt=cn.length;nn<Mt;nn++){const fi=cn[nn];Y.update(fi,fn),Y.bind(fi,fn)}}return fn}function Ko(b,Z){b.ambientLightColor.needsUpdate=Z,b.lightProbe.needsUpdate=Z,b.directionalLights.needsUpdate=Z,b.directionalLightShadows.needsUpdate=Z,b.pointLights.needsUpdate=Z,b.pointLightShadows.needsUpdate=Z,b.spotLights.needsUpdate=Z,b.spotLightShadows.needsUpdate=Z,b.rectAreaLights.needsUpdate=Z,b.hemisphereLights.needsUpdate=Z}function Xl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,Z,ue){je.get(b.texture).__webglTexture=Z,je.get(b.depthTexture).__webglTexture=ue;const ne=je.get(b);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=ue===void 0,ne.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Z){const ue=je.get(b);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0};const Zo=G.createFramebuffer();this.setRenderTarget=function(b,Z=0,ue=0){z=b,D=Z,U=ue;let ne=!0,Q=null,Te=!1,Ne=!1;if(b){const He=je.get(b);if(He.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(He.__webglFramebuffer===void 0)I.setupRenderTarget(b);else if(He.__hasExternalTextures)I.rebindTextures(b,je.get(b.texture).__webglTexture,je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ge=b.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&je.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(b)}}const nt=b.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ne=!0);const et=je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(et[Z])?Q=et[Z][ue]:Q=et[Z],Te=!0):b.samples>0&&I.useMultisampledRTT(b)===!1?Q=je.get(b).__webglMultisampledFramebuffer:Array.isArray(et)?Q=et[ue]:Q=et,k.copy(b.viewport),ee.copy(b.scissor),X=b.scissorTest}else k.copy(F).multiplyScalar(V).floor(),ee.copy(q).multiplyScalar(V).floor(),X=Re;if(ue!==0&&(Q=Zo),Ye.bindFramebuffer(G.FRAMEBUFFER,Q)&&ne&&Ye.drawBuffers(b,Q),Ye.viewport(k),Ye.scissor(ee),Ye.setScissorTest(X),Te){const He=je.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,He.__webglTexture,ue)}else if(Ne){const He=je.get(b.texture),nt=Z;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,He.__webglTexture,ue,nt)}else if(b!==null&&ue!==0){const He=je.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,He.__webglTexture,ue)}N=-1},this.readRenderTargetPixels=function(b,Z,ue,ne,Q,Te,Ne){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue){Ye.bindFramebuffer(G.FRAMEBUFFER,Ue);try{const He=b.texture,nt=He.format,et=He.type;if(!dt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=b.width-ne&&ue>=0&&ue<=b.height-Q&&G.readPixels(Z,ue,ne,Q,rt.convert(nt),rt.convert(et),Te)}finally{const He=z!==null?je.get(z).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,Z,ue,ne,Q,Te,Ne){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue){const He=b.texture,nt=He.format,et=He.type;if(!dt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=b.width-ne&&ue>=0&&ue<=b.height-Q){Ye.bindFramebuffer(G.FRAMEBUFFER,Ue);const Ge=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(Z,ue,ne,Q,rt.convert(nt),rt.convert(et),0);const xt=z!==null?je.get(z).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,xt);const ot=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await g0(G,ot,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.deleteBuffer(Ge),G.deleteSync(ot),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Z=null,ue=0){b.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1]);const ne=Math.pow(2,-ue),Q=Math.floor(b.image.width*ne),Te=Math.floor(b.image.height*ne),Ne=Z!==null?Z.x:0,Ue=Z!==null?Z.y:0;I.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,ue,0,0,Ne,Ue,Q,Te),Ye.unbindTexture()};const Qo=G.createFramebuffer(),Jo=G.createFramebuffer();this.copyTextureToTexture=function(b,Z,ue=null,ne=null,Q=0,Te=null){b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,b=arguments[1],Z=arguments[2],Te=arguments[3]||0,ue=null),Te===null&&(Q!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=Q,Q=0):Te=0);let Ne,Ue,He,nt,et,Ge,xt,ot,Vt;const Ot=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(ue!==null)Ne=ue.max.x-ue.min.x,Ue=ue.max.y-ue.min.y,He=ue.isBox3?ue.max.z-ue.min.z:1,nt=ue.min.x,et=ue.min.y,Ge=ue.isBox3?ue.min.z:0;else{const tn=Math.pow(2,-Q);Ne=Math.floor(Ot.width*tn),Ue=Math.floor(Ot.height*tn),b.isDataArrayTexture?He=Ot.depth:b.isData3DTexture?He=Math.floor(Ot.depth*tn):He=1,nt=0,et=0,Ge=0}ne!==null?(xt=ne.x,ot=ne.y,Vt=ne.z):(xt=0,ot=0,Vt=0);const yt=rt.convert(Z.format),Ke=rt.convert(Z.type);let Gt;Z.isData3DTexture?(I.setTexture3D(Z,0),Gt=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(I.setTexture2DArray(Z,0),Gt=G.TEXTURE_2D_ARRAY):(I.setTexture2D(Z,0),Gt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);const vt=G.getParameter(G.UNPACK_ROW_LENGTH),fn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Wi=G.getParameter(G.UNPACK_SKIP_PIXELS),Sn=G.getParameter(G.UNPACK_SKIP_ROWS),Ti=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ot.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,nt),G.pixelStorei(G.UNPACK_SKIP_ROWS,et),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ge);const Lt=b.isDataArrayTexture||b.isData3DTexture,hn=Z.isDataArrayTexture||Z.isData3DTexture;if(b.isDepthTexture){const tn=je.get(b),cn=je.get(Z),nn=je.get(tn.__renderTarget),Mt=je.get(cn.__renderTarget);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,nn.__webglFramebuffer),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let fi=0;fi<He;fi++)Lt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(b).__webglTexture,Q,Ge+fi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(Z).__webglTexture,Te,Vt+fi)),G.blitFramebuffer(nt,et,Ne,Ue,xt,ot,Ne,Ue,G.DEPTH_BUFFER_BIT,G.NEAREST);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||je.has(b)){const tn=je.get(b),cn=je.get(Z);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,Qo),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,Jo);for(let nn=0;nn<He;nn++)Lt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tn.__webglTexture,Q,Ge+nn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tn.__webglTexture,Q),hn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,Te,Vt+nn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,Te),Q!==0?G.blitFramebuffer(nt,et,Ne,Ue,xt,ot,Ne,Ue,G.COLOR_BUFFER_BIT,G.NEAREST):hn?G.copyTexSubImage3D(Gt,Te,xt,ot,Vt+nn,nt,et,Ne,Ue):G.copyTexSubImage2D(Gt,Te,xt,ot,nt,et,Ne,Ue);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else hn?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Gt,Te,xt,ot,Vt,Ne,Ue,He,yt,Ke,Ot.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,Te,xt,ot,Vt,Ne,Ue,He,yt,Ot.data):G.texSubImage3D(Gt,Te,xt,ot,Vt,Ne,Ue,He,yt,Ke,Ot):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,xt,ot,Ne,Ue,yt,Ke,Ot.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,xt,ot,Ot.width,Ot.height,yt,Ot.data):G.texSubImage2D(G.TEXTURE_2D,Te,xt,ot,Ne,Ue,yt,Ke,Ot);G.pixelStorei(G.UNPACK_ROW_LENGTH,vt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wi),G.pixelStorei(G.UNPACK_SKIP_ROWS,Sn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ti),Te===0&&Z.generateMipmaps&&G.generateMipmap(Gt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(b,Z,ue=null,ne=null,Q=0){return b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,ne=arguments[1]||null,b=arguments[2],Z=arguments[3],Q=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,Z,ue,ne,Q)},this.initRenderTarget=function(b){je.get(b).__webglFramebuffer===void 0&&I.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?I.setTextureCube(b,0):b.isData3DTexture?I.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?I.setTexture2DArray(b,0):I.setTexture2D(b,0),Ye.unbindTexture()},this.resetState=function(){D=0,U=0,z=null,Ye.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Rt._getUnpackColorSpace()}}const BM=({graph:s,theme:e,reduced2D:n})=>{const r=qe.useRef(null);return qe.useEffect(()=>{if(n||!r.current||!s)return;const a=r.current;let l;try{l=new kM({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const u=a.clientWidth||1200,d=a.clientHeight||600;l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.setSize(u,d),a.innerHTML="",a.appendChild(l.domElement);const h=new H0,g=new Qn(42,u/d,.1,200);g.position.set(0,1.2,26.8);const _=new Bo;_.position.set(4.5,1.1,0),h.add(_);const y=s.nodes.filter(ie=>ie.type==="Company"||ie.type.includes("Risk")),x=new Map,E=Math.PI*(3-Math.sqrt(5));y.forEach((ie,pe)=>{const Ce=1-pe/Math.max(y.length-1,1)*2,pt=Math.sqrt(Math.max(0,1-Ce*Ce)),at=E*pe,wt=ie.type.includes("Risk")?9.5:7.2;x.set(ie.id,new J(Math.cos(at)*pt*wt,Ce*wt*.72,Math.sin(at)*pt*wt))});const M=e==="dark"?15525854:1447187,T=e==="dark"?15489855:12725785,v=e==="dark"?6730635:2315068,m=e==="dark"?14656582:8870164,L=y.filter(ie=>ie.type==="Company"),P=y.filter(ie=>ie.type.includes("Risk")),C=new Hl(.24,14,14),O=new Fs({color:M}),D=new vm(C,O,L.length),U=new Qt;L.forEach((ie,pe)=>{const Ce=x.get(ie.id);U.position.copy(Ce);const pt=ie.marketCap>2e12?1.45:ie.marketCap>5e11?1.15:.85;U.scale.setScalar(pt),U.updateMatrix(),D.setMatrixAt(pe,U.matrix)}),_.add(D);const z=new df(.36,0),N=new Fs({color:T,wireframe:!1}),A=new vm(z,N,P.length);P.forEach((ie,pe)=>{const Ce=x.get(ie.id);U.position.copy(Ce),U.scale.setScalar(1),U.updateMatrix(),A.setMatrixAt(pe,U.matrix)}),_.add(A);const k=[],ee=[],X=[];for(const ie of s.edges){if(ie.status==="PREDICTED"||!["dependsOnSupplier","isExposedToRisk","isIndirectlyExposedToRisk","isCompetitorOf"].includes(ie.relation))continue;const pe=x.get(ie.source),Ce=x.get(ie.target);if(!pe||!Ce)continue;(ie.status==="INFERRED"?ee:k).push(pe.x,pe.y,pe.z,Ce.x,Ce.y,Ce.z),X.length<14&&(ie.relation==="dependsOnSupplier"||ie.relation==="isIndirectlyExposedToRisk"||ie.relation==="isExposedToRisk")&&X.push({a:pe,b:Ce,color:ie.relation==="isExposedToRisk"?T:ie.status==="INFERRED"?m:v,speed:.0042+X.length%4*.0014,phase:X.length*.27%1})}const re=[];if(k.length){const ie=new An;ie.setAttribute("position",new Bt(k,3));const pe=new kl({color:v,transparent:!0,opacity:.34});re.push(ie,pe),_.add(new Em(ie,pe))}if(ee.length){const ie=new An;ie.setAttribute("position",new Bt(ee,3));const pe=new kl({color:m,transparent:!0,opacity:.25});re.push(ie,pe),_.add(new Em(ie,pe))}const me=new Hl(.13,10,10);re.push(me);const ae=X.map(ie=>{const pe=new Fs({color:ie.color,transparent:!0,opacity:.92});re.push(pe);const Ce=new Vn(me,pe);return Ce.position.copy(ie.a),_.add(Ce),{mesh:Ce,tr:ie}}),ge=new ff(.46,.54,24),V=new Fs({color:T,side:_i,transparent:!0,opacity:.42});re.push(ge,V);const K=P.map((ie,pe)=>{const Ce=new Vn(ge,V);return Ce.position.copy(x.get(ie.id)),Ce.userData={phase:pe*.9},_.add(Ce),Ce});let se=0,F=0;const q=ie=>{const pe=ie.clientX/window.innerWidth*2-1,Ce=ie.clientY/window.innerHeight*2-1;F=pe*.24,se=Ce*.14};window.addEventListener("mousemove",q,{passive:!0});const Re=()=>{if(!a)return;const ie=a.clientWidth||1200,pe=a.clientHeight||600;g.aspect=ie/pe,g.updateProjectionMatrix(),l.setSize(ie,pe)};window.addEventListener("resize",Re);let j=0,W=0,ce=0;const fe=()=>{if(j=requestAnimationFrame(fe),!document.hidden){W+=.0018,ce+=.025,_.rotation.y+=(W+F-_.rotation.y)*.04,_.rotation.x+=(se-_.rotation.x)*.04;for(let ie=0;ie<ae.length;ie++){const pe=ae[ie];pe.tr.phase=(pe.tr.phase+pe.tr.speed)%1,pe.mesh.position.lerpVectors(pe.tr.a,pe.tr.b,pe.tr.phase);const Ce=.75+.5*Math.sin(pe.tr.phase*Math.PI);pe.mesh.scale.setScalar(Ce)}for(let ie=0;ie<K.length;ie++){const pe=K[ie],Ce=1+.35*Math.sin(ce+pe.userData.phase);pe.scale.setScalar(Ce),pe.lookAt(g.position)}l.render(h,g)}};return fe(),()=>{cancelAnimationFrame(j),window.removeEventListener("mousemove",q),window.removeEventListener("resize",Re),C.dispose(),O.dispose(),z.dispose(),N.dispose(),re.forEach(ie=>ie.dispose()),l.dispose()}},[s,e,n]),n?S.jsxs("svg",{viewBox:"0 0 1200 600",style:{width:"100%",height:"100%",opacity:.32},"aria-hidden":"true",children:[S.jsxs("g",{stroke:"currentColor",strokeWidth:"1",fill:"none",children:[S.jsx("circle",{cx:"840",cy:"290",r:"190",strokeDasharray:"4 6"}),S.jsx("circle",{cx:"840",cy:"290",r:"110"}),S.jsx("line",{x1:"650",y1:"290",x2:"1030",y2:"290"}),S.jsx("line",{x1:"840",y1:"100",x2:"840",y2:"480"}),S.jsx("line",{x1:"705",y1:"155",x2:"975",y2:"425",strokeDasharray:"3 4"})]}),[[840,290,7,"var(--signal)"],[730,210,5,"var(--ink)"],[950,230,5,"var(--ink)"],[760,385,5,"var(--explicit)"],[930,370,5,"var(--inferred)"],[840,150,6,"var(--signal)"],[1010,300,5,"var(--ink)"]].map(([a,l,u,d],h)=>S.jsx("circle",{cx:a,cy:l,r:u,fill:d},h))]}):S.jsx("div",{ref:r,style:{width:"100%",height:"100%"},"aria-hidden":"true"})},zM="modulepreload",HM=function(s){return"/"+s},Qm={},VM=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let u=function(g){return Promise.all(g.map(_=>Promise.resolve(_).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),h=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));a=u(n.map(g=>{if(g=HM(g),g in Qm)return;Qm[g]=!0;const _=g.endsWith(".css"),y=_?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${y}`))return;const x=document.createElement("link");if(x.rel=_?"stylesheet":zM,_||(x.as="script"),x.crossOrigin="",x.href=g,h&&x.setAttribute("nonce",h),document.head.appendChild(x),_)return new Promise((E,M)=>{x.addEventListener("load",E),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function l(u){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=u,window.dispatchEvent(d),!d.defaultPrevented)throw u}return a.then(u=>{for(const d of u||[])d.status==="rejected"&&l(d.reason);return e().catch(l)})};function GM(s){return!s||s<=0?"":s>=1e12?`$${(s/1e12).toFixed(2)}T`:s>=1e9?`$${(s/1e9).toFixed(1)}B`:`$${(s/1e6).toFixed(0)}M`}const WM=({node:s,edges:e,nodesById:n,x:r,y:a,containerWidth:l,containerHeight:u})=>{const d=e.filter(v=>v.source===s.id||v.target===s.id),h=d.filter(v=>v.status==="EXPLICIT").length,g=d.filter(v=>v.status==="INFERRED").length,_=d.filter(v=>v.status==="PREDICTED").length,y=276,x=195,E=r+16+y>l?Math.max(8,r-y-14):r+16,M=a+14+x>u?Math.max(8,u-x-12):Math.max(8,a-12),T=[...d.filter(v=>v.status==="INFERRED").slice(0,2),...d.filter(v=>v.status==="EXPLICIT").slice(0,2),...d.filter(v=>v.status==="PREDICTED").slice(0,1)].slice(0,4);return S.jsxs("div",{className:"graph-tooltip",style:{left:E,top:M},role:"tooltip",children:[S.jsxs("div",{className:"graph-tooltip-head",children:[S.jsx("span",{className:"graph-tooltip-title",children:s.label}),S.jsx("span",{className:"graph-tooltip-uri",children:s.id})]}),S.jsxs("div",{className:"graph-tooltip-meta",children:[S.jsxs("span",{children:["TYPE: ",s.type]}),s.sector&&s.sector!==s.type&&S.jsxs("span",{children:["· ",s.sector]}),s.marketCap>0&&S.jsxs("span",{children:["· MCAP ",GM(s.marketCap)]})]}),S.jsxs("div",{className:"graph-tooltip-counts",children:[S.jsxs("span",{className:"stamp-explicit",style:{fontSize:"0.6rem"},children:[h," EXP"]}),S.jsxs("span",{className:"stamp-inferred",style:{fontSize:"0.6rem"},children:[g," INF"]}),_>0&&S.jsxs("span",{className:"stamp-predicted",style:{fontSize:"0.6rem"},children:[_," PRED"]})]}),T.length>0&&S.jsx("div",{className:"graph-tooltip-edges",children:T.map(v=>{var U;const m=v.source===s.id,L=m?v.target:v.source,P=n.get(L),C=(P==null?void 0:P.ticker)||((U=P==null?void 0:P.label)==null?void 0:U.slice(0,22))||L,O=m?"→":"←",D=v.status==="INFERRED"?"[INF]":v.status==="PREDICTED"?"[PRED]":"[EXP]";return S.jsxs("div",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[S.jsx("span",{style:{color:v.status==="INFERRED"?"var(--inferred)":v.status==="PREDICTED"?"var(--signal)":"var(--explicit)"},children:D})," ",O," ",S.jsx("strong",{children:v.relation})," ",C]},v.id)})})]})},Jm={"risk:RISK_SEMICONDUCTOR_SHORTAGE":"Chip Shortage","risk:RISK_CHINA_GEOPOLITICAL":"China–US Risk","risk:RISK_INTEREST_RATE":"Interest Rates","risk:RISK_ENERGY_PRICE":"Energy Price","risk:RISK_REGULATORY_AI":"AI Regulation","risk:RISK_CYBER_SECURITY":"Cybersecurity","risk:RISK_PATENT_LITIGATION":"Patent Risk","risk:RISK_LIQUIDITY_CRUNCH":"Liquidity Risk"};function jM(s){return s.ticker?s.ticker:s.id in Jm?Jm[s.id]:s.id.startsWith("co:")?s.id.slice(3):s.label.length>16?`${s.label.slice(0,14)}…`:s.label}const XM=({graph:s,story:e,activeStep:n,selectedFactNodes:r,pinnedNodeId:a,focusOnly:l,showExplicit:u,showInferred:d,showPredicted:h,showLabels:g,zoomScale:_,onSelectNode:y})=>{var ge,V;const x=qe.useRef(null),[E,M]=qe.useState(null),[T,v]=qe.useState(null),[m,L]=qe.useState({x:0,y:0}),P=qe.useRef({active:!1,sx:0,sy:0,px:0,py:0}),C=qe.useMemo(()=>new Set(r),[r]),O=qe.useMemo(()=>{const K=new Map;return s==null||s.nodes.forEach(se=>K.set(se.id,se)),K},[s]),D=qe.useMemo(()=>{if(!s)return{visibleNodes:[],activeNodeSet:new Set,visibleEdges:[],isDirectedColumns:!1};if(e.mode!=="idle"&&n){const q=new Set(n.visibleNodeIds),Re=new Set(n.activeNodeIds),j=new Set(n.activeEdges.map(ce=>ce.id)),W=n.visibleEdges.filter(ce=>!(ce.status==="EXPLICIT"&&!u||ce.status==="INFERRED"&&!d||ce.status==="PREDICTED"&&!h)).map(ce=>({...ce,isCurrentStep:j.has(ce.id)}));return{visibleNodes:s.nodes.filter(ce=>q.has(ce.id)),activeNodeSet:Re,visibleEdges:W,isDirectedColumns:!0}}if(a&&O.has(a)){const q=new Set([a]),Re=[];return s.edges.forEach(j=>{j.status==="EXPLICIT"&&!u||j.status==="INFERRED"&&!d||j.status==="PREDICTED"&&!h||(j.source===a||j.target===a)&&(q.add(j.source),q.add(j.target),Re.push({id:j.id,source:j.source,target:j.target,relation:j.relation,status:j.status,label:j.relation,stepIndex:0,isCurrentStep:!0}))}),{visibleNodes:s.nodes.filter(j=>q.has(j.id)),activeNodeSet:q,visibleEdges:Re.slice(0,24),isDirectedColumns:!1}}const K=s.nodes.filter(q=>!l||q.type==="Company"||q.type.includes("Risk")),se=new Set(K.map(q=>q.id)),F=[];return s.edges.forEach(q=>{!se.has(q.source)||!se.has(q.target)||q.status==="EXPLICIT"&&!u||q.status==="INFERRED"&&!d||q.status==="PREDICTED"&&!h||l&&!["dependsOnSupplier","isExposedToRisk","isSubsidiaryOf"].includes(q.relation)||F.push({id:q.id,source:q.source,target:q.target,relation:q.relation,status:q.status,label:q.relation,stepIndex:0,isCurrentStep:q.relation==="dependsOnSupplier"})}),{visibleNodes:K,activeNodeSet:se,visibleEdges:F,isDirectedColumns:!1}},[s,e,n,a,O,l,u,d,h]),U=qe.useMemo(()=>{const K=new Map,se=[];if(D.isDirectedColumns&&D.visibleNodes.length>0){const j=new Map;D.visibleNodes.forEach(fe=>{const ie=e.nodeTier.get(fe.id)??1,pe=j.get(ie)||[];pe.push(fe),j.set(ie,pe)});const W=Array.from(j.keys()).sort((fe,ie)=>fe-ie),ce={0:"ANCHOR / BUYERS",1:"INTERMEDIARIES",2:"FINANCIAL RISKS",3:"EVENTS / TIER-3"};return W.forEach((fe,ie)=>{const pe=j.get(fe)||[],Ce=W.length===1?375:105+ie/(W.length-1)*540;se.push({x:Ce,label:ce[fe]||`TIER ${fe+1}`});const pt=Math.min(390,Math.max(80,(pe.length-1)*44)),at=260-pt/2;pe.forEach((wt,G)=>{const ln=pe.length===1?260:at+G/(pe.length-1)*pt;K.set(wt.id,{x:Ce,y:ln})})}),{pos:K,tierHeaders:se}}const F=D.visibleNodes.filter(j=>j.type==="Company"),q=D.visibleNodes.filter(j=>j.type.includes("Risk")),Re=D.visibleNodes.filter(j=>j.type!=="Company"&&!j.type.includes("Risk"));return F.forEach((j,W)=>{const ce=W/Math.max(F.length,1)*Math.PI*2-Math.PI/2;K.set(j.id,{x:375+Math.cos(ce)*215,y:260+Math.sin(ce)*180})}),q.forEach((j,W)=>{const ce=W/Math.max(q.length,1)*Math.PI*2;K.set(j.id,{x:375+Math.cos(ce)*86,y:260+Math.sin(ce)*72})}),Re.forEach((j,W)=>{const ce=W/Math.max(Re.length,1)*Math.PI*2+.35;K.set(j.id,{x:375+Math.cos(ce)*270,y:260+Math.sin(ce)*210})}),{pos:K,tierHeaders:se}},[D,e]);if(!s)return S.jsx("div",{style:{padding:"2rem",fontFamily:"IBM Plex Mono, monospace",fontSize:"0.8rem"},children:"Loading KG schematic..."});const z=(E==null?void 0:E.node.id)||null,N=750,A=520,k=N/_,ee=A/_,X=375-k/2-m.x,re=260-ee/2-m.y,me=((ge=x.current)==null?void 0:ge.clientWidth)||680,ae=((V=x.current)==null?void 0:V.clientHeight)||500;return S.jsxs("div",{ref:x,style:{position:"relative",width:"100%",height:"100%",cursor:P.current.active?"grabbing":"grab"},onMouseDown:K=>{P.current={active:!0,sx:K.clientX,sy:K.clientY,px:m.x,py:m.y}},onMouseMove:K=>{if(!P.current.active)return;const se=(K.clientX-P.current.sx)/_,F=(K.clientY-P.current.sy)/_;L({x:P.current.px+se,y:P.current.py+F})},onMouseUp:()=>{P.current.active=!1},onMouseLeave:()=>{P.current.active=!1,M(null),v(null)},children:[S.jsxs("svg",{viewBox:`${X} ${re} ${k} ${ee}`,style:{width:"100%",height:"100%"},role:"img","aria-label":"2D Directional Contagion Diagram",children:[S.jsxs("defs",{children:[S.jsx("marker",{id:"arrow-exp",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:S.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--explicit)"})}),S.jsx("marker",{id:"arrow-inf",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:S.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--inferred)"})}),S.jsx("marker",{id:"arrow-pred",viewBox:"0 0 10 10",refX:"14",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:S.jsx("path",{d:"M 0 1.5 L 10 5 L 0 8.5 z",fill:"var(--signal)"})})]}),U.tierHeaders.map(K=>S.jsxs("g",{pointerEvents:"none",children:[S.jsx("line",{x1:K.x,y1:44,x2:K.x,y2:480,stroke:"var(--ink-faint)",strokeDasharray:"3 5"}),S.jsx("text",{x:K.x,y:32,textAnchor:"middle",fontSize:"8.5",fontFamily:"IBM Plex Mono, monospace",fill:"var(--ink-muted)",letterSpacing:"0.8",children:K.label})]},K.label)),D.visibleEdges.map((K,se)=>{const F=U.pos.get(K.source),q=U.pos.get(K.target);if(!F||!q)return null;const Re=z?K.source===z||K.target===z:!1,j=(T==null?void 0:T.id)===K.id,W=K.status==="INFERRED"?"var(--inferred)":K.status==="PREDICTED"?"var(--signal)":"var(--explicit)",ce=K.status==="INFERRED"?"url(#arrow-inf)":K.status==="PREDICTED"?"url(#arrow-pred)":"url(#arrow-exp)",fe=(F.x+q.x)/2,ie=(F.y+q.y)/2-(D.isDirectedColumns?16:8)*(se%2===0?1:-.7),pe=`M ${F.x.toFixed(1)} ${F.y.toFixed(1)} Q ${fe.toFixed(1)} ${ie.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`,Ce=z?Re?.96:.08:D.isDirectedColumns?K.isCurrentStep?.92:.28:.48;return S.jsxs("g",{children:[S.jsx("path",{d:pe,fill:"none",stroke:j?"var(--signal)":W,strokeWidth:j?2.8:K.isCurrentStep&&D.isDirectedColumns?2.1:1.25,strokeDasharray:K.status==="INFERRED"?"6 4":K.status==="PREDICTED"?"2 4":void 0,opacity:j?1:Ce,markerEnd:D.isDirectedColumns||a?ce:void 0,style:{cursor:"pointer"},onMouseEnter:()=>v(K),onMouseLeave:()=>v(null)}),D.isDirectedColumns&&K.isCurrentStep&&se<6&&S.jsx("circle",{r:3.4,fill:W,pointerEvents:"none",children:S.jsx("animateMotion",{dur:`${2.1+se%3*.4}s`,repeatCount:"indefinite",path:pe})})]},K.id)}),D.visibleNodes.map(K=>{const se=U.pos.get(K.id);if(!se)return null;const F=C.has(K.id)||a===K.id,q=z===K.id,Re=D.activeNodeSet.has(K.id)||F||q,j=K.type.includes("Risk"),W=K.type==="Company",ce=F||q||j?"var(--signal)":W?"var(--ink)":"var(--explicit)";return S.jsxs("g",{transform:`translate(${se.x}, ${se.y})`,style:{cursor:"pointer"},onMouseEnter:fe=>{var pe;const ie=(pe=x.current)==null?void 0:pe.getBoundingClientRect();ie&&M({node:K,x:fe.clientX-ie.left,y:fe.clientY-ie.top})},onMouseMove:fe=>{var pe;const ie=(pe=x.current)==null?void 0:pe.getBoundingClientRect();ie&&M({node:K,x:fe.clientX-ie.left,y:fe.clientY-ie.top})},onMouseLeave:()=>M(null),onClick:fe=>{fe.stopPropagation(),y(K.id)},children:[(F||q||j&&D.isDirectedColumns)&&S.jsx("circle",{className:"svg-pulse-ring"}),j?S.jsx("rect",{x:-7,y:-7,width:14,height:14,transform:"rotate(45)",fill:ce,opacity:Re?1:.45}):W?S.jsx("circle",{r:F||q?8.5:6.2,fill:ce,opacity:Re?1:.45}):S.jsx("rect",{x:-5.5,y:-5.5,width:11,height:11,fill:ce,opacity:Re?1:.4}),g&&S.jsx("text",{x:D.isDirectedColumns?0:se.x<375?-13:13,y:D.isDirectedColumns?-12:3,textAnchor:D.isDirectedColumns?"middle":se.x<375?"end":"start",fontSize:"9.5",fontWeight:F||q||j?700:500,fontFamily:"IBM Plex Mono, monospace",fill:F||q||j?"var(--signal)":"var(--ink)",children:jM(K)})]},K.id)})]}),E&&S.jsx(WM,{node:E.node,edges:s.edges,nodesById:O,x:E.x,y:E.y,containerWidth:me,containerHeight:ae}),S.jsxs("div",{className:"graph-hud-caption",children:[S.jsx("span",{className:"graph-hud-pill",children:T?`[${T.status}] ${T.source} ──(${T.label})──▶ ${T.target}`:D.isDirectedColumns?`2D DIRECTED TRACE · ${D.visibleNodes.length} NODES · ${D.visibleEdges.length} ARROWS`:`2D SCHEMATIC · ${D.visibleNodes.length} NODES · HOVER EDGE OR CLICK NODE TO ISOLATE`}),S.jsxs("span",{className:"graph-hud-pill",children:["ZOOM ",Math.round(_*100),"%"]})]})]})},Vo=({text:s,selectedFactId:e,onCitationClick:n})=>{const r=(d,h)=>{const g=/([\[\u3010]\s*F\d+\s*[\]\u3011]|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;return d.split(g).map((y,x)=>{if(!y)return null;const E=y.match(/^[\[\u3010]\s*(F\d+)\s*[\]\u3011]$/);if(E){const M=E[1];return S.jsxs("button",{type:"button",className:`citation-chip ${e===M?"active":""}`,onClick:()=>n==null?void 0:n(M),title:`Inspect evidence slip ${M} and focus graph`,children:["[",M,"]"]},`${h}-c-${x}`)}if(y.startsWith("**")&&y.endsWith("**")){const M=y.slice(2,-2);return S.jsx("strong",{style:{fontStyle:"normal",fontWeight:700},children:r(M,`${h}-bi-${x}`)},`${h}-b-${x}`)}return y.startsWith("`")&&y.endsWith("`")?S.jsx("code",{className:"inline-mono-code",children:y.slice(1,-1)},`${h}-code-${x}`):y.startsWith("*")&&y.endsWith("*")&&y.length>2?S.jsx("em",{children:y.slice(1,-1)},`${h}-i-${x}`):S.jsx(Zd.Fragment,{children:y},`${h}-t-${x}`)})},a=(s||"").replace(/\r\n/g,`
`).split(`
`),l=[];let u=0;for(;u<a.length;){const h=a[u].trim();if(!h){u++;continue}if(h.startsWith("|")&&u+1<a.length&&/^\|[\s:-]+\|/.test(a[u+1].trim())){const y=M=>M.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(T=>T.trim()),x=y(h);u+=2;const E=[];for(;u<a.length&&a[u].trim().startsWith("|");)E.push(y(a[u])),u++;l.push(S.jsx("div",{className:"prose-table-wrap",children:S.jsxs("table",{className:"prose-table",children:[S.jsx("thead",{children:S.jsx("tr",{children:x.map((M,T)=>S.jsx("th",{children:r(M,`th-${u}-${T}`)},T))})}),S.jsx("tbody",{children:E.map((M,T)=>S.jsx("tr",{children:M.map((v,m)=>S.jsx("td",{children:r(v.replace(/<br\s*\/?>/gi," · "),`td-${u}-${T}-${m}`)},m))},T))})]})},`tbl-${u}`));continue}const g=h.match(/^(#{1,3})\s+(.+)$/);if(g){l.push(S.jsx("div",{className:"prose-heading",children:r(g[2],`h-${u}`)},`h-${u}`)),u++;continue}if(/^([-*•]|\d+\.)\s+/.test(h)){const y=[];for(;u<a.length&&/^([-*•]|\d+\.)\s+/.test(a[u].trim());)y.push(a[u].trim().replace(/^([-*•]|\d+\.)\s+/,"")),u++;l.push(S.jsx("ul",{className:"prose-list",children:y.map((x,E)=>S.jsx("li",{children:r(x,`li-${u}-${E}`)},E))},`ul-${u}`));continue}const _=[h];for(u++;u<a.length&&a[u].trim()&&!a[u].trim().startsWith("|")&&!a[u].trim().startsWith("#")&&!/^([-*•]|\d+\.)\s+/.test(a[u].trim());)_.push(a[u].trim()),u++;l.push(S.jsx("p",{className:"prose-para",children:r(_.join(" "),`p-${u}`)},`p-${u}`))}return S.jsx("div",{className:"markdown-prose",children:l})};function eg(s){const e=s.replace("spectre:","");return{dependsOnSupplier:"depends on supplier",isSupplierOf:"supplies",isExposedToRisk:"directly exposed",isIndirectlyExposedToRisk:"indirectly exposed",isSubsidiaryOf:"subsidiary of",hasParentCompany:"parent of",isCompetitorOf:"competitor of",triggeredBy:"triggered by",hasExecutive:"led by",belongsToSector:"in sector",riskAffectsSector:"affects sector",includesStock:"holds",usesTechnology:"uses tech"}[e]||e}function tg(s){return!!(s&&s.includes(":")&&!s.startsWith("literal:"))}function $M(s,e){const n=new Map,r=new Set;if(!s||!e)return{mode:"idle",steps:[],nodeTier:n,subgraphNodeIds:r};const a=new Map;if(s.nodes.forEach(M=>a.set(M.id,M)),e.insufficient_evidence){const M=e.nearest_known_entities.map(T=>T.uri).filter(T=>a.has(T));return M.forEach(T=>{r.add(T),n.set(T,1)}),{mode:"redacted",nodeTier:n,subgraphNodeIds:r,steps:[{index:0,shortLabel:"Gate Blocked",badge:"GATE",title:`Insufficient-Evidence Gate (${e.gate_reason})`,caption:M.length>0?`No matching triple on file — isolating ${M.length} nearest tracked entities so you can pivot to valid KG nodes.`:"No matching entity or relation exists in SPECTRE KG v1.1 — LLM call short-circuited.",activeNodeIds:M,visibleNodeIds:M,activeEdges:[],visibleEdges:[]}]}}const l=[],u=new Set,d=(M,T,v,m,L,P=0)=>{if(!tg(M)||!tg(T)||M===T||!a.has(M)||!a.has(T))return;const C=`${M}|${v}|${T}|${m}`;u.has(C)||(u.add(C),l.push({id:C,source:M,target:T,relation:v.replace("spectre:",""),status:m,factId:L,label:eg(v),stepIndex:P}),r.add(M),r.add(T))};if(e.facts.forEach(M=>{const T=M.status==="INFERRED"?"INFERRED":"EXPLICIT";d(M.subject,M.object,M.predicate,T,M.id,T==="INFERRED"?1:0)}),e.paths.length>0&&e.paths.slice(0,10).forEach(M=>{for(let T=0;T<M.nodes.length-1;T++){const v=M.nodes[T],m=M.nodes[T+1];if(!a.has(v)||!a.has(m))continue;const L=s.edges.find(P=>P.source===v&&P.target===m||P.source===m&&P.target===v&&P.status!=="PREDICTED");L?d(v,m,L.relation,L.status==="INFERRED"?"INFERRED":"EXPLICIT",void 0,T):d(v,m,"linkedTo","EXPLICIT",void 0,T)}}),l.length===0){const M=e.highlighted_nodes.filter(v=>a.has(v)),T=new Set(M);M.forEach(v=>r.add(v)),s.edges.forEach(v=>{v.status!=="PREDICTED"&&T.has(v.source)&&T.has(v.target)&&d(v.source,v.target,v.relation,v.status==="INFERRED"?"INFERRED":"EXPLICIT",void 0,v.status==="INFERRED"?1:0)})}const h=[];(e.predictions||[]).slice(0,3).forEach(M=>{if(a.has(M.subject)&&a.has(M.object)){const T={id:`pred|${M.prediction_id}`,source:M.subject,target:M.object,relation:M.relation,status:"PREDICTED",factId:M.prediction_id,label:`${eg(M.relation)} (${M.calibrated_score.toFixed(2)} · NOT A FACT)`,stepIndex:99};h.push(T),r.add(M.subject),r.add(M.object)}});const g=l.filter(M=>M.status==="EXPLICIT"),_=l.filter(M=>M.status==="INFERRED");(()=>{const M=Math.max(0,...e.paths.map(T=>T.hops));if(e.paths.length>0&&M>=2&&_.length===0)e.paths.forEach(T=>{T.nodes.forEach((v,m)=>{if(!a.has(v))return;const L=n.get(v);(L===void 0||m<L)&&n.set(v,Math.min(m,3))})});else{const T=new Set(l.filter(m=>m.relation==="dependsOnSupplier"||m.relation==="isSubsidiaryOf").map(m=>m.target)),v=new Set(l.filter(m=>m.relation==="dependsOnSupplier"||m.relation==="isSubsidiaryOf").map(m=>m.source));r.forEach(m=>{const L=a.get(m);L&&(L.type.includes("Executive")||L.type.includes("Portfolio")?n.set(m,0):L.type.includes("MarketEvent")||L.type.includes("Sector")?n.set(m,3):L.type.includes("Risk")?n.set(m,2):T.has(m)&&!v.has(m)||T.has(m)&&v.has(m)?n.set(m,1):n.set(m,0))})}r.forEach(T=>{n.has(T)||n.set(T,1)})})();const x=(M,T=[])=>{const v=new Set(T);return M.forEach(m=>{v.add(m.source),v.add(m.target)}),Array.from(v)},E=[];if(_.length>0){const M=x(g);E.push({index:0,shortLabel:"1. Explicit Premises",badge:"EXPLICIT",title:`Step 1: Stored Explicit Facts (${g.length} links)`,caption:"Start with verified links stored directly in KG v1.1 (SEC 10-K / 20-F). No indirect conclusions exist yet.",activeNodeIds:M,visibleNodeIds:M,activeEdges:g,visibleEdges:g});const T=[...g,..._],v=x(_),m=x(T);if(E.push({index:1,shortLabel:"2. OWL 2 RL Inferred",badge:"INFERRED",title:`Step 2: OWL 2 RL Rules Fire (+${_.length} derived links)`,caption:`Symbolic rules (Property Chain / Symmetry / Inverse) deduce ${_.length} new risk/competitor links shown in dashed ochre.`,activeNodeIds:v,visibleNodeIds:m,activeEdges:_,visibleEdges:T}),h.length>0){const L=[...T,...h];E.push({index:2,shortLabel:"3. + RotatE Hypotheses",badge:"PREDICTED",title:`Step 3: Unverified Embedding Hypotheses (${h.length} NOT A FACT)`,caption:"Dotted vermilion arrows show PyKEEN RotatE candidates outside the confirmed graph — kept strictly separate from LLM facts.",activeNodeIds:x(h),visibleNodeIds:x(L),activeEdges:h,visibleEdges:L})}}else if(e.paths.length>0&&Math.max(...e.paths.map(M=>M.hops))>=2){const M=Math.min(3,Math.max(...e.paths.map(v=>v.hops)));let T=[];for(let v=0;v<M;v++){const m=l.filter(L=>L.stepIndex===v);m.length!==0&&(T=[...T,...m],E.push({index:E.length,shortLabel:`Hop ${v+1}`,badge:"PATH",title:`Hop ${v+1}: Propagating Across ${m.length} Directed Link${m.length>1?"s":""}`,caption:v===0?`Direct 1st-hop connections departing from the anchor entities (${m.length} verified edges).`:`Contagion / causal trace extends to hop ${v+1}, connecting intermediate tiers (${m.length} new links).`,activeNodeIds:x(m),visibleNodeIds:x(T),activeEdges:m,visibleEdges:T}))}if(E.length===0){const v=x(l,e.highlighted_nodes.filter(m=>a.has(m)));E.push({index:0,shortLabel:"1. Grounded Trace",badge:"EXPLICIT",title:`Retrieved Evidence Subgraph (${l.length} links)`,caption:"Focused subgraph of verified entities and relationships supporting this brief.",activeNodeIds:v,visibleNodeIds:v,activeEdges:l,visibleEdges:l})}}else{const M=x(l,e.highlighted_nodes.filter(T=>a.has(T)));if(E.push({index:0,shortLabel:"1. Verified Subgraph",badge:"EXPLICIT",title:`Grounded Entities & Connections (${M.length} nodes · ${l.length} links)`,caption:"Only the entities and explicit edges retrieved by SPARQL for this brief are shown — click any node to inspect metrics.",activeNodeIds:M,visibleNodeIds:M,activeEdges:l,visibleEdges:l}),h.length>0){const T=[...l,...h];E.push({index:1,shortLabel:"2. + RotatE Hypotheses",badge:"PREDICTED",title:`Optional Embedding Hypotheses (${h.length} NOT A FACT)`,caption:"Dotted vermilion arrows overlay unverified PyKEEN RotatE predictions for analyst exploration only.",activeNodeIds:x(h),visibleNodeIds:x(T),activeEdges:h,visibleEdges:T})}}return{mode:"query",steps:E,nodeTier:n,subgraphNodeIds:r}}const qM=qe.lazy(()=>VM(()=>import("./ContagionGraph3D-BBTJHqE_.js"),[]).then(s=>({default:s.ContagionGraph3D}))),ng=[{label:"Indirect Geopolitical Exposure",q:"Which companies are indirectly exposed to China-US Geopolitical Tensions via symbolic reasoning?",isRedaction:!1},{label:"Jensen Huang → NVIDIA Risks",q:"For CEO Jensen Huang, which financial risks directly affect the company he leads, and what market events triggered those risks?",isRedaction:!1},{label:"TSMC Supply-Chain Hops",q:"Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?",isRedaction:!1},{label:"SpaceX (Not in Graph)",q:"Which suppliers does SpaceX depend on, and what financial risks affect it?",isRedaction:!0}],YM=({graph:s,theme:e,reduced2D:n,onResult:r,currentResult:a,onOpenGlassBox:l,externalQuestion:u})=>{const[d,h]=qe.useState(ng[0].q),[g,_]=qe.useState(!1),[y,x]=qe.useState(""),[E,M]=qe.useState(null),[T,v]=qe.useState([]),[m,L]=qe.useState(null),[P,C]=qe.useState(!0),[O,D]=qe.useState(!0),[U,z]=qe.useState(!0),[N,A]=qe.useState(0),[k,ee]=qe.useState(0),[X,re]=qe.useState("ALL"),me=qe.useRef(null),ae=qe.useMemo(()=>$M(s,a),[s,a]),ge=ae.steps[Math.min(k,Math.max(0,ae.steps.length-1))]||null;qe.useEffect(()=>{ee(Math.max(0,ae.steps.length-1))},[a,ae.steps.length]);const V=async W=>{const ce=W.trim();if(ce){h(ce),_(!0),x(""),M(null),v([]),L(null),re("ALL");try{const fe=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:ce,allow_llm_sparql:!0,include_predictions:!0})});if(!fe.ok)throw new Error(`HTTP ${fe.status}`);const ie=await fe.json();r(ie),A(pe=>pe+1)}catch(fe){x(fe instanceof Error?fe.message:"Request failed")}finally{_(!1)}}};qe.useEffect(()=>{u!=null&&u.text&&V(u.text)},[u==null?void 0:u.nonce]);const K=W=>{M(W.id);const ce=[W.subject,W.object].filter(fe=>fe&&fe.includes(":")&&!fe.startsWith("literal:"));v(ce),ce.length>0&&L(ce[0])},se=W=>{re("ALL");const ce=a==null?void 0:a.facts.find(fe=>fe.id===W);ce&&(K(ce),setTimeout(()=>{var fe;(fe=document.getElementById(`slip-${W}`))==null||fe.scrollIntoView({behavior:"smooth",block:"nearest"})},40))},F=W=>{var fe;L(ie=>ie===W?null:W),v([W]);const ce=a==null?void 0:a.facts.find(ie=>ie.subject===W||ie.object===W);ce&&(M(ce.id),(fe=document.getElementById(`slip-${ce.id}`))==null||fe.scrollIntoView({behavior:"smooth",block:"nearest"}))},q=(a==null?void 0:a.facts.filter(W=>W.status==="EXPLICIT").length)||0,Re=(a==null?void 0:a.facts.filter(W=>W.status==="INFERRED").length)||0,j=qe.useMemo(()=>a?X==="ALL"?a.facts:a.facts.filter(W=>W.status===X):[],[a,X]);return S.jsxs("div",{children:[S.jsxs("div",{className:"sheet-header-bar",children:[S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",children:"ASK & VERIFY · EVERY CLAIM LINKED TO GRAPH EVIDENCE"}),S.jsx("h2",{className:"sheet-title",children:"Ask SPECTRE"})]}),S.jsx("button",{type:"button",className:"ctrl-btn",onClick:l,children:"Inspect SPARQL & Prompt"})]}),S.jsxs("form",{className:"ask-form-bar",onSubmit:W=>{W.preventDefault(),V(d)},children:[S.jsx("input",{className:"ask-input",value:d,onChange:W=>h(W.target.value),placeholder:"Ask a financial risk question or test an out-of-scope entity...","aria-label":"Financial risk question"}),d.length>0&&S.jsx("button",{type:"button",className:"ask-clear-btn",onClick:()=>h(""),children:"Clear"}),S.jsx("button",{type:"submit",className:"ask-submit",disabled:g||!d.trim(),children:g?"RETRIEVING...":"ASK"})]}),S.jsx("div",{className:"sample-prompts-row","aria-label":"Example questions (click to prefill input)",children:ng.map(W=>S.jsx("button",{type:"button",className:`sample-chip ${W.isRedaction?"chip-redaction":""}`,onClick:()=>h(W.q),disabled:g,title:"Click to prefill question input, then press ASK",children:W.label},W.label))}),g&&S.jsxs("div",{className:"loading-dossier-bar",role:"status","aria-live":"polite",children:[S.jsx("span",{className:"loading-pulse-dot"}),S.jsx("span",{children:"Retrieving KG triples + OWL 2 RL inferences and grounding response…"})]}),y&&S.jsxs("div",{className:"code-block",style:{borderColor:"var(--signal)",color:"var(--signal)",marginBottom:"1rem"},children:["Error: ",y]}),S.jsxs("div",{className:"ask-workspace-grid",children:[S.jsx("div",{children:a?a.insufficient_evidence?S.jsxs("div",{className:"redaction-dossier",role:"alert",children:[S.jsx("div",{className:"layer-header",children:S.jsxs("span",{className:"stamp-predicted",children:["INSUFFICIENT EVIDENCE: ",a.gate_reason]})}),S.jsx("p",{style:{margin:"0.5rem 0 0.9rem",fontSize:"0.94rem",color:"var(--ink)"},children:a.answer}),a.nearest_known_entities.length>0&&S.jsxs("div",{style:{borderTop:"1px solid var(--ink-rule)",paddingTop:"0.7rem"},children:[S.jsx("div",{className:"sheet-filing-label",children:"NEAREST KNOWN ENTITIES IN KG:"}),S.jsx("div",{className:"nearest-list",children:a.nearest_known_entities.map(W=>S.jsxs("button",{type:"button",className:"nearest-tag",onClick:()=>V(`What financial risks and suppliers are linked to ${W.label}?`),children:[W.label," [",W.uri,"]"]},W.uri))})]})]}):S.jsxs(S.Fragment,{children:[S.jsxs("div",{className:"generated-block",children:[S.jsxs("div",{className:"layer-header",children:[S.jsx("span",{className:"layer-tag tag-generated",children:"GROUNDED ANSWER"}),S.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",flexWrap:"wrap"},children:[S.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--ink-muted)"},children:[a.retrieval_strategy==="llm_sparql_validated"?"LLM SPARQL":"Template SPARQL"," · ",q," Explicit / ",Re," Inferred"]}),S.jsx("button",{type:"button",className:"graph-mini-btn",onClick:l,title:"View the exact SPARQL query, raw triples, and LLM prompt",children:"View SPARQL & Context"})]})]}),S.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--ink-muted)",marginBottom:"0.65rem",paddingBottom:"0.45rem",borderBottom:"1px dashed var(--ink-faint)"},children:[S.jsx("strong",{style:{color:"var(--ink)"},children:"QUERY:"})," ",a.question]}),S.jsx(Vo,{text:a.answer,selectedFactId:E,onCitationClick:se})]}),a.paths.length>0&&S.jsxs("div",{style:{marginBottom:"1rem"},children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:["REASONING PATHS (",a.paths.length,")"]}),S.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.35rem"},children:a.paths.slice(0,4).map((W,ce)=>S.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",padding:"0.42rem 0.65rem",background:"var(--bg-inset)",borderLeft:"3px solid var(--signal)",cursor:"pointer"},onClick:()=>{v(W.nodes),L(W.nodes[0]||null)},children:[S.jsxs("strong",{children:["[",W.hops,"-HOP]"]})," ",W.summary]},ce))})]}),S.jsx("div",{className:"ledger-controls-row",children:S.jsxs("div",{style:{display:"flex",gap:"0.35rem",alignItems:"center",flexWrap:"wrap"},children:[S.jsx("span",{className:"sheet-filing-label",style:{marginRight:"0.2rem"},children:"EVIDENCE:"}),S.jsxs("button",{type:"button",className:`graph-mini-btn ${X==="ALL"?"on-explicit":""}`,onClick:()=>re("ALL"),children:["All (",a.facts.length,")"]}),S.jsxs("button",{type:"button",className:`graph-mini-btn ${X==="EXPLICIT"?"on-explicit":""}`,onClick:()=>re("EXPLICIT"),children:["Explicit (",q,")"]}),S.jsxs("button",{type:"button",className:`graph-mini-btn ${X==="INFERRED"?"on-inferred":""}`,onClick:()=>re("INFERRED"),children:["Inferred (",Re,")"]})]})}),S.jsx("div",{className:"evidence-ledger",ref:me,children:j.map(W=>{const ce=W.status==="INFERRED";return S.jsxs("div",{id:`slip-${W.id}`,role:"button",tabIndex:0,className:`evidence-slip ${ce?"slip-inferred":"slip-explicit"} ${E===W.id?"selected":""}`,onClick:()=>K(W),onKeyDown:fe=>{(fe.key==="Enter"||fe.key===" ")&&(fe.preventDefault(),K(W))},children:[S.jsxs("div",{className:"slip-top-row",children:[S.jsxs("span",{className:"slip-id",children:["[",W.id,"]"]}),S.jsx("span",{className:ce?"stamp-inferred":"stamp-explicit",children:ce?"INFERRED (OWL 2 RL)":"EXPLICIT"})]}),S.jsx("p",{className:"slip-text",children:W.text}),S.jsx("div",{className:"slip-prov",children:W.provenance})]},W.id)})}),a.predictions.length>0&&S.jsxs("div",{style:{marginTop:"1.1rem"},children:[S.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.4rem",color:"var(--signal)"},children:"PREDICTED CANDIDATES (NOT CONFIRMED FACTS)"}),S.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.45rem"},children:a.predictions.slice(0,2).map(W=>S.jsxs("div",{className:"evidence-slip slip-predicted",children:[S.jsxs("div",{className:"slip-top-row",children:[S.jsxs("span",{className:"slip-id",children:[W.prediction_id," · Score ",W.calibrated_score.toFixed(3)]}),S.jsx("span",{className:"stamp-predicted",children:"PREDICTED · NOT A FACT"})]}),S.jsxs("p",{className:"slip-text",children:[W.subject_label," — ",S.jsx("code",{children:W.relation})," → ",W.object_label]})]},W.prediction_id))})]})]}):S.jsxs("div",{className:"generated-block",children:[S.jsx("div",{className:"layer-header",children:S.jsx("span",{className:"layer-tag tag-generated",children:"READY"})}),S.jsx("p",{className:"prose-para",style:{fontFamily:"Fraunces, Georgia, serif",fontStyle:"italic"},children:"Select a sample question above or type your own. SPECTRE retrieves explicit triples and OWL 2 RL inferred facts from the knowledge graph before generating a cited answer."})]})}),S.jsxs("div",{className:"graph-stage-card",children:[S.jsxs("div",{className:"graph-stage-toolbar",children:[S.jsxs("div",{style:{display:"flex",gap:"0.3rem",flexWrap:"wrap",alignItems:"center"},children:[S.jsx("button",{type:"button",className:`graph-mini-btn ${P?"on-explicit":""}`,onClick:()=>C(W=>!W),children:"— Explicit"}),S.jsx("button",{type:"button",className:`graph-mini-btn ${O?"on-inferred":""}`,onClick:()=>D(W=>!W),children:"--- Inferred"}),S.jsx("button",{type:"button",className:`graph-mini-btn ${U?"on-predicted":""}`,onClick:()=>z(W=>!W),children:"··· Predicted"})]}),S.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>{v([]),L(null),A(W=>W+1)},children:"Reset"})]}),ae.steps.length>0&&ge&&S.jsxs(S.Fragment,{children:[S.jsxs("div",{className:"graph-story-bar",children:[S.jsx("div",{className:"graph-story-steps",children:ae.steps.map((W,ce)=>{const ie=ce===ge.index?W.badge==="EXPLICIT"?"active-explicit":W.badge==="INFERRED"?"active-inferred":"active-path":"";return S.jsx("button",{type:"button",className:`story-step-btn ${ie}`,onClick:()=>ee(ce),children:W.shortLabel},W.shortLabel)})}),S.jsxs("span",{className:"font-mono",style:{fontSize:"0.64rem",color:"var(--ink-muted)"},children:["STEP ",ge.index+1,"/",ae.steps.length]})]}),S.jsx("div",{className:"graph-story-narrator",children:S.jsxs("div",{children:[S.jsx("div",{className:"graph-story-title",children:ge.title}),S.jsx("p",{className:"graph-story-caption",children:ge.caption})]})})]}),S.jsx("div",{className:"graph-canvas-wrap",children:n?S.jsx(XM,{graph:s,story:ae,activeStep:ge,selectedFactNodes:T,pinnedNodeId:m,focusOnly:!0,showExplicit:P,showInferred:O,showPredicted:U,showLabels:!0,zoomScale:1,onSelectNode:F}):S.jsx(qe.Suspense,{fallback:S.jsx("div",{style:{padding:"2rem",fontFamily:"IBM Plex Mono, monospace",fontSize:"0.78rem"},children:"Loading 3D Graph..."}),children:S.jsx(qM,{graph:s,theme:e,story:ae,activeStep:ge,selectedFactNodes:T,pinnedNodeId:m,focusOnly:!0,showExplicit:P,showInferred:O,showPredicted:U,showLabels:!0,autoOrbit:!0,zoomStep:0,onSelectNode:F,pulseKey:N})})})]})]})]})},ad=[{label:"Indirect Geopolitical Risk",q:"Which major technology and industrial companies are indirectly exposed to China-US Geopolitical Tensions through upstream suppliers or parent companies?",isRedaction:!1},{label:"TSMC Supply-Chain Hops",q:"Through how many intermediate supply-chain hops does risk propagate from TSMC to downstream companies such as Boeing, GE Aerospace, and Walmart?",isRedaction:!1},{label:"AI Portfolio Choke Points",q:"In the AI & Semiconductor Infrastructure Model Portfolio, which upstream suppliers form correlated indirect risk choke points across the most holdings?",isRedaction:!1},{label:"Market Cap Comparison",q:"What is the average market capitalization of companies exposed (directly or indirectly) to Semiconductor Supply Shortage versus unexposed peers?",isRedaction:!1},{label:"Walmart CEO (Not in Graph)",q:"Who is the CEO of Walmart Inc. according to the SPECTRE knowledge graph?",isRedaction:!0}],KM=({onCompareResult:s})=>{const[e,n]=qe.useState(ad[0].q),[r,a]=qe.useState(ad[0].label),[l,u]=qe.useState(!1),[d,h]=qe.useState(null),[g,_]=qe.useState(""),y=async(x,E="")=>{const M=x.trim();if(M){n(M),a(E),h(null),u(!0),_("");try{const T=await fetch("/api/compare",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:M})});if(!T.ok)throw new Error(`HTTP ${T.status}`);const v=await T.json();h(v),s(v)}catch(T){_(T instanceof Error?T.message:"Compare request failed")}finally{u(!1)}}};return S.jsxs("div",{children:[S.jsx("div",{className:"sheet-header-bar",children:S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",children:"SIDE-BY-SIDE COMPARISON"}),S.jsx("h2",{className:"sheet-title",children:"LLM-Only (A) vs. KG-Grounded (B)"})]})}),S.jsxs("form",{className:"ask-form-bar",onSubmit:x=>{x.preventDefault(),y(e)},children:[S.jsx("input",{className:"ask-input",value:e,onChange:x=>n(x.target.value),placeholder:"Enter any question to compare ungrounded LLM memory vs. KG-grounded SPECTRE...","aria-label":"Comparison question"}),e.length>0&&S.jsx("button",{type:"button",className:"ask-clear-btn",onClick:()=>n(""),title:"Clear question input","aria-label":"Clear question input",children:"Clear"}),S.jsx("button",{type:"submit",className:"ask-submit",disabled:l||!e.trim(),children:l?"RUNNING A + B...":"RUN SIDE-BY-SIDE"})]}),S.jsx("div",{className:"sample-prompts-row","aria-label":"Example comparison questions (click to prefill input)",children:ad.map(x=>S.jsx("button",{type:"button",className:`sample-chip ${x.isRedaction?"chip-redaction":""}`,style:r===x.label?{borderColor:"var(--ink-strong)",fontWeight:700}:void 0,onClick:()=>{n(x.q),a(x.label)},disabled:l,title:"Click to prefill question input, then press RUN SIDE-BY-SIDE",children:x.label},x.label))}),l&&S.jsxs("div",{className:"loading-dossier-bar",role:"status","aria-live":"polite",children:[S.jsx("span",{className:"loading-pulse-dot"}),S.jsx("span",{children:"Running Condition A (LLM-only) and Condition B (KG-grounded SPECTRE) with identical settings…"})]}),g&&S.jsx("div",{className:"code-block",style:{color:"var(--signal)"},children:g}),!d&&!l&&S.jsxs("div",{className:"generated-block",children:[S.jsxs("div",{className:"layer-header",children:[S.jsx("span",{className:"layer-tag tag-generated",children:"READY TO COMPARE"}),S.jsx("span",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--ink-muted)"},children:"SAME MODEL · WITH AND WITHOUT GRAPH EVIDENCE"})]}),S.jsx("p",{className:"prose-para",style:{fontFamily:"Fraunces, Georgia, serif",fontStyle:"italic"},children:"Select a sample question above or type your own, then click Run Side-by-Side to compare an ungrounded LLM against SPECTRE’s knowledge-grounded response."})]}),d&&S.jsxs("div",{className:"compare-grid",children:[S.jsxs("div",{className:"compare-col",children:[S.jsxs("div",{className:"layer-header",children:[S.jsx("span",{className:"layer-tag",children:"CONDITION A // LLM ONLY (NO KG)"}),S.jsxs("span",{className:"font-mono",style:{fontSize:"0.68rem",color:"var(--ink-muted)"},children:[d.llm_only.glass_box.model," · ",d.llm_only.glass_box.llm_latency_ms,"ms"]})]}),S.jsx("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--signal)",marginBottom:"0.75rem"},children:"EVIDENCE AVAILABLE: NO · PARAMETRIC MEMORY ONLY"}),S.jsx(Vo,{text:d.llm_only.answer})]}),S.jsxs("div",{className:"compare-col",style:{borderLeft:"4px solid var(--explicit)"},children:[S.jsxs("div",{className:"layer-header",children:[S.jsx("span",{className:"stamp-explicit",children:"CONDITION B // KG-GROUNDED SPECTRE"}),S.jsxs("span",{className:"font-mono",style:{fontSize:"0.68rem",color:"var(--ink-muted)"},children:[d.kg_grounded.glass_box.model," · ",d.kg_grounded.glass_box.llm_latency_ms,"ms"]})]}),S.jsx("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--explicit)",marginBottom:"0.75rem"},children:d.kg_grounded.insufficient_evidence?`GATE BLOCKED (${d.kg_grounded.gate_reason}) — NO EVIDENCE ON FILE`:`EVIDENCE AVAILABLE: YES · ${d.kg_grounded.facts.length} RETRIEVED FACTS (${d.kg_grounded.facts.filter(x=>x.status==="INFERRED").length} INFERRED)`}),S.jsx(Vo,{text:d.kg_grounded.answer})]})]})]})},ZM=()=>{var u,d,h,g,_,y,x,E,M,T,v,m,L,P,C,O,D,U,z,N,A;const[s,e]=qe.useState(null),[n,r]=qe.useState("ALL");if(qe.useEffect(()=>{fetch("/api/reasoning").then(k=>k.json()).then(e).catch(()=>{})},[]),!s)return S.jsx("p",{className:"font-mono",style:{fontSize:"0.82rem"},children:"Loading Hybrid Reasoning results..."});const a=((u=s.embeddings)==null?void 0:u.results)||{},l=(((d=s.hybrid)==null?void 0:d.top_predictions_overall)||[]).filter(k=>n==="ALL"||k.relation===n);return S.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[S.jsxs("div",{className:"sheet-header-bar",style:{marginBottom:0},children:[S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",children:"SYMBOLIC RULES + EMBEDDING LINK PREDICTION"}),S.jsx("h2",{className:"sheet-title",children:"Hybrid Reasoning"})]}),S.jsx("span",{className:"stamp-inferred",children:(h=s.symbolic.owlrl_vs_construct_parity)!=null&&h.exact_match?"116 / 116 RULES VERIFIED":"CHECK"})]}),S.jsxs("div",{className:"viz-panel",children:[S.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.55rem"},children:"WHEN EACH COMPONENT IS USED"}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"0.75rem"},children:[S.jsxs("div",{className:"pipeline-stage-box stage-inferred",children:[S.jsx("div",{style:{marginBottom:"0.3rem"},children:S.jsx("span",{className:"stamp-inferred",children:"SYMBOLIC (OWL 2 RL)"})}),S.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Deterministic and sound. Used for logically entailed facts across Rules R1–R5 (supply-chain & subsidiary property chains, symmetric competitors, inverse links). Output is labelled ",S.jsx("strong",{children:"INFERRED"})," and passed to the LLM as confirmed evidence."]})]}),S.jsxs("div",{className:"pipeline-stage-box stage-predicted",children:[S.jsx("div",{style:{marginBottom:"0.3rem"},children:S.jsx("span",{className:"stamp-predicted",children:"EMBEDDING (ROTATE)"})}),S.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Statistical link scoring used to rank candidate relations that symbolic rules cannot derive. Output is labelled ",S.jsx("strong",{children:"PREDICTED · NOT A FACT"})," and is never fed to the LLM as confirmed evidence."]})]}),S.jsxs("div",{className:"pipeline-stage-box stage-explicit",children:[S.jsx("div",{style:{marginBottom:"0.3rem"},children:S.jsx("span",{className:"stamp-explicit",children:"COMBINED (HYBRID)"})}),S.jsxs("p",{style:{margin:0,fontSize:"0.82rem",color:"var(--ink-secondary)"},children:["Embedding candidates are type-filtered using ontology ",S.jsx("code",{children:"rdfs:domain"})," / ",S.jsx("code",{children:"rdfs:range"})," (",((y=(_=(g=s.hybrid)==null?void 0:g.hybrid_filter_stats)==null?void 0:_.total_possible_pairs)==null?void 0:y.toLocaleString())||"38,416"," → ",((M=(E=(x=s.hybrid)==null?void 0:x.hybrid_filter_stats)==null?void 0:E.surviving_novel_candidates)==null?void 0:M.toLocaleString())||"1,231",") and deduplicated against all ",S.jsx("strong",{children:"EXPLICIT"})," and ",S.jsx("strong",{children:"INFERRED"})," triples."]})]})]})]}),((T=s.representative_io)==null?void 0:T.examples)&&s.representative_io.examples.length>0&&(()=>{var re,me;const k=s.representative_io.examples[0],ee=(re=k.symbolic_inferred_facts)==null?void 0:re[0],X=(me=k.embedding_predicted_links)==null?void 0:me[0];return S.jsxs("div",{className:"viz-panel",children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.5rem"},children:["WORKED HYBRID EXAMPLE (",k.case_id,") — ",k.title]}),S.jsx("div",{className:"dossier-table-wrap",children:S.jsx("table",{className:"dossier-table",children:S.jsxs("tbody",{children:[S.jsxs("tr",{children:[S.jsx("td",{className:"font-mono",style:{width:"190px",fontWeight:700},children:"Input Entity & Facts"}),S.jsxs("td",{className:"font-mono",style:{fontSize:"0.77rem"},children:[S.jsx("strong",{children:k.input_entity})," · Explicit premises:"," ",k.explicit_facts.filter(ae=>ae.includes("dependsOnSupplier")).slice(0,3).join(" ; ")]})]}),ee&&S.jsxs("tr",{children:[S.jsxs("td",{className:"font-mono",style:{fontWeight:700},children:["Symbolic Output ",S.jsx("span",{className:"stamp-inferred",style:{marginLeft:"0.25rem"},children:"INFERRED"})]}),S.jsxs("td",{style:{fontSize:"0.81rem"},children:[S.jsx("code",{className:"font-mono",children:ee.triple}),S.jsxs("div",{className:"font-mono",style:{fontSize:"0.7rem",color:"var(--ink-muted)",marginTop:"0.2rem"},children:["Rule: ",ee.rule_id," (",ee.owl_construct,") · Premises: ",ee.premises.join(" + ")]})]})]}),X&&S.jsxs("tr",{children:[S.jsxs("td",{className:"font-mono",style:{fontWeight:700},children:["Embedding Output ",S.jsx("span",{className:"stamp-predicted",style:{marginLeft:"0.25rem"},children:"PREDICTED"})]}),S.jsxs("td",{style:{fontSize:"0.81rem"},children:[S.jsxs("code",{className:"font-mono",children:[X.subject," --[",X.predicate,"]--> ",X.object]})," ",S.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--signal)"},children:["(",X.model,", score ",X.calibrated_score.toFixed(3),", rank #",X.rank_in_relation," · NOT A FACT)"]})]})]}),S.jsxs("tr",{children:[S.jsx("td",{className:"font-mono",style:{fontWeight:700},children:"Combined Result"}),S.jsxs("td",{style:{fontSize:"0.81rem"},children:["Symbolic closure supplies ",S.jsxs("strong",{children:[k.symbolic_inferred_facts.length," logically entailed indirect risks"]})," as confirmed evidence, while RotatE supplies ",S.jsxs("strong",{children:[k.embedding_predicted_links.length," ontology-valid, deduplicated candidate links"]})," strictly quarantined as unverified hypotheses."]})]})]})})})]})})(),S.jsxs("div",{className:"hero-metrics-strip",style:{flexWrap:"wrap"},children:[S.jsxs("div",{className:"hero-metric",children:[S.jsx("div",{className:"hero-metric-val",children:s.symbolic.explicit_triples}),S.jsx("div",{className:"hero-metric-label",children:"Explicit Triples"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{color:"var(--inferred)"},children:["+",s.symbolic.domain_inferred_object_triples]}),S.jsx("div",{className:"hero-metric-label",children:"OWL 2 RL Inferred"})]}),Object.entries(s.symbolic.counts_by_rule||{}).map(([k,ee])=>S.jsxs("div",{className:"hero-metric",children:[S.jsx("div",{className:"hero-metric-val",children:ee}),S.jsx("div",{className:"hero-metric-label",children:k.replace(/_/g," ")})]},k))]}),s.symbolic.sample_inferred&&s.symbolic.sample_inferred.length>0&&(()=>{const ee=["R1_SUPPLY_CHAIN_PROPAGATION","R2_SUBSIDIARY_INHERITANCE","R3_SYMMETRIC_COMPETITOR"].map(X=>s.symbolic.sample_inferred.find(re=>re.rule_id===X)).filter(Boolean);return ee.length===0?null:S.jsxs("div",{className:"viz-panel",children:[S.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.5rem"},children:"HOW 3 FACTS ARE INFERRED (NOT STORED EXPLICITLY IN THE GRAPH)"}),S.jsx("div",{className:"dossier-table-wrap",children:S.jsxs("table",{className:"dossier-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{style:{width:"34%"},children:"Stored Explicitly (Premises)"}),S.jsx("th",{style:{width:"28%"},children:"OWL 2 RL Rule Applied"}),S.jsx("th",{style:{width:"38%"},children:"Inferred Fact (Derived at Runtime)"})]})}),S.jsx("tbody",{children:ee.map((X,re)=>S.jsxs("tr",{children:[S.jsxs("td",{style:{fontSize:"0.8rem"},children:[S.jsxs("strong",{children:[re+1,"."]})," ",X.premises.map(me=>me.text).join(" + ")]}),S.jsxs("td",{className:"font-mono",style:{fontSize:"0.73rem"},children:[S.jsx("div",{children:S.jsx("strong",{children:X.rule_id})}),S.jsx("div",{style:{color:"var(--ink-muted)",marginTop:"0.15rem"},children:X.owl_construct})]}),S.jsxs("td",{style:{fontSize:"0.8rem"},children:[S.jsx("span",{className:"stamp-inferred",style:{marginRight:"0.4rem"},children:"INFERRED"}),S.jsxs("code",{className:"font-mono",children:[X.subject_short," ",X.predicate_short," ",X.object_short]}),S.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--ink-muted)",marginTop:"0.18rem"},children:[X.subject_label," → ",X.object_label]})]})]},X.rule_id))})]})})]})})(),S.jsxs("div",{children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.45rem"},children:["PYKEEN LINK PREDICTION — ",((m=(v=s.embeddings)==null?void 0:v.protocol)==null?void 0:m.cv_folds)||5,"-FOLD CV × ",((C=(P=(L=s.embeddings)==null?void 0:L.protocol)==null?void 0:P.seeds)==null?void 0:C.length)||3," SEEDS (",(D=(O=s.embeddings)==null?void 0:O.subgraph_stats)==null?void 0:D.num_entities," ENTITIES, ",(z=(U=s.embeddings)==null?void 0:U.subgraph_stats)==null?void 0:z.num_triples," TRIPLES)"]}),S.jsx("div",{className:"dossier-table-wrap",children:S.jsxs("table",{className:"dossier-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"Method"}),S.jsx("th",{children:"Filtered MRR (mean ± std)"}),S.jsx("th",{children:"Hits@1"}),S.jsx("th",{children:"Hits@3"}),S.jsx("th",{children:"Hits@10"})]})}),S.jsx("tbody",{children:Object.entries(a).map(([k,ee])=>{var re;const X=k===((re=s.embeddings)==null?void 0:re.best_kge_model);return S.jsxs("tr",{style:X?{background:"var(--inferred-soft)"}:void 0,children:[S.jsxs("td",{className:"font-mono",style:{fontWeight:X?700:500},children:[k," ",X?"★":""]}),S.jsxs("td",{className:"font-mono",children:[ee.metrics.mrr.mean.toFixed(4)," ± ",ee.metrics.mrr.std.toFixed(4)]}),S.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_1.mean.toFixed(4)}),S.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_3.mean.toFixed(4)}),S.jsx("td",{className:"font-mono",children:ee.metrics.hits_at_10.mean.toFixed(4)})]},k)})})]})}),S.jsxs("p",{style:{fontSize:"0.82rem",color:"var(--ink-secondary)",margin:"0.55rem 0 0"},children:[S.jsx("strong",{children:"Takeaway:"})," ",S.jsx("strong",{children:"RotatE"})," achieves the highest filtered MRR (",S.jsx("strong",{children:"0.6803"}),"), outperforming TransE (0.5429) and the Popularity baseline (0.4801) because complex-plane rotation models both symmetric competitors and directional supply chains. ",((N=s.embeddings)==null?void 0:N.small_data_caveat)||""]})]}),S.jsxs("div",{children:[S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.55rem",flexWrap:"wrap",gap:"0.5rem"},children:[S.jsxs("div",{className:"sheet-filing-label",style:{color:"var(--signal)"},children:["ONTOLOGY-FILTERED PREDICTIONS (",(A=s.hybrid)==null?void 0:A.embedding_model_used,") — STRICTLY NOT CONFIRMED FACTS"]}),S.jsx("div",{style:{display:"flex",gap:"0.3rem",flexWrap:"wrap"},children:["ALL","dependsOnSupplier","isCompetitorOf","isExposedToRisk","usesTechnology"].map(k=>S.jsx("button",{type:"button",className:`sample-chip ${n===k?"chip-redaction":""}`,onClick:()=>r(k),children:k},k))})]}),S.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))",gap:"0.65rem"},children:l.slice(0,6).map(k=>S.jsxs("div",{className:"evidence-slip slip-predicted",style:{cursor:"default"},children:[S.jsxs("div",{className:"slip-top-row",children:[S.jsxs("span",{className:"slip-id",children:[k.prediction_id," · Rank #",k.rank_in_relation]}),S.jsxs("span",{className:"stamp-predicted",children:["NOT A FACT · ",k.calibrated_score.toFixed(3)]})]}),S.jsxs("p",{className:"slip-text",children:[S.jsx("strong",{children:k.subject_label})," — ",S.jsx("code",{children:k.relation})," → ",S.jsx("strong",{children:k.object_label})]})]},k.prediction_id))})]})]})};function ig(s,e=150){const n=(s||"").replace(/\*\*/g,"").replace(/\|/g," · ").replace(/#+/g,"").replace(/\s+/g," ").trim();return n.length<=e?n:`${n.slice(0,e)}…`}const QM=({onRunQuestion:s})=>{const[e,n]=qe.useState(null),[r,a]=qe.useState(null);if(qe.useEffect(()=>{fetch("/api/evaluation").then(u=>u.json()).then(n).catch(()=>{})},[]),!e||!e.available||!e.summary)return S.jsx("p",{className:"font-mono",style:{fontSize:"0.82rem"},children:"Loading 10-CQ evaluation table..."});const l=e.summary;return S.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.35rem"},children:[S.jsx("div",{className:"sheet-header-bar",style:{marginBottom:0},children:S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",children:"10-QUESTION BENCHMARK · CLICK ANY ROW TO EXPAND"}),S.jsx("h2",{className:"sheet-title",children:"Evaluation Results"})]})}),S.jsxs("div",{className:"hero-metrics-strip",style:{flexWrap:"wrap"},children:[S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{color:"var(--signal)"},children:[l.score_a," / ",l.total_questions]}),S.jsx("div",{className:"hero-metric-label",children:"Correctness — Condition A (LLM Only)"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{color:"var(--explicit)"},children:[l.score_b," / ",l.total_questions]}),S.jsx("div",{className:"hero-metric-label",children:"Correctness — Condition B (KG-Grounded)"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{fontSize:"1.02rem"},children:["A: ",l.evidence_available_a,"/",l.total_questions," · B: ",l.evidence_available_b,"/",l.total_questions]}),S.jsx("div",{className:"hero-metric-label",children:"Evidence Available (A vs. B)"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{fontSize:"1.02rem"},children:["A: ",l.unanswerable_unsupported_a,"/",l.unanswerable_total," · B: ",l.unanswerable_unsupported_b,"/",l.unanswerable_total]}),S.jsx("div",{className:"hero-metric-label",children:"Hallucinations on Unanswerable Suite (A vs. B)"})]})]}),S.jsx("div",{className:"dossier-table-wrap",children:S.jsxs("table",{className:"dossier-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{style:{width:"21%"},children:"CQ / Question"}),S.jsx("th",{style:{width:"19%"},children:"Expected Answer"}),S.jsx("th",{style:{width:"21%"},children:"LLM Only"}),S.jsx("th",{style:{width:"21%"},children:"KG-Grounded"}),S.jsx("th",{style:{width:"9%"},children:"Correct? A / B"}),S.jsx("th",{style:{width:"9%"},children:"Evidence? A / B"})]})}),S.jsx("tbody",{children:l.rows.map(u=>{const d=r===u.cq_id;return S.jsxs(Zd.Fragment,{children:[S.jsxs("tr",{tabIndex:0,"aria-expanded":d,onClick:()=>a(d?null:u.cq_id),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),a(d?null:u.cq_id))},style:{cursor:"pointer",background:d?"var(--bg-inset)":void 0},children:[S.jsxs("td",{children:[S.jsxs("div",{className:"font-mono",style:{fontSize:"0.73rem",fontWeight:700},children:[d?"▾ ":"▸ ",u.cq_id]}),S.jsx("div",{style:{fontSize:"0.8rem",marginTop:"0.15rem"},children:u.question})]}),S.jsx("td",{style:{fontSize:"0.79rem"},children:u.expected_answer}),S.jsx("td",{style:{fontSize:"0.79rem"},children:ig(u.llm_only_answer)}),S.jsx("td",{style:{fontSize:"0.79rem"},children:ig(u.kg_grounded_answer)}),S.jsxs("td",{className:"font-mono",style:{whiteSpace:"nowrap"},children:[S.jsx("span",{className:u.correct_a?"mark-yes":"mark-no",children:u.correct_a?"Yes":"No"})," / ",S.jsx("span",{className:u.correct_b?"mark-yes":"mark-no",children:u.correct_b?"Yes":"No"})]}),S.jsxs("td",{className:"font-mono",style:{whiteSpace:"nowrap"},children:[S.jsx("span",{className:u.evidence_a?"mark-yes":"mark-no",children:u.evidence_a?"Yes":"No"})," / ",S.jsx("span",{className:u.evidence_b?"mark-yes":"mark-no",children:u.evidence_b?"Yes":"No"})]})]}),d&&S.jsx("tr",{children:S.jsx("td",{colSpan:6,style:{background:"var(--bg-paper-elevated)",padding:"1rem"},children:S.jsxs("div",{className:"compare-grid",children:[S.jsxs("div",{className:"compare-col",children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.45rem",color:"var(--signal)"},children:["CONDITION A — LLM ONLY (",u.cq_id,")"]}),S.jsx(Vo,{text:u.llm_only_answer})]}),S.jsxs("div",{className:"compare-col",style:{borderLeft:"4px solid var(--explicit)"},children:[S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.45rem"},children:[S.jsxs("span",{className:"sheet-filing-label",style:{color:"var(--explicit)"},children:["CONDITION B — KG-GROUNDED (",u.cq_id,")"]}),s&&S.jsx("button",{type:"button",className:"graph-mini-btn on-explicit",onClick:h=>{h.stopPropagation(),s(u.question)},children:"Ask Live →"})]}),S.jsx(Vo,{text:u.kg_grounded_answer})]})]})})})]},u.cq_id)})})]})}),e.unanswerable&&e.unanswerable.length>0&&S.jsxs("div",{children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.4rem",color:"var(--signal)"},children:["UNANSWERABLE SUITE (",e.unanswerable.length," QUESTIONS)"]}),S.jsx("div",{className:"dossier-table-wrap",children:S.jsxs("table",{className:"dossier-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"ID"}),S.jsx("th",{children:"Question"}),S.jsx("th",{children:"Condition A (LLM Only)"}),S.jsx("th",{children:"Condition B (KG Gate)"})]})}),S.jsx("tbody",{children:e.unanswerable.map(u=>S.jsxs("tr",{children:[S.jsx("td",{className:"font-mono",style:{fontWeight:700},children:u.id}),S.jsx("td",{style:{fontSize:"0.82rem"},children:u.question}),S.jsx("td",{className:"font-mono",style:{fontSize:"0.74rem"},children:S.jsx("span",{className:u.llm_only_refused?"mark-yes":"mark-no",children:u.llm_only_refused?"REFUSED":"HALLUCINATED"})}),S.jsx("td",{className:"font-mono",style:{fontSize:"0.74rem"},children:S.jsx("span",{className:u.kg_grounded_refused?"mark-yes":"mark-no",children:u.kg_gate_blocked?`BLOCKED (${u.kg_gate_reason})`:"REFUSED"})})]},u.id))})]})})]}),S.jsxs("div",{className:"viz-panel",children:[S.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.55rem"},children:"KEY FINDINGS, ERRORS & SYSTEM LIMITATIONS"}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(290px, 1fr))",gap:"0.85rem"},children:[S.jsxs("div",{className:"pipeline-stage-box stage-explicit",children:[S.jsx("div",{style:{marginBottom:"0.35rem"},children:S.jsx("span",{className:"stamp-explicit",children:"WHERE KG GROUNDING HELPED"})}),S.jsxs("ul",{style:{margin:0,paddingLeft:"1.1rem",fontSize:"0.82rem",color:"var(--ink-secondary)",display:"flex",flexDirection:"column",gap:"0.28rem"},children:[S.jsxs("li",{children:[S.jsx("strong",{children:"Exact aggregations:"})," Returned exact SPARQL market-cap averages (",S.jsx("strong",{children:"$1,995.17B vs. $543.98B"}),") where LLM-only guessed 100× too low."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Multi-hop & symbolic inference:"})," Traced exact 1–3 hop paths and 11 OWL 2 RL inferred risks with ",S.jsx("strong",{children:"10/10 verifiable evidence"})," (vs. 0/10 LLM-only)."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Zero hallucinations on missing data:"})," Blocked ",S.jsx("strong",{children:"6/6"})," unanswerable questions before calling the LLM (vs. 6/6 hallucinated by LLM-only)."]})]})]}),S.jsxs("div",{className:"pipeline-stage-box stage-inferred",children:[S.jsx("div",{style:{marginBottom:"0.35rem"},children:S.jsx("span",{className:"stamp-inferred",children:"HONEST ERRORS & LIMITATIONS"})}),S.jsxs("ul",{style:{margin:0,paddingLeft:"1.1rem",fontSize:"0.82rem",color:"var(--ink-secondary)",display:"flex",flexDirection:"column",gap:"0.28rem"},children:[S.jsxs("li",{children:[S.jsx("strong",{children:"Auto-grader formatting quirk (CQ3):"})," Condition B gave 100% exact facts & dates, but was scored ",S.jsx("code",{children:"No"})," by string matching due to a Unicode hyphen (human-reviewed: ",S.jsx("strong",{children:"10/10"}),")."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Closed-world coverage:"})," Tracks 20 public companies + 6 subsidiaries; real-world suppliers outside the graph (e.g., ASML, Foxconn) are intentionally unanswerable."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Static market snapshot & citation drift:"})," Prices reflect a fixed snapshot (TSMC has TWD financials only), and wide tables (e.g., CQ2) can occasionally omit inline ",S.jsx("code",{children:"[F#]"})," brackets."]})]})]})]})]})]})},JM=({open:s,onClose:e,askResult:n,lastGlassBox:r})=>{const[a,l]=qe.useState("");if(qe.useEffect(()=>{if(!s)return;const h=g=>{g.key==="Escape"&&e()};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[s,e]),!s)return null;const u=(n==null?void 0:n.glass_box)||r,d=(h,g)=>{var _;(_=navigator.clipboard)==null||_.writeText(g).then(()=>{l(h),setTimeout(()=>l(""),1800)})};return S.jsx("div",{className:"glassbox-backdrop",onClick:e,role:"dialog","aria-modal":"true","aria-label":"Glass-Box Viva Audit Drawer",children:S.jsxs("div",{className:"glassbox-drawer",onClick:h=>h.stopPropagation(),children:[S.jsxs("div",{className:"sheet-header-bar",style:{marginBottom:"1rem"},children:[S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",children:"QUERY INSPECTOR"}),S.jsx("h2",{className:"sheet-title",style:{fontSize:"1.45rem"},children:"Glass-Box Inspection"})]}),S.jsx("button",{className:"ctrl-btn",onClick:e,children:"Close"})]}),u?S.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.1rem"},children:[S.jsxs("div",{className:"hero-metrics-strip",style:{width:"100%",flexWrap:"wrap"},children:[S.jsxs("div",{className:"hero-metric",style:{flex:1},children:[S.jsx("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:u.model}),S.jsx("div",{className:"hero-metric-label",children:"Language model"})]}),S.jsxs("div",{className:"hero-metric",style:{flex:1},children:[S.jsxs("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:[u.llm_latency_ms," ms"]}),S.jsx("div",{className:"hero-metric-label",children:"Response time"})]}),S.jsxs("div",{className:"hero-metric",style:{flex:1},children:[S.jsx("div",{className:"hero-metric-val",style:{fontSize:"0.92rem"},children:u.graph_backend||"rdflib"}),S.jsx("div",{className:"hero-metric-label",children:"Graph backend"})]})]}),n&&S.jsxs("div",{children:[S.jsx("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:"1. RETRIEVAL STRATEGY & GATE STATUS"}),S.jsx("div",{className:"code-block",children:`Intent:   ${n.intent}
Strategy: ${n.retrieval_strategy}
Gate:     ${n.gate_reason} (insufficient_evidence=${n.insufficient_evidence})
Facts:    ${n.facts.length} confirmed (${n.facts.filter(h=>h.status==="EXPLICIT").length} explicit, ${n.facts.filter(h=>h.status==="INFERRED").length} inferred)`})]}),S.jsxs("div",{children:[S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.35rem"},children:[S.jsx("span",{className:"sheet-filing-label",children:"2. EXECUTED SPARQL 1.1 QUERY"}),u.sparql_executed&&S.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>d("sparql",u.sparql_executed||""),children:a==="sparql"?"COPIED ✓":"COPY FOR GRAPHDB"})]}),S.jsx("pre",{className:"code-block",children:u.sparql_executed||"(No SPARQL executed — gate short-circuited or LLM-only mode)"}),u.llm_sparql_validation_notes&&u.llm_sparql_validation_notes.length>0&&S.jsxs("div",{className:"font-mono",style:{fontSize:"0.72rem",color:"var(--inferred)",marginTop:"0.35rem"},children:["Validator notes: ",u.llm_sparql_validation_notes.join(" | ")]})]}),n&&n.facts.length>0&&S.jsxs("div",{children:[S.jsxs("div",{className:"sheet-filing-label",style:{marginBottom:"0.35rem"},children:["3. RAW RETRIEVED TRIPLES (",n.facts.length,")"]}),S.jsx("pre",{className:"code-block",style:{maxHeight:"200px"},children:JSON.stringify(n.facts.map(h=>({id:h.id,status:h.status,s:h.subject,p:h.predicate,o:h.object,provenance:h.provenance})),null,2)})]}),S.jsxs("div",{children:[S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.35rem"},children:[S.jsx("span",{className:"sheet-filing-label",children:"4. FULL PROMPT SENT TO LLM"}),S.jsx("button",{type:"button",className:"graph-mini-btn",onClick:()=>d("prompt",u.prompt_sent||""),children:a==="prompt"?"COPIED ✓":"COPY PROMPT"})]}),S.jsx("pre",{className:"code-block",style:{maxHeight:"260px"},children:u.prompt_sent})]})]}):S.jsx("p",{className:"font-mono",style:{fontSize:"0.8rem",color:"var(--ink-muted)"},children:"No query executed yet. Ask a question in the Case File to inspect the exact SPARQL query, retrieved triples, prompt, model, and latency."})]})})},eT=[{id:"ask",code:"01",label:"Ask & Evidence"},{id:"compare",code:"02",label:"Compare A / B & Eval"},{id:"reasoning",code:"03",label:"Hybrid Reasoning"}],tT=()=>{const[s,e]=qe.useState("light"),[n,r]=qe.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),[a,l]=qe.useState("ask"),[u,d]=qe.useState(null),[h,g]=qe.useState(null),[_,y]=qe.useState(null),[x,E]=qe.useState(null),[M,T]=qe.useState(!1),[v,m]=qe.useState(null),L=qe.useRef(null);qe.useEffect(()=>{document.documentElement.setAttribute("data-theme",s)},[s]),qe.useEffect(()=>{document.documentElement.setAttribute("data-mode",n?"2d":"3d")},[n]),qe.useEffect(()=>{const O=D=>{(D.ctrlKey||D.metaKey)&&D.shiftKey&&D.key.toLowerCase()==="g"&&(D.preventDefault(),T(U=>!U))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[]),qe.useEffect(()=>{fetch("/api/health").then(O=>O.json()).then(d).catch(()=>{}),fetch("/api/graph").then(O=>O.json()).then(g).catch(()=>{})},[]);const P=O=>{y(O.kg_grounded),E(O.kg_grounded.glass_box)},C=O=>{l("ask"),m({text:O,nonce:Date.now()}),setTimeout(()=>{var D;(D=L.current)==null||D.scrollIntoView({behavior:"smooth",block:"start"})},30)};return S.jsxs("div",{children:[S.jsx("a",{href:"#spectre-workspace",className:"skip-link",children:"Skip to workspace"}),S.jsxs("header",{className:"masthead",children:[S.jsxs("div",{className:"masthead-left",children:[S.jsx("span",{className:"masthead-brand",children:"SPECTRE"}),S.jsx("span",{className:"masthead-file-code",children:"FINANCIAL RISK GRAPH"})]}),S.jsxs("div",{className:"masthead-controls",children:[u&&S.jsxs("span",{className:"status-pill",title:`Graph backend: ${u.active_graph_backend.toUpperCase()}`,children:[S.jsx("span",{className:"status-dot"}),u.explicit_triples.toLocaleString()," Facts · +",u.inferred_domain_triples," Inferred"]}),S.jsx("button",{type:"button",className:"ctrl-btn","aria-pressed":n,onClick:()=>r(O=>!O),children:n?"2D View":"3D View"}),S.jsx("button",{type:"button",className:"ctrl-btn","aria-pressed":s==="dark",onClick:()=>e(O=>O==="light"?"dark":"light"),children:s==="light"?"Night Desk":"Paper File"}),S.jsx("button",{type:"button",className:"ctrl-btn active-signal","aria-expanded":M,onClick:()=>T(!0),title:"Inspect SPARQL query, raw triples, and LLM prompt (Ctrl+Shift+G)",children:"Glass-Box"})]})]}),S.jsxs("section",{className:"hero-stage",children:[S.jsx("div",{className:"hero-canvas-layer",children:S.jsx(BM,{graph:h,theme:s,reduced2D:n})}),S.jsx("div",{className:"hero-grid-overlay"}),S.jsxs("div",{className:"hero-foreground",children:[S.jsx("div",{className:"hero-kicker",children:S.jsx("span",{children:"KNOWLEDGE-GROUNDED FINANCIAL RISK ENGINE"})}),S.jsxs("div",{className:"hero-title-block",children:[S.jsxs("h1",{className:"hero-title",children:["Financial Contagion, ",S.jsx("em",{children:"Proven on the Record."})]}),S.jsx("p",{className:"hero-deck",children:"Stock & Portfolio Exposure, Connections, Threat Reasoning Engine. Every claim is separated by epistemic layer: stored explicit assertions, logically entailed OWL 2 RL rules, and unverified embedding predictions."})]}),S.jsxs("div",{className:"hero-bottom-bar",children:[S.jsxs("div",{className:"hero-metrics-strip",children:[S.jsxs("div",{className:"hero-metric",children:[S.jsx("div",{className:"hero-metric-val",children:((u==null?void 0:u.explicit_triples)??2923).toLocaleString()}),S.jsx("div",{className:"hero-metric-label",children:"Explicit Triples"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsxs("div",{className:"hero-metric-val",style:{color:"var(--inferred)"},children:["+",(u==null?void 0:u.inferred_domain_triples)??116]}),S.jsx("div",{className:"hero-metric-label",children:"OWL 2 RL Inferred"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsx("div",{className:"hero-metric-val",style:{color:"var(--signal)"},children:(u==null?void 0:u.predicted_hypotheses)??25}),S.jsx("div",{className:"hero-metric-label",children:"Scored Predictions"})]}),S.jsxs("div",{className:"hero-metric",children:[S.jsx("div",{className:"hero-metric-val",children:"15 / 15"}),S.jsx("div",{className:"hero-metric-label",children:"Verified Queries"})]})]}),S.jsx("button",{type:"button",className:"hero-cta-btn",onClick:()=>{var O;return(O=L.current)==null?void 0:O.scrollIntoView({behavior:"smooth"})},children:"OPEN WORKSPACE ↓"})]})]})]}),S.jsxs("main",{id:"spectre-workspace",className:"desk-container",ref:L,children:[S.jsx("nav",{className:"folder-tabs-row",role:"tablist","aria-label":"SPECTRE Views",children:eT.map(O=>S.jsxs("button",{type:"button",role:"tab","aria-selected":a===O.id,className:`folder-tab ${a===O.id?"active":""}`,onClick:()=>l(O.id),children:[S.jsx("span",{className:"tab-index",children:O.code}),S.jsx("span",{children:O.label})]},O.id))}),S.jsx("div",{className:"dossier-stack-frame",children:S.jsxs("div",{className:"dossier-sheet",role:"tabpanel",children:[a==="ask"&&S.jsx(YM,{graph:h,theme:s,reduced2D:n,currentResult:_,externalQuestion:v,onResult:O=>{y(O),E(O.glass_box)},onOpenGlassBox:()=>T(!0)}),a==="compare"&&S.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2.25rem"},children:[S.jsx(KM,{onCompareResult:P}),S.jsx("div",{style:{borderTop:"1.5px solid var(--ink-rule)",paddingTop:"1.75rem"},children:S.jsx(QM,{onRunQuestion:C})})]}),a==="reasoning"&&S.jsx(ZM,{})]})})]}),S.jsx(JM,{open:M,onClose:()=>T(!1),askResult:_,lastGlassBox:x})]})};A_.createRoot(document.getElementById("root")).render(S.jsx(Zd.StrictMode,{children:S.jsx(tT,{})}));export{An as B,Pg as C,aT as D,iT as E,Cg as F,Bo as G,oT as H,Ng as I,kl as L,Fs as M,df as O,Qn as P,nT as Q,ff as R,H0 as S,J as V,kM as W,Em as a,_i as b,Vn as c,Hl as d,rT as e,sT as f,X0 as g,lT as h,WM as i,S as j,_t as k,qe as r};
