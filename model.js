/* Shared, deterministic demo recommendation model. No external AI service. */
(function (root) {
  'use strict';
  const pantryOptions = ['Βρώμη', 'Γιαούρτι', 'Ρύζι', 'Αυγά', 'Ντομάτα', 'Ρεβίθια', 'Κοτόπουλο', 'Φακές'];
  const meals = [
    {id:'oats',name:'Overnight oats με μπανάνα',emoji:'🥣',kcal:350,protein:16,minutes:5,cost:1.4,vegetarian:true,vegan:false,ingredients:['Βρώμη','Γιαούρτι','Μπανάνα'],steps:['Ανάμειξε τη βρώμη με το γιαούρτι και λίγο νερό.','Άφησέ τη στο ψυγείο από το προηγούμενο βράδυ.','Πρόσθεσε την μπανάνα σε φέτες.'],type:'Πρωινό'},
    {id:'yogurt',name:'Γιαούρτι με μήλο & κανέλα',emoji:'🍎',kcal:280,protein:20,minutes:5,cost:1.6,vegetarian:true,vegan:false,ingredients:['Γιαούρτι','Μήλο','Κανέλα'],steps:['Κόψε το μήλο σε κύβους.','Βάλε το γιαούρτι σε μπολ και πρόσθεσε μήλο και κανέλα.'],type:'Σνακ'},
    {id:'eggs',name:'Αυγά σε ψωμί ολικής',emoji:'🍳',kcal:380,protein:24,minutes:10,cost:2,vegetarian:true,vegan:false,ingredients:['Αυγά','Ψωμί ολικής','Ντομάτα'],steps:['Φρυγάνισε το ψωμί.','Μαγείρεψε καλά τα αυγά σε αντικολλητικό τηγάνι.','Σέρβιρε πάνω στο ψωμί με την ντομάτα.'],type:'Πρωινό'},
    {id:'chicken',name:'Bowl κοτόπουλο & ρύζι',emoji:'🍚',kcal:560,protein:42,minutes:25,cost:3.8,vegetarian:false,vegan:false,ingredients:['Κοτόπουλο','Ρύζι','Ντομάτα'],steps:['Βράσε το ρύζι σύμφωνα με τη συσκευασία.','Ψήσε καλά το κοτόπουλο σε ξεχωριστό σκεύος.','Σέρβιρε σε μπολ με κομμένη ντομάτα και ελαιόλαδο.'],type:'Κυρίως'},
    {id:'chickpeas',name:'Ρεβιθοσαλάτα του πενταλέπτου',emoji:'🥗',kcal:420,protein:18,minutes:5,cost:2.2,vegetarian:true,vegan:true,ingredients:['Ρεβίθια','Ντομάτα','Αγγούρι'],steps:['Ξέπλυνε έτοιμα βρασμένα ρεβίθια.','Κόψε την ντομάτα και το αγγούρι.','Ανάμειξε με λίγο ελαιόλαδο και λεμόνι.'],type:'Κυρίως'},
    {id:'lentils',name:'Φακές με ρύζι',emoji:'🍲',kcal:490,protein:23,minutes:30,cost:1.8,vegetarian:true,vegan:true,ingredients:['Φακές','Ρύζι','Ντομάτα'],steps:['Βράσε τις φακές μέχρι να μαλακώσουν.','Ετοίμασε το ρύζι σύμφωνα με τη συσκευασία.','Συνδύασε με ντομάτα και λίγο ελαιόλαδο.'],type:'Κυρίως'},
    {id:'wrap',name:'Wrap με hummus & λαχανικά',emoji:'🌯',kcal:390,protein:14,minutes:10,cost:2.4,vegetarian:true,vegan:true,ingredients:['Ρεβίθια','Τορτίγια','Ντομάτα'],steps:['Λιώσε έτοιμα βρασμένα ρεβίθια με λεμόνι και ελαιόλαδο.','Άπλωσε στην τορτίγια.','Πρόσθεσε ντομάτα και τύλιξε.'],type:'Κυρίως'},
    {id:'tuna',name:'Σαλάτα με τόνο & ρύζι',emoji:'🐟',kcal:450,protein:32,minutes:15,cost:3.2,vegetarian:false,vegan:false,ingredients:['Τόνος','Ρύζι','Ντομάτα'],steps:['Βράσε το ρύζι και άφησέ το να κρυώσει λίγο.','Στράγγισε τον τόνο.','Ανάμειξε με το ρύζι και κομμένη ντομάτα.'],type:'Κυρίως'},
    {id:'pasta',name:'Μακαρόνια ολικής με ντομάτα',emoji:'🍝',kcal:510,protein:17,minutes:20,cost:1.9,vegetarian:true,vegan:true,ingredients:['Ζυμαρικά ολικής','Ντομάτα','Βασιλικός'],steps:['Βράσε τα ζυμαρικά σύμφωνα με τη συσκευασία.','Σιγόβρασε την ντομάτα με λίγο ελαιόλαδο.','Ανάμειξε και πρόσθεσε βασιλικό.'],type:'Κυρίως'},
    {id:'omelette',name:'Ομελέτα με λαχανικά',emoji:'🥚',kcal:340,protein:26,minutes:12,cost:2.3,vegetarian:true,vegan:false,ingredients:['Αυγά','Ντομάτα','Πιπεριά'],steps:['Κόψε τα λαχανικά και σόταρέ τα ελαφρά.','Χτύπησε τα αυγά και πρόσθεσέ τα.','Μαγείρεψε καλά και από τις δύο πλευρές.'],type:'Κυρίως'},
    {id:'tofu',name:'Tofu bowl με λαχανικά',emoji:'🥦',kcal:470,protein:28,minutes:20,cost:3.5,vegetarian:true,vegan:true,ingredients:['Tofu','Ρύζι','Μπρόκολο'],steps:['Ετοίμασε το ρύζι.','Ψήσε κύβους tofu στο τηγάνι.','Πρόσθεσε μπρόκολο στον ατμό και σέρβιρε μαζί.'],type:'Κυρίως'},
    {id:'banana',name:'Μπανάνα & βρώμη στο ποτήρι',emoji:'🍌',kcal:260,protein:7,minutes:5,cost:1.1,vegetarian:true,vegan:true,ingredients:['Μπανάνα','Βρώμη','Ρόφημα βρώμης'],steps:['Βάλε την μπανάνα, τη βρώμη και το ρόφημα σε μπλέντερ.','Χτύπησε μέχρι να ομογενοποιηθούν και σέρβιρε.'],type:'Σνακ'}
  ];
  const plans = [
    {id:'med',name:'Μεσογειακή ισορροπία',emoji:'🫒',description:'Απλά υλικά, ποικιλία στη μέρα σου.',ids:['yogurt','chickpeas','chicken','lentils','tuna']},
    {id:'student',name:'Student budget',emoji:'🎒',description:'Καθημερινά γεύματα έως 2,40 € / μερίδα.',ids:['oats','eggs','lentils','wrap','pasta','banana']},
    {id:'plant',name:'Plant-powered',emoji:'🌱',description:'Φυτικές επιλογές με υλικά που ήδη έχεις.',ids:['chickpeas','lentils','wrap','pasta','tofu','banana']},
    {id:'protein',name:'Protein focus',emoji:'💪',description:'Επιλογές με 20 g πρωτεΐνης και πάνω.',ids:['yogurt','eggs','chicken','tuna','omelette','tofu']}
  ];
  const goals = {loseWeight:{label:'Μείωση βάρους',kcal:1650},maintain:{label:'Ισορροπία',kcal:2000},gainMuscle:{label:'Μυϊκή ενδυνάμωση',kcal:2400}};
  const today = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const defaultState = () => ({version:1,name:'',goal:'maintain',target:2000,diet:'all',minutes:20,budget:4,pantry:['Ρύζι','Ντομάτα'],favorites:[],dismissed:[],removed:{},selectedPlan:null,logs:[],theme:'dark',onboarded:false});
  function normalize(raw) {
    const s=defaultState();
    if (!raw || raw.version!==1) return s;
    if(typeof raw.name==='string') s.name=raw.name.slice(0,30);
    if(goals[raw.goal]) s.goal=raw.goal;
    if(Number.isFinite(raw.target)&&raw.target>=1&&raw.target<=10000) s.target=Math.round(raw.target);
    if(['all','vegetarian','vegan'].includes(raw.diet)) s.diet=raw.diet;
    if([5,10,15,20,30,60].includes(raw.minutes)) s.minutes=raw.minutes;
    if(Number.isFinite(raw.budget)&&raw.budget>=1&&raw.budget<=20) s.budget=raw.budget;
    for(const key of ['favorites','dismissed']) if(Array.isArray(raw[key])) s[key]=[...new Set(raw[key].filter(id=>meals.some(m=>m.id===id)))];
    if(Array.isArray(raw.pantry)) s.pantry=raw.pantry.filter(x=>pantryOptions.includes(x));
    if(raw.removed && typeof raw.removed==='object') for(const p of plans) if(Array.isArray(raw.removed[p.id])) s.removed[p.id]=raw.removed[p.id].filter(id=>p.ids.includes(id));
    if(plans.some(p=>p.id===raw.selectedPlan)) s.selectedPlan=raw.selectedPlan;
    if(Array.isArray(raw.logs)) s.logs=raw.logs.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Number.isFinite(x.kcal)&&x.kcal>0&&x.kcal<=10000&&Number.isFinite(x.protein)&&x.protein>=0&&x.protein<=1000).map(x=>({...x,name:x.name.slice(0,80),emoji:typeof x.emoji==='string'?x.emoji.slice(0,8):'🍽️'}));
    s.theme=raw.theme==='light'?'light':'dark';s.onboarded=raw.onboarded===true;return s;
  }
  const eligible=(meal,s)=>(s.diet==='all'||meal[s.diet]===true);
  const totals=(logs,date=today())=>logs.filter(l=>l.date===date).reduce((a,l)=>({kcal:a.kcal+l.kcal,protein:a.protein+l.protein}),{kcal:0,protein:0});
  function recommend(s, {planId=null,date=today()}={}) {
    const used=totals(s.logs,date);const plan=plans.find(p=>p.id===planId);
    return meals.filter(m=>eligible(m,s)&&m.minutes<=s.minutes&&m.cost<=s.budget&&!s.dismissed.includes(m.id)&&(!plan||(plan.ids.includes(m.id)&&!(s.removed[plan.id]||[]).includes(m.id)))).map(m=>{
      const overlap=m.ingredients.filter(i=>s.pantry.includes(i));
      const repetitions=s.logs.filter(l=>l.date===date&&l.mealId===m.id).length;
      const remaining=Math.max(0,s.target-used.kcal);
      const fit=remaining>0?Math.max(0,1-Math.abs(m.kcal-Math.min(remaining,550))/550):0;
      const protein=s.goal==='gainMuscle'?Math.min(m.protein/40,1)*20:0;
      const score=Math.round(overlap.length/m.ingredients.length*35+(1-m.minutes/Math.max(s.minutes,1))*15+(1-m.cost/s.budget)*10+(s.favorites.includes(m.id)?15:0)+fit*20+protein-repetitions*25);
      const reasons=[`${m.minutes}′ χρόνος προετοιμασίας`,`${m.cost.toFixed(2).replace('.',',')} € / μερίδα`];
      if(overlap.length) reasons.push(`Έχεις ήδη: ${overlap.join(', ')}`);
      if(s.favorites.includes(m.id)) reasons.push('Το έχεις στα αγαπημένα σου');
      if(s.goal==='gainMuscle') reasons.push(`${m.protein} g πρωτεΐνης`);
      if(repetitions) reasons.push('Το έχεις ήδη καταγράψει σήμερα — προτεραιότητα στην ποικιλία');
      return {...m,score,reasons,overlap};
    }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  }
  const api={meals,plans,goals,pantryOptions,today,defaultState,normalize,eligible,totals,recommend};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;else root.DietModel=api;
})(typeof window!=='undefined'?window:globalThis);
