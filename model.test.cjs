const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('Every dietary/time/budget combination excludes incompatible meals',()=>{
  for(const diet of ['all','vegetarian','vegan']) for(const minutes of [5,10,20,60]) for(const budget of [1,1.5,2.5,4]) {
    const s={...M.defaultState(),diet,minutes,budget};
    for(const m of M.recommend(s)) {assert.ok(m.minutes<=minutes);assert.ok(m.cost<=budget);assert.ok(M.eligible(m,s));assert.ok(Number.isFinite(m.score));}
  }
});
test('Pantry overlap changes ranking and includes an explanation',()=>{
  const s={...M.defaultState(),pantry:['Ρεβίθια','Ντομάτα']};
  const before=M.recommend({...s,pantry:[]}).find(m=>m.id==='chickpeas');
  const after=M.recommend(s).find(m=>m.id==='chickpeas');
  assert.ok(after.score>before.score);assert.ok(after.reasons.some(r=>r.includes('Ρεβίθια')));
});
test('Favorites and variety affect recommendations',()=>{
  const s=M.defaultState(),get=(s)=>M.recommend(s).find(m=>m.id==='eggs').score;
  assert.equal(get({...s,favorites:['eggs']})-get(s),15);
  assert.ok(get({...s,logs:[{mealId:'eggs',date:M.today(),kcal:380,protein:24}]})<get(s));
});
test('Plan removal affects only selected plan, hide affects all recommendations',()=>{
  const s={...M.defaultState(),minutes:60,removed:{med:['chickpeas']}};
  assert.ok(!M.recommend(s,{planId:'med'}).some(m=>m.id==='chickpeas'));
  assert.ok(M.recommend(s,{planId:'plant'}).some(m=>m.id==='chickpeas'));
  assert.ok(!M.recommend({...s,dismissed:['chickpeas']}).some(m=>m.id==='chickpeas'));
});
test('Daily totals isolate dates and support removing log entries',()=>{
  const logs=[{id:'a',date:'2026-11-03',kcal:400,protein:20},{id:'b',date:'2026-11-03',kcal:300,protein:15},{id:'c',date:'2026-11-02',kcal:900,protein:40}];
  assert.deepEqual(M.totals(logs,'2026-11-03'),{kcal:700,protein:35});
  assert.deepEqual(M.totals(logs.filter(l=>l.id!=='a'),'2026-11-03'),{kcal:300,protein:15});
});
test('No matching meals is a valid empty state',()=>assert.deepEqual(M.recommend({...M.defaultState(),budget:0.5}),[]));
test('Corrupt storage recovers safe defaults and drops invalid logs',()=>{
  assert.deepEqual(M.normalize(null),M.defaultState());
  const s=M.normalize({version:1,target:-1,diet:'bad',minutes:NaN,favorites:['bad','eggs','eggs'],logs:[{id:'bad',name:'x',date:'2026-11-03',kcal:-1,protein:5}],removed:{med:['bad','chickpeas']}});
  assert.equal(s.target,2000);assert.equal(s.diet,'all');assert.deepEqual(s.favorites,['eggs']);assert.deepEqual(s.logs,[]);assert.deepEqual(s.removed.med,['chickpeas']);
});
test('Catalogue IDs, plan membership, recipe metadata and plant plans are consistent',()=>{
  assert.equal(new Set(M.meals.map(m=>m.id)).size,M.meals.length);
  for(const p of M.plans) for(const id of p.ids) {const m=M.meals.find(m=>m.id===id);assert.ok(m);if(p.id==='plant')assert.ok(m.vegan);if(p.id==='protein')assert.ok(m.protein>=20);if(p.id==='student')assert.ok(m.cost<=2.4);}
});

// ---- V2 ----
test('V2: every recipe ingredient can be selected in the pantry and has a category',()=>{
  for(const m of M.meals) for(const i of m.ingredients){assert.ok(M.pantryOptions.includes(i),i);assert.ok(M.categories[i],i);}
  assert.equal(M.pantryGroups().flatMap(g=>g.items).length,M.pantryOptions.length);
});
test('V2: meal cost equals the sum of its ingredient costs and every item has an amount',()=>{
  for(const m of M.meals){assert.equal(Math.round(m.items.reduce((a,i)=>a+i.cost,0)*100)/100,m.cost);for(const i of m.items){assert.ok(i.amount>0);assert.ok(i.unit);}}
});
test('V2: missing cost only counts ingredients the user does not have and scales with servings',()=>{
  const m=M.meals.find(m=>m.id==='chicken');
  assert.equal(M.missingCost(m,[]),m.cost);
  assert.equal(M.missingCost(m,['Ρύζι','Ντομάτα']),2.95);
  assert.equal(M.missingCost(m,['Ρύζι','Ντομάτα'],2),5.9);
  assert.equal(M.missingCost(m,m.ingredients),0);
});
test('V2: meals that need waiting time are hidden unless the user plans ahead',()=>{
  const s={...M.defaultState(),minutes:60,budget:10};
  assert.ok(!M.recommend(s).some(m=>m.id==='oats'));
  assert.ok(M.recommend({...s,planAhead:true}).some(m=>m.id==='oats'));
});
test('V2: avoided ingredients and meal type filter exclude meals',()=>{
  const s={...M.defaultState(),minutes:60,budget:10};
  assert.ok(!M.recommend({...s,avoid:['Αυγά']}).some(m=>m.ingredients.includes('Αυγά')));
  for(const m of M.recommend(s,{type:'Σνακ'})) assert.equal(m.type,'Σνακ');
});
test('V2: shopping list merges duplicates and normalize keeps valid entries',()=>{
  const a=M.meals.find(m=>m.id==='chicken'),b=M.meals.find(m=>m.id==='tuna');
  const list=M.addToShopping(M.addToShopping([],M.missing(a,[])),M.missing(b,[]));
  const rice=list.filter(x=>x.name==='Ρύζι');assert.equal(rice.length,1);assert.equal(rice[0].amount,160);
  const s=M.normalize({version:2,shopping:[...list,{name:5}],avoid:['Αυγά','bad'],planAhead:true,theme:'dark'});
  assert.equal(s.shopping.length,list.length);assert.deepEqual(s.avoid,['Αυγά']);assert.equal(s.planAhead,true);assert.equal(s.theme,'dark');
});
test('V2: V1 saved data migrates and switches to the light theme',()=>{
  const s=M.normalize({version:1,name:'Γιώργος',theme:'dark',pantry:['Ρύζι','Μπανάνα']});
  assert.equal(s.name,'Γιώργος');assert.equal(s.theme,'light');assert.deepEqual(s.pantry,['Ρύζι','Μπανάνα']);assert.equal(s.version,2);
});
