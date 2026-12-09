tion Tf(e) {
  let t=y.useContext(St);
  return t||Y(!1),t
}
function sd(e) {
  let t=Tf(),n=t.matches[t.matches.length-1];
  return n.route.id||Y(!1),n.route.id
}
function Df() {
  var e;
  let t=y.useContext(nd),n=kf(xi.UseRouteError),r=sd(xi.UseRouteError);
  return t!==void 0?t:(e=n.errors)==null?void 0:e[r]
}
function Af() {
  let {
    router:e
  }
  =Cf(ad.UseNavigateStable),t=sd(xi.UseNavigateStable),n=y.useRef(!1);
  return rd(()=> {
    n.current=!0
  }),y.useCallback(function(i,a) {
    a===void 0&&(a= {
      
    }),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,or( {
      fromRouteId:t
    },a)))
  },[e,t])
}
const El= {
  
};
function Pf(e,t,n) {
  !t&&!El[e]&&(El[e]=!0)
}
function pe(e) {
  Y(!1)
}
function Rf(e) {
  let {
    basename:t="/",children:n=null,location:r,navigationType:i=lt.Pop,navigator:a,static:s=!1,future:l
  }
  =e;
  fr()&&Y(!1);
  let u=t.replace(/^\/*/,"/"),c=y.useMemo(()=>( {
    basename:u,navigator:a,static:s,future:or( {
      v7_relativeSplatPath:!1
    },l)
  }),[u,l,a,s]);
  typeof r=="string"&&(r=Ft(r));
  let {
    pathname:m="/",search:f="",hash:g="",state:x=null,key:w="default"
  }
  =r,j=y.useMemo(()=> {
    let S=lo(m,u);
    return S==null?null: {
      location: {
        pathname:S,search:f,hash:g,state:x,key:w
      },navigationType:i
    }
  },[u,m,f,g,x,w,i]);
  return j==null?null:y.createElement(Bt.Provider,
   {
    value:c
  },y.createElement(Hi.Provider,
   {
    children:n,value:j
  }))
}
function bf(e) {
  let {
    children:t,location:n
  }
  =e;
  return xf(cs(t),n)
}
new Promise(()=> {
  
});
function cs(e,t) {
  t===void 0&&(t=[]);
  let n=[];
  return y.Children.forEach(e,(r,i)=> {
    if(!y.isValidElement(r))return;
    let a=[...t,i];
    if(r.type===y.Fragment) {
      n.push.apply(n,cs(r.props.children,a));
      return
    }
    r.type!==pe&&Y(!1),!r.props.index||!r.props.children||Y(!1);
    let s= {
      id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy
    };
    r.props.children&&(s.children=cs(r.props.children,a)),n.push(s)
  }),n
}
/**
 * React Router DOM v6.22.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ds() {
  return ds=Object.assign?Object.assign.bind():function(e) {
    for(var t=1;
    t<arguments.length;
    t++) {
      var n=arguments[t];
      for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
    }
    return e
  },ds.apply(this,arguments)
}
function Of(e,t) {
  if(e==null)return {
    
  };
  var n= {
    
  },r=Object.keys(e),i,a;
  for(a=0;
  a<r.length;
  a++)i=r[a],!(t.indexOf(i)>=0)&&(n[i]=e[i]);
  return n
}
function Mf(e) {
  return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)
}
function _f(e,t) {
  return e.button===0&&(!t||t==="_self")&&!Mf(e)
}
const Lf=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","unstable_viewTransition"],Hf="6";
try {
  window.__reactRouterVersion=Hf
}
catch {
  
}
const zf="startTransition",Cl=Pd[zf];
function Uf(e) {
  let {
    basename:t,children:n,future:r,window:i
  }
  =e,a=y.useRef();
  a.current==null&&(a.current=Bh( {
    window:i,v5Compat:!0
  }));
  let s=a.current,[l,u]=y.useState( {
    action:s.action,location:s.location
  }),
   {
    v7_startTransition:c
  }
  =r|| {
    
  },m=y.useCallback(f=> {
    c&&Cl?Cl(()=>u(f)):u(f)
  },[u,c]);
  return y.useLayoutEffect(()=>s.listen(m),[s,m]),y.createElement(Rf,
   {
    basename:t,children:n,location:l.location,navigationType:l.action,navigator:s,future:r
  })
}
const Ff=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Bf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,lr=y.forwardRef(function(t,n) {
  let {
    onClick:r,relative:i,reloadDocument:a,replace:s,state:l,target:u,to:c,preventScrollReset:m,unstable_viewTransition:f
  }
  =t,g=Of(t,Lf),
   {
    basename:x
  }
  =y.useContext(Bt),w,j=!1;
  if(typeof c=="string"&&Bf.test(c)&&(w=c,Ff))try {
    let h=new URL(window.location.href),v=c.startsWith("//")?new URL(h.protocol+c):new URL(c),I=lo(v.pathname,x);
    v.origin===h.origin&&I!=null?c=I+v.search+v.hash:j=!0
  }
  catch {
    
  }
  let S=mf(c,
   {
    relative:i
  }),p=Vf(c,
   {
    replace:s,state:l,target:u,preventScrollReset:m,relative:i,unstable_viewTransition:f
  });
  function d(h) {
    r&&r(h),h.defaultPrevented||p(h)
  }
  return y.createElement("a",ds( {
    
  },g,
   {
    href:w||S,onClick:j||a?r:d,ref:n,target:u
  }))
});
var kl;
(function(e) {
  e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"
})(kl||(kl= {
  
}));
var Tl;
(function(e) {
  e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"
})(Tl||(Tl= {
  
}));
function Vf(e,t) {
  let {
    target:n,replace:r,state:i,preventScrollReset:a,relative:s,unstable_viewTransition:l
  }
  =t===void 0? {
    
  }
  :t,u=gf(),c=zi(),m=id(e,
   {
    relative:s
  });
  return y.useCallback(f=> {
    if(_f(f,n)) {
      f.preventDefault();
      let g=r!==void 0?r:yi(c)===yi(m);
      u(e,
       {
        replace:g,state:i,preventScrollReset:a,relative:s,unstable_viewTransition:l
      })
    }
  },[c,u,m,r,i,n,e,a,s,l])
}
const co="/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png";
var od= {
  color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0
},Dl=ut.createContext&&ut.createContext(od),Wf=["attr","size","title"];
function $f(e,t) {
  if(e==null)return {
    
  };
  var n=Kf(e,t),r,i;
  if(Object.getOwnPropertySymbols) {
    var a=Object.getOwnPropertySymbols(e);
    for(i=0;
    i<a.length;
    i++)r=a[i],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])
  }
  return n
}
function Kf(e,t) {
  if(e==null)return {
    
  };
  var n= {
    
  },r=Object.keys(e),i,a;
  for(a=0;
  a<r.length;
  a++)i=r[a],!(t.indexOf(i)>=0)&&(n[i]=e[i]);
  return n
}
function wi() {
  return wi=Object.assign?Object.assign.bind():function(e) {
    for(var t=1;
    t<arguments.length;
    t++) {
      var n=arguments[t];
      for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
    }
    return e
  },wi.apply(this,arguments)
}
function Al(e,t) {
  var n=Object.keys(e);
  if(Object.getOwnPropertySymbols) {
    var r=Object.getOwnPropertySymbols(e);
    t&&(r=r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e,i).enumerable
    })),n.push.apply(n,r)
  }
  return n
}
function ji(e) {
  for(var t=1;
  t<arguments.length;
  t++) {
    var n=arguments[t]!=null?arguments[t]: {
      
    };
    t%2?Al(Object(n),!0).forEach(function(r) {
      Gf(e,r,n[r])
    }):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Al(Object(n)).forEach(function(r) {
      Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))
    })
  }
  return e
}
function Gf(e,t,n) {
  return t=Yf(t),t in e?Object.defineProperty(e,t,
   {
    value:n,enumerable:!0,configurable:!0,writable:!0
  }):e[t]=n,e
}
function Yf(e) {
  var t=Jf(e,"string");
  return typeof t=="symbol"?t:String(t)
}
function Jf(e,t) {
  if(typeof e!="object"||e===null)return e;
  var n=e[Symbol.toPrimitive];
  if(n!==void 0) {
    var r=n.call(e,t||"default");
    if(typeof r!="object")return r;
    throw new TypeError("@@toPrimitive must return a primitive value.")
  }
  return(t==="string"?String:Number)(e)
}
function ld(e) {
  return e&&e.map((t,n)=>ut.createElement(t.tag,ji( {
    key:n
  },t.attr),ld(t.child)))
}
function X(e) {
  return t=>ut.createElement(Qf,wi( {
    attr:ji( {
      
    },e.attr)
  },t),ld(e.child))
}
function Qf(e) {
  var t=n=> {
    var {
      attr:r,size:i,title:a
    }
    =e,s=$f(e,Wf),l=i||n.size||"1em",u;
    return n.className&&(u=n.className),e.className&&(u=(u?u+" ":"")+e.className),ut.createElement("svg",wi( {
      stroke:"currentColor",fill:"currentColor",strokeWidth:"0"
    },n.attr,r,s,
     {
      className:u,style:ji(ji( {
        color:e.color||n.color
      },n.style),e.style),height:l,width:l,xmlns:"http://www.w3.org/2000/svg"
    }),a&&ut.createElement("title",null,a),e.children)
  };
  return Dl!==void 0?ut.createElement(Dl.Consumer,null,n=>t(n)):t(od)
}
function Xf(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        d:"M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
      },child:[]
    }]
  })(e)
}
function Zf(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 496 512"
    },child:[ {
      tag:"path",attr: {
        d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
      },child:[]
    }]
  })(e)
}
function ud(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 448 512"
    },child:[ {
      tag:"path",attr: {
        d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
      },child:[]
    }]
  })(e)
}
function cd(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 448 512"
    },child:[ {
      tag:"path",attr: {
        d:"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
      },child:[]
    }]
  })(e)
}
function qf(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 576 512"
    },child:[ {
      tag:"path",attr: {
        d:"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"
      },child:[]
    }]
  })(e)
}
function Pl(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        d:"M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM64 256c0-17.7 14.3-32 32-32H480c17.7 0 32 14.3 32 32s-14.3 32-32 32H96c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"
      },child:[]
    }]
  })(e)
}
function em(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 640 512"
    },child:[ {
      tag:"path",attr: {
        d:"M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9v28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-13.9 25.8-22.5 37.6C0 442.7-.9 448.3 .9 453.4s6 8.9 11.2 10.2l64 16c4.2 1.1 8.7 .3 12.4-2s6.3-6.1 7.1-10.4c8.6-42.8 4.3-81.2-2.1-108.7C90.3 344.3 86 329.8 80 316.5V291.9c0-30.2 10.2-58.7 27.9-81.5c12.9-15.5 29.6-28 49.2-35.7l157-61.7c8.2-3.2 17.5 .8 20.7 9s-.8 17.5-9 20.7l-157 61.7c-12.4 4.9-23.3 12.4-32.2 21.6l159.6 57.6c7.6 2.7 15.6 4.1 23.7 4.1s16.1-1.4 23.7-4.1L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496.7 262.6 354.5 314c-11.1 4-22.8 6-34.5 6s-23.5-2-34.5-6L143.3 262.6 128 408z"
      },child:[]
    }]
  })(e)
}
function tm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        d:"M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"
      },child:[]
    }]
  })(e)
}
function nm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 448 512"
    },child:[ {
      tag:"path",attr: {
        d:"M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"
      },child:[]
    }]
  })(e)
}
function rm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M448 341.37V170.61A32 32 0 0 0 432.11 143l-152-88.46a47.94 47.94 0 0 0-48.24 0L79.89 143A32 32 0 0 0 64 170.61v170.76A32 32 0 0 0 79.89 369l152 88.46a48 48 0 0 0 48.24 0l152-88.46A32 32 0 0 0 448 341.37z"
      },child:[]
    },
     {
      tag:"path",attr: {
        fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"m69 153.99 187 110 187-110m-187 310v-200"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"256",cy:"152",rx:"24",ry:"16"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"208",cy:"296",rx:"16",ry:"24"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"112",cy:"328",rx:"16",ry:"24"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"304",cy:"296",rx:"16",ry:"24"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"400",cy:"240",rx:"16",ry:"24"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"304",cy:"384",rx:"16",ry:"24"
      },child:[]
    },
     {
      tag:"ellipse",attr: {
        cx:"400",cy:"328",rx:"16",ry:"24"
      },child:[]
    }]
  })(e)
}
function im(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        d:"M432 32H80a64.07 64.07 0 0 0-64 64v320a64.07 64.07 0 0 0 64 64h352a64.07 64.07 0 0 0 64-64V96a64.07 64.07 0 0 0-64-64zM96 256a16 16 0 0 1-10-28.49L150.39 176 86 124.49a16 16 0 1 1 20-25l80 64a16 16 0 0 1 0 25l-80 64A16 16 0 0 1 96 256zm160 0h-64a16 16 0 0 1 0-32h64a16 16 0 0 1 0 32z"
      },child:[]
    }]
  })(e)
}
function He() {
  const e=[ {
    title:"Home",path:"/"
  },
   {
    title:"About",path:"/about"
  },
   {
    title:"Industrial visits",path:"/national"
  },
   {
    title:"Projects",path:"/projects"
  },
   {
    title:"Events",path:"/event"
  },
   {
    title:"Research",path:"/research"
  },
   {
    title:"FDP",path:"/FDP"
  },
   {
    title:"Competitions",path:"/competitions"
  },
   {
    title:"Hackathons",path:"/Hackathons"
  },
   {
    title:"Funding",path:"/Funding"
  },
   {
    title:"Contact",path:"/contact"
  }],[t,n]=y.useState("-right-full"),r=()=> {
    n(t==="-right-full"?"-right-0":"-right-full")
  };
  return o.jsxs("div",
   {
    className:"w-full bg-white fixed top-0 z-50 shadow-2xl rounded-b-2xl border-b border-gray-200",style: {
      isolation:"isolate"
    },children:[o.jsxs("div",
     {
      className:"flex justify-between items-center px-8 py-2",children:[o.jsx("div",
       {
        children:o.jsx("img",
         {
          alt:"dice logo",src:co,width:170
        })
      }),o.jsx("nav",
       {
        className:"hidden sm:flex gap-x-6 lg:gap-x-12",children:e.map(i=>o.jsx(lr,
         {
          to:i.path,className:"font-medium hover:text-red-500 duration-200 hover:scale-[1.1]",children:i.title
        },i.title))
      }),o.jsxs("div",
       {
        className:"sm:hidden",children:[o.jsx("button",
         {
          onClick:r,children:o.jsx(Pl,
           {
            className:"text-3xl"
          })
        }),o.jsxs("div",
         {
          className:`w-[250px] h-screen fixed ${t} top-0 duration-500 transition-all flex flex-col bg-red-600`,children:[o.jsx("div",
           {
            className:"flex pt-8 pr-8 justify-end w-full",children:o.jsx("button",
             {
              onClick:r,children:o.jsx(Pl,
               {
                className:"text-3xl rotate-180 text-white"
              })
            })
          }),o.jsx("div",
           {
            className:"flex flex-col items-center justify-center p-4",children:e.map(i=>o.jsx(lr,
             {
              to:i.path,className:"font-medium w-[90%] text-white hover:text-red-600 duration-200 hover:bg-white my-2 text-center rounded-md p-2 hover:shadow-xl",onClick:r,children:i.title
            },i.title))
          }),o.jsx("div",
           {
            className:"flex justify-center",children:o.jsx(rm,
             {
              className:"text-white text-9xl my-14 animate-bounce"
            })
          })]
        })]
      })]
    }),o.jsx("div",
     {
      className:"text-center py-2 border-t border-gray-100",children:o.jsx("a",
       {
        href:"https://www.linkedin.com/posts/dr-rajneesh-talwar-58086a31_tgpsglobal-chitkarauniversity-2026begins-activity-7420352526451089408-MXFl?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEnwLlMB14v00NgcmMnBbhmgKp21UPCTpCc",target:"_blank",rel:"noopener noreferrer",className:"text-lg font-semibold text-gray-700 hover:text-red-500 duration-200 transition-colors cursor-pointer",children:"MOU"
      })
    })]
  })
}
function am() {
  return o.jsx("div",
   {
    className:"bg-cover bg-center bg-no-repeat h-screen animation-slide",children:o.jsxs("div",
     {
      className:"h-screen w-full bg-black bg-opacity-30 flex flex-col items-center justify-center text-white",children:[o.jsx("h1",
       {
        className:"stretch text-4xl sm:text-6xl md:text-7xl lg:text-8xl",children:"DICE"
      }),o.jsx("p",
       {
        className:"text-sm sm:text-2xl py-6 font-medium text-center",children:"DEPARTMENT OF INTERDISCIPLINARY COURSES IN ENGINEERING"
      }),o.jsxs("div",
       {
        className:"translate-y-16 flex flex-col items-center justify-center",children:[o.jsxs("p",
         {
          children:["Dean: ",o.jsx("span",
           {
            className:"font-medium",children:"Dr. Rajneesh Talwaar"
          })]
        }),o.jsx(lr,
         {
          to:"/about",className:"w-[200px] h-[45px]  flex items-center justify-center bg-red-600 duration-500 rounded-lg hover:bg-white hover:text-red-600 text-center text-lg font-medium translate-y-8",children:"Know More"
        })]
      }),o.jsx("a",
       {
        href:"https://www.chitkara.edu.in/",children:o.jsx("img",
         {
          src:"https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg",alt:"Chitkara University Logo",width:60,className:"absolute bottom-6 left-6 cursor-pointer"
        })
      })]
    })
  })
}
function sm() {
  return o.jsx("div",
   {
    className:"fixed bottom-6 right-6 flex justify-center items-center",children:o.jsx(lr,
     {
      to:"https://docs.google.com/forms/d/e/1FAIpQLSe_fz3kiciHuMxocAwUKnXD5B7txcjcN1bP9sMzHNGH5ruTDg/viewform",target:"_blank",className:"font-medium text-white h-12 w-[170px] bg-red-600 rounded-full flex justify-center items-center animation-pulse",children:"Join DICE"
    })
  })
}
function Rl(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 448 512"
    },child:[ {
      tag:"path",attr: {
        d:"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
      },child:[]
    }]
  })(e)
}
function om(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 256 512"
    },child:[ {
      tag:"path",attr: {
        d:"M31.7 239l136-136c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9L127.9 256l96.4 96.4c9.4 9.4 9.4 24.6 0 33.9L201.7 409c-9.4 9.4-24.6 9.4-33.9 0l-136-136c-9.5-9.4-9.5-24.6-.1-34z"
      },child:[]
    }]
  })(e)
}
function lm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 256 512"
    },child:[ {
      tag:"path",attr: {
        d:"M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
      },child:[]
    }]
  })(e)
}
function um(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 640 512"
    },child:[ {
      tag:"path",attr: {
        d:"M208 352c-2.39 0-4.78.35-7.06 1.09C187.98 357.3 174.35 360 160 360c-14.35 0-27.98-2.7-40.95-6.91-2.28-.74-4.66-1.09-7.05-1.09C49.94 352-.33 402.48 0 464.62.14 490.88 21.73 512 48 512h224c26.27 0 47.86-21.12 48-47.38.33-62.14-49.94-112.62-112-112.62zm-48-32c53.02 0 96-42.98 96-96s-42.98-96-96-96-96 42.98-96 96 42.98 96 96 96zM592 0H208c-26.47 0-48 22.25-48 49.59V96c23.42 0 45.1 6.78 64 17.8V64h352v288h-64v-64H384v64h-76.24c19.1 16.69 33.12 38.73 39.69 64H592c26.47 0 48-22.25 48-49.59V49.59C640 22.25 618.47 0 592 0z"
      },child:[]
    }]
  })(e)
}
function cm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 448 512"
    },child:[ {
      tag:"path",attr: {
        d:"M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"
      },child:[]
    }]
  })(e)
}
function dm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 640 512"
    },child:[ {
      tag:"path",attr: {
        d:"M255.03 261.65c6.25 6.25 16.38 6.25 22.63 0l11.31-11.31c6.25-6.25 6.25-16.38 0-22.63L253.25 192l35.71-35.72c6.25-6.25 6.25-16.38 0-22.63l-11.31-11.31c-6.25-6.25-16.38-6.25-22.63 0l-58.34 58.34c-6.25 6.25-6.25 16.38 0 22.63l58.35 58.34zm96.01-11.3l11.31 11.31c6.25 6.25 16.38 6.25 22.63 0l58.34-58.34c6.25-6.25 6.25-16.38 0-22.63l-58.34-58.34c-6.25-6.25-16.38-6.25-22.63 0l-11.31 11.31c-6.25 6.25-6.25 16.38 0 22.63L386.75 192l-35.71 35.72c-6.25 6.25-6.25 16.38 0 22.63zM624 416H381.54c-.74 19.81-14.71 32-32.74 32H288c-18.69 0-33.02-17.47-32.77-32H16c-8.8 0-16 7.2-16 16v16c0 35.2 28.8 64 64 64h512c35.2 0 64-28.8 64-64v-16c0-8.8-7.2-16-16-16zM576 48c0-26.4-21.6-48-48-48H112C85.6 0 64 21.6 64 48v336h512V48zm-64 272H128V64h384v256z"
      },child:[]
    }]
  })(e)
}
const ga=[ {
  id:20,title:"Cloud Computing and Its Applications ",date:"2026-03-28",content:"The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a webinar on “Cloud Computing and Its Applications” on 28 March 2026. The session was delivered by Shashank Tripathi, Technical Trainer at PyNet Labs, Gurugram, Haryana. The webinar witnessed enthusiastic participation from students and faculty members across various disciplines. During the session, the expert provided a comprehensive overview of cloud computing, highlighting its importance in modern computing environments. He explained why cloud computing is widely adopted, emphasizing benefits such as cost efficiency, scalability, flexibility, reliability, and on-demand self-service. The session covered cloud computing services delivered over the internet, supported by real-world examples to help participants understand its relevance in daily life. The expert elaborated on various cloud service models, including Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS), along with development models. Further, different cloud deployment models were discussed, including public cloud, private cloud, hybrid cloud, and community cloud, explaining their features and use cases. The speaker also provided insights into career opportunities in cloud computing, discussing various job roles such as Cloud Engineer, Cloud Developer, SysOps Administrator, Cloud Architect, DevOps Engineer, Cloud Security Engineer, and Data Engineer, along with their average salary ranges in India. Additionally, the session included guidance on industry-recognized certifications such as AWS Certification. The expert also shared useful learning resources and platforms related to Amazon Web Services and Microsoft Azure, enabling participants to explore hands-on practice and further skill development in cloud technologies. He also demonstrated how to host a web service using a Linux operating system and deploy a website on the cloud, providing practical exposure to real-world implementation. An interactive question-and-answer session was conducted, where participants actively engaged with the speaker, raising queries related to cloud concepts, tools, and career opportunities. The event was aligned with SDG 4 (Quality Education), SDG 5 (Gender Equality), SDG 9 (Industry, Innovation and Infrastructure), and SDG 17 (Partnerships for the Goals), promoting knowledge sharing, inclusivity, innovation, and collaborative learning among participants. ",images:["./assets/events/CLOUD1.jpeg","./assets/events/CLOUD2.jpeg","./assets/events/CLOUD3.jpeg"]
},
 {
  id:19,title:"AI Driven Research Tools and Safety for Manuscript Writing ",date:"2026-03-21",content:" The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a webinar on “AI Driven Research Tools and Safety for Manuscript Writing” on 21 March 2026. The session was delivered by Dr. Brijesh Mishra, Associate Professor, CMR University, Bengaluru. The webinar witnessed active participation from more than 125 participants from across India, including students, researchers, and faculty members. During the session, the expert provided valuable insights into a wide range of research and writing tools, including Mendeley, OriginLab, LaTeX, Graph Data Extraction tools, Reuse Permission protocols, MATLAB, ChatGPT, Stealth Writer, Virtual Labs, Grammarly, and QuillBot. The session also included practical demonstrations, enabling participants to gain hands-on understanding of these tools. An interactive question-and-answer segment was conducted, during which participants actively engaged with the expert to clarify their queries related to manuscript writing and research practices. The event was aligned with SDG 4 (Quality Education), SDG 9 (Industry, Innovation and Infrastructure), and SDG 17 (Partnerships for the Goals), fostering innovation, collaboration, and experiential learning among students and faculty members. ",images:["./assets/MW21MARCH2.jpeg","./assets/MW21MARCH1.jpeg","./assets/MW21MARCH3.jpeg"]
},
 {
  id:18,title:"Machina Inversa ",date:"2026-02-13",content:"On 13th February 2026, the Department of Interdisciplinary Courses in Engineering (DICE), in collaboration with ProtoHub Lab (Tinkerers Lab) and CUIET-AE, organized Machina Inversa—a reverse engineering event that quietly redefined what it means to be an engineer. The session invited students to look beyond polished exteriors and into the logic, circuitry, and design thinking hidden within everyday devices such as ceiling fans, induction cooktops, microwave ovens, drill machines, and even the humble optical mouse. The session was formally initiated by Dr. Rajneesh Talwar, Dean – DICE, who addressed the participants and emphasized the importance of reverse engineering. He highlighted how reverse engineering strengthens analytical thinking, problem-solving skills, and innovation by encouraging students to understand the practical implementation of theoretical concepts. Further Dr.Talwar explained what facilities DICE has been providing along with Projects DICE has done with the students. The event carried a deeper message: engineering is not memorizing formulas, but cultivating the courage to question, analyze, and improve the world around us. He emphasized that DICE is more than a department—it is a mindset where disciplines intersect, ideas evolve, and innovation becomes a habit. Machina Inversa reflected this very philosophy. The technical session was further conducted by Dr. Anukriti Sharma, who provided detailed insights into the devices selected for the activity and explained the various components involved in reverse engineering. Through Dr. Anukriti’s insightful explanations, machines were not merely opened—they were understood. And in that understanding, students discovered something far more powerful than mechanisms and circuits: they rediscovered the essence of engineering itself—curiosity with purpose, knowledge with application, and learning that transforms the way we see the world. Students participated enthusiastically and showcased creativity, teamwork, and technical curiosity throughout the activity. The interactive and hands-on approach made the session highly engaging and enriched the students’ practical understanding of engineering systems while covering SDG 4,SDG 9 and SDG 12. The workshop successfully fostered a spirit of innovation, critical thinking, and hands-on learning among students, reinforcing the importance of practical exposure in engineering education.",images:["./assets/events/mi1.jpeg","./assets/events/mi2.jpeg","./assets/events/mi3.jpeg","./assets/events/mi4.jpeg","./assets/events/mi5.jpeg","./assets/events/mi6.jpeg","./assets/events/mi7.jpeg","./assets/events/mi8.jpeg"]
},
 {
  id:17,title:"Understanding Arduino for Innovations and IoT Applications",date:"2026-02-21",content:"The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a hands-on workshop on “Understanding Arduino for Innovations and IoT Applications” on 21st February 2026 in the DICE Lab. The workshop aimed to equip budding engineers with practical exposure to embedded systems and IoT technologies. Dr. Rajneesh Talwar, Professor and Dean, DICE, opened the session with fundamentals of computing, embedded systems, and Arduino technology, highlighting diverse boards such as Lilypad, Mega, Nano, and Uno. He emphasized experiential learning, prototyping, debugging, and optimization as essential skills for engineers. In the second half, Dr. Manvinder Sharma, Associate Professor, provided demonstrations on Arduino Uno programming, device interfacing, and simulations using Tinkercad. Students gained hands-on experience through mini-projects including a Traffic Light Control System and Gas Detection System, learning sensor interfacing, LED control, and real-time data processing. The workshop aligned with SDGs 4, 9, 11, and 12, fostering innovation, sustainability, and quality education.",images:["./assets/events/ar1.jpeg","./assets/events/ar2.jpeg","./assets/events/ar3.jpeg","./assets/events/ar4.jpeg","./assets/events/ar5.jpeg","./assets/events/ar6.jpeg","./assets/events/ar7.jpeg","./assets/events/ar8.jpeg","./assets/events/ar9.jpeg"]
},
 {
  id:16,title:"Shiksha Mahakumbh Abhiyan 2025 ",date:"2025-11-02",content:"Department of Interdisciplinary Courses in Engineering (DICE), played a key role in organising and coordinating at Shiksha Mahakumbh Abhiyan 2025 which was held from 31st October to 2nd November 2025 at the National Institute of Pharmaceutical Education & Research (NIPER), Mohali, Punjab. The event served as a national platform uniting educators, researchers, innovators, and students from across India to deliberate on the evolving landscape of education and its role in building Viksit Bharat @ 2047. Dr Rajneesh Talwar, Professor & Dean, DICE, Chitkara University, and the team of the department actively contributed to two major events i.e Project display and Paper presentation. the Project Display Event, where innovative projects from schools and colleges across India showcased creativity, technology, and social impact.Dr Talwar chaired the technical session on “EdTech and Digital Education,” where 15 research papers were presented, highlighting transformative ideas in AI-enabled learning, digital pedagogy, and technology-driven education.The contribution of the Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, in the Shiksha Mahakumbh Abhiyan 2025 underscores the university’s commitment to educational innovation, interdisciplinary collaboration, and national educational development.",images:["./assets/events/shiksha (1).jpeg","./assets/events/shiksha (2).jpeg","./assets/events/shiksha (3).jpeg","./assets/events/shiksha (4).jpeg","./assets/events/Shiksha (5).jpeg","./assets/events/Shiksha (6).jpeg"]
},
 {
  id:15,title:"Exploring Hackathons and Projects with DICE",date:"2025-08-29",content:`Dr. Rajneesh Talwar led an engaging session titled 'Exploring Hackathons and Projects with DICE' for first-year students of Computer Science Engineering (CSE), Artificial Intelligence (AI), and Future Technology. The session emphasized the power of innovation, highlighting how technology and creativity can come together to drive meaningful societal impact. Dr. Talwar encouraged students to cultivate an innovative mindset early in their academic journey.
Smart India Hackathon (SIH) 2025: Dr. Talwar provided detailed insights into SIH 2025, a national-level platform that enables students to develop innovative solutions to real-world challenges through teamwork.
The hackathon covers various themes, including:
- Smart Automation,Smart Resource Conservation
Smart Education,Disaster Management
Blockchain & Cybersecurity,Renewable / Sustainable Energy
Travel & Tourism,Clean & Green Technology
Robotics and Drones,Transportation & Logistics,Smart Vehicles
Agriculture, FoodTech & Rural Development,MedTech / BioTech / HealthTech
Heritage & Culture,Fitness & Sports
Toys & Games, Space Technology
Dr. Talwar shared tips on analyzing problem statements, aligning solutions with industry and societal needs, and building effective multidisciplinary teams.
The session inspired students to utilize DICE as a hub for innovation and experimentation, preparing them for SIH 2025 and other hackathons, entrepreneurial ventures, and future-ready projects`,images:["./assets/events/dice_poster_remaster.png"]
},
 {
  id:13,title:"Techinnovate 2.0",date:"2025-05-19",content:"Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized “TECHINNOVATE 2.0”, a showcase of creativity and innovation in technology. The event featured the top 36 projects selected from over 200+ submissions. The projects were meticulously curated for their innovation, real world applicability and technical finesse.The event was inaugurated with great enthusiasm by Dr. K.K. Mishra,(Pro Vice Chancellor Accreditation and Quality Assurance Cell), Dr. Rakesh Sharma (Registrar), and Dr. Praveen Kumar Khosla (Pro Vice Chancellor, Advanced research). The event also saw the participation of Dr. Rajeev (Controller of Examinations), and Dr. Shushil Narang, Dean AI . Dr. Rajneesh Talwar, Professor and Dean, DICE, warmly welcomed the dignitaries and accompanied them as they interacted with the students.Students demonstrated a wide array of IoT-based innovations across diverse domains such as smart healthcare, home automation, liquid vending systems, wearable technologies, human follower rovers and stair-climbing robots. The event highlighted the ingenuity and technical acumen of young engineers aiming to solve real-world challenges through smart technology.Among the displayed projects, five outstanding innovations were awarded for their excellence in design, implementation and societal impact. TECHINNOVATE 2.0 served not only as a platform to celebrate student innovation but also as a bridge between academic learning and industry relevance.This event fostered an environment of learning, collaboration, and future-focused thinking, encouraging students to build solutions that contribute meaningfully to society and covered  SDG 3 – Good Health and Well-being, SDG 4 – Quality Education, SDG 7 – Affordable and Clean Energy, SDG 9 – Industry, Innovation and Infrastructure, SDG 11 – Sustainable Cities and Communities, SDG 12 – Responsible Consumption and Production and SDG 17 – Partnerships for the Goals",images:["./assets/events/TECHINNOVATE-1.jpg","./assets/events/TECHINNOVATE-2.jpeg","./assets/events/TECHINNOVATE-3.jpeg","./assets/events/TECHINNOVATE-4.jpeg","./assets/events/TECHINNOVATE-5.jpeg","./assets/events/TECHINNOVATE-6.jpeg","./assets/events/TECHINNOVATE-7.jpeg","./assets/events/TECHINNOVATE-8.jpeg","./assets/events/TECHINNOVATE-9.jpeg","./assets/events/TECHINNOVATE-10.jpeg"]
},
 {
  id:12,title:"Technovision 4.0",date:"2025-05-31",content:"The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University proudly hosted TECHNOVISION 4.0 — a vibrant celebration of innovation, creativity, and real-world problem-solving. From an automated voice-controlled wheelchair to a gesture-based navigation system for the visually impaired, the event spotlighted 34 standout projects handpicked from over 180+ submissions — each a testament to the ingenuity of our budding engineers.",images:["./assets/events/TECHNOVISION_4.0-1.jpeg","./assets/events/TECHNOVISION_4.0-2.jpeg","./assets/events/TECHNOVISION_4.0-3.jpeg","./assets/events/TECHNOVISION_4.0-4.jpeg","./assets/events/TECHNOVISION_4.0-5.jpeg","./assets/events/TECHNOVISION_4.0-6.jpeg","./assets/events/TECHNOVISION_4.0-7.jpeg","./assets/events/TECHNOVISION_4.0-8.jpeg","./assets/events/TECHNOVISION_4.0-9.jpeg","./assets/events/TECHNOVISION_4.0-10.jpeg","./assets/events/TECHNOVISION_4.0-11.jpeg","./assets/events/TECHNOVISION_4.0-12.jpeg"]
},
 {
  id:11,title:"Expert Session By Dr.Rajneesh Talwar for Abstract writing",date:"2025-07-14",content:"A pre-conference workshop session was organised by CRIO, Chitkara on “Topic: Think, Test, Theorize: Interactive Bootcamp on Psychological Research Design”on 14th July 2025.An expert session was organized for psychology students wherein Dr. Rajneesh Talwar, Dean DICE deliberated on the topic. The session aimed to equip students with the essential skills and techniques required to write an effective abstract for international conference. Dr.Talwar began the session by emphasizing the significance of abstracts in academic submissions, particularly in international conferences and journal where the abstract often determines acceptance and sets the stage for presentation impact. Key points covered included: Understanding the Abstract Structure, Characteristics of a Good Abstract, Common Mistakes to Avoid, Tips for Success. The session also included a practical segment where students were shared a sample abstracts based on hypothetical research topics. The session was informative and well-received by the participants. Dr. Rajneesh Talwar’s expertise and engaging delivery greatly enhanced the students’ understanding of abstract writing. The session concluded with an interactive Q&A, allowing students to clarify doubts and gain deeper insight into academic writing standards for international platforms.",images:["./assets/events/EXPERT_SESSION-0.jpeg","./assets/events/EXPERT_SESSION-1.jpeg","./assets/events/EXPERT_SESSION-2.jpeg"]
},
 {
  id:10,title:"Vigyaan Manthan 2025",date:"2025-04-24",content:'Department of Interdisciplinary courses in engineering (DICE) showcased 30 Projects in "Vigyaan Manthan 2025" held at Chitkara University, Punjab in alpha zone on 24-04-2025. This inspiring event was supported by the Punjab State Council for Science and Technology, highlighting a strong commitment to fostering innovation and scientific spirit among young minds. Students from DICE showcased an impressive array of innovative projects focused on Electric Vehicles, Internet of Things (IoT), sustainable energy solutions, and smart automation demonstrating the future-ready mindset and technical prowess of Chitkara’s budding engineers. ',images:["./assets/events/2025-04-24-Vigyaan-Manthan-2025.jpg"]
},
 {
  id:9,title:"Indo-African Academia Industry Meet",date:"2025-04-07",content:"Department of Interdisciplinary Courses in Engineering (DICE Chitkara University) presented their innovative project, “Smart Electric Wheelchair,” at the Indo-African Academia Industry Meet on hashtag#Healthcare hashtag#Innovations, held on April 7, 2025. The event was jointly organized by the Department of Healthcare Management, Chitkara Business School, and the DST-funded Chitkara University Technology Enabling Centre (CU-TEC). This project was mentored by Dr. Rajneesh Talwar, Professor and Dean, DICE. Foreign delegates from Africa attended the event and commended the innovation, calling it “a very good and impactful initiative that aligns well with current global healthcare needs.” The project bridges the gap between engineering and healthcare, embodying a true interdisciplinary approach to solving real-world problems.",images:["./assets/events/2025-04-07-Indo-African-Meet.jpg"]
},
 {
  id:8,title:"Arduino/NodeMCU using Sensors",date:"2025-04-14",content:"The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a hands-on workshop titled - “Arduino/NodeMCU Using Sensors” on April 4, 2025, at Turing Block (TG022). The session was led by Prof. (Dr.) Rajneesh Talwar, Dean, DICE, and Dr. Pardeep Kumar Jindal, DICE department. Dr. Talwar introduced participants to the capabilities of Arduino and NodeMCU platforms in IoT applications, emphasizing their use with various sensors.",images:["./assets/events/2025-02-02-Arduino-NodeMCU-Using-Sensors.jpg"]
},
 {
  id:7,title:"Innovative Ideas Implementation Using Drone",date:"2025-02-13",content:'The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a workshop titled "Innovative Ideas Implementation Using Drone" on February 13, 2025. The session, focused on leveraging drone technology for innovation and real-world applications.',images:["./assets/events/2025-02-13-Drone-Workshop.jpg"]
},
 {
  id:6,title:"Innovation in Computer Vision Techniques",date:"2025-02-27",content:`Chitkara University's DICE department hosted a hands-on workshop on "Innovation in Computer Vision Techniques" to bridge academia and industry. Dr. Rajneesh Talwar emphasized computer vision’s significance in various industries. Industry expert Mr. Sarabjit Singh introduced key concepts like image processing and object detection. His team led practical sessions.`,images:["./assets/events/2025-04-14-Innovations-in-Computer-Vision-Techniques.jpg"]
},
 {
  id:5,title:"National Science Day Presentation Competition",date:"2024-02-28",content:"DICE organized a presentation competition on indigenous technologies, promoting innovation and scientific curiosity among students. 66 presentations showcased creative ideas, enhancing research skills and communication abilities.",images:["./assets/blog1.jpeg"]
},
 {
  id:4,title:"Arduino and IoT Workshop",date:"2024-02-03",content:"DICE organized a workshop focusing on Arduino and IoT, led by Dr. Rajneesh Talwar and Dr. Manvinder Sharma. Students gained hands-on experience in coding, implementing LED circuits, traffic lights, and more, fostering innovation in engineering.",images:["./assets/blog2.jpeg"]
},
 {
  id:3,title:"Dice-Skoar Gamers Arcade",date:"2023-12-08",content:"Organized the 'DICE-SKOAR Gamers Arcade'. Over 500 students participated, experiencing AR/VR gaming, PS5, and laptop gaming. The event showcased how gaming technologies enhance learning and offered online gaming competitions with cash prizes.",images:["./assets/blog3.jpeg"]
},
 {
  id:2,title:"Expert Talk on Data Structures",date:"2023-08-04",content:"DICE organized an Expert Talk on Data Structures at Plato Hall. Dr. Rajneesh Talwar introduced the session, followed by Dr. Sandeep Sachdeva's informative talk covering types, applications, time complexity, optimization, and live coding demonstrations.",images:["./assets/blog5.jpeg"]
},
 {
  id:1,title:"International Conference",date:"2023-01-01",content:"Dr. Rajneesh Talwar's project paper on 'E-Bike' was selected at the International Conference, organized by DST-Centre, Panjab University, RFRF, FPTU-Vietnam, NTU-UK, and CICU. The conference facilitated discussions on practical knowledge opportunities, and funding initiatives, aiming to foster innovation and collaboration between industry, and government bodies.",images:["./assets/blog4.jpeg"]
},
 {
  id:14,title:"Exploring Hackathons and Projects with DICE",date:"2025-08-30",content:"",images:["./assets/events/dice_poster_(002).png"]
}],dd=()=> {
  const[e,t]=y.useState(0),n=()=> {
    t(i=>i>=ga.length-3?0:i+1)
  },r=()=> {
    t(i=>i===0?ga.length-3:i-1)
  };
  return y.useEffect(()=> {
    const i=setInterval(n,15e3);
    return()=>clearInterval(i)
  },[]),o.jsxs("div",
   {
    className:"relative flex items-center justify-center my-10 w-full",children:[o.jsx("div",
     {
      className:"flex flex-wrap justify-center gap-8 w-full px-4",children:ga.slice(e,e+3).map(i=>o.jsx(pm,
       {
        blog:i
      },i.id))
    }),o.jsx("button",
     {
      className:"absolute top-1/2 left-4 transform -translate-y-1/2 text-black text-2xl p-2 border-4 border-black rounded-full hover:bg-red-600 hover:text-white",onClick:r,children:o.jsx(om,
       {
        
      })
    }),o.jsx("button",
     {
      className:"absolute top-1/2 right-4 transform -translate-y-1/2 text-black text-2xl p-2 border-4 border-black rounded-full hover:bg-red-600 hover:text-white",onClick:n,children:o.jsx(lm,
       {
        
      })
    })]
  })
},pm=( {
  blog:e
})=> {
  const[t,n]=y.useState(0);
  return y.useEffect(()=> {
    const r=setInterval(()=> {
      n(i=>(i+1)%e.images.length)
    },5e3);
    return()=>clearInterval(r)
  },[e.images.length]),o.jsx("div",
   {
    className:"w-full sm:w-[48%] lg:w-[30%] h-[550px]",children:o.jsxs("div",
     {
      className:"bg-white shadow-md rounded-lg overflow-hidden duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer h-full",children:[o.jsx("img",
       {
        src:e.images[t],alt:`${e.title} image ${t+1}`,className:"w-full h-56 object-cover transition duration-500"
      }),o.jsx("div",
       {
        className:"p-5 flex flex-col justify-between h-[calc(100%-14rem)]",children:o.jsxs("div",
         {
          children:[o.jsx("h2",
           {
            className:"text-2xl font-bold",children:e.title
          }),o.jsx("h4",
           {
            className:"text-sm font-semibold mt-1 text-gray-500",children:e.date
          }),o.jsx("p",
           {
            className:"text-gray-700 text-base mt-3 line-clamp-5",children:e.content
          })]
        })
      })]
    })
  })
},hm="/DICE-WEBSITE/assets/DiceVid2-BtvY-_BM.mp4",bl=()=>o.jsxs("div",
 {
  className:"hidden lg:flex flex-col items-center justify-around",children:[o.jsx("div",
   {
    className:"bg-red-600 h-[100px] w-[5px]"
  }),o.jsx("h1",
   {
    className:"font-bold text-8xl",children:"D"
  }),o.jsx("h1",
   {
    className:"font-bold text-8xl",children:"I"
  }),o.jsx("h1",
   {
    className:"font-bold text-8xl",children:"C"
  }),o.jsx("h1",
   {
    className:"font-bold text-8xl",children:"E"
  }),o.jsx("div",
   {
    className:"bg-red-600 h-[100px] w-[5px]"
  })]
});
function fm() {
  const e=y.useRef(null),[t,n]=y.useState(!1);
  return y.useEffect(()=> {
    const r=()=> {
      const i=e.current;
      if(!i)return;
      const a=i.getBoundingClientRect(),s=window.innerHeight||document.documentElement.clientHeight,l=a.top;
      l<s*.5&&!t?(i.play(),n(!0)):l>=s*.5&&t&&(i.pause(),n(!1))
    };
    return window.addEventListener("scroll",r),()=> {
      window.removeEventListener("scroll",r)
    }
  },[t]),o.jsxs("div",
   {
    className:"w-full flex items-center justify-around py-12",children:[o.jsx(bl,
     {
      
    }),o.jsx("video",
     {
      ref:e,src:hm,autoPlay:!0,loop:!0,controls:!0,muted:!0,className:"sm:h-[580px] m-5 rounded-3xl"
    }),o.jsx(bl,
     {
      
    })]
  })
}
function mm(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 24 24"
    },child:[ {
      tag:"path",attr: {
        fill:"none",strokeWidth:"2",d:"M19,7 C19,7 14,14 6.5,14 C4.5,14 1,15 1,19 L1,23 L12,23 L12,19 C12,16.5 15,18 19,11 L17.5,9.5 M3,5 L3,2 L23,2 L23,16 L20,16 M11,1 L15,1 L15,3 L11,3 L11,1 Z M6.5,14 C8.43299662,14 10,12.4329966 10,10.5 C10,8.56700338 8.43299662,7 6.5,7 C4.56700338,7 3,8.56700338 3,10.5 C3,12.4329966 4.56700338,14 6.5,14 Z"
      },child:[]
    }]
  })(e)
}
const gm="/DICE-WEBSITE/assets/image2-BZEpu3se.jpeg",vm=[[ {
  type:"workshop",name:"Workshops",text:"By organizing regular workshops, we ensure that your journey to becoming a skilled programmer is smooth and straightforward."
},
 {
  type:"codathon",name:"Codathons",text:"We host codathons for all to test coding limits, improve skills, and advance careers in technology. Join us to enhance your coding journey!"
}],[ {
  type:"hackathon",name:"Hackathons",text:"A gathering for programmers and enthusiasts to create and showcase software, receiving feedback from experienced individuals."
},
 {
  type:"seminar",name:"Seminars",text:"We organize seminars with industry experts to aid students in workplace readiness and skill enhancement for professional growth."
}]],ym= {
  workshop:mm,codathon:dm,hackathon:im,seminar:um
};
function xm() {
  return o.jsxs("div",
   {
    className:"flex flex-col items-center justify-center p-2",children:[o.jsx("h1",
     {
      className:"text-4xl sm:text-5xl font-bold my-12",children:"What's for You...?"
    }),o.jsxs("div",
     {
      className:"w-[95%] flex flex-col lg:flex-row items-center justify-center",children:[o.jsx("div",
       {
        className:"w-full flex flex-col items-center justify-center",children:vm.map((e,t)=>o.jsx("div",
         {
          className:"flex flex-col items-center sm:flex-row",children:e.map((n,r)=> {
            const i=ym[n.type];
            return o.jsxs("div",
             {
              className:"sm:w-1/2 h-[240px] border-2 m-4 p-4 rounded-xl duration-500 hover:scale-105",children:[o.jsx("div",
               {
                className:"flex items-center p-3",children:o.jsx(i,
                 {
                  className:"text-5xl"
                })
              }),o.jsxs("div",
               {
                className:"mt-2",children:[o.jsx("h2",
                 {
                  className:"font-bold text-xl",children:n.name
                }),o.jsx("p",
                 {
                  children:n.text
                })]
              })]
            },r)
          })
        },t))
      }),o.jsx("img",
       {
        src:gm,alt:"for you image",className:"w-2/3 lg:w-2/5"
      })]
    })]
  })
}
const wm="/DICE-WEBSITE/assets/image3-BFWtn3xe.png";
function jm() {
  return o.jsx("div",
   {
    className:"flex flex-col items-center justify-center p-2 py-8",children:o.jsxs("div",
     {
      className:"w-[95%] flex flex-col lg:flex-row items-center justify-center",children:[o.jsx("img",
       {
        src:wm,alt:"Abt Image",className:"sm:w-2/3 lg:w-1/2"
      }),o.jsxs("div",
       {
        className:"flex flex-col justify-center",children:[o.jsx("h1",
         {
          className:"text-3xl sm:text-5xl font-bold my-12",children:"Engineering Adventures: Where Dreams Take Flight!"
        }),o.jsx("p",
         {
          className:"text-sm sm:text-lg text-gray-500",children:"Welcome to the Department of Interdisciplinary Courses in Engineering! This place is all about sparking your imagination and helping you dive into the coolest parts of engineering. We're talking about doing exciting research, exploring new ideas for patents, and getting hands-on in workshops. It's like a playground for your brain, where you can discover what you're really good at and make amazing stuff happen. So, if you're ready to have fun while learning and push the limits of what you think is possible, then this is the place for you! Let's embark on this awesome engineering journey together!"
        }),o.jsx(lr,
         {
          to:"/about",className:"w-[200px] h-[45px]  flex items-center justify-center bg-red-600 duration-500 rounded-lg text-white hover:bg-white hover:border-2 border-red-600 hover:text-red-600 text-center text-lg font-medium translate-y-8",children:"Know More"
        })]
      })]
    })
  })
}
const Nm=[ {
  question:"How to join DICE Core Team?",answer:"The only way to make to the core team is to crack the interview process."
},
 {
  question:" How to contact the core team?",answer:"You can email your queries to our contact page"
},
 {
  question:" What do DICE Provides?",answer:"All the resources that can make you a better person in the terms of getting a good placement, improve your oratory skills or your lifestyle. Check our website and Social Media handles for more Details."
},
 {
  question:"How to join DICE?",answer:"You can join by taking part in Events listed on out Event page."
}],mr=()=> {
  const[e,t]=y.useState(null),n=r=> {
    t(e===r?null:r)
  };
  return o.jsxs("div",
   {
    className:"h-[450px] flex flex-col items-center justify-center my-12",children:[o.jsx("h1",
     {
      className:"text-3xl font-semibold text-center mb-10",children:"Frequently Asked Questions"
    }),Nm.map((r,i)=>o.jsxs("div",
     {
      className:"my-2 w-[90%] sm:w-[60%] pb-2 border-b-2",children:[o.jsxs("button",
       {
        onClick:()=>n(i),className:"w-full text-left px-4 py-2 font-semibold flex justify-between items-center focus:outline-none",children:[o.jsx("span",
         {
          children:r.question
        }),o.jsx(cm,
         {
          className:`h-6 w-6 transition-transform ${e===i?"transform rotate-180":""}`
        })]
      }),e===i&&o.jsx("p",
       {
        className:"px-4 py-2",children:r.answer
      })]
    },i))]
  })
},Im=[ {
  type:"instagram",link:"https://www.instagram.com/dice_cuiet/"
},
 {
  type:"linkedin",link:"https://www.linkedin.com/in/dice-chitkara-university-12481b266/"
}],Sm= {
  instagram:ud,linkedin:cd,github:Zf,youtube:qf,facebook:Xf
},et=()=> {
  const[e,t]=y.useState("...");
  y.useEffect(()=> {
    (async()=> {
      try {
        const i=await fetch("https://dicewebsite.goatcounter.com/counter/TOTAL.json");
        if(!i.ok)throw new Error("Could not fetch visitor count");
        const a=await i.json();
        console.log("GoatCounter data:",a),t(a.count)
      }
      catch(i) {
        console.error("Visitor count error:",i)
      }
    })()
  },[]);
  const n=[ {
    name:"Home",href:"/"
  },
   {
    name:"About",href:"/about"
  },
   {
    name:"Industrial Visits",href:"/national"
  },
   {
    name:"Event",href:"/event"
  },
   {
    name:"Research",href:"/research"
  },
   {
    name:"Contact",href:"/contact"
  }];
  return o.jsxs("footer",
   {
    className:"bg-gray-800 text-gray-300 py-12 z-40 relative w-full border-t border-gray-700",style: {
      isolation:"isolate"
    },children:[o.jsx("div",
     {
      className:"absolute -top-6 left-1/2 transform -translate-x-1/2 z-50 pointer-events-auto",children:o.jsxs("div",
       {
        className:"bg-gradient-to-r from-red-600 to-red-500 text-white px-5 py-2 rounded-full shadow-lg border border-gray-800 flex items-center gap-3 hover:scale-105 transform transition-transform duration-200",role:"status","aria-live":"polite",children:[o.jsx(nm,
         {
          className:"w-5 h-5 text-white opacity-95"
        }),o.jsxs("div",
         {
          className:"flex flex-col items-start leading-none",children:[o.jsx("span",
           {
            className:"text-xs font-semibold uppercase tracking-wide",children:"Visitors"
          }),o.jsx("span",
           {
            className:"text-sm font-mono",children:e
          })]
        })]
      })
    }),o.jsxs("div",
     {
      className:"max-w-6xl mx-auto flex flex-wrap justify-between items-center px-4",children:[o.jsx("div",
       {
        className:"flex flex-col md:flex-row",children:n.map((r,i)=>o.jsx("a",
         {
          href:r.href,className:"mr-4 mb-2 md:mb-0 duration-300 hover:text-red-400 hover:scale-110",children:r.name
        },i))
      }),o.jsxs("div",
       {
        children:[o.jsx("p",
         {
          className:"mb-2",children:"Follow us on:"
        }),o.jsx("div",
         {
          className:"flex",children:Im.map((r,i)=> {
            const a=Sm[r.type];
            return o.jsx("a",
             {
              href:r.link,target:"_blank",rel:"noopener noreferrer",className:"mr-4",children:o.jsx(a,
               {
                className:"text-white text-3xl duration-300 hover:scale-125 hover:text-red-400"
              })
            },i)
          })
        })]
      })]
    }),o.jsx("div",
     {
      className:"text-center mt-4",children:o.jsx("p",
       {
        className:"text-sm",children:"© 2024 DICE CUIET. All rights reserved."
      })
    })]
  })
};
function Em() {
  return o.jsxs("div",
   {
    children:[o.jsx(He,
     {
      
    }),o.jsx(am,
     {
      
    }),o.jsx(jm,
     {
      
    }),o.jsx(dd,
     {
      
    }),o.jsx(xm,
     {
      
    }),o.jsx(fm,
     {
      
    }),o.jsx(mr,
     {
      
    }),o.jsx(et,
     {
      
    }),o.jsx(sm,
     {
      
    })]
  })
}
const Cm= {
  name:"Dr. (Prof) Rajneesh Talwaar",designations:["Dean DICE","Head CSE Examination"],image:"./assets/staff1.png",linkedin:"https://www.linkedin.com/in/dr-rajneesh-talwar-58086a31/"
},km=[ {
  name:"Dr. Danveer Mandal",roles:["Course Coordinator","ESIoT (Evening Shift)"],image:"./assets/dr_danveer_mandal_2.jpg",linkedin:"https://www.linkedin.com/in/dr-danvir-mandal-8a1833104/"
},
 {
  name:"Dr. Pardeep Jindal",roles:["Course Coordinator","DECA (Evening Shift)"],image:"./assets/dr_pardeep_jindal.jpg",linkedin:"https://www.linkedin.com/in/dr-pardeep-kumar-jindal-1bb1b1217/"
},
 {
  name:"Dr Satyajit Anand",roles:["Associate Professor","(DECA Morning Shift)"],image:"./assets/staff3.png",linkedin:"https://www.linkedin.com/in/dr-satyajit-anand-9661b01b/"
},
 {
  name:"Dr. Manvinder Sharma",roles:["Associate Professor","(ESIoT Morning Shift)"],image:"./assets/staff4.png",linkedin:"https://www.linkedin.com/in/dr-manvinder-sharma-81a70965/"
}],pd= {
  founder:Cm,staff_members:km
},Dn=pd.founder,Tm=pd.staff_members,Ol=["./assets/slider/about45.jpg","./assets/slider/about2.jpg"];
function Dm() {
  const[e,t]=y.useState(0);
  return y.useEffect(()=> {
    const n=setInterval(()=> {
      t(r=>(r+1)%Ol.length)
    },5e3);
    return()=>clearInterval(n)
  },[]),o.jsxs("div",
   {
    children:[o.jsx(He,
     {
      
    }),o.jsx("div",
     {
      className:"relative h-[550px] w-full bg-cover bg-center bg-no-repeat transition-all duration-1000",style: {
        backgroundImage:`url(${Ol[e]})`
      },children:o.jsxs("div",
       {
        className:"absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center",children:[o.jsx("h1",
         {
          className:"text-4xl text-white sm:text-5xl lg:text-7xl font-bold text-center",children:"Welcome to the DICE community"
        }),o.jsx("p",
         {
          className:"text-lg text-white sm:text-xl lg:text-2xl translate-y-8",children:"Where Ideas Meet Innovation"
        })]
      })
    }),o.jsxs("div",
     {
      className:"p-8 py-20 flex flex-col lg:flex-row items-center justify-center gap-x-24",children:[o.jsxs("div",
       {
        className:"lg:w-1/2",children:[o.jsx("h1",
         {
          className:"text-4xl md:text-5xl font-semibold",children:"Who we are...?"
        }),o.jsx("p",
         {
          className:"text-md md:text-lg text-gray-600 my-12",children:"The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University fosters collaboration among students and faculty from diverse academic backgrounds. It encourages them to work together on interdisciplinary projects, competitions, and hackathons, thereby promoting cross-disciplinary competencies and futuristic career decisions. By providing a platform for interaction with industry professionals, DICE helps students make informed career choices and stay abreast of industry trends. This initiative aligns with the objectives of the Government of India's National Education Policy (NEP) 2020, which emphasizes vocational exposure for learners and the integration of vocational education into academic institutions. NEP 2020's mandate is expected to lead to significant growth in vocational education, making it accessible to millions of students across the country. DICE embodies a community of developers, innovators, and entrepreneurs dedicated to leveraging technology to create positive change and fostering collaboration, innovation, and creativity.          "
        })]
      }),o.jsx("div",
       {
        className:"lg:w-1/3 flex items-center justify-center",children:o.jsx("img",
         {
          src:co,alt:"dice logo"
        })
      })]
    }),o.jsxs("div",
     {
      className:"flex flex-col items-center justify-center",children:[o.jsx("h1",
       {
        className:"text-4xl md:text-6xl font-semibold",children:"Our Esteemed Staff"
      }),o.jsxs("div",
       {
        className:"py-8 flex flex-col items-center justify-center",children:[o.jsxs("div",
         {
          className:"text-center",children:[o.jsx("img",
           {
            src:Dn.image,alt:Dn.name,className:"w-[250px] h-[280px] m-8 rounded-xl"
          }),o.jsx("h1",
           {
            className:"font-semibold",children:Dn.name
          }),Dn.designations.map((n,r)=>o.jsx("p",
           {
            children:n
          },r)),o.jsx("a",
           {
            href:Dn.linkedin,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 text-xl inline-block mt-2",children:o.jsx(Rl,
             {
              
            })
          })]
        }),o.jsx("div",
         {
          className:"flex flex-col md:flex-row gap-x-8 flex-wrap justify-center mt-12",children:Tm.map((n,r)=>o.jsxs("div",
           {
            className:"text-center",children:[o.jsx("img",
             {
              src:n.image,alt:n.name,className:"w-[250px] h-[280px] m-8 rounded-xl"
            }),o.jsx("h1",
             {
              className:"font-semibold",children:n.name
            }),n.roles.map((i,a)=>o.jsx("p",
             {
              children:i
            },a)),n.linkedin&&o.jsx("a",
             {
              href:n.linkedin,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 text-xl inline-block mt-2",children:o.jsx(Rl,
               {
                
              })
            })]
          },r))
        })]
      })]
    }),o.jsx(mr,
     {
      
    }),o.jsx(et,
     {
      
    })]
  })
}
function Am(e) {
  return X( {
    tag:"svg",attr: {
      viewBox:"0 0 512 512"
    },child:[ {
      tag:"path",attr: {
        d:"M460.6 147.3L353 256.9c-.8.8-.8 2 0 2.8l75.3 80.2c5.1 5.1 5.1 13.3 0 18.4-2.5 2.5-5.9 3.8-9.2 3.8s-6.7-1.3-9.2-3.8l-75-79.9c-.8-.8-2.1-.8-2.9 0L313.7 297c-15.3 15.5-35.6 24.1-57.4 24.2-22.1.1-43.1-9.2-58.6-24.9l-17.6-17.9c-.8-.8-2.1-.8-2.9 0l-75 79.9c-2.5 2.5-5.9 3.8-9.2 3.8s-6.7-1.3-9.2-3.8c-5.1-5.1-5.1-13.3 0-18.4l75.3-80.2c.7-.8.7-2 0-2.8L51.4 147.3c-1.3-1.3-3.4-.4-3.4 1.4V368c0 17.6 14.4 32 32 32h352c17.6 0 32-14.4 32-32V148.7c0-1.8-2.2-2.6-3.4-1.4z"
      },child:[]
    },
     {
      tag:"path",attr: {
        d:"M256 295.1c14.8 0 28.7-5.8 39.1-16.4L452 119c-5.5-4.4-12.3-7-19.8-7H79.9c-7.5 0-14.4 2.6-19.8 7L217 278.7c10.3 10.5 24.2 16.4 39 16.4z"
      },child:[]
    }]
  })(e)
}
function Pm() {
  const[e,t]=y.useState( {
    name:"",email:"",message:""
  }),n=i=> {
    const {
      name:a,value:s
    }
    =i.target;
    t( {
      ...e,[a]:s
    })
  },r=i=> {
    i.preventDefault(),window.location.href="https://docs.google.com/forms/d/e/1FAIpQLSe_fz3kiciHuMxocAwUKnXD5B7txcjcN1bP9sMzHNGH5ruTDg/viewform"
  };
  return o.jsxs("div",
   {
    className:"Contact",children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"flex flex-col items-center justify-center",children:[o.jsx("h1",
       {
        className:"pt-32 text-5xl font-semibold",children:"Contact Us"
      }),o.jsx("p",
       {
        className:"font-medium p-2 text-center",children:"We'd love to hear from you! Feel free to reach out to us with any questions, feedback, or inquiries."
      }),o.jsxs("div",
       {
        className:"w-full flex flex-col-reverse sm:flex-row px-2 gap-y-20 justify-center my-12",children:[o.jsxs("form",
         {
          className:"form sm:w-[60%] flex flex-col gap-y-6",onSubmit:r,children:[o.jsxs("div",
           {
            className:"flex flex-col",children:[o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsxs("p",
               {
                className:"text-gray-600 text-lg flex items-center",children:[o.jsx("span",
                 {
                  className:"text-gray-600 mr-5 text-sm",children:"01"
                }),"What's your name"]
              }),o.jsx("input",
               {
                placeholder:"Name *",type:"text",name:"name",value:e.name,onChange:n,className:"outline-none border-none bg-transparent ml-10 text-lg"
              })]
            }),o.jsx("div",
             {
              className:"w-[90%] h-[1px] bg-gray-600 my-6"
            })]
          }),o.jsxs("div",
           {
            className:"flex flex-col",children:[o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsxs("p",
               {
                className:"text-gray-600 text-lg flex items-center",children:[o.jsx("span",
                 {
                  className:"text-gray-600 mr-5 text-sm",children:"02"
                }),"What's your Email"]
              }),o.jsx("input",
               {
                placeholder:"email@mail.com *",type:"email",name:"email",value:e.email,onChange:n,className:"outline-none border-none bg-transparent ml-10 text-lg "
              })]
            }),o.jsx("div",
             {
              className:"w-[90%] h-[1px] bg-gray-600 my-6"
            })]
          }),o.jsxs("div",
           {
            className:"flex flex-col",children:[o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsxs("p",
               {
                className:"text-gray-600 text-lg flex items-center",children:[o.jsx("span",
                 {
                  className:"text-gray-600 mr-5 text-sm",children:"03"
                }),"What's your message"]
              }),o.jsx("input",
               {
                placeholder:"Hello, wanted to join you *",name:"message",value:e.message,onChange:n,className:"outline-none border-none bg-transparent ml-10 text-lg "
              })]
            }),o.jsx("div",
             {
              className:"w-[90%] h-[1px] bg-gray-600 my-6"
            })]
          }),o.jsx("button",
           {
            type:"submit",className:"font-semibold border-2 border-black w-full sm:w-[200px] h-[50px] rounded-full duration-300 hover:bg-black hover:text-white cursor-pointer",children:"Submit"
          })]
        }),o.jsx("div",
         {
          className:"flex flex-col items-center gap-y-8",children:o.jsxs("div",
           {
            className:"w-[90%] ml-10 flex flex-col gap-y-16",children:[o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsx("h1",
               {
                className:"text-black text-md font-semibold",children:"CONTACT DETAILS"
              }),o.jsx("h1",
               {
                className:"text-gray-600",children:o.jsxs("a",
                 {
                  href:"mailto:dice@chitkara.edu.in",rel:"noopener noreferrer",className:"text-gray-600 flex items-center hover:text-green-600",children:[o.jsx(Am,
                   {
                    
                  }),"   dice@chitkara.edu.in"]
                })
              }),o.jsx("h1",
               {
                className:"text-gray-600",children:o.jsxs("a",
                 {
                  href:"tel:+917986577702",rel:"noopener noreferrer",className:"text-gray-600 flex items-center hover:text-blue-600",children:[o.jsx(tm,
                   {
                    
                  }),"   +91 798 657 7702"]
                })
              })]
            }),o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsx("h1",
               {
                className:"text-black text-md font-semibold",children:"ADDRESS"
              }),o.jsx("h1",
               {
                className:"text-gray-600",children:"Chitkara University"
              }),o.jsx("h1",
               {
                className:"text-gray-600",children:"Rajpura, Punjab"
              }),o.jsx("h1",
               {
                className:"text-gray-600",children:"Location: India"
              })]
            }),o.jsxs("div",
             {
              className:"flex flex-col gap-y-2",children:[o.jsx("h1",
               {
                className:"text-black text-md font-semibold",children:"SOCIALS"
              }),o.jsxs("a",
               {
                href:"https://www.instagram.com/dice_cuiet/",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 flex items-center hover:text-pink-600",children:[o.jsx(ud,
                 {
                  
                }),"   Instagram"]
              }),o.jsxs("a",
               {
                href:"https://www.linkedin.com/in/dice-chitkara-university-12481b266/",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 flex items-center hover:text-blue-600",children:[o.jsx(cd,
                 {
                  
                }),"   LinkedIn"]
              }),o.jsxs("a",
               {
                href:"https://www.chitkara.edu.in/",target:"_blank",rel:"noopener noreferrer",className:"text-gray-600 flex items-center hover:text-red-600",children:[o.jsx(em,
                 {
                  
                }),"   Chitkara University"]
              })]
            })]
          })
        })]
      })]
    }),o.jsx(et,
     {
      
    })]
  })
}
const Rm=[ {
  faculty:"Dr. Anupma, Dr. Shonak, Dr. Rachit",title:"Tri-band Antenna for Compact Wireless Sensor Nodes",status:"Published",database:"Scopus"
},
 {
  faculty:"Dr. Ramandeep Kaur, Dr. Harjinder Singh, Dr. Manvinder Sharma",title:"SIW based Leaky Wave antenna for Aerospace application in X band",status:"Published",database:"Scopus"
},
 {
  faculty:"Dr. Ramesh Kumar. R K Ratnesh, Jai Singh",title:"Recent Prospects of Medical Imaging and Sensing Technologies Based on Electrical Impedance Data Acquisition System",status:"Published",database:"SCI"
},
 {
  faculty:"Manvinder Sharma, Harjinder Singh, Anuj Gupta",title:"Target identification and control model of autopilot for passive homing missiles",status:"Published",database:"SCIE"
},
 {
  faculty:"Akhilesh Kumar, I. Keshtha, Jyoti Bhola, MW Bhatt",title:"Application of Artificial Neural Network Unified with Fuzzy Logic for Systematic Stock Market Prediction",status:"Published",database:"SCI"
},
 {
  faculty:"Manish Singla, Jyoti Gupta. M. Alsharif, K. Yahay, A. Jahid",title:"Sustainable Development of a Direct Methanol Fuel Cell Using the Enhanced LSHADE Algorithm and Newton Raphson Method",status:"Published",database:"SCI"
},
 {
  faculty:"Ashish Kumar Singh, Ramesh Kumar, Sunil Dhawan, Vikas Malhotra",title:"A Comparative Analysis of Fetomaternal monitoring Techniques utilizing the Bio-Impedance Technique",status:"Published",database:"SCI"
},
 {
  faculty:"Manisha Sharma, Satyajit Anand, Rajeev Pourush",title:"Landscape of epilepsy research: Analysis and Future Trajectory",status:"Published",database:"SCI"
},
 {
  faculty:"Ramesh Kumar, R.K. Ratnesh, J. Singh, R. Chandra, G. Singh, V. Vishnoi",title:"Recent Prospects of Medical Imaging and Sensing Technologies Based on Electrical Impedance Data Acquisition System",status:"Published",database:"Scopus"
}],bm=[],Om=[ {
  srNo:1,title:"A COMPUTING SYSTEM FOR PARAMETER EXTRACTION OF PROTON EXCHANGE MEMBRANE FUEL CELL",inventor:"RAJNEESH TALWAR, MANISH KUMAR SINGLA, JYOTI GUPTA, MANPREET SINGH",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"10/06/2023",applicationNo:"202311039769",publicationDate:"07/07/2023",journalNo:"27/2023"
},
 {
  srNo:2,title:"METHOD FOR FABRICATING TRIPLE BAND UWB MIMO ANTENNA AND TRIPLE BAND UWB MIMO ANTENNA",inventor:"EKTA THAKUR, NAVEEN JAGLAN",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"19/06/2023",applicationNo:"202311041420",publicationDate:"21/07/2023",journalNo:"29/2023"
},
 {
  srNo:3,title:"ULTRA-WIDE BAND MULTIPLE INPUT MULTIPLE OUTPUT ANTENNA WITH TVC-EBG STRUCTURE",inventor:"EKTA THAKUR, NAVEEN JAGLAN",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"26/07/2023",applicationNo:"202311050472",publicationDate:"25/08/2023",journalNo:"34/2023"
},
 {
  srNo:4,title:"1*2 MIMO ANTENNA WITH ENHANCED BANDWIDTH IN MICROWAVE MILLIMETER BANDS FOR UWB APPLICATIONS",inventor:"EKTA THAKUR, NAVEEN JAGLAN, MANISH KUMAR SINGLA, JYOTI GUPTA, RAJNEESH TALWAR",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"23/01/2024",applicationNo:"202411004461",publicationDate:"02/02/2024",journalNo:"05/2024"
},
 {
  srNo:5,title:"MICROSTRIP ANTENNA SYSTEM",inventor:"EKTA THAKUR, NAVEEN JAGLAN, MANISH KUMAR SINGLA, RAJNEESH TALWAR, ANUPMA GUPTA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"31/03/2024",applicationNo:"202411026906",publicationDate:"03/05/2024",journalNo:"18/2024"
},
 {
  srNo:6,title:"DRIVER ASSIST AND COLLISION AVOIDANCE SYSTEM FOR CRANE VEHICLES",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"31/03/2024",applicationNo:"202411026904",publicationDate:"03/05/2024",journalNo:"18/2024"
},
 {
  srNo:7,title:"SOLAR POWER-BASED SYSTEM TO REPEL BIRDS AND ANIMALS BY A SCARECROW",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"10/04/2024",applicationNo:"202411029193",publicationDate:"10/05/2024",journalNo:"19/2024"
},
 {
  srNo:8,title:"WEARABLE NEUROLOGICAL MONITORING DEVICE",inventor:"SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA, CHIRAG MONGIA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"31/12/2024",applicationNo:"202411104866",publicationDate:"10/01/2025",journalNo:"2/2025"
},
 {
  srNo:9,title:"VEHICLE HEADLAMP CONTROL SYSTEM",inventor:"MANVINDER SHARMA, RAJNEESH TALWAR, SATYAJIT ANAND",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"27/05/2025",applicationNo:"202511050636",publicationDate:"13/06/2025",journalNo:"24/2025"
},
 {
  srNo:10,title:"AUTONOMOUS LANE MANAGEMENT AND BARRIER SYSTEM",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND, DANVIR MANDAL, AJAY KAKKAR, YUGNANDA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"03/06/2025",applicationNo:"202511053839",publicationDate:"20/06/2025",journalNo:"25/2025"
},
 {
  srNo:11,title:"SMOKE CONTAINMENT SYSTEM FOR AIRCRAFT CABIN",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"14/08/2025",applicationNo:"202511077724",publicationDate:"05/09/2025",journalNo:"36/2025"
},
 {
  srNo:12,title:"INTEGRATED BEDSIDE ALARM SYSTEM",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA, DANVIR MANDAL",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"14/08/2025",applicationNo:"202511077745",publicationDate:"05/09/2025",journalNo:"36/2025"
},
 {
  srNo:13,title:"BLOOD EXTRACTION AND TESTING DEVICE",inventor:"SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"14/08/2025",applicationNo:"202511077749",publicationDate:"05/09/2025",journalNo:"36/2025"
},
 {
  srNo:14,title:"SYSTEM FOR AUTOMATED RESPIRATORY MEDICINE DELIVERY",inventor:"SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"14/08/2025",applicationNo:"202511077744",publicationDate:"05/09/2025",journalNo:"36/2025"
},
 {
  srNo:15,title:"STREET LIGHT POLE WITH INTEGRATED MIST SPRAYER",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND, DANVIR MANDAL",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"29/09/2025",applicationNo:"202511093627",publicationDate:"14/11/2025",journalNo:"46/2025"
},
 {
  srNo:16,title:"BOOK STORAGE DEVICE",inventor:"RAJNEESH TALWAR, MANVINDER SHARMA, RITU TALWAR",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"28/09/2025",applicationNo:"202511093110",publicationDate:"14/11/2025",journalNo:"46/2025"
},
 {
  srNo:17,title:"SAFETY ROOF HATCH",inventor:"RAJNEESH TALWAR, DEVANSH VERMA, DISHU SINGLA, YUGANDA PURI",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"07/10/2025",applicationNo:"202511096648",publicationDate:"05/12/2025",journalNo:"49/2025"
},
 {
  srNo:18,title:"SPEED BREAKER",inventor:"HARDIK BATRA, ARCHITA GROVER, RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"17/10/2025",applicationNo:"202511100857",publicationDate:"05/12/2025",journalNo:"49/2025"
},
 {
  srNo:19,title:"WEARABLE SAFETY DEVICE FOR NEUROLOGICAL AND ENVIRONMENTAL PROTECTION",inventor:"SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"30/10/2025",applicationNo:"202511105027",publicationDate:"12/12/2025",journalNo:"50/2025"
},
 {
  srNo:20,title:"AUTOMATED ROAD SURFACE REPAIRING DEVICE",inventor:"MANVINDER SHARMA, SATYAJIT ANAND, RAJNEESH TALWAR, YUGNANDA PURI",department:"DICE",applicant:"CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION",filingDate:"03/11/2025",applicationNo:"202511106371",publicationDate:"19/12/2025",journalNo:"51/2025"
}];
function Mm() {
  const[e,t]=y.useState("publications"),n=()=>o.jsxs(o.Fragment,
   {
    children:[o.jsx("div",
     {
      className:"mt-10 flex justify-center",children:o.jsx("img",
       {
        src:"./assets/chart.png",alt:"Publications chart",className:"max-w-full h-auto rounded-lg shadow-lg"
      })
    }),o.jsx("div",
     {
      className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4",children:Rm.map((i,a)=>o.jsxs("div",
       {
        className:"border border-blue-300 rounded-lg p-6 duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer",children:[o.jsx("h2",
         {
          className:"text-xl font-semibold mb-4",children:i.title
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Faculty:"
          })," ",i.faculty]
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Status:"
          })," ",i.status]
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Database:"
          })," ",i.database]
        })]
      },a))
    })]
  }),r=()=>o.jsxs(o.Fragment,
   {
    children:[o.jsx("div",
     {
      className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4",children:bm.map((i,a)=>o.jsxs("div",
       {
        className:"border border-blue-300 rounded-lg p-6 duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer",children:[o.jsx("h2",
         {
          className:"text-xl font-semibold mb-4",children:i.title
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Inventors:"
          })," ",i.inventors]
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Status:"
          })," ",i.status]
        }),o.jsxs("p",
         {
          className:"text-gray-600 mb-2",children:[o.jsx("strong",
           {
            children:"Patent #:"
          })," ",i.patentNumber]
        }),o.jsxs("p",
         {
          className:"text-gray-600",children:[o.jsx("strong",
           {
            children:"Country:"
          })," ",i.country]
        })]
      },a))
    }),o.jsxs("div",
     {
      className:"mt-12 px-4",children:[o.jsx("h2",
       {
        className:"text-2xl font-semibold text-center mb-6 text-blue-700",children:"Published Patents — DICE Department"
      }),o.jsx("div",
       {
        className:"overflow-x-auto rounded-xl shadow-lg border border-blue-100",children:o.jsxs("table",
         {
          className:"min-w-full text-sm text-left",children:[o.jsx("thead",
           {
            className:"bg-blue-600 text-white",children:o.jsxs("tr",
             {
              children:[o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Sr No."
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold",children:"Title"
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold",children:"Inventor(s)"
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Dept."
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold",children:"Applicant"
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Filing Date"
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Application No."
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Publication Date"
              }),o.jsx("th",
               {
                className:"px-4 py-3 font-semibold whitespace-nowrap",children:"Journal No."
              })]
            })
          }),o.jsx("tbody",
           {
            children:Om.map((i,a)=>o.jsxs("tr",
             {
              className:`border-t border-blue-100 transition-colors duration-150 ${a%2===0?"bg-white":"bg-blue-50"} hover:bg-blue-100`,children:[o.jsx("td",
               {
                className:"px-4 py-3 text-center font-medium text-blue-700",children:i.srNo
              }),o.jsx("td",
               {
                className:"px-4 py-3 font-medium text-gray-800 max-w-xs",children:i.title
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 max-w-xs",children:i.inventor
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 whitespace-nowrap",children:i.department
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600",children:i.applicant
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 whitespace-nowrap",children:i.filingDate
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 whitespace-nowrap",children:i.applicationNo
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 whitespace-nowrap",children:i.publicationDate
              }),o.jsx("td",
               {
                className:"px-4 py-3 text-gray-600 whitespace-nowrap",children:i.journalNo
              })]
            },i.srNo))
          })]
        })
      })]
    })]
  });
  return o.jsxs("div",
   {
    children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"container mx-auto pt-40 py-8",children:[o.jsx("h1",
       {
        className:"text-5xl font-semibold text-center mb-6",children:"Research"
      }),o.jsxs("div",
       {
        className:"flex justify-center gap-4 mb-10",children:[o.jsx("button",
         {
          type:"button",onClick:()=>t("publications"),className:`px-6 py-3 rounded-full font-semibold transition ${e==="publications"?"bg-blue-600 text-white shadow-lg":"bg-white text-blue-700 border border-blue-200 hover:bg-blue-50"}`,children:"Publications"
        }),o.jsx("button",
         {
          type:"button",onClick:()=>t("patents"),className:`px-6 py-3 rounded-full font-semibold transition ${e==="patents"?"bg-blue-600 text-white shadow-lg":"bg-white text-blue-700 border border-blue-200 hover:bg-blue-50"}`,children:"Patents"
        })]
      }),e==="publications"?n():r()]
    }),o.jsx(mr,
     {
      
    }),o.jsx(et,
     {
      
    })]
  })
}
const Ml=()=> {
  const e=[ {
    id:1,title:"Emerging Interdisciplinary Technologies in Engineering 1.0",date:"2024-06-25",endDate:"2024-06-29",description:"The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, Punjab, successfully organized a five-day Faculty Development Programme (FDP) on “Emerging Interdisciplinary Technologies in Engineering” from June 25th to June 29th, 2024. The FDP aimed to upskill faculty in rapidly evolving technological domains through expert talks and hands-on training.The program covered a wide range of topics including the Internet of Things (IoT), Arduino-based development, Python programming, Machine Learning, Augmented and Virtual Reality (AR/VR), Teachable Machines, and Bibliometric Analysis. Practical sessions included coding in Google Colab, developing AR projects using Unity and Vuforia, and research data analysis using Scopus, R Studio, and SciMAT. The FDP was inaugurated by Prof. (Dr.) Rajneesh Talwar, Dean DICE, who also led multiple sessions, encouraging participants to integrate these technologies into their academic and research practices.",images:[ {
      url:"./assets/FDP/2024-poster.jpeg",caption:"Poster"
    },
     {
      url:"./assets/FDP/Day1/day1-1.jpeg",caption:"Day1: Arduino and IoT"
    },
     {
      url:"./assets/FDP/Day1/day1-2.jpeg",caption:"Day1: Arduino and IoT"
    },
     {
      url:"./assets/FDP/Day1/day1-4.jpeg",caption:"Day1: Arduino and IoT"
    },
     {
      url:"./assets/FDP/Day1/day1-4.jpeg",caption:"Day1: Arduino and IoT"
    },
     {
      url:"./assets/FDP/Day2/Day2.1.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day2/Day2.2.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day2/Day2.3.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day2/Day2.4.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day2/Day2.5.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day2/Day2.6.jpeg",caption:"Day2: Python Programming and Its Applications"
    },
     {
      url:"./assets/FDP/Day3/Day3 (1).jpeg",caption:"Day3: Augmented Reality and Virtual Reality (AR/VR)"
    },
     {
      url:"./assets/FDP/Day3/Day3 (2).jpeg",caption:"Day3: Augmented Reality and Virtual Reality (AR/VR)"
    },
     {
      url:"./assets/FDP/Day3/Day3 (3).jpeg",caption:"Day3: Augmented Reality and Virtual Reality (AR/VR)"
    },
     {
      url:"./assets/FDP/Day3/Day3 (4).jpeg",caption:"Day3: Augmented Reality and Virtual Reality (AR/VR)"
    },
     {
      url:"./assets/FDP/Day3/Day3 (5).jpeg",caption:"Day3: Augmented Reality and Virtual Reality (AR/VR)"
    },
     {
      url:"./assets/FDP/Day4/Day4 (1).jpeg",caption:"Day4: Artificial Intelligence"
    },
     {
      url:"./assets/FDP/Day4/Day4 (2).jpeg",caption:"Day4: Artificial Intelligence"
    },
     {
      url:"./assets/FDP/Day4/Day4 (3).jpeg",caption:"Day4: Artificial Intelligence"
    },
     {
      url:"./assets/FDP/Day4/Day4 (4).jpeg",caption:"Day4: Artificial Intelligence"
    },
     {
      url:"./assets/FDP/Day5/Day5 (1).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (2).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (3).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (4).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (5).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (6).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (7).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (8).jpeg",caption:"Day5: Bibliometric Analysis"
    },
     {
      url:"./assets/FDP/Day5/Day5 (9).jpeg",caption:"Day5: Bibliometric Analysis"
    }]
  },
   {
    id:2,title:"Emerging Interdisciplinary Technologies in Engineering 2.0",date:"2025-06-23",endDate:"2025-06-27",description:"The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, Punjab, successfully organized a five-day Faculty Development Program (FDP) titled “Emerging Interdisciplinary Technologies in Engineering 2.0” from June 23rd to June 27th, 2025. The program was attended by participants from both within and outside Chitkara University. The FDP aimed to provide in-depth theoretical understanding and hands-on exposure to some of the most rapidly and latest evolving interdisciplinary domains in engineering, such as (IoT), Python Programming, Machine Learning, (AI), Generative AI, Explainable AI (XAI), and Blockchain.The FDP was inaugurated by Prof. (Dr.) Rajneesh Talwar, Dean DICE, who also delivered multiple sessions throughout the program.",images:[ {
      url:"./assets/FDP/day0.jpeg",caption:"Poster"
    },
     {
      url:"./assets/fdp11.jpeg",caption:"Day 1: Introduction to IoT"
    },
     {
      url:"./assets/fdp12.jpeg",caption:"Day 2: Python Programming Workshop"
    },
     {
      url:"./assets/fdp13.jpeg",caption:"Day 3: Machine Learning Applications"
    },
     {
      url:"./assets/fdp14.jpeg",caption:"Day 4: AI and Generative AI"
    },
     {
      url:"./assets/fdp15.jpeg",caption:"Day 5: Blockchain & Wrap-Up"
    }]
  },
   {
    id:3,title:"Emerging Interdisciplinary Technologies in Engineering 3.0",date:"2026-06-29",endDate:"2026-07-03",description:'The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, successfully organized a Five-Day Faculty Development Program (FDP) on "Emerging Interdisciplinary Technologies in Engineering 3.0" from 29 June to 3 July 2026 in hybrid mode. The program was designed to provide faculty members, research scholars, postgraduate students, and industry professionals with comprehensive knowledge of emerging technologies through expert lectures, hands-on demonstrations, and practical learning experiences. The FDP witnessed the enthusiastic participation of 35 faculty members, research scholars, and academicians from various institutions across India, providing a vibrant platform for interdisciplinary learning, knowledge sharing, and academic collaboration.Day 1 (29 June 2026) was dedicated to Arduino and Raspberry Pi. The inaugural session, delivered by Dr. Manvinder Sharma, introduced participants to the fundamentals of embedded systems, Arduino, Raspberry Pi architecture, sensors, actuators, and the Internet of Things (IoT).In the afternoon session Dr. Manvinder Sharma, focused on the practical applications and use cases of Arduino through simulator-based demonstrations and hands-on activities. Participants gained practical exposure by developing introductory embedded system projects, thereby establishing a strong foundation in embedded systems and IoT technologies.Day 2 (30 June 2026) focused on Python Programming and Its Applications. Both sessions were conducted by Dr. Satyajit Anand, who introduced participants to Python programming fundamentals, data structures, and widely used libraries such as NumPy, Pandas, Matplotlib, and Scikit-learn. Through practical demonstrations, participants explored numerical computing, data preprocessing, data visualization, and machine learning concepts. The sessions also included the implementation of a Support Vector Machine (SVM) classification model, enabling participants to appreciate the significance of Python in data science, artificial intelligence, and engineering applications.Day 3 (1 July 2026) was devoted to Artificial Intelligence and AI Tools. The sessions, delivered by Prof. (Dr.) Rajneesh Talwar, provided participants with a comprehensive introduction to the principles of Artificial Intelligence, machine learning, intelligent systems, and their applications across diverse engineering domains. The resource person also demonstrated various AI tools and highlighted their practical utility in teaching, research, content generation, and decision-making. The interactive sessions enabled participants to understand the transformative potential of AI in academia and industry.Day 4 (2 July 2026) focused on Blockchain Technology, offering participants both conceptual understanding and practical insights. The morning session, "Introduction to Blockchain," was conducted by Prof. (Dr.) Rajneesh Talwar, who explained blockchain as a decentralized and distributed digital ledger that ensures transparency, security, and immutability of data. The session covered key concepts including the evolution of blockchain, centralized and decentralized systems, block architecture, cryptographic hashing, consensus mechanisms (Proof of Work and Proof of Stake), smart contracts, public and private blockchains, blockchain security, and future prospects. The afternoon session, "Applications of Blockchain," was delivered by Mr. Abhinav, Founder of Stringy, who demonstrated real-world applications of blockchain technology in sectors such as finance, healthcare, supply chain management, digital identity, and decentralized applications (DApps). The sessions effectively bridged theoretical concepts with practical industry applications.Day 5 (3 July 2026) concluded the FDP with sessions on Generative AI and Agentic AI, delivered by Prof. (Dr.) Sushil Narang, Dean–CSE AI. The morning session introduced participants to the fundamentals of Generative AI, Large Language Models (LLMs), prompt engineering, and AI-assisted content generation for education, research, and software development. The concluding session on Agentic AI and Its Applications explored the concept of autonomous AI agents capable of planning, reasoning, and executing complex tasks with minimal human intervention. The sessions also addressed emerging trends, ethical considerations, and the future impact of intelligent AI systems across various domains.The Faculty Development Program concluded with an interactive discussion, participant feedback, and a formal vote of thanks. With the active participation  academicians and researchers from institutions across India, the FDP served as an excellent platform for professional development, interdisciplinary collaboration, and the exchange of innovative ideas. Overall, the program successfully achieved its objective of enhancing participants understanding of emerging technologies by integrating theoretical knowledge with practical exposure. The FDP equipped participants with valuable insights into Embedded Systems, Internet of Things (IoT), Python Programming, Artificial Intelligence, Blockchain Technology, Generative AI, and Agentic AI, thereby strengthening their capabilities in teaching, research, innovation, and professional practice',images:[ {
      url:"./assets/FDP/FDP POSTER-JUNE2026.jpeg",caption:"Poster"
    },
     {
      url:"./assets/FDP/2026-S4-1.jpeg",caption:"Day 4: Introduction to AI"
    },
     {
      url:"./assets/FDP/2026-S4-2.jpeg",caption:"Day 4: AI and Generative AI"
    }]
  }],t=( {
    images:r,title:i
  })=> {
    const[a,s]=y.useState(0);
    return y.useEffect(()=> {
      const l=setInterval(()=> {
        s(u=>(u+1)%r.length)
      },3e3);
      return()=>clearInterval(l)
    },[r.length]),o.jsxs("div",
     {
      className:"relative h-64 overflow-hidden rounded-t-lg",children:[o.jsx("img",
       {
        src:r[a].url,alt:i,className:"w-full h-full object-cover transition-opacity duration-1000"
      }),o.jsx("div",
       {
        className:"absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-sm px-4 py-2",children:r[a].caption
      })]
    })
  },n=r=>new Date(r).toLocaleDateString("en-US",
   {
    year:"numeric",month:"long",day:"numeric"
  });
  return o.jsxs(o.Fragment,
   {
    children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"min-h-screen mx-auto pt-40 py-8 ",children:[o.jsx("h1",
       {
        className:"text-5xl font-semibold text-center mb-12",children:"Faculty Development Programme"
      }),o.jsx("div",
       {
        className:"max-w-7xl mx-auto px-4 py-8",children:o.jsx("div",
         {
          className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:e.map(r=>o.jsx("div",
           {
            className:"bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300",children:o.jsxs("div",
             {
              className:"p-6",children:[o.jsx("h3",
               {
                className:"text-xl font-semibold text-gray-900 mb-3",children:r.title
              }),o.jsxs("div",
               {
                className:"mb-4 text-sm text-gray-600",children:[n(r.date)," - ",n(r.endDate)]
              }),o.jsx(t,
               {
                images:r.images,title:r.title
              }),o.jsx("p",
               {
                className:"text-gray-700 text-sm leading-relaxed",children:r.description
              })]
            })
          },r.id))
        })
      })]
    }),o.jsx(et,
     {
      
    })]
  })
},Mr=[ {
  sno:4,name:"Smart India Hackathon",year:"2026",description:"The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, successfully organised the Internal Smart India Hackathon (SIH) 2026 on 12 September 2026, creating an exciting platform for young innovators to transform ideas into impactful solutions. Aligned with the SIH 2026 themes, the event brought together enthusiastic student teams to tackle real-world challenges through technology, creativity, interdisciplinary collaboration, and entrepreneurial thinking.1206 Students from different departments of the university registered for the event. From ideation to solution development, students demonstrated remarkable enthusiasm, technical skills, teamwork, and a strong commitment to building solutions that can create meaningful societal, environmental, and economic impact.The event was further enriched by the presence of distinguished speakers Dr. Naveen Babu, Pro Chancellor Academics; Dr. Nitya Parkash, CEO, Quality New Zealand Education; and Dr. Rajneesh Talwar, Professor and Dean, DICE. Their inspiring insights on innovation, emerging technologies, interdisciplinary education, global competencies, and hackathon-driven problem-solving motivated students to think boldly and turn challenges into opportunities. The Internal SIH 2026 reflects DICE’s commitment to nurturing future-ready innovators, entrepreneurs, and problem-solvers who can contribute to India’s journey towards a technology-driven and innovation-led future",images:["./assets/events/SIH26-1.1.jpg","./assets/events/SIH26-1.JPG","./assets/events/SIH26-2.1.JPG","./assets/events/SIH26-2.2.jpg","./assets/events/SIH26-2.JPG","./assets/events/SIH26-3.2.jpg","./assets/events/SIH26-4.jpg","./assets/events/SIH26-5.1.JPG"]
},
 {
  sno:3,name:"Smart India Hackathon",year:"2025",description:"The Department of Interdisciplinary Courses in Engineering (DICE) in Association with Institute Innovation council, organized an Internal Hackathon from 23rd to 25th September 2025 to identify and select the best teams for upcoming SMART INDIA HACKATHON. The event witnessed an overwhelming participation of around 1800 Students, showcasing their innovative ideas in both software and hardware categories. Students from diverse disciplines including CSE (Core), CSE (AI), CSE (AIML), ECE, Electrical, BBA, and BCA, Design Department actively participated, reflecting the true spirit of interdisciplinary collaboration.Projects were evaluated by a panel of expert judges, who assessed the teams on parameters such as innovation, technical feasibility, problem-solving approach, and implementation potential. The Hackathon served as a platform for students to demonstrate creativity, teamwork, and practical application of knowledge, while fostering a culture of innovation and entrepreneurship at the university.",images:["./assets/Hackathons/SMART_INDIA_HACKATHON (2).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (1).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (3).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (4).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (5).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (6).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (7).jpeg","./assets/Hackathons/SMART_INDIA_HACKATHON (8).jpeg"],videos:["/assets/hackathons/sih1.mp4","/assets/hackathons/sih2.mp4"]
},
 {
  sno:1,name:"Smart Cataloging Hackathon with Shopclues",year:"2024",description:`The Smart Cataloguing Hackathon, a collaboration between Dice Explore Lab and Shopclues, illuminated the critical role of cataloguing in today’s digital world. Guided by industry mentors and Dr. Rajneesh Talwar, students dove into website development with enthusiasm and purpose.

Over two days, the event buzzed with creativity and teamwork as participants refined their projects with expert feedback. The atmosphere was a mix of serious innovation and joyful camaraderie — games like 'Chinese Whisper' and a jamming session added lighthearted breaks.

On the final day, anticipation peaked during a crucial mentoring round. Selected teams presented their solutions, impressing judges with their skill and originality.

In the end, the top team was crowned, their success reflecting the event’s core spirit: collaboration, ingenuity, and resilience. The hackathon left behind a legacy of inspiration, motivating students to continue pushing boundaries in the evolving field of digital cataloguing.`,images:["./assets/Hackathons/SmartCatalogingHackathon/image (1).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (2).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (3).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (4).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (5).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (6).jpeg","./assets/Hackathons/SmartCatalogingHackathon/image (7).jpeg"],videos:["/assets/hackathons/hackverse2024.mp4"]
},
 {
  sno:2,name:"Sap Hackathon",year:"2024",description:`Chitkara University, (DICE) hosted the regional round of SAP national level Hackfest'24 on April 23, 2024. The event brought together students from various colleges and streams creating a vibrant atmosphere of innovation and collaboration with a focus on problem-solving and creativity,The hackfest'24 featured 3 themes : Crowd source disaster management , Green credit management , Empowering the future: Hacking solution for renewable energy.
There were 97 teams i.e around 380 students who participated in the event.
Event was inaugurated at Exploratorium where panel was welcomed by a big round of applause 
Dr. Rajneesh Talwar Dean DICE welcomed all the audience and judges. Mr. Rahul Sachdev director and head SAP university alliances program - India subcontinent SAP motivated students to participate in all such events and informed them about the selection procedure and final round to be held in july.  Dr.  Kuldeep Sharma made students familiar with the importance of hackathon and how the same will help them in placements. Six panels with each having one industry expert and one Academic expert were formed to look into the ideas being presented by the teams. Each team got 10 minutes for pitch and 5 minutes for question answers. The Chitkara University College Hackfest'24 in association with SAP served as a catalyst for creativity, collaboration, and problem-solving among students. It provided a platform for participants to apply their skills to real-world challenges, fostering innovation and entrepreneurship. The event also strengthened industry-academia partnerships and highlighted the importance of technology in addressing societal issues. The event not only encouraged innovation but also inspired participants to continue exploring new ideas and pushing the boundaries of technology.`,videoUrl:"",images:["./assets/Hackathons/SAP/SAP1.jpg","./assets/Hackathons/SAP/SAP2.jpg","./assets/Hackathons/SAP/SAP3.jpg","./assets/Hackathons/SAP/SAP4.jpg","./assets/Hackathons/SAP/SAP5.jpg","./assets/Hackathons/SAP/SAP6.jpg","./assets/Hackathons/SAP/SAP7.jpg","./assets/Hackathons/SAP/SAP8.jpg"]
},
 {
  sno:3,name:"Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board",year:"2023",description:"The Hackathon on “Solutions for Waste Reduction,” organized by DICE in association with PPCB, engaged students for two days of innovation and learning. Participants developed impactful projects addressing waste management and were evaluated on pitching, presentation, innovation, and feasibility by a distinguished panel including Mr. Rajeev Goyal, Er. Rohit Singla from PPCB, and Dr. Rajneesh Talwar, Dean, DICE. Dr. Madhu Chitkara, Pro Chancellor of Chitkara University, graced the occasion, inspiring everyone with her guidance. In the hardware category, Team Shubham and Anjani from Sant Longowal Institute of Engineering and Technology won first prize for their solution to prevent water contamination, while Team Vizion from Dronacharya College of Engineering and Team Falcons from Baba Banda Singh Bahadur Engineering College secured second and third prizes respectively. In the software category, Team Vikas Kumar Garg from Baba Farid College, Bathinda, earned first prize for their method to degrade PET plastic, followed by Team OBOT with their tree-planting initiative and Team DigiAccess with a solution for reducing food and paper waste. Dr. Madhu Chitkara presented awards to the winners, and all participants were felicitated with certificates and gifts. The hackathon inspired the next generation to create sustainable solutions and fostered a spirit of collaboration and technological innovation among everyone involved.",videoUrl:"",images:["./assets/Hackathons/Punjabpollution/p1.jpg","./assets/Hackathons/Punjabpollution/p2.jpg","./assets/Hackathons/Punjabpollution/p3.jpg","./assets/Hackathons/Punjabpollution/p4.jpg","./assets/Hackathons/Punjabpollution/p5.jpg","./assets/Hackathons/Punjabpollution/p6.jpg","./assets/Hackathons/Punjabpollution/p7.jpg","./assets/Hackathons/Punjabpollution/p8.jpg","./assets/Hackathons/Punjabpollution/p9.jpg","./assets/Hackathons/Punjabpollution/p10.jpg","./assets/Hackathons/Punjabpollution/p11.jpg","./assets/Hackathons/Punjabpollution/p12.jpg","./assets/Hackathons/Punjabpollution/p13.jpg","./assets/Hackathons/Punjabpollution/p14.jpg","./assets/Hackathons/Punjabpollution/p15.jpg","./assets/Hackathons/Punjabpollution/p16.jpg","./assets/Hackathons/Punjabpollution/p17.jpg","./assets/Hackathons/Punjabpollution/p18.jpg","./assets/Hackathons/Punjabpollution/p19.jpg","./assets/Hackathons/Punjabpollution/p20.jpg","./assets/Hackathons/Punjabpollution/p21.jpg","./assets/Hackathons/Punjabpollution/p22.jpg","./assets/Hackathons/Punjabpollution/p23.jpg","./assets/Hackathons/Punjabpollution/p24.jpg","./assets/Hackathons/Punjabpollution/p25.jpg","./assets/Hackathons/Punjabpollution/p26.jpg"]
}];
function _m() {
  const[e,t]=y.useState(()=>Mr.map(()=>0));
  y.useEffect(()=> {
    const r=setInterval(()=> {
      t(i=>i.map((a,s)=> {
        var u;
        const l=Mr[s].images.length+(((u=Mr[s].videos)==null?void 0:u.length)||0);
        return(a+1)%l
      }))
    },6e3);
    return()=>clearInterval(r)
  },[]);
  const n=(r,i)=> {
    var s;
    const a=r.images.length;
    return(s=r.videos)!=null&&s.length,i<a? {
      type:"image",src:r.images[i]
    }
    : {
      type:"video",src:r.videos[i-a]
    }
  };
  return o.jsxs(o.Fragment,
   {
    children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"pt-32 px-6 lg:px-20 flex flex-col gap-y-24 pb-32",children:[o.jsxs("div",
       {
        className:"text-center max-w-4xl mx-auto",children:[o.jsx("h1",
         {
          className:"text-4xl md:text-5xl font-bold mb-4",children:"Hackathons"
        }),o.jsx("p",
         {
          className:"text-lg text-gray-700",children:"We mentor, support, and guide students through hackathons."
        })]
      }),Mr.map((r,i)=> {
        var s,l;
        const a=n(r,e[i]);
        return o.jsxs("div",
         {
          className:`flex flex-col lg:flex-row ${i%2!==0?"lg:flex-row-reverse":""} items-center gap-12`,children:[o.jsxs("div",
           {
            className:"lg:w-1/2 flex flex-col gap-6",children:[o.jsx("div",
             {
              className:"rounded-xl overflow-hidden shadow-lg",children:a.type==="image"?o.jsx("img",
               {
                src:a.src,alt:`${r.name} media`,className:"w-full h-[500px] object-cover"
              }):o.jsx("video",
               {
                src:a.src,className:"w-full h-[500px] object-cover",autoPlay:!0,muted:!0,loop:!0,playsInline:!0
              })
            }),r.images.length+(((s=r.videos)==null?void 0:s.length)||0)>1&&o.jsx("div",
             {
              className:"flex justify-center gap-2",children:[...Array(r.images.length+(((l=r.videos)==null?void 0:l.length)||0))].map((u,c)=>o.jsx("button",
               {
                onClick:()=> {
                  t(m=> {
                    const f=[...m];
                    return f[i]=c,f
                  })
                },className:`h-2 rounded-full transition-all ${e[i]===c?"w-8 bg-blue-600":"w-2 bg-gray-300 hover:bg-gray-400"}`
              },c))
            })]
          }),o.jsxs("div",
           {
            className:"lg:w-1/2 text-left",children:[o.jsx("h2",
             {
              className:"text-3xl font-semibold mb-2",children:r.name
            }),o.jsxs("p",
             {
              className:"text-gray-600 mb-1 italic",children:["Date: ",r.year]
            }),r.organizedBy&&o.jsxs("p",
             {
              className:"text-gray-600 mb-1",children:[o.jsx("span",
               {
                className:"font-medium",children:"Organized by:"
              })," ",r.organizedBy]
            }),r.venue&&o.jsxs("p",
             {
              className:"text-gray-600 mb-1",children:[o.jsx("span",
               {
                className:"font-medium",children:"Venue:"
              })," ",r.venue]
            }),r.participation&&o.jsxs("p",
             {
              className:"text-gray-600 mb-3",children:[o.jsx("span",
               {
                className:"font-medium",children:"Achievement:"
              })," ",r.participation]
            }),r.description&&o.jsx("p",
             {
              className:"text-lg text-gray-700",children:r.description
            })]
          })]
        },r.sno)
      })]
    })]
  })
}
const Lm=[ {
  id:1,name:"E-Bike",funding:"₹200000",department:"",sponsor:"NewGen IEDC",sponsorLink:"https://newgeniedc.chitkara.edu.in/project/e-bike/",year:"",description:"",mentor:"Dr. Rajneesh Talwar",status:"Completed",mediaType:"image",mediaUrls:["./assets/fundebike1.jpg","./assets/fundebike2.jpg","./assets/fundebike3.jpg"],projectLink:""
},
 {
  id:2,name:"Cold Storage",funding:"₹150000",department:"",sponsor:"NewGen IEDC",sponsorLink:"https://newgeniedc.chitkara.edu.in/project/cold-storage-robot/",year:"",description:"",status:"Completed",mentor:"Dr. Rajneesh Talwar",mediaUrls:["./assets/ideathon_cold_storage_01.mp4"],mediaType:"video"
},
 {
  id:3,name:"AI-Driven Precision Farming with IoT and GIS",funding:"₹650000",department:"",sponsor:"Awadh IIT Ropar-TIF",sponsorLink:"",year:"",description:"",status:"Ongoing",mentor:"Dr. Rajneesh Talwar",mediaUrls:["./assets/funding2.jpg"],mediaType:"image"
},
 {
  id:4,name:"Affordable Remote/Voice Control Smart Wheelchair",funding:"₹150000",department:"",sponsor:"NewGen IEDC",sponsorLink:"https://newgeniedc.chitkara.edu.in/project/affordable-remote-voice-control-smart-wheelchair/",year:"",description:"",status:"Ongoing",mentor:"Dr. Rajneesh Talwar",mediaUrls:["./assets/funding3.jpeg"],mediaType:"image"
}];
function Hm( {
  images:e
}) {
  const[t,n]=y.useState(0);
  return y.useEffect(()=> {
    const r=setInterval(()=> {
      n(i=>(i+1)%e.length)
    },2e3);
    return()=>clearInterval(r)
  },[e.length]),o.jsx("img",
   {
    src:e[t],alt:`Slideshow ${t+1}`,className:"w-32 h-20 object-cover rounded transition-opacity duration-700"
  })
}
function zm() {
  const[e,t]=y.useState(null),n=y.useRef();
  return y.useEffect(()=> {
    function r(i) {
      n.current&&!n.current.contains(i.target)&&t(null)
    }
    return e?document.addEventListener("mousedown",r):document.removeEventListener("mousedown",r),()=> {
      document.removeEventListener("mousedown",r)
    }
  },[e]),o.jsxs(o.Fragment,
   {
    children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"pt-32 px-6 lg:px-20",children:[o.jsx("h1",
       {
        className:"text-4xl font-bold mb-8 text-center",children:"Funded Projects"
      }),o.jsx("div",
       {
        className:"overflow-x-auto rounded-xl shadow-md",children:o.jsxs("table",
         {
          className:"min-w-full bg-white",children:[o.jsx("thead",
           {
            children:o.jsxs("tr",
             {
              className:"bg-red-600 text-white",children:[o.jsx("th",
               {
                className:"text-left p-4",children:"S.No."
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Project Name"
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Funding"
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Funding Agency"
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Mentor/PI"
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Status"
              }),o.jsx("th",
               {
                className:"text-left p-4",children:"Media"
              })]
            })
          }),o.jsx("tbody",
           {
            children:Lm.map((r,i)=>o.jsxs("tr",
             {
              className:"border-b hover:bg-red-100 cursor-pointer",onClick:()=>t(r),children:[o.jsx("td",
               {
                className:"p-4",children:i+1
              }),o.jsx("td",
               {
                className:"p-4",children:r.name
              }),o.jsx("td",
               {
                className:"p-4",children:r.funding
              }),o.jsxs("td",
               {
                className:"p-4",children:[o.jsx("div",
                 {
                  children:r.sponsor
                }),r.sponsorLink&&o.jsx("a",
                 {
                  href:r.sponsorLink,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 text-sm underline block",onClick:a=>a.stopPropagation(),children:"Visit Site"
                })]
              }),o.jsx("td",
               {
                className:"p-4",children:r.mentor
              }),o.jsx("td",
               {
                className:"p-4",children:r.status==="Ongoing"?o.jsx("span",
                 {
                  className:"inline-block px-2 py-1 text-xs font-semibold bg-yellow-200 text-yellow-800 rounded",children:"Ongoing"
                }):o.jsx("span",
                 {
                  className:"inline-block px-2 py-1 text-xs font-semibold bg-green-200 text-green-800 rounded",children:"Completed"
                })
              }),o.jsx("td",
               {
                className:"p-4",children:r.mediaUrls&&r.mediaUrls.length>0?r.mediaType==="video"?o.jsx("div",
                 {
                  className:"w-32 h-20 flex items-center justify-center bg-gray-100 rounded",children:o.jsx("svg",
                   {
                    xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6 text-red-500",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",
                     {
                      strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
                    })
                  })
                }):r.mediaType==="link"?o.jsx("a",
                 {
                  href:r.mediaUrls[0],target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 underline",onClick:a=>a.stopPropagation(),children:"View Link"
                }):o.jsx(Hm,
                 {
                  images:r.mediaUrls
                }):o.jsx("span",
                 {
                  className:"text-gray-500",children:"N/A"
                })
              })]
            },r.id))
          })]
        })
      }),e&&o.jsx("div",
       {
        className:"fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50",children:o.jsxs("div",
         {
          ref:n,className:"bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 relative",children:[o.jsx("button",
           {
            onClick:()=>t(null),className:"absolute top-2 right-3 text-gray-500 text-2xl hover:text-red-500",children:"×"
          }),o.jsx("h2",
           {
            className:"text-2xl font-bold mb-2",children:e.name
          }),o.jsxs("p",
           {
            className:"text-gray-600 mb-1",children:[o.jsx("strong",
             {
              children:"Funding:"
            })," ",e.funding]
          }),o.jsxs("p",
           {
            className:"text-gray-600 mb-1",children:[o.jsx("strong",
             {
              children:"Sponsor:"
            })," ",e.sponsor,e.sponsorLink&&o.jsx("a",
             {
              href:e.sponsorLink,target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 text-sm underline ml-2",children:"Visit Site"
            })]
          }),o.jsxs("p",
           {
            className:"text-gray-600 mb-1",children:[o.jsx("strong",
             {
              children:"Mentor/PI:"
            })," ",e.mentor]
          }),o.jsxs("p",
           {
            className:"text-gray-600 mb-1",children:[o.jsx("strong",
             {
              children:"Status:"
            })," ",e.status==="Ongoing"?o.jsx("span",
             {
              className:"inline-block px-2 py-1 text-xs font-semibold bg-yellow-200 text-yellow-800 rounded",children:"Ongoing"
            }):o.jsx("span",
             {
              className:"inline-block px-2 py-1 text-xs font-semibold bg-green-200 text-green-800 rounded",children:"Completed"
            })]
          }),o.jsx("p",
           {
            className:"text-gray-700 mt-4",children:e.description
          }),e.mediaUrls&&e.mediaUrls.length>0&&o.jsx("div",
           {
            className:"mt-4 space-y-4",children:e.mediaType==="video"?e.mediaUrls.map((r,i)=>o.jsx("video",
             {
              src:r,controls:!0,className:"w-full max-h-96 rounded object-contain"
            },i)):e.mediaType==="link"?o.jsx("a",
             {
              href:e.mediaUrls[0],target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 underline",children:"Open Link"
            }):o.jsx("div",
             {
              className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:e.mediaUrls.map((r,i)=>o.jsx("img",
               {
                src:r,alt:`${e.name} ${i+1}`,className:"max-w-full max-h-96 rounded object-contain"
              },i))
            })
          })]
        })
      })]
    })]
  })
}
const Um=[ {
  title:"REV Expo 2025",date:"2025-03-08",content:"The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University, Punjab, organized an educational visit for students from various engineering disciplines on March 8, 2025, to the Renewable Energy and Electric Vehicle (REV) Expo 2025 in Chandigarh. Dr. Rajneesh Talwar, Professor and Dean of DICE, along with faculty members, led a group of 60+ students to gain practical exposure to emerging technologies in sustainable energy and electric mobility. During the visit, students explored the latest advancements in electric vehicles, solar panels, IoT-based solar management systems, batteries and battery management system solutions.",image_url:"./assets/events/2025-03-08-RevExpo.jpg"
},
 {
  title:"MachAuto Expo Visit",date:"2025-02-22",content:"Department of Interdisciplinary Courses in Engineering (DICE) organized an educational trip to Machautoexpo 2025 at Ludhiana on 22-02-2025. The visit aimed at exposing students to the latest advancements in engineering, manufacturing, and automation technologies. Dr. Rajneesh Talwar, Professor and Dean of DICE, along with students from various engineering branches, participated in the visit, making it an enriching learning experience. Machautoexpo 2025 showcased a wide range of emerging technologies, including Robotics, Automation, Industrial IoT (IIoT), Advance Manufacturing Technologies and 3D printing.",image_url:"./assets/national_events/2025-02-22-machauto-expo.jpg"
},
 {
  title:"Chitkara University Secures Prestigious Funding for AI-Smart Farming Project",date:"2024-01-01",content:'The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, has achieved a significant milestone with its project, "AI-Smart Farming using IoT and GIS," receiving esteemed funding from Indian Institute of Technology, Ropar. Among numerous submissions from across India, the project was recognised as one of the top four. The distinguished honour was conferred at IIT Ropar upon Dr. Rajneesh Talwar, Dean, and Dr. Manvinder Sharma, Associate Professor, DICE, in the presence of Dr. Madhu Chitkara, Pro-Chancellor, Chitkara University. The award was presented by Keshav Hingonia, IAS, Punjab, and Dr. Jatinder Kaur Arora, Former Executive Director, PSCST.',image_url:"./assets/iit_ropar_ai_smart_farming.jpg"
},
 {
  title:"Chitkara University Represents Punjab at Bharatiya Vigyan Sammelan 2023",date:"2023-12-21",content:"From December 21 to 24, 2023, the 6th Bharatiya Vigyan Sammelan and Expo, jointly organized by Vijnana Bharati and the Government of Gujarat, took place in Ahmedabad. Dr. Rajneesh Talwar, Dean of the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University, was invited as a judge and represented both the university and the state of Punjab as the 'State Coordinator'. At the event, Dr. Talwar shared his valuable insights with participants, thought leaders, and organizers. The Bharatiya Vigyan Sammelan showcased a diverse range of activities, including a themed conference, a science exhibition, and interactive sessions with scientists from India and abroad. BVS 2023 aimed to provide an excellent platform for integrating and showcasing Indian traditional practices, grassroots innovations, and contributions of common people in science, alongside the scientific contributions of researchers and scientists in contemporary science. The event welcomed scientists, researchers, academicians, technocrats, grassroots innovators, farmers, artisans, and students to share their research, scientific innovations, and creative ideas aimed at providing sustainable solutions for the country's problems. Dr. Talwar's participation underscored Chitkara University's commitment to promoting scientific advancements and fostering collaboration in the field of science and technology.",image_url:"./assets/BlogPageImg7.png"
},
 {
  title:"Innovative Endeavors: DICE Technovation Project Exhibition at Chitkara University",date:"2023-12-13",content:"On December 13, 2023, DICE at Chitkara University, Punjab, organized a Project Exhibition titled DICE Technovation: A Step Towards Innovations at Alpha Zone, Chitkara University. The event, graced by Mr. Jogvinder Singh, M.D., and Mr. Gagan from Solitarie Infosystems Pvt. Ltd., showcased 60 projects from first-year students, attracting over 500 participants. Projects featured advanced technologies such as IoT, Li-Fi, and Machine Learning, reflecting the students' dedication to innovation. Participants presented their ideas, designs, and prototypes, fostering collaboration and knowledge exchange within the engineering community. Under the leadership of Dr. Rajneesh Talwar, the Project Exhibition celebrated innovation and provided invaluable exposure to real-world engineering challenges. The event's success underscored the talent, creativity, and collaborative spirit of the engineering community at Chitkara University.",image_url:"./assets/BlogPageImg6.png"
},
 {
  title:"Blockbash Workshop: Unlocking the Power of Blockchain at Chitkara University",date:"2023-11-23",content:"In collaboration with the 3rd Year Computer Science Engineering (CSE) department, the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a two-day workshop titled Blockbash Workshop on November 23 and 24, 2023. The workshop, inaugurated by Dr. Rajneesh Talwar, Dean of DICE, and Dr. Rupali Gill, Dean of 3rd Year CSE, aimed to equip students with the fundamentals of blockchain technology. Led by Vinayak Kalra from Crewsphere ICP India Hub, the workshop provided a comprehensive introduction to blockchain technology, emphasizing its decentralized and distributed nature. Students were guided through the Motoko playground on GitHub, learning to create smart contracts and decentralized applications step by step. Upon completion of the workshop, students received certification from Crewsphere ICP India Hub, accrediting them as Level-1 Blockchain Developers. Mentors continued to support students in their blockchain projects through online interactions on platforms like Google Meet. Additionally, each participant received coupons worth Rs 1000/- to aid in their projects, with winning teams standing a chance to win up to Rs 25,000/- upon project submission. The Blockbash Workshop not only empowered students with blockchain development skills but also provided them with the resources and support needed to pursue their blockchain projects effectively.",image_url:"./assets/BlogPageImg5.png"
},
 {
  title:"Empowering Minds: Exploring Machine Learning Workshop at Chitkara University",date:"2023-11-16",content:"On November 16, 2023, the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a workshop titled Exploring Machine Learning. Led by Dr. Satyajit Anand, an expert in the field, the workshop aimed to provide attendees with a comprehensive understanding of machine learning and its practical applications. Prof (Dr.) Rajneesh Talwar, Dean of DICE, commenced the event with an insightful introduction highlighting the significance of machine learning in today's technological landscape. Dr. Anand's presentation covered core machine learning concepts, types, and real-world applications across various industries. Attendees were guided through practical implementation, including dataset handling, data visualization, and model building. The workshop fostered open dialogue, encouraging participants to explore further in the field of machine learning. It was a significant step in nurturing a culture of continuous learning and innovation within the university.",image_url:"./assets/BlogPageImg4.png"
},
 {
  title:"TechQuake 2023: A Hackathon Extravaganza at Chitkara University",date:"2023-10-07",content:"DICE, the student-led innovation hub at Chitkara University, sent a team of six students to participate in TechQuake 2023, a prestigious hackathon event. Over the course of two days, participants collaborated to develop innovative solutions to societal challenges. The event featured keynote speeches, presentations on Open Innovation and the United Nations' Sustainable Development Goals, and group discussions. Chitkara University's teams, Impact Catalyst and Team Innovation Invincibles, impressed judges with their projects, with Team Innovation Invincibles receiving the Award of Honour. TechQuake 2023 underscored the dedication of DICE at Chitkara University to fostering innovation and driving positive change.",image_url:"./assets/BlogPageImg2.png"
},
 {
  title:"Exploring Machine Learning Applications Workshop at Chitkara University",date:"2023-10-07",content:"The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University hosted a workshop titled Exploring Machine Learning on October 7, 2023. Led by Prof (Dr.) Rajneesh Talwar, the event highlighted the importance of machine learning in today's technology landscape. Dr. Satyajit Anand, an expert in the field, guided participants through various aspects of machine learning, including dataset handling, data visualization, and model building. The interactive session concluded with attendees feeling inspired to delve deeper into the field.",image_url:"./assets/BlogPageImg1.png"
}],Fm=()=>o.jsxs("div",
 {
  className:"Blogs",children:[o.jsx(He,
   {
    
  }),o.jsxs("div",
   {
    className:"w-[90%] mx-auto px-4 py-8 pt-40",children:[o.jsx("h1",
     {
      className:"text-5xl font-bold mb-8 text-center",children:"Industrial visits"
    }),Um.map((e,t)=>o.jsx("div",
     {
      className:"flex flex-col md:flex-row items-center my-24 gap-x-24",children:t%2===0?o.jsxs(o.Fragment,
       {
        children:[o.jsx("div",
         {
          className:"md:w-1/3 mr-4",children:o.jsx("img",
           {
            src:e.image_url,alt:"Blog Image",className:"w-full h-[300px] rounded-md shadow-md"
          })
        }),o.jsxs("div",
         {
          className:"md:w-2/3",children:[o.jsx("h2",
           {
            className:"text-2xl font-semibold mb-2",children:e.title
          }),o.jsx("p",
           {
            className:"text-gray-700",children:e.content
          })]
        })]
      }):o.jsxs(o.Fragment,
       {
        children:[o.jsxs("div",
         {
          className:"md:w-2/3",children:[o.jsx("h2",
           {
            className:"text-2xl font-semibold mb-2",children:e.title
          }),o.jsx("p",
           {
            className:"text-gray-700",children:e.content
          })]
        }),o.jsx("div",
         {
          className:"md:w-1/3 ml-4",children:o.jsx("img",
           {
            src:e.image_url,alt:"Blog Image",className:"w-full h-[300px] rounded-md shadow-md"
          })
        })]
      })
    },t))]
  }),o.jsx(et,
   {
    
  })]
}),Bm="/DICE-WEBSITE/assets/DiceVid3-DFfEgahO.mp4",_l=[];
function Vm() {
  return o.jsxs("div",
   {
    className:"Events",children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"container mx-auto pt-24 py-8 p-4",children:[o.jsx("h1",
       {
        className:"text-4xl font-semibold mb-12 sm:text-5xl text-center",children:"Upcoming Events"
      }),o.jsx("div",
       {
        className:"bg-black text-white py-6 overflow-hidden",children:o.jsx("div",
         {
          className:"relative w-full",children:o.jsxs("div",
           {
            className:"flex animate-marquee space-x-12",children:[o.jsx("span",
             {
              className:"text-lg font-semibold whitespace-nowrap",children:"Python · Arduino Uno · Raspberry Pi Workshops | Join & Build: Autonomous Grass Cutter · Drone-Based Campus Survey · E-Bike BLDC Motor Installation · Voice-Controlled Wheelchair · Smart Voice-Controlled Curtains · Smart Interacting Humanoid · Smart Vending Machine · DICE Mobile App — Interested students are welcome to participate!"
            }),o.jsx("span",
             {
              className:"text-lg font-semibold whitespace-nowrap",children:"Python · Arduino Uno · Raspberry Pi Workshops | Join & Build: Autonomous Grass Cutter · Drone-Based Campus Survey · E-Bike BLDC Motor Installation · Voice-Controlled Wheelchair · Smart Voice-Controlled Curtains · Smart Interacting Humanoid · Smart Vending Machine · DICE Mobile App — Interested students are welcome to participate!"
            })]
          })
        })
      }),_l.length===0?o.jsx("p",
       {
        className:"text-2xl pt-10 text-center",children:"For Parctipation in the following events you may contact Ms. Navneet ( Ph no: 8146939181 )"
      }):o.jsx("div",
       {
        className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:_l.map((e,t)=>o.jsxs("div",
         {
          className:"border border-black hover:shadow-blue-300 shadow-xl rounded-lg p-6 duration-500 hover:scale-105",children:[o.jsxs("div",
           {
            className:"h-[450px] sm:h-[400px]",children:[o.jsx("h2",
             {
              className:"text-xl font-semibold mb-4",children:e.eventName
            }),o.jsx("p",
             {
              className:"text-3xl mb-2",children:o.jsx("strong",
               {
                children:e.name
              })
            }),o.jsxs("p",
             {
              className:"text-gray-600 mb-2",children:[o.jsx("strong",
               {
                children:"Date:"
              })," ",e.eventDate]
            }),o.jsx("p",
             {
              className:"text-gray-600 mb-2",children:e.eventDetail
            })]
          }),o.jsx("div",
           {
            className:"mt-8",children:o.jsx("a",
             {
              href:e.EventFormLink,target:"_blank",rel:"noopener noreferrer",className:"bg-black text-white py-2 px-8 rounded",children:"Register"
            })
          })]
        },t))
      })]
    }),o.jsxs("div",
     {
      className:"container mx-auto pt-12",children:[o.jsx("h1",
       {
        className:"text-4xl font-semibold mb-12 sm:text-5xl text-center",children:"Events"
      }),o.jsx("div",
       {
        children:o.jsx(dd,
         {
          
        })
      }),o.jsxs("div",
       {
        className:"w-full flex flex-col md:flex-row items-center justify-center mb-28",children:[o.jsxs("div",
         {
          className:"md:w-1/2 p-4",children:[o.jsx("h1",
           {
            className:"text-3xl sm:text-4xl font-semibold mb-8",children:"Some glimpse of our past events"
          }),o.jsx("p",
           {
            className:"text-gray-500 text-md sm:text-lg",children:"Embark on a visual journey through our past events, presented in a captivating video. Each scene offers a glimpse into our history, unfolding like a storybook. Experience our triumphs, setbacks, and the unfolding of time through dynamic imagery and narration. Dive into our narrative, where every frame reveals a piece of our collective heritage. Showcasing vibrant collaboration among students and faculty from diverse fields. Through projects, competitions, and industry engagements, DICE fosters innovation and cross-disciplinary learning, preparing students for dynamic career paths aligned with the evolving demands of the industry."
          })]
        }),o.jsx("div",
         {
          className:"md:w-1/2 flex items-center justify-center p-2",children:o.jsx("video",
           {
            src:Bm,className:"rounded-full w-[320px] h-[520px] object-cover shadow-2xl",autoPlay:!0,muted:!0,loop:!0
          })
        })]
      })]
    }),o.jsx(mr,
     {
      
    }),o.jsx(et,
     {
      
    })]
  })
}
function Wm() {
  const {
    eventId:e
  }
  =yf(),t=JSON.parse(decodeURIComponent(e)),[n,r]=y.useState( {
    name:"",email:"",rollno:"",hostllerOrDayScholar:"",mobile:"",branch:"",semester:""
  }),i=l=> {
    const {
      name:u,value:c
    }
    =l.target;
    r( {
      ...n,[u]:c
    })
  },a=async l=> {
    if(l.preventDefault(),!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.email)) {
      alert("Please enter a valid email address.");
      return
    }
    if(!n.email.endsWith("@chitkara.edu.in")) {
      alert("Please enter an email from @chitkara.edu.in domain.");
      return
    }
    const c=new FormData;
    for(let f in n)c.append(f,n[f]);
    const m=`${t.scriptUrl}`;
    try {
      const f=await fetch(m,
       {
        method:"POST",mode:"no-cors",body:c
      });
      alert("Registration successful"),r( {
        name:"",email:"",rollno:"",hostllerOrDayScholar:"",mobile:"",branch:"",semester:""
      })
    }
    catch(f) {
      console.error("Error submitting form",f),alert("Error submitting form")
    }
  },s=[ {
    label:"Name",name:"name",type:"text"
  },
   {
    label:"Email",name:"email",type:"email"
  },
   {
    label:"Roll Number",name:"rollno",type:"text"
  },
   {
    label:"Hostller / Day Scholar",name:"hostllerOrDayScholar",type:"text"
  },
   {
    label:"Mobile Number",name:"mobile",type:"text"
  },
   {
    label:"Branch",name:"branch",type:"text"
  },
   {
    label:"Semester",name:"semester",type:"text"
  }];
  return o.jsxs("div",
   {
    className:"bg-gray-200 flex flex-col items-center justify-center",children:[o.jsx("img",
     {
      src:co,alt:"dice logo"
    }),o.jsxs("div",
     {
      className:"flex flex-col items-center justify-center mb-16",children:[o.jsx("p",
       {
        className:"text-[35px] sm:text-[60px] ",children:"Register here for:"
      }),o.jsx("p",
       {
        className:"text-xl sm:text-2xl ",children:t.eventName
      })]
    }),o.jsx("div",
     {
      className:"w-full flex flex-col-reverse sm:flex-row px-2 gap-y-20 justify-center",children:o.jsxs("form",
       {
        className:"form sm:w-[60%] flex flex-col gap-y-10",onSubmit:a,children:[s.map((l,u)=>o.jsxs("div",
         {
          className:"flex flex-col",children:[o.jsxs("div",
           {
            className:"flex flex-col gap-y-4",children:[o.jsxs("p",
             {
              className:" text-lg flex items-center",children:[o.jsx("span",
               {
                className:"text-gray-600 mr-5 text-sm",children:u+1
              }),l.label]
            }),o.jsx("input",
             {
              placeholder:`${l.label} *`,type:l.type,name:l.name,value:n[l.name],onChange:i,className:"outline-none border-none bg-transparent ml-7 text-lg "
            })]
          }),o.jsx("div",
           {
            className:"w-[90%] h-[1px] bg-gray-600 my-6"
          })]
        },u)),o.jsx("button",
         {
          type:"submit",className:" font-semibold border-2 border-black my-6 w-full sm:w-[200px] h-[50px] rounded-full transition-all duration-300 hover:bg-blue-500 hover:border-gray-200 hover:shadow-2xl hover:text-white cursor-pointer",children:"Submit"
        })]
      })
    })]
  })
}
function $m( {
  projects:e
}) {
  const t=[3,5];
  return o.jsx("div",
   {
    className:"p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:e.map((n,r)=>o.jsxs("div",
     {
      className:"rounded-2xl shadow-lg p-4 border border-gray-200 bg-white",children:[n.images&&n.images.length>0&&o.jsx(Km,
       {
        images:n.images,title:n.title||`Project ${r}`,largeDisplay:t.includes(n.id)
      }),o.jsx("h2",
       {
        className:"text-xl font-bold mb-2",children:n.title||"Untitled Project"
      }),o.jsx("p",
       {
        className:"text-sm text-gray-600 mb-2",children:n.description||"No description provided."
      }),o.jsx(Gm,
       {
        specs:n.specs
      }),o.jsxs("div",
       {
        className:"mb-2 flex items-center gap-2",children:[o.jsx("span",
         {
          className:"font-medium",children:"SDGs:"
        }),o.jsx("div",
         {
          className:"flex flex-wrap gap-2",children:n.sdgs.map((i,a)=>o.jsxs("span",
           {
            className:"text-xs bg-blue-100 text-blue-800 font-semibold px-2.5 py-0.5 rounded",children:["SDG ",i]
          },a))
        })]
      }),o.jsx("div",
       {
        className:"mt-2",children:n.sdg_explanation.map((i,a)=>o.jsx("p",
         {
          className:"text-xs text-gray-500 mb-1",children:i
        },a))
      })]
    },r))
  })
}
function Km( {
  images:e,title:t,largeDisplay:n
}) {
  const[r,i]=y.useState(0),[a,s]=y.useState(!1),l=m=>i(m),u=m=>m.toLowerCase().endsWith(".mp4");
  y.useEffect(()=> {
    const m=setInterval(()=> {
      i(f=>(f+1)%e.length)
    },4e3);
    return()=>clearInterval(m)
  },[e.length]);
  const c=n?"h-50":"h-48";
  return o.jsxs("div",
   {
    className:"relative mb-4",children:[o.jsx("div",
     {
      onClick:()=>s(!0),className:"cursor-pointer",children:u(e[r])?o.jsx("video",
       {
        src:e[r],className:`w-full ${c} object-cover rounded-xl`,muted:!0,autoPlay:!0,loop:!0
      }):o.jsx("img",
       {
        src:e[r],alt:`${t} - image ${r+1}`,className:`w-full ${c} object-cover rounded-xl`
      })
    }),e.length>1&&o.jsx("div",
     {
      className:"absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2",children:e.map((m,f)=>o.jsx("button",
       {
        onClick:()=>l(f),className:`w-2.5 h-2.5 rounded-full ${f===r?"bg-blue-600":"bg-gray-300"}`
      },f))
    }),a&&o.jsx("div",
     {
      className:"fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center",onClick:()=>s(!1),children:u(e[r])?o.jsx("video",
       {
        src:e[r],className:"max-w-full max-h-full rounded-xl",controls:!0,autoPlay:!0
      }):o.jsx("img",
       {
        src:e[r],alt:`${t} - enlarged`,className:"max-w-full max-h-full rounded-xl"
      })
    })]
  })
}
function Gm( {
  specs:e
}) {
  const[t,n]=y.useState(!1);
  return!e||e.length===0?null:o.jsxs("div",
   {
    className:"mb-2",children:[o.jsx("button",
     {
      className:"text-sm font-medium text-left w-full text-blue-700 hover:underline",onClick:()=>n(!t),children:t?"Hide Specs":"Show Specs"
    }),t&&o.jsx("ul",
     {
      className:"mt-1 text-sm list-disc list-inside text-gray-700",children:e.map((r,i)=>o.jsxs("li",
       {
        children:[o.jsxs("span",
         {
          className:"font-semibold",children:[r.spec,":"]
        })," ",r.desc]
      },i))
    })]
  })
}
const Ym=[ {
  id:7,title:"E-Bike",description:"A retrofitted old fuel-based bike, converted into an electric bike for sustainable and cost-effective transportation.",specss:"Range: 100 Km (per charge), Top Speed: 90+ Km/h, BLDC Hub Motor (60-72V, 2000W,)",specs:[ {
    spec:"Battery",desc:"60-72V, 42Ah (Li-Ion), 120 Km/Charge (Range)"
  },
   {
    spec:"BLDC Hub Motor",desc:"60-72V, 2KW, 17', 80-90 Km/H (Speed)"
  },
   {
    spec:"BLDC Controller",desc:"60-72V, 2KW"
  }],sdgs:[7,9,13],sdg_explanation:["7 (Affordable and Clean Energy): Promotes clean, electric-powered mobility.","9 (Industry, Innovation and Infrastructure): Represents innovation in sustainable vehicle retrofitting.","13 (Climate Action): Reduces carbon emissions through EV conversion."],images:["./assets/projects/e-bike-0.jpg","./assets/projects/e-bike-1.jpg","./assets/projects/e-bike-riding-0.mp4","./assets/projects/e-bike-2.mp4"]
},
 {
  id:6,title:"Solar Tricycle",description:"A solar-powered wheelchair/tricycle hybrid that provides sustainable mobility for differently-abled individuals in off-grid areas.",specs:[],sdgs:[3,7,10],sdg_explanation:["3 (Good Health and Well-being): Enhances mobility and well-being for users.","7 (Affordable and Clean Energy): Uses solar power to provide sustainable transport.","10 (Reduced Inequalities): Improves accessibility for people with disabilities."],images:["./assets/projects/wheelchair-tricycle-0.jpg","./assets/projects/wheelchair-tricycle-1.jpg","./assets/projects/solar-wheel-chair-riding-0.mp4"]
},
 {
  id:4,title:"IoT enabled Curtains",description:"Smart curtains that can be controlled via mobile or voice, designed for convenience, energy efficiency, and accessibility.",specs:[],sdgs:[7,9,11],sdg_explanation:["7 (Affordable and Clean Energy): Helps reduce power usage via natural light optimization.","9 (Industry, Innovation and Infrastructure): Smart home tech application.","11 (Sustainable Cities and Communities): Increases home automation and accessibility."],images:["./assets/projects/iot-curtains.jpg","./assets/projects/Curtains.mp4"]
},
 {
  id:2,title:"Smart LED Matrix Notice Board",description:"An IoT-enabled LED display board for real-time announcements in schools, public places, and offices.",specs:[],sdgs:[4,9,11],sdg_explanation:["4 (Quality Education): Improves communication in educational spaces.","9 (Industry, Innovation and Infrastructure): Applies smart display tech.","11 (Sustainable Cities and Communities): Enhances information access in public areas."],images:["./assets/projects/electric-matrix-notice-board.jpg","./assets/projects/smart-led-sign.mp4"]
},
 {
  id:6,title:"Smart Barricade",description:"An intelligent barricade system designed for traffic management and safety, equipped with IoT features for real-time monitoring and control.",specs:[ {
    spec:"Material",desc:"High-strength, weather-resistant material for durability."
  },
   {
    spec:"IoT Features",desc:"Real-time monitoring, remote control, and automated alerts."
  },
   {
    spec:"Power Source",desc:"Battery backup."
  }],sdgs:[9,11],sdg_explanation:["9 (Industry, Innovation and Infrastructure): Incorporates advanced assistive technology.","11 (Sustainable Cities and Communities): Enhances information access in public areas."],images:["./assets/projects/smart-barricade.mp4","./assets/projects/Smart-Barricade-0.jpeg"]
},
 {
  id:9,title:"Office Automation using IOT",description:"",specs:[],sdgs:[],sdg_explanation:[],images:["./assets/projects/office-autonation.mp4"]
},
 {
  id:8,title:"E-Cycle",description:"A lightweight, electric-powered bicycle designed for eco-friendly and efficient urban commuting.",specs:[ {
    spec:"Battery",desc:"36V, 10Ah (Li-Ion), 50 Km/Charge (Range)"
  },
   {
    spec:"Motor",desc:"250W Hub Motor, 25 Km/H (Speed)"
  },
   {
    spec:"Frame",desc:"Aluminum alloy, lightweight and durable."
  }],sdgs:[7,11],sdg_explanation:["7 (Affordable and Clean Energy): Promotes clean energy usage for transportation.","11 (Sustainable Cities and Communities): Encourages sustainable urban mobility.","13 (Climate Action): Reduces carbon emissions through eco-friendly commuting."],images:["./assets/projects/e-cycle-0.jpg","./assets/projects/e-cycle-1.jpg","./assets/projects/E-cycle.mp4","./assets/projects/E-cycle-2.mp4","./assets/projects/e-cycle-3.mp4"]
},
 {
  id:3,title:"Electric Kick Scooter",description:"A compact, electric-powered scooter ideal for last-mile connectivity, reducing pollution and traffic in urban areas.",specs:[],sdgs:[9,11,13],sdg_explanation:["9 (Industry, Innovation and Infrastructure): Innovative transport for smart cities.","11 (Sustainable Cities and Communities): Promotes eco-friendly urban transport.","13 (Climate Action): Reduces carbon footprint."],images:["./assets/projects/electric-scooter-0.jpg","./assets/projects/kickscooter4group.jpg","./assets/projects/electric-scooter-1.jpg","./assets/projects/Electric-Kick-Scooter.mp4"]
},
 {
  id:5,title:"Smart IoT enabled Wheel Chair",description:"An intelligent wheelchair equipped with IoT features like health monitoring, GPS, and fall detection to enhance safety and autonomy.",specs:[],sdgs:[3,9,10],sdg_explanation:["3 (Good Health and Well-being): Supports users’ health and safety.","9 (Industry, Innovation and Infrastructure): Incorporates advanced assistive technology.","10 (Reduced Inequalities): Increases independence for disabled individuals."],images:["./assets/projects/electric-wheel-chair.jpg","./assets/projects/electric-wheel-chair-riding-0.mp4","./assets/projects/electric-wheel-chair-riding-1.mp4","./assets/events/voicewheelchair2.mp4"]
}],Jm=["Autonomous Grass Cutter","Drone-Based Campus Survey","E-Bike BLDC Motor Installation","Voice-Controlled Wheelchair","Smart Voice-Controlled Curtains","Smart Interacting Humanoid","Smart Vending Machine","DICE Mobile App"],Qm=()=>o.jsxs("div",
 {
  className:"min-h-screen flex flex-col",children:[o.jsx(He,
   {
    
  }),o.jsxs("main",
   {
    className:"pt-[100px] flex-1",children:[o.jsxs("div",
     {
      className:"mt-10 mb-12 mr-4 ml-4 border border-black rounded-2xl p-8 shadow-xl",children:[o.jsxs("div",
       {
        className:"mb-6",children:[o.jsx("h2",
         {
          className:"text-3xl font-bold mb-2",children:"Open Projects"
        }),o.jsx("p",
         {
          className:"text-gray-500 text-md",children:"Interested in building something real? Join one of our ongoing projects and gain hands-on experience."
        })]
      }),o.jsx("ul",
       {
        className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8",children:Jm.map((e,t)=>o.jsxs("li",
         {
          className:"flex items-center gap-3 text-gray-700 text-md",children:[o.jsx("span",
           {
            className:"w-2 h-2 rounded-full bg-black inline-block flex-shrink-0"
          }),e]
        },t))
      }),o.jsx("a",
       {
        href:"https://forms.gle/7LFZi1KhxaTjqkPX8",target:"_blank",rel:"noopener noreferrer",className:"inline-block bg-black text-white py-3 px-10 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors duration-300",children:"Apply Now →"
      })]
    }),o.jsx($m,
     {
      projects:Ym
    })]
  }),o.jsx(et,
   {
    
  })]
}),Xm=[ {
  sno:19,name:"Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026",date:"2026-03-13 to 2026-03-15",organizedBy:"IIT Mandi",venue:"IIT Mandi",participation:"A team of fifteen students from Chitkara University participated in Xpecto 2026, the annual technical fest of IIT Mandi. Students actively participated in various events that challenged their problem-solving abilities and teamwork. Apart from competitions, the fest offered valuable learning opportunities through workshops and interactions with students from different institutions. These exchanges broadened students perspectives and encouraged them to explore new ideas and technologies.What made this journey truly memorable was the strong sense of teamwork among the group.From preparing for events to supporting each other throughout the fest, students grew together as a team. The team  participated  in the  WedTech Hackathon, where innovative ideas were developed and practical skills were applied to solve real-world problems. It was a great learning experience that enhanced teamwork, creativity, and technical knowledge.The team attended the Messier Marathon. It was a completely new and exciting experience, and a lot was learned from it. The team also attended an AI/ML workshop at IIT Mandi, where valuable knowledge about artificial intelligence and machine learning was gained.Surrounded by the scenic beauty of Himachal Pradesh, the campus of IIT Mandi provided an inspiring setting for learning and innovation. Students participation in Xpecto 2026 was not just about competing—it was about gaining experience, building connections, and returning with new confidence and insights.",images:["./assets/1-IITMANDI.jpeg","./assets/2-IITMANDI.jpeg","./assets/3-IITMANDI.jpeg"]
},
 {
  sno:18,name:"Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance",date:"2026-03-13 to 2026-03-15",organizedBy:"IIT Roorkee",venue:"IIT Roorkee",participation:" DICE Team participated in ‘Bit by Bit’ hackathon, at IIT Roorke,which was supposed to be full stack hackathon, but In every stage of hackathon, students had to build AI agents! Then through some vibe coding and several YouTube tutorials students were finally reached near building one through OpenClaw but then came an issue “Your API limits have reached. Please buy credits.” This error kept popping up even when students created a new key every time. After a couple hrs of debugging, students still had no luck. With just 4 hrs left before the final deadline, students switched to n8n and proceeded further. Eventually it turned out to be the easiest way to build AI agents. In the last 30 mins students had part 1 of project ready- it was supposed to comprehend the input by user and give a humanistic conversational toned output. Students were supposed to build an AI agent that could clean and segregate medical data, and were given 2 CSV files as dataset. Students submitted text comprehending part of project. Students also attended a guest lecture delivered by CEO of HiLabs, peeked into what was going on in other events, listened to the pitches of students at Techzibition, a professor was narrating his experience and some stories of ISRO, Everything, be it food or other daily necessity items, were very affordable and easily accessible. Students spent 3 days at IIT Roorkee and as per them, those were the most worth-it 72 hrs. Students are thankful for such an opportunity. Since it is one of the oldest engineering institutions, it carried a strong sense of tradition and the legacy of Indian culture, while also embodying a perfect blend of cultural heritage and modern innovation. Such participation helps students to learn , grow and innovate.",images:["./assets/iitj1.jpeg","./assets/iitj2.jpeg","./assets/iitj3.jpeg","./assets/iitj4.jpeg","./assets/iitj5.jpeg"]
},
 {
  sno:17,name:"Chitkara (DICE) Shines at IIT Jodhpur",date:"2026-01-17",organizedBy:"IIT Jodhpur",venue:"IIT Jodhpur",participation:"3rd Position",description:"On 17 January 2026, IIT Jodhpur hosted a dynamic Hackathon and Startup Presentation Event, showcasing cutting-edge entrepreneurial ideas. The Chitkara (DICE) first year team achieved third position with a visionary startup in the EdTech sector, emphasizing AI-driven adaptive learning systems and cloud-based scalability. Their solution integrates machine learning analytics to personalize learning, identify gaps, and deliver real-time feedback. By embedding gamification and interactive simulations, the model enhances learner engagement and outcomes. This recognition highlights the team’s commitment to reimagining education through technology-enabled ecosystems, bridging innovation with academic excellence.",images:["./assets/iitjodhpur3.jpeg"]
},
 {
  sno:16,name:"DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur",date:"2025-01-24 to 2025-01-26",organizedBy:"LMNIIT Jaipur",venue:"LMNIIT Jaipur",participation:"1st Position",description:"DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT JaipurDICE team, under the guidance of Dr. Rajneesh Talwar, Dean DICE, participated with enthusiasm and determination in plinth 2025, a Sustain-a-thon, at LMNIIT , Jaipur held from 24-26th Jan 2025. Over the three-day event, team worked rigorously on  project, which was designed to tackle key environmental challenges. The event required participants to come up with sustainable solutions, ranging from renewable energy solutions to waste management strategies. After three days of hard work, brainstorming, and collaboration, our team emerged victorious and won the First Prize in the event. The recognition was an acknowledgment of our innovative solution, which we believe can make a real impact in the field of sustainability. As the first-place winners, our team comprising of Mr Nimarpreet and Parul, 2nd Year Students were  awarded a cash prize of ₹10,000 as a token of appreciation for  efforts and contributions",images:["./assets/lmniit1.jpg","./assets/lmniit2.jpg","./assets/lmniit3.jpg"]
},
 {
  sno:15,name:"DICE wins positions in Sustainable Eco Harvesting - Agro Expo Competition for Green Future",date:"2025-04-02",organizedBy:"CURIN",venue:"Chitkara University",participation:"2nd, 3rd Position",description:"Students from the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University actively participated in the 'Sustainable Eco Harvesting - Agro Expo for Green Future'held at Alpha Zone on April 2, 2025. Under the mentorship of Dr. Rajneesh Talwar, Professor and Dean of DICE, students showcased their innovative Electric Vehicle (EV) projects, including the E-Bike, Solar E-Tricycle, Electric Kick Scooter, Electric Cycle, and Bluetooth-Controlled Electric Wheelchair, along with the IoT Project - Mine Guard: Mining Safety. These projects exhibited practical applications of engineering knowledge for sustainable and eco-friendly development. These innovations aim to reduce carbon footprints by promoting green transportation solutions. Each project was designed with sustainability in mind, integrating renewable energy sources and energy-efficient technologies. The evaluators, guests and dignitaries not only appreciated the students' efforts but also took rides on the EV projects. The evaluators and guests congratulated Chitkara University, its students, and their mentor for their innovation and dedication toward sustainable solutions. With this,student demonstrated their ability to translate theoretical concepts into real-world applications. Through interactions with guests and evaluators, students improved their ability to present and explain their projects effectively",images:["./assets/dice_ebike.jpg"]
},
 {
  sno:14,name:"DICE Team at IIT Mandi",date:"2025-03-31",organizedBy:"IIT Mandi",venue:"IIT Mandi",participation:"From Drones to Debugging: Chitkara Students Make a Mark at IIT Mandi Students from Chitkara University’s Department of Interdisciplinary Courses in Engineering (DICE) guided by Dr.Rajneesh Talwar, showcased their talent at XPECTO 2025—the annual tech fest at IIT Mandi, held from March 28–31. Competing alongside top institutions like IIT Mandi, DTU, PEC, IIT Delhi, and more, our students participated in high-impact events such as Domination, Wall Maze Solver, Sky Quest R-1 & R-2, Samsaya, Dementia, and Frost Hack.",images:["./assets/national_events/2025-03-31-iit-mandi.jpg"]
},
 {
  sno:13,name:"TechQuake 2023",date:"2023-10-18",organizedBy:"Indian Society for Technical Education",venue:"S.B.S. State University",participation:"1st, 2nd, 3rd Position",images:["./assets/comp12.png"]
},
 {
  sno:12,name:"Engineer's Day Celebrations",date:"2023-09-15",organizedBy:"Chitkara University, Punjab",venue:"Rajpura",participation:"2nd Position",images:["./assets/EngineerDayCelebrations-1.jpeg","./assets/EngineerDayCelebrations-2.jpeg","./assets/EngineerDayCelebrations-3.jpeg","./assets/EngineerDayCelebrations-4.jpeg","./assets/EngineerDayCelebrations-5.jpeg","./assets/EngineerDayCelebrations-6.jpeg","./assets/EngineerDayCelebrations-7.jpeg","./assets/EngineerDayCelebrations-8.jpeg","./assets/EngineerDayCelebrations-9.jpeg"]
},
 {
  sno:11,name:"Hackathon Solution for Waste Reduction",date:"2023-06-30",organizedBy:"Chitkara University, Punjab",venue:"Rajpura",participation:"3rd Position",images:["./assets/comp10.png"]
},
 {
  sno:10,name:"Hack IT Sapiens",date:"2023-04-14",organizedBy:"Poornima College of Engineering",venue:"Jaipur",participation:"1st and 2nd Position",images:["./assets/comp9.png"]
},
 {
  sno:9,name:"Energy Conservation Week",date:"2023-03-29",organizedBy:"Indian Institute of Technology",venue:"Ropar",participation:"3rd Position",description:"Students from the Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, participated in the 'Energy Conservation Week' competition held at IIT Ropar on 29th March 2023. It was a valuable learning experience, as the students not only presented their innovative ideas but also explored several projects on energy conservation presented by students from various universities, including IIT Ropar, Chandigarh University, and Guru Nanak Dev University. The DICE students presented their project titled 'ECP 2-Wheeler', which focused on energy saving by converting old, existing two-wheelers into electric vehicles. This initiative highlighted a sustainable approach to mobility and energy conservation.",images:[""]
},
 {
  sno:8,name:"Chitkara Valorant Championship",date:"2023-02-19",organizedBy:"Chitkara University, Punjab",venue:"Rajpura",participation:"2nd Position",images:["./assets/comp7.png"]
},
 {
  sno:7,name:"5th Technovation Hackathon",date:"2023-01-30",organizedBy:"Sharda University",venue:"Greater Noida",participation:"3rd Position",images:["./assets/comp6.png"]
},
 {
  sno:6,name:"India International Science Festival",date:"2023-01-21",organizedBy:"Ministry of Science & Technology, Department of Atomic Energy, Government of M.P. India",venue:"Bhopal",participation:"3rd Position",images:["./assets/comp13.png"]
},
 {
  sno:5,name:"Smart App Development Hackathon",date:"2023-01-20",organizedBy:"Department of Computer Engineering and Science",venue:"Punjab",participation:"3rd Position",images:["./assets/comp5.png"]
},
 {
  sno:4,name:"Tech. Hacks 3.0",date:"2023-01-07",organizedBy:"Department of Electronics and Communication Engineering",venue:"Punjab",participation:"3rd Position",images:["./assets/comp4.png"]
},
 {
  sno:3,name:"Swach Technology Challenge",date:"2022-12-12",organizedBy:"Ministry of Housing & Urban Affairs",venue:"Chandigarh",participation:"3rd Position",images:["./assets/comp3.png"]
},
 {
  sno:2,name:"Tech. Future Hackathon",date:"2022-11-28",organizedBy:"Foundation for Innovation and Technology Transfer FITI",venue:"FITT-IIT Delhi",participation:"3rd Position",images:["./assets/comp2.png"]
},
 {
  sno:1,name:"CentuRlTon Hackathon",date:"2022-11-25",organizedBy:"Ramaiyah Institute of Technology",venue:"Bengaluru",participation:"3rd Position",images:["./assets/comp1.png"]
}];
function Zm() {
  return o.jsxs("div",
   {
    children:[o.jsx(He,
     {
      
    }),o.jsxs("div",
     {
      className:"container mx-auto pt-40 py-8",children:[o.jsx("h1",
       {
        className:"text-5xl font-semibold text-center mb-12",children:"Competitions"
      }),o.jsx("div",
       {
        className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4",children:Xm.map((e,t)=>o.jsx(qm,
         {
          competition:e
        },t))
      })]
    }),o.jsx(mr,
     {
      
    }),o.jsx(et,
     {
      
    })]
  })
}
const qm=( {
  competition:e
})=> {
  const[t,n]=y.useState(0);
  return y.useEffect(()=> {
    var r;
    if(((r=e.images)==null?void 0:r.length)>1) {
      const i=setInterval(()=> {
        n(a=>(a+1)%e.images.length)
      },3e3);
      return()=>clearInterval(i)
    }
  },[e.images]),o.jsxs("div",
   {
    className:"border border-blue-300 rounded-lg p-6 duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer",children:[o.jsx("h2",
     {
      className:"text-xl font-semibold mb-4",children:e.name
    }),e.images&&e.images.length>0&&o.jsx("div",
     {
      className:"relative w-full h-48 mb-4 overflow-hidden rounded",children:e.images.map((r,i)=>o.jsx("img",
       {
        src:r,alt:`${e.name} image ${i+1}`,className:`absolute top-0 left-0 w-full h-48 object-cover transition-opacity duration-700 ${i===t?"opacity-100":"opacity-0"}`
      },i))
    }),o.jsxs("p",
     {
      className:"text-gray-600 mb-2",children:[o.jsx("strong",
       {
        children:"Date:"
      })," ",e.date]
    }),o.jsxs("p",
     {
      className:"text-gray-600 mb-2",children:[o.jsx("strong",
       {
        children:"Organized By:"
      })," ",e.organizedBy]
    }),o.jsxs("p",
     {
      className:"text-gray-600 mb-2",children:[o.jsx("strong",
       {
        children:"Venue:"
      })," ",e.venue]
    }),o.jsxs("p",
     {
      className:"text-gray-600 mb-2",children:[o.jsx("strong",
       {
        children:"Participation/Position:"
      })," ",e.participation]
    }),e.description&&o.jsx("p",
     {
      className:"text-gray-700 mt-3",children:e.description
    })]
  })
};
function eg() {
  return o.jsxs(bf,
   {
    children:[o.jsx(pe,
     {
      path:"/",element:o.jsx(Em,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/about",element:o.jsx(Dm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/national",element:o.jsx(Fm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/event",element:o.jsx(Vm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/research",element:o.jsx(Mm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/FDP",element:o.jsx(Ml,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/Hackathons",element:o.jsx(_m,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/Funding",element:o.jsx(zm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/FDP",element:o.jsx(Ml,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/competitions",element:o.jsx(Zm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/contact",element:o.jsx(Pm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/projects",element:o.jsx(Qm,
       {
        
      })
    }),o.jsx(pe,
     {
      path:"/register/:eventId",element:o.jsx(Wm,
       {
        
      })
    })]
  })
}
var ps= {
  
},Ll=Fh;
ps.createRoot=Ll.createRoot,ps.hydrateRoot=Ll.hydrateRoot;
ps.createRoot(document.getElementById("root")).render(o.jsx(Uf,
 {
  children:o.jsx(eg,
   {
    
  })
}));

