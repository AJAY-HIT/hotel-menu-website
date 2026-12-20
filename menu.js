const dishes = [
  ['idli','Breakfast','Mini ghee idli','Twelve soft rice cakes, podi, ghee and a bowl of sambar.',110,true],
  ['dosa','Breakfast','Masala dosa','A crisp rice crêpe with turmeric potatoes and coconut chutney.',145,true],
  ['appam','Breakfast','Appam & stew','Two lace-edged appams with a mild vegetable coconut stew.',165,true],
  ['vada','Small plates','Medu vada','Two lentil fritters with curry leaves, ginger and pepper.',85,true],
  ['gobi','Small plates','Cauliflower 65','Crisp florets with chilli, garlic, lime and curry leaves.',175,true],
  ['fish','Small plates','Tawa fish fry','Pan-seared fish with tamarind, chilli and a squeeze of lime.',295,false],
  ['thali','Mains','Banana leaf meals','Steamed rice, sambar, rasam, two vegetables, curd and payasam.',245,true],
  ['bir','Mains','Seeraga samba biryani','Short-grain rice cooked with chicken, mint and whole spices.',295,false],
  ['pepper','Mains','Pepper chicken','Black pepper masala, shallots and two flaky parottas.',285,false],
  ['kurma','Mains','Parotta & kurma','Two layered parottas and a fragrant vegetable kurma.',165,true],
  ['sweet','Desserts','Elaneer payasam','Chilled tender coconut pudding finished with roasted cashews.',135,true],
  ['kesari','Desserts','Pineapple kesari','Warm semolina with pineapple, ghee and cardamom.',95,true],
  ['filter','Drinks','Filter coffee','South Indian coffee decoction and frothy hot milk.',65,true],
  ['rose','Drinks','Rose milk','Chilled milk with rose syrup and basil seeds.',95,true],
  ['lime','Drinks','Nannari lime soda','Sarsaparilla syrup, fresh lime and sparkling water.',85,true]
].map(([id,category,name,description,price,veg])=>({id,category,name,description,price,veg}));

function filterMenu(category,query,veg) {
  const q=query.trim().toLowerCase();
  return dishes.filter(d=>(category==='All'||d.category===category)&&(!veg||d.veg)&&
    (d.name+' '+d.description).toLowerCase().includes(q));
}
function sanitize(raw) {
  const cart={};
  for (const {id} of dishes) {
    const n=raw?.[id];
    if (Number.isInteger(n)&&n>0&&n<=20) cart[id]=n;
  }
  return cart;
}
function adjust(cart,id,delta) {
  if(!dishes.some(d=>d.id===id)||![1,-1].includes(delta)) return cart;
  const next={...cart,[id]:Math.min(20,(cart[id]||0)+delta)};
  return sanitize(next);
}
function summary(cart) {
  const clean=sanitize(cart);
  const lines=dishes.filter(d=>clean[d.id]).map(d=>({...d,qty:clean[d.id],amount:clean[d.id]*d.price}));
  return {lines,total:lines.reduce((s,d)=>s+d.amount,0),count:lines.reduce((s,d)=>s+d.qty,0)};
}
if(typeof module!=='undefined')module.exports={dishes,filterMenu,sanitize,adjust,summary};
