const $=id=>document.getElementById(id);
const money=n=>'₹'+n.toLocaleString('en-IN');
const key='malligai.tray.v1';
let category='All',cart={};
try { cart=sanitize(JSON.parse(localStorage.getItem(key))); }
catch { $('storage').textContent='Saved tray unavailable. You can still use this page.'; }
for(const c of new Set(['All',...dishes.map(d=>d.category)])){
  const button=document.createElement('button');
  button.textContent=c;
  button.onclick=()=>{category=c;render();};
  $('categories').append(button);
}
function quantity(d){
  const n=cart[d.id]||0;
  const plus='<button data-id="'+d.id+'" data-step="1" aria-label="Add '+d.name+'"';
  if(!n) return plus+' class="add">Add +</button>';
  return '<div class="step"><button data-id="'+d.id+'" data-step="-1" aria-label="Remove one '+d.name+'">−</button>'+
    n+plus+(n===20?' disabled':'')+'>+</button></div>';
}
function render(){
  const matches=filterMenu(category,$('search').value,$('veg').checked);
  for(const button of $('categories').children) button.setAttribute('aria-pressed',button.textContent===category);
  $('result').textContent=matches.length?matches.length+' dishes · '+category:'No matches. Try All or clear the search.';
  $('items').innerHTML=matches.map(d=>'<article class="dish"><small class="'+(d.veg?'veg':'')+'">'+
    (d.veg?'● Veg':'▲ Non-veg')+' · '+d.category+'</small><h3>'+d.name+'</h3><p>'+d.description+
    '</p><div class="bottom"><b>'+money(d.price)+'</b>'+quantity(d)+'</div></article>').join('');
  const {lines,count,total}=summary(cart);
  $('order').innerHTML=lines.length?lines.map(d=>'<div class="line"><strong>'+d.name+'</strong><div class="row">'+
    quantity(d)+'<span>'+money(d.amount)+'</span></div></div>').join(''):'<p>Add a dish to start your tray.</p>';
  $('total').textContent=money(total);
  $('jump').textContent='Tray ('+count+') · '+money(total);
  $('print').disabled=$('clear').disabled=!count;
}
function update(next){
  cart=next;
  try {localStorage.setItem(key,JSON.stringify(cart));}
  catch {$('storage').textContent='Storage unavailable. This tray lasts for this page only.';}
  render();
}
for(const section of [$('items'),$('order')]){
  section.onclick=event=>{
    const button=event.target.closest('button[data-id]');
    if(!button)return;
    const {id,step}=button.dataset;
    update(adjust(cart,id,Number(step)));
    const focus=section.querySelector('[data-id="'+id+'"][data-step="'+step+'"]:enabled') ||
      section.querySelector('[data-id="'+id+'"]:enabled') || $('tray');
    focus.focus({preventScroll:true});
  };
}
$('print').onclick=()=>window.print();
$('clear').onclick=()=>{if(confirm('Clear all dishes from your tray?')) update({});};
$('search').oninput=render;
$('veg').onchange=render;
render();
