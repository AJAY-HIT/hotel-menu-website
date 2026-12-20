const {test}=require('node:test');
const assert=require('node:assert/strict');
const {dishes,filterMenu,sanitize,adjust,summary}=require('./menu.js');
test('unique priced dishes',()=>{
  assert.equal(new Set(dishes.map(d=>d.id)).size,15);
  assert.ok(dishes.every(d=>Number.isInteger(d.price)&&d.price>0));
});
test('search respects category and veg filter',()=>{
  assert.equal(filterMenu('All','CHICKEN',true).length,0);
  assert.equal(filterMenu('Mains','chicken',false).length,2);
  assert.equal(filterMenu('Breakfast',' potato ',true)[0].id,'dosa');
});
test('tray counts, integer totals and removal',()=>{
  const c=adjust({dosa:2},'filter',1);
  assert.equal(summary(c).total,355);
  assert.equal(summary(c).count,3);
  assert.deepEqual(adjust(c,'filter',-1),{dosa:2});
});
test('invalid stored data ignored and quantities bounded',()=>{
  assert.deepEqual(sanitize({invalid:5,dosa:1.5,filter:0,bir:-5,rose:25}),{});
  assert.deepEqual(adjust({idli:20},'idli',1),{idli:20});
  assert.deepEqual(sanitize(null),{});
});
