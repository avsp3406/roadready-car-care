
document.addEventListener('DOMContentLoaded',()=>{
 const boxes=[...document.querySelectorAll('.checklist input[type="checkbox"]')];
 const key='roadready-checklist-v1';
 try{const saved=JSON.parse(localStorage.getItem(key)||'{}');boxes.forEach((b,i)=>b.checked=!!saved[i]);}catch(e){}
 function update(){const done=boxes.filter(b=>b.checked).length,total=boxes.length;const label=document.getElementById('progress-label'),bar=document.getElementById('progress-bar');if(label)label.textContent=`${done} of ${total} checks completed`;if(bar)bar.style.width=(total?done/total*100:0)+'%';const state={};boxes.forEach((b,i)=>state[i]=b.checked);try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}}
 boxes.forEach(b=>b.addEventListener('change',update));update();
 const reset=document.getElementById('reset-checklist');if(reset)reset.addEventListener('click',()=>{boxes.forEach(b=>b.checked=false);update()});
});
