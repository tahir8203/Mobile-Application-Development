/* Lecture 2 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 2 */
MAD.demos(2,{
'Your first Kotlin program':{
 phone:{bar:'Kotlin Runner',ui:[
  {k:'title',t:'My first program'},
  {id:'run',k:'button',t:'▶ Run'},
  {k:'divider'},
  {id:'o1',k:'text',t:'Hello, Kotlin!',hide:true},
  {id:'o2',k:'text',t:'Student: Ayesha',hide:true},
  {id:'o3',k:'text',t:'Total = 255',hide:true}]},
 steps:[
  {cap:'A tiny app with a Run button. Tapping it runs the same steps as `main()`, from top to bottom.'},
  {cap:'Line 1 prints **Hello, Kotlin!** On Android, `println` text goes to Logcat. Here we also show it on the screen.',tap:'run',set:{o1:{hide:false}},log:'I/System.out: Hello, Kotlin!'},
  {cap:'`$name` is a string template: Kotlin puts the value of `name` inside the text.',set:{o2:{hide:false,hl:true}},log:'I/System.out: Student: Ayesha'},
  {cap:'`${marks.sum()}` is calculated first: 78 + 85 + 92 = 255. Then the result goes into the text.',set:{o2:{hl:false},o3:{hide:false,hl:true}},log:'I/System.out: Total = 255'},
  {cap:'**Rule:** a program starts at `main()` and runs line by line; `$name` and `${…}` put values into text.',set:{o3:{hl:false}}}
 ]},

'Type inference, conversion and the division trap':{
 phone:{bar:'Pizza Share',ui:[
  {k:'title',t:'5 pizzas, 2 friends'},
  {id:'intB',k:'button',t:'Divide 5 / 2'},
  {id:'dblB',k:'button',t:'Divide 5 / 2.0'},
  {id:'out',k:'text',t:'Each friend gets: ?'},
  {k:'divider'},
  {id:'in',k:'input',ph:'Type a number',t:'42'},
  {id:'addB',k:'button',t:'"42".toInt() + 8'},
  {id:'sum',k:'text',t:'Result: ?'}]},
 steps:[
  {cap:'An app that shares 5 pizzas between 2 friends. Both numbers are **Int**, because Kotlin infers the type from the value.'},
  {cap:'Tap **5 / 2**: the app says 2. Int ÷ Int cuts off the decimal part. Half a pizza is lost!',tap:'intB',set:{out:{t:'Each friend gets: 2',c:'bad'}},note:'❌ 2, not 2.5'},
  {cap:'Tap **5 / 2.0**: now one side is a Double, so the result is a Double: 2.5.',tap:'dblB',set:{out:{t:'Each friend gets: 2.5',c:'ok'}},note:'✅ 2.5'},
  {cap:'Text from a box is a String, not a number. `toInt()` converts "42" to 42, and 42 + 8 = 50.',tap:'addB',set:{sum:{t:'Result: 50',c:'ok'}}},
  {cap:'**Rule:** want decimals? Make one side a Double. Want a number from text? Convert it yourself.',set:{dblB:{hl:true}}}
 ]},

'Why null crashes apps':{
 phones:[
  {id:'L',title:'No null check (like Java)',bar:'Profile',ui:[
   {id:'out',k:'text',t:'Letters in name: ?'},
   {id:'btn',k:'button',t:'Count letters'}]},
  {id:'R',title:'Kotlin: String? must be handled',bar:'Profile',ui:[
   {id:'out',k:'text',t:'Letters in name: ?'},
   {id:'btn',k:'button',t:'Count letters'}]}],
 steps:[
  {cap:'Two Profile apps. The user never typed a name, so the name is **null**: there is no value at all.'},
  {cap:'**Left:** the code reads `.length` of a null name. The app crashes with a NullPointerException.',tap:'L.btn',dialog:{L:{title:'Profile keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: java.lang.NullPointerException',note:{L:'❌ Crash'}},
  {cap:'**Right:** the name is a `String?`. Kotlin refuses to build the app until the developer handles null. The bug never reaches the phone.',note:{R:'🛑 Build error first, not a crash'}},
  {cap:'After the fix, the same tap is safe. The app shows 0 instead of crashing.',tap:'R.btn',set:{'R.out':{t:'Letters in name: 0',c:'ok'}},note:{R:'✅ No crash'}},
  {cap:'**Rule:** `String` always has a value; `String?` may be null, and Kotlin makes you handle it before the app runs.',set:{'R.btn':{hl:true}}}
 ]},

'when: many choices, cleanly':{
 phone:{bar:'Day Checker',ui:[
  {k:'title',t:'Which day is it?'},
  {id:'day',k:'input',ph:'Day number (1–7)',t:'6'},
  {id:'go',k:'button',t:'Check'},
  {id:'out',k:'text',t:'—'}]},
 steps:[
  {cap:'An app that names a day number. The user types a number and taps **Check**; the code uses `when`.'},
  {cap:'6 matches the branch `6, 7`, so the app shows **Weekend**.',tap:'go',set:{out:{t:'Weekend',c:'ok'}}},
  {cap:'Type 3. It matches `in 2..5`, a range, so the app shows **Weekday**.',set:{day:{t:'3'},out:{t:'Weekday',c:'ok'}},tap:'go'},
  {cap:'Type 1. It matches the exact value `1`, so the app shows **Monday**.',set:{day:{t:'1'},out:{t:'Monday',c:'ok'}},tap:'go'},
  {cap:'Type 9. No branch matches, so `else` gives **Invalid day**.',set:{day:{t:'9'},out:{t:'Invalid day',c:'bad'}},tap:'go'},
  {cap:'**Rule:** `when` checks the branches from top to bottom; the first match wins, and `else` catches the rest.'}
 ]},

'The behaviour: Kotlin with ViewBinding':{
 phone:{bar:'MainActivity',ui:[
  {id:'tv',k:'title',t:''},
  {id:'save',k:'button',t:'Save'}]},
 steps:[
  {cap:'The screen from the XML layout: an empty TextView and a Save button. Android now runs `onCreate`.'},
  {cap:'No name was sent to this screen, so `getStringExtra` gives null and `?:` uses "Guest".',set:{tv:{t:'Hello, Guest'}}},
  {cap:'Tap **Save**. The lambda creates a `Student` and shows its name.',tap:'save',set:{tv:{t:'Saved Guest',c:'ok'}}},
  {cap:'Another screen can open this one with an Intent that carries name = "Ali". Then the greeting is **Hello, Ali**.',set:{tv:{t:'Hello, Ali',c:''}},note:'Opened with extra "name" = "Ali"'},
  {cap:'Tap **Save** again: the screen shows **Saved Ali**.',tap:'save',set:{tv:{t:'Saved Ali',c:'ok'}}},
  {cap:'**Rule:** `binding.viewId` reaches each view; `?:` gives a default when a value is missing.',set:{save:{hl:true}}}
 ]},

'Two classic beginner mistakes':{
 phones:[
  {id:'L',title:'✗ Wrong: 7 / 2 and !!',bar:'Scores',ui:[
   {k:'text',t:'7 points in 2 games'},
   {id:'avgB',k:'button',t:'Average'},
   {id:'avg',k:'text',t:'Average: ?'},
   {k:'divider'},
   {id:'lenB',k:'button',t:'Name length'},
   {id:'len',k:'text',t:'Length: ?'}]},
  {id:'R',title:'✓ Correct: 7 / 2.0 and ?. ?:',bar:'Scores',ui:[
   {k:'text',t:'7 points in 2 games'},
   {id:'avgB',k:'button',t:'Average'},
   {id:'avg',k:'text',t:'Average: ?'},
   {k:'divider'},
   {id:'lenB',k:'button',t:'Name length'},
   {id:'len',k:'text',t:'Length: ?'}]}],
 steps:[
  {cap:'The same Scores app twice. Both versions compile. The difference shows only when the app runs.'},
  {cap:'Tap **Average** on both. Left shows 3: Int ÷ Int drops the .5. Right shows 3.5.',tap:['L.avgB','R.avgB'],set:{'L.avg':{t:'Average: 3',c:'bad'},'R.avg':{t:'Average: 3.5',c:'ok'}},note:{L:'❌ Wrong answer',R:'✅ Right answer'}},
  {cap:'The player has no name yet (null). Left uses `!!`, which means “trust me, it is not null”. The app crashes.',tap:'L.lenB',dialog:{L:{title:'Scores keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: java.lang.NullPointerException',note:{L:'❌ Crash'}},
  {cap:'Right uses `?.` and `?:`. The name is null, so the length becomes 0. No crash.',tap:'R.lenB',set:{'R.len':{t:'Length: 0',c:'ok'}},note:{R:'✅ Safe default'}},
  {cap:'**Rule:** use a Double for decimals, and use `?.` with `?:` instead of `!!`.',set:{'R.avgB':{hl:true},'R.lenB':{hl:true}}}
 ]}
});
