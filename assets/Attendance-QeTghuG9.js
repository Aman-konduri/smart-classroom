import{c as u,j as e,u as q,r as m,d as g,p as k,a as M}from"./index-f867z-rh.js";import{g as C,s as S,U as T,a as B,c as O}from"./attendanceService-DP9TNqNE.js";import{S as E,C as R,c as I,a as V,g as z,X as K,b as A,Y as G,B as H}from"./StatCard-BPm1XSGO.js";import{E as P}from"./EmptyState-C2iDx8cQ.js";import{B as X}from"./BarChart-D0kd3KZ0.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=u("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=u("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=u("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=u("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=u("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=u("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=u("UserMinus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);function $(n,r){const l=a=>{const s=String(a);return'"'+(/^[\s]*[=+@-]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'};return[Object.values(n),...r.map(a=>Object.keys(n).map(s=>a[s]))].map(a=>a.map(l).join(",")).join(`\r
`)}function ee(n,r,l){const a=URL.createObjectURL(new Blob(["\uFEFF",$(r,l)],{type:"text/csv;charset=utf-8"})),s=document.createElement("a");s.href=a,s.download=n+".csv",s.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function te({columns:n,rows:r,sort:l,onSort:a,format:s={}}){return r.length?e.jsx("div",{className:"table-scroll",tabIndex:0,role:"region","aria-label":"Attendance records",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsx("tr",{children:Object.entries(n).map(([c,o])=>{const h=c===l.key,j=h?l.asc?_:Y:F;return e.jsx("th",{scope:"col","aria-sort":h?l.asc?"ascending":"descending":"none",children:e.jsxs("button",{onClick:()=>a({key:c,asc:!h||!l.asc}),children:[o,e.jsx(j,{size:14})]})},c)})})}),e.jsx("tbody",{children:r.map(c=>e.jsx("tr",{children:Object.keys(n).map(o=>e.jsx("td",{children:s[o]?s[o](c[o]):c[o]},o))},c.roll))})]})}):e.jsx(P,{title:"No matching records",children:"Try another date or clear your filters."})}const w={roll:"Roll No",name:"Student Name",status:"Status",time:"Time In",date:"Date"},b={Present:"good",Absent:"bad",Late:"warn"};function le(){const{room:n}=q(),[r,l]=m.useState(g),[a,s]=m.useState(n.subject),[c,o]=m.useState(""),[h,j]=m.useState(""),[p,L]=m.useState({key:"roll",asc:!0}),y=C(n,r,a),v=S(y),x=y.filter(t=>(!c||t.status===c)&&(t.roll+" "+t.name).toLowerCase().includes(h.toLowerCase().trim())).sort((t,i)=>t[p.key].localeCompare(i[p.key])*(p.asc?1:-1)),f=r?Array.from({length:7},(t,i)=>{const d=new Date(r+"T12:00:00");d.setDate(d.getDate()-6+i);const{total:D,present:U,late:N}=S(C(n,g(d),a));return{label:d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),rate:k(U+N,D)}}):[];return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"page-title",children:[e.jsx("h1",{children:"Attendance"}),e.jsxs("button",{className:"primary",disabled:!x.length,onClick:()=>ee(n.id+"-"+r,w,x),children:[e.jsx(Q,{}),"Export CSV"]})]}),e.jsx("section",{className:"metrics",children:["Total","Present","Absent","Late"].map((t,i)=>{const d=v[t.toLowerCase()];return e.jsx(E,{index:i,title:t,icon:[T,B,Z,J][i],tone:b[t],value:i?k(d,v.total)+"%":d,unit:i?"· "+d:"students"},t)})}),e.jsx(R,{title:"Attendance rate",subtitle:"Seven days ending on the selected date, including late arrivals",height:155,description:f.map(t=>t.label+" "+t.rate+"%").join(", "),children:e.jsxs(X,{data:f,margin:{left:-12,bottom:6},accessibilityLayer:!0,children:[e.jsx(V,{...z}),e.jsx(K,{...A,dataKey:"label"}),e.jsx(G,{...A,domain:[0,100],unit:"%",ticks:[0,50,100]}),I,e.jsx(H,{name:"Checked in",dataKey:"rate",unit:"%",radius:[5,5,0,0],maxBarSize:42,fill:"var(--cyan)",isAnimationActive:!1})]})}),e.jsxs("section",{className:"glass records",children:[e.jsxs("div",{className:"filters",children:[e.jsxs("div",{className:"input-icon",children:[e.jsx(W,{}),e.jsx("input",{type:"search","aria-label":"Search students",placeholder:"Search name or roll no.",value:h,onChange:t=>j(t.target.value)})]}),e.jsx("input",{type:"date","aria-label":"Attendance date",value:r,max:g(),onChange:t=>l(t.target.value)}),e.jsx("select",{"aria-label":"Subject",value:a,onChange:t=>s(t.target.value),children:O.map(t=>e.jsx("option",{children:t},t))}),e.jsxs("select",{"aria-label":"Status",value:c,onChange:t=>o(t.target.value),children:[e.jsx("option",{value:"",children:"All statuses"}),Object.keys(b).map(t=>e.jsx("option",{children:t},t))]})]}),e.jsx(te,{columns:w,rows:x,sort:p,onSort:L,format:{status:t=>e.jsx("span",{className:"pill "+b[t],children:t}),date:M}}),e.jsxs("p",{className:"muted text-sm p-4","aria-live":"polite",children:[x.length," of ",y.length," records"]})]})]})}export{le as default};
