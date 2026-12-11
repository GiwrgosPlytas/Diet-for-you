/* Shared, deterministic demo recommendation model. No external AI service.
   V2: ingredient amounts & prices, missing-ingredient cost, waiting time,
   meal types, "avoid" list, shopping list helpers. */
(function (root) {
  'use strict';

  // Ingredient -> category (used to group the pantry chips)
  const categories = {
    'Βρώμη':'Δημητριακά & ζυμαρικά','Ρύζι':'Δημητριακά & ζυμαρικά','Ψωμί ολικής':'Δημητριακά & ζυμαρικά','Ζυμαρικά ολικής':'Δημητριακά & ζυμαρικά','Τορτίγια':'Δημητριακά & ζυμαρικά',
    'Γιαούρτι':'Γαλακτοκομικά & αυγά','Αυγά':'Γαλακτοκομικά & αυγά','Φέτα':'Γαλακτοκομικά & αυγά','Τυρί':'Γαλακτοκομικά & αυγά','Ρόφημα βρώμης':'Γαλακτοκομικά & αυγά',
    'Ντομάτα':'Λαχανικά & μυρωδικά','Αγγούρι':'Λαχανικά & μυρωδικά','Πιπεριά':'Λαχανικά & μυρωδικά','Μπρόκολο':'Λαχανικά & μυρωδικά','Αρακάς':'Λαχανικά & μυρωδικά','Βασιλικός':'Λαχανικά & μυρωδικά','Ελιές':'Λαχανικά & μυρωδικά',
    'Μπανάνα':'Φρούτα','Μήλο':'Φρούτα','Λεμόνι':'Φρούτα',
    'Κοτόπουλο':'Πρωτεΐνες & όσπρια','Τόνος':'Πρωτεΐνες & όσπρια','Tofu':'Πρωτεΐνες & όσπρια','Ρεβίθια':'Πρωτεΐνες & όσπρια','Φακές':'Πρωτεΐνες & όσπρια',
    'Κανέλα':'Ντουλάπι','Φυστικοβούτυρο':'Ντουλάπι'
  };

  // items: [name, amount per serving, unit, indicative cost per serving in €]
  const raw = [
    {id:'oats',name:'Overnight oats με μπανάνα',emoji:'🥣',kcal:350,protein:16,minutes:5,wait:'από το προηγούμενο βράδυ',vegetarian:true,vegan:false,type:'Πρωινό',
      items:[['Βρώμη',50,'g',.25],['Γιαούρτι',150,'g',.75],['Μπανάνα',1,'τεμ.',.4]],
      steps:['Ανάμειξε τη βρώμη με το γιαούρτι και λίγο νερό.','Άφησέ τη στο ψυγείο από το προηγούμενο βράδυ.','Πρόσθεσε την μπανάνα σε φέτες.']},
    {id:'yogurt',name:'Γιαούρτι με μήλο & κανέλα',emoji:'🍎',kcal:280,protein:20,minutes:5,vegetarian:true,vegan:false,type:'Σνακ',
      items:[['Γιαούρτι',200,'g',1],['Μήλο',1,'τεμ.',.5],['Κανέλα',1,'πρέζα',.1]],
      steps:['Κόψε το μήλο σε κύβους.','Βάλε το γιαούρτι σε μπολ και πρόσθεσε μήλο και κανέλα.']},
    {id:'eggs',name:'Αυγά σε ψωμί ολικής',emoji:'🍳',kcal:380,protein:24,minutes:10,vegetarian:true,vegan:false,type:'Πρωινό',
      items:[['Αυγά',2,'τεμ.',.9],['Ψωμί ολικής',2,'φέτες',.6],['Ντομάτα',1,'τεμ.',.5]],
      steps:['Φρυγάνισε το ψωμί.','Μαγείρεψε καλά τα αυγά σε αντικολλητικό τηγάνι.','Σέρβιρε πάνω στο ψωμί με την ντομάτα.']},
    {id:'chicken',name:'Bowl κοτόπουλο & ρύζι',emoji:'🍚',kcal:560,protein:42,minutes:25,vegetarian:false,vegan:false,type:'Κυρίως',
      items:[['Κοτόπουλο',150,'g',2.95],['Ρύζι',80,'g',.35],['Ντομάτα',1,'τεμ.',.5]],
      steps:['Βράσε το ρύζι σύμφωνα με τη συσκευασία.','Ψήσε καλά το κοτόπουλο σε ξεχωριστό σκεύος.','Σέρβιρε σε μπολ με κομμένη ντομάτα και ελαιόλαδο.']},
    {id:'chickpeas',name:'Ρεβιθοσαλάτα του πενταλέπτου',emoji:'🥗',kcal:420,protein:18,minutes:5,vegetarian:true,vegan:true,type:'Κυρίως',
      items:[['Ρεβίθια',240,'g',1.2],['Ντομάτα',1,'τεμ.',.5],['Αγγούρι',.5,'τεμ.',.5]],
      steps:['Ξέπλυνε έτοιμα βρασμένα ρεβίθια.','Κόψε την ντομάτα και το αγγούρι.','Ανάμειξε με λίγο ελαιόλαδο και λεμόνι.']},
    {id:'lentils',name:'Φακές με ρύζι',emoji:'🍲',kcal:490,protein:23,minutes:30,vegetarian:true,vegan:true,type:'Κυρίως',
      items:[['Φακές',100,'g',.95],['Ρύζι',80,'g',.35],['Ντομάτα',1,'τεμ.',.5]],
      steps:['Βράσε τις φακές μέχρι να μαλακώσουν.','Ετοίμασε το ρύζι σύμφωνα με τη συσκευασία.','Συνδύασε με ντομάτα και λίγο ελαιόλαδο.']},
    {id:'wrap',name:'Wrap με hummus & λαχανικά',emoji:'🌯',kcal:390,protein:14,minutes:10,vegetarian:true,vegan:true,type:'Κυρίως',
      items:[['Ρεβίθια',120,'g',.6],['Τορτίγια',2,'τεμ.',1.2],['Ντομάτα',.5,'τεμ.',.25],['Λεμόνι',.5,'τεμ.',.35]],
      steps:['Λιώσε έτοιμα βρασμένα ρεβίθια με λεμόνι και ελαιόλαδο.','Άπλωσε στην τορτίγια.','Πρόσθεσε ντομάτα και τύλιξε.']},
    {id:'tuna',name:'Σαλάτα με τόνο & ρύζι',emoji:'🐟',kcal:450,protein:32,minutes:15,vegetarian:false,vegan:false,type:'Κυρίως',
      items:[['Τόνος',1,'κονσέρβα',2.35],['Ρύζι',80,'g',.35],['Ντομάτα',1,'τεμ.',.5]],
      steps:['Βράσε το ρύζι και άφησέ το να κρυώσει λίγο.','Στράγγισε τον τόνο.','Ανάμειξε με το ρύζι και κομμένη ντομάτα.']},
    {id:'pasta',name:'Μακαρόνια ολικής με ντομάτα',emoji:'🍝',kcal:510,protein:17,minutes:20,vegetarian:true,vegan:true,type:'Κυρίως',
      items:[['Ζυμαρικά ολικής',100,'g',.6],['Ντομάτα',2,'τεμ.',1],['Βασιλικός',3,'φύλλα',.3]],
      steps:['Βράσε τα ζυμαρικά σύμφωνα με τη συσκευασία.','Σιγόβρασε την ντομάτα με λίγο ελαιόλαδο.','Ανάμειξε και πρόσθεσε βασιλικό.']},
    {id:'omelette',name:'Ομελέτα με λαχανικά',emoji:'🥚',kcal:340,protein:26,minutes:12,vegetarian:true,vegan:false,type:'Κυρίως',
      items:[['Αυγά',3,'τεμ.',1.35],['Ντομάτα',.5,'τεμ.',.25],['Πιπεριά',1,'τεμ.',.7]],
      steps:['Κόψε τα λαχανικά και σόταρέ τα ελαφρά.','Χτύπησε τα αυγά και πρόσθεσέ τα.','Μαγείρεψε καλά και από τις δύο πλευρές.']},
    {id:'tofu',name:'Tofu bowl με λαχανικά',emoji:'🥦',kcal:470,protein:28,minutes:20,vegetarian:true,vegan:true,type:'Κυρίως',
      items:[['Tofu',150,'g',2.2],['Ρύζι',80,'g',.35],['Μπρόκολο',150,'g',.95]],
      steps:['Ετοίμασε το ρύζι.','Ψήσε κύβους tofu στο τηγάνι.','Πρόσθεσε μπρόκολο στον ατμό και σέρβιρε μαζί.']},
    {id:'banana',name:'Μπανάνα & βρώμη στο ποτήρι',emoji:'🍌',kcal:260,protein:7,minutes:5,vegetarian:true,vegan:true,type:'Σνακ',
      items:[['Μπανάνα',1,'τεμ.',.4],['Βρώμη',40,'g',.2],['Ρόφημα βρώμης',200,'ml',.5]],
      steps:['Βάλε την μπανάνα, τη βρώμη και το ρόφημα σε μπλέντερ.','Χτύπησε μέχρι να ομογενοποιηθούν και σέρβιρε.']},
    // New in V2
    {id:'toast',name:'Τοστ ολικής με τυρί & ντομάτα',emoji:'🥪',kcal:360,protein:19,minutes:8,vegetarian:true,vegan:false,type:'Πρωινό',
      items:[['Ψωμί ολικής',2,'φέτες',.6],['Τυρί',2,'φέτες',.7],['Ντομάτα',.5,'τεμ.',.25]],
      steps:['Βάλε το τυρί και τη ντομάτα ανάμεσα στις φέτες.','Ψήσε στην τοστιέρα ή στο τηγάνι μέχρι να λιώσει το τυρί.']},
    {id:'greek',name:'Χωριάτικη σαλάτα',emoji:'🫒',kcal:380,protein:12,minutes:10,vegetarian:true,vegan:false,type:'Κυρίως',
      items:[['Ντομάτα',2,'τεμ.',1],['Αγγούρι',.5,'τεμ.',.5],['Φέτα',80,'g',1.1],['Ελιές',30,'g',.4]],
      steps:['Κόψε ντομάτα και αγγούρι σε κομμάτια.','Πρόσθεσε ελιές και τη φέτα από πάνω.','Ρίξε ελαιόλαδο και ρίγανη.']},
    {id:'tunaPasta',name:'Μακαρόνια με τόνο & ντομάτα',emoji:'🥫',kcal:590,protein:34,minutes:20,vegetarian:false,vegan:false,type:'Κυρίως',
      items:[['Ζυμαρικά ολικής',100,'g',.6],['Τόνος',1,'κονσέρβα',2.35],['Ντομάτα',1,'τεμ.',.5]],
      steps:['Βράσε τα ζυμαρικά.','Σε τηγάνι ζέστανε τη ντομάτα με λίγο ελαιόλαδο και πρόσθεσε τον τόνο.','Ανάμειξε με τα ζυμαρικά.']},
    {id:'friedRice',name:'Τηγανητό ρύζι με αυγό & αρακά',emoji:'🥘',kcal:480,protein:18,minutes:15,vegetarian:true,vegan:false,type:'Κυρίως',
      items:[['Ρύζι',80,'g',.35],['Αυγά',2,'τεμ.',.9],['Αρακάς',100,'g',.6]],
      steps:['Βράσε το ρύζι (ή χρησιμοποίησε ρύζι από προηγούμενη μέρα).','Σόταρε τον αρακά σε τηγάνι.','Πρόσθεσε τα αυγά, ανακάτεψε μέχρι να ψηθούν και ρίξε το ρύζι.']},
    {id:'appleSnack',name:'Μήλο με φυστικοβούτυρο',emoji:'🍏',kcal:220,protein:5,minutes:3,vegetarian:true,vegan:true,type:'Σνακ',
      items:[['Μήλο',1,'τεμ.',.5],['Φυστικοβούτυρο',20,'g',.4]],
      steps:['Κόψε το μήλο σε φέτες.','Άλειψε ή βούτηξε στο φυστικοβούτυρο.']}
  ];

  const round2 = n => Math.round(n * 100) / 100;
  const meals = raw.map(m => {
    const items = m.items.map(([name, amount, unit, cost]) => ({name, amount, unit, cost}));
    return {...m, items, ingredients: items.map(i => i.name), cost: round2(items.reduce((a, i) => a + i.cost, 0)), wait: m.wait || null};
  });

  const pantryOptions = [...new Set(meals.flatMap(m => m.ingredients))].sort((a, b) => a.localeCompare(b, 'el'));
  const categoryOrder = ['Δημητριακά & ζυμαρικά','Γαλακτοκομικά & αυγά','Λαχανικά & μυρωδικά','Φρούτα','Πρωτεΐνες & όσπρια','Ντουλάπι'];
  const pantryGroups = () => categoryOrder.map(c => ({name: c, items: pantryOptions.filter(i => categories[i] === c)})).filter(g => g.items.length);
  const mealTypes = ['Πρωινό', 'Κυρίως', 'Σνακ'];

  const plans = [
    {id:'med',name:'Μεσογειακή ισορροπία',emoji:'🫒',description:'Απλά υλικά, ποικιλία στη μέρα σου.',ids:['yogurt','chickpeas','chicken','lentils','tuna','greek']},
    {id:'student',name:'Student budget',emoji:'🎒',description:'Καθημερινά γεύματα έως 2,40 € / μερίδα.',ids:['oats','eggs','lentils','wrap','pasta','banana','toast','friedRice','appleSnack']},
    {id:'plant',name:'Plant-powered',emoji:'🌱',description:'Φυτικές επιλογές με υλικά που ήδη έχεις.',ids:['chickpeas','lentils','wrap','pasta','tofu','banana','appleSnack']},
    {id:'protein',name:'Protein focus',emoji:'💪',description:'Επιλογές με 20 g πρωτεΐνης και πάνω.',ids:['yogurt','eggs','chicken','tuna','omelette','tofu','tunaPasta']}
  ];
  const goals = {loseWeight:{label:'Μείωση βάρους',kcal:1650},maintain:{label:'Ισορροπία',kcal:2000},gainMuscle:{label:'Μυϊκή ενδυνάμωση',kcal:2400}};
  const today = () => {const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};

  const defaultState = () => ({version:2,name:'',goal:'maintain',target:2000,diet:'all',minutes:20,budget:4,pantry:['Ρύζι','Ντομάτα'],avoid:[],planAhead:false,shopping:[],favorites:[],dismissed:[],removed:{},selectedPlan:null,logs:[],theme:'light',onboarded:false});

  function normalize(raw) {
    const s = defaultState();
    if (!raw || (raw.version !== 1 && raw.version !== 2)) return s;
    if (typeof raw.name === 'string') s.name = raw.name.slice(0, 30);
    if (goals[raw.goal]) s.goal = raw.goal;
    if (Number.isFinite(raw.target) && raw.target >= 1 && raw.target <= 10000) s.target = Math.round(raw.target);
    if (['all','vegetarian','vegan'].includes(raw.diet)) s.diet = raw.diet;
    if ([5,10,15,20,30,60].includes(raw.minutes)) s.minutes = raw.minutes;
    if (Number.isFinite(raw.budget) && raw.budget >= 1 && raw.budget <= 20) s.budget = raw.budget;
    for (const key of ['favorites','dismissed']) if (Array.isArray(raw[key])) s[key] = [...new Set(raw[key].filter(id => meals.some(m => m.id === id)))];
    for (const key of ['pantry','avoid']) if (Array.isArray(raw[key])) s[key] = [...new Set(raw[key].filter(x => pantryOptions.includes(x)))];
    s.planAhead = raw.planAhead === true;
    if (Array.isArray(raw.shopping)) s.shopping = raw.shopping.filter(x => x && typeof x.name === 'string' && x.name.length <= 40 && Number.isFinite(x.amount) && x.amount > 0 && typeof x.unit === 'string' && x.unit.length <= 12 && Number.isFinite(x.cost) && x.cost >= 0).map(x => ({name:x.name,amount:x.amount,unit:x.unit,cost:x.cost,done:x.done === true}));
    if (raw.removed && typeof raw.removed === 'object') for (const p of plans) if (Array.isArray(raw.removed[p.id])) s.removed[p.id] = raw.removed[p.id].filter(id => p.ids.includes(id));
    if (plans.some(p => p.id === raw.selectedPlan)) s.selectedPlan = raw.selectedPlan;
    if (Array.isArray(raw.logs)) s.logs = raw.logs.filter(x => x && typeof x.id === 'string' && typeof x.name === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && Number.isFinite(x.kcal) && x.kcal > 0 && x.kcal <= 10000 && Number.isFinite(x.protein) && x.protein >= 0 && x.protein <= 1000).map(x => ({...x, name:x.name.slice(0,80), emoji:typeof x.emoji === 'string' ? x.emoji.slice(0,8) : '🍽️'}));
    // V1 had the dark theme as default; V2 starts everyone on the light theme.
    if (raw.version === 2) s.theme = raw.theme === 'dark' ? 'dark' : 'light';
    s.onboarded = raw.onboarded === true;
    return s;
  }

  const eligible = (meal, s) => (s.diet === 'all' || meal[s.diet] === true);
  const missing = (meal, pantry) => meal.items.filter(i => !pantry.includes(i.name));
  const missingCost = (meal, pantry, servings = 1) => round2(missing(meal, pantry).reduce((a, i) => a + i.cost, 0) * servings);
  const totals = (logs, date = today()) => logs.filter(l => l.date === date).reduce((a, l) => ({kcal:a.kcal + l.kcal, protein:a.protein + l.protein}), {kcal:0, protein:0});
  const euroText = n => `${n.toFixed(2).replace('.', ',')} €`;

  function recommend(s, {planId = null, date = today(), type = null} = {}) {
    const used = totals(s.logs, date); const plan = plans.find(p => p.id === planId);
    const avoid = s.avoid || [], pantry = s.pantry || [];
    return meals.filter(m => eligible(m, s) && m.minutes <= s.minutes && m.cost <= s.budget && !s.dismissed.includes(m.id)
        && !m.ingredients.some(i => avoid.includes(i))
        && (!m.wait || s.planAhead)
        && (!type || m.type === type)
        && (!plan || (plan.ids.includes(m.id) && !(s.removed[plan.id] || []).includes(m.id))))
      .map(m => {
        const overlap = m.ingredients.filter(i => pantry.includes(i));
        const lacking = missing(m, pantry);
        const repetitions = s.logs.filter(l => l.date === date && l.mealId === m.id).length;
        const remaining = Math.max(0, s.target - used.kcal);
        const fit = remaining > 0 ? Math.max(0, 1 - Math.abs(m.kcal - Math.min(remaining, 550)) / 550) : 0;
        const protein = s.goal === 'gainMuscle' ? Math.min(m.protein / 40, 1) * 20 : 0;
        const score = Math.round(overlap.length / m.ingredients.length * 35 + (1 - m.minutes / Math.max(s.minutes, 1)) * 15 + (1 - m.cost / s.budget) * 10 + (s.favorites.includes(m.id) ? 15 : 0) + fit * 20 + protein - repetitions * 25);
        const reasons = [`${m.minutes}′ χρόνος προετοιμασίας`];
        if (m.wait) reasons.push(`⏳ Θέλει αναμονή ${m.wait}`);
        if (overlap.length) reasons.push(`Έχεις ήδη: ${overlap.join(', ')}`);
        reasons.push(lacking.length ? `Θα ξοδέψεις ≈ ${euroText(missingCost(m, pantry))} για ό,τι λείπει` : 'Έχεις όλα τα υλικά');
        if (s.favorites.includes(m.id)) reasons.push('Το έχεις στα αγαπημένα σου');
        if (s.goal === 'gainMuscle') reasons.push(`${m.protein} g πρωτεΐνης`);
        if (repetitions) reasons.push('Το έχεις ήδη καταγράψει σήμερα — προτεραιότητα στην ποικιλία');
        return {...m, score, reasons, overlap, missingCost: missingCost(m, pantry)};
      }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  }

  // Merge items into a shopping list (same name + unit are summed).
  function addToShopping(list, items, servings = 1) {
    const out = list.map(x => ({...x}));
    for (const i of items) {
      const found = out.find(x => x.name === i.name && x.unit === i.unit && !x.done);
      if (found) {found.amount = round2(found.amount + i.amount * servings); found.cost = round2(found.cost + i.cost * servings);}
      else out.push({name:i.name, amount:round2(i.amount * servings), unit:i.unit, cost:round2(i.cost * servings), done:false});
    }
    return out;
  }

  const api = {meals,plans,goals,categories,pantryOptions,pantryGroups,mealTypes,today,defaultState,normalize,eligible,missing,missingCost,totals,recommend,addToShopping};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DietModel = api;
})(typeof window !== 'undefined' ? window : globalThis);
