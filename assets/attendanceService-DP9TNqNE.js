import{c as d,d as p,s as y}from"./index-f867z-rh.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=d("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=d("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]),o="Aarav Ananya Aditya Ishita Rohan Meera Arjun Sara Vihaan Kavya Rahul Sneha Kabir Aditi Kiran Zoya Dev Nisha Akash Priya Siddharth Anika Harsh Tanvi".split(" "),u="Sharma Reddy Nair Joshi Desai Patel Gupta Khan Rao Iyer Menon Singh Das Roy Kulkarni".split(" ");function g(t,e,s){if(!e||e>p())return[];const n=y.indexOf(s),r=Number(e.replaceAll("-",""))+n*11,c={cs301:36,cs302:44,iot:30}[t.id],h=e===p()&&t.subject===s?t.people:c-2-r%6;return Array.from({length:c},(A,a)=>{const l=(a*7+r)%c,i=l>=h?"Absent":l<Math.floor(h/12)?"Late":"Present",k=9+2*n,f=i==="Late"?12+a%15:a%10;return{roll:t.id.toUpperCase()+"-"+String(a+1).padStart(3,"0"),name:o[a%o.length]+" "+u[(a*2+Math.floor(a/o.length))%u.length],status:i,time:i==="Absent"?"—":String(k).padStart(2,"0")+":"+String(f).padStart(2,"0"),date:e}})}const b=g,m=y;function K(t){const e=t.length,s=n=>t.filter(r=>r.status===n).length;return{total:e,present:s("Present"),late:s("Late"),absent:s("Absent")}}export{M as U,v as a,m as c,b as g,K as s};
