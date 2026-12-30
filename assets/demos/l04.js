/* Lecture 4 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 4 */
MAD.demos(4,{
'Your first layout file':{
 phone:{bar:'My Application',ui:[
  {id:'txt',k:'title',t:'Hello World',al:'center',inv:true},
  {id:'btn',k:'button',t:'Click Me',al:'center',inv:true}]},
 steps:[
  {cap:'The root LinearLayout uses `match_parent`, so it fills the whole screen. It is empty for now.'},
  {cap:'The TextView appears: “Hello World” at 22sp. `wrap_content` makes it just big enough for its text.',set:{txt:{inv:false,hl:true}}},
  {cap:'The Button goes **under** it, because the orientation is vertical. `gravity="center"` keeps both in the middle.',set:{txt:{hl:false},btn:{inv:false,hl:true}}},
  {cap:'Tap **Click Me**: nothing happens. The layout only describes the look; the action comes from Kotlin later.',tap:'btn',set:{btn:{hl:false}},note:'No listener yet → no action'},
  {cap:'**Rule:** each attribute is one setting: size, direction, position, spacing or text.'}
 ]},

'Link XML with Kotlin: findViewById':{
 phone:{bar:'My Application',ui:[
  {id:'txt',k:'title',t:'Welcome Students',al:'center'},
  {id:'btn',k:'button',t:'Click Me',al:'center'}]},
 steps:[
  {cap:'Run the app. `onCreate` runs: `setContentView` builds the screen from activity_main.xml.'},
  {cap:'`findViewById` finds the TextView by its id. The code changes its text to “Welcome Students”.',set:{txt:{hl:true}},log:'txt = findViewById(R.id.txtHello)'},
  {cap:'All this happens before the screen is drawn, so the user never sees “Hello World”. They see “Welcome Students” at once.',set:{txt:{hl:false}},note:'✅ Text changed by Kotlin'},
  {cap:'The button was found too, but no listener was set. Tapping it does nothing yet.',tap:'btn',note:'Button found, no listener yet'},
  {cap:'**Rule:** XML id → `findViewById` → Kotlin variable → change it → the screen changes.'}
 ]},

'Click event: greet the user':{
 phone:{bar:'My Application',ui:[
  {id:'txt',k:'title',t:'Hello World',al:'center'},
  {id:'edt',k:'input',ph:'Enter your name'},
  {id:'btn',k:'button',t:'Click Me',al:'center'}]},
 steps:[
  {cap:'The screen has a TextView, an EditText and a button. The click listener was set once in `onCreate`.'},
  {cap:'The user types **Ali** into the EditText.',tap:'edt',set:{edt:{t:'Ali'}}},
  {cap:'Tap **Click Me**. The lambda runs: it reads the text with `toString()` and shows the greeting.',tap:'btn',set:{txt:{t:'Hello Ali',c:'ok'}}},
  {cap:'The listener runs on **every** tap. Type Sara and tap again: the greeting changes.',set:{edt:{t:'Sara'},txt:{t:'Hello Sara'}},tap:'btn'},
  {cap:'With an empty box the result is just “Hello ”. A real app would check for empty text first.',set:{edt:{t:''},txt:{t:'Hello ',c:'warn'}},tap:'btn',note:'⚠️ Empty name'},
  {cap:'**Rule:** `setOnClickListener { … }` — the code in the braces runs every time the user taps.'}
 ]},

'Long click listener':{
 phone:{bar:'My Application',ui:[
  {id:'txt',k:'title',t:'Hello World',al:'center'},
  {id:'btn',k:'button',t:'Click Me',al:'center'}]},
 steps:[
  {cap:'This button has two listeners: one for a normal tap and one for press-and-hold.'},
  {cap:'A quick tap runs the click listener.',tap:'btn',set:{txt:{t:'Button Clicked',c:'ok'}},note:'👆 Quick tap'},
  {cap:'Now the user **presses and holds** for about half a second. The long click listener runs.',tap:'btn',set:{txt:{t:'Long Click Detected',c:'warn'},btn:{s:.94}},note:'✋ Press and hold'},
  {cap:'The lambda ends with **true** (“handled”). So when the finger lifts, the normal click does not run too.',set:{btn:{s:1}},note:'true → only the long click'},
  {cap:'**Rule:** `setOnLongClickListener` must return true when it has handled the hold.'}
 ]},

'Toast: a quick message':{
 phone:{bar:'My Application',ui:[
  {k:'title',t:'Hello World',al:'center'},
  {id:'btn',k:'button',t:'Click Me',al:'center'}]},
 steps:[
  {cap:'A screen with one button. Its click listener makes a Toast.'},
  {cap:'Tap the button. A small “Welcome!” bubble appears at the bottom of the screen.',tap:'btn',toast:'Welcome!'},
  {cap:'`LENGTH_SHORT` keeps it for about 2 seconds. Then it fades away by itself; the user does not need to close it.',note:'Gone after ≈ 2 s'},
  {cap:'A Toast has no buttons and cannot be tapped. It is only for short, simple messages.',tap:'btn',toast:'Welcome!'},
  {cap:'**Rule:** `Toast.makeText(this, text, duration).show()` — never forget `.show()`.'}
 ]},

'Displaying an AlertDialog':{
 phone:{bar:'My Application',ui:[
  {k:'title',t:'Hello World',al:'center'},
  {id:'btn',k:'button',t:'Exit',al:'center'}],
  screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'chip',t:'🟢 My Application',al:'center'}]}},
 steps:[
  {cap:'The button’s click listener builds an AlertDialog.'},
  {cap:'Tap the button. A pop-up asks a question. The user must choose before using the screen again.',tap:'btn',dialog:{title:'Exit',text:'Do you want to close this screen?',btns:['No','Yes']}},
  {cap:'Tap **No**. Its listener is null, so the dialog just closes and the screen stays open.',tap:'!No',dialog:{title:'Exit',text:'Do you want to close this screen?',btns:['No','Yes']}},
  {cap:'Tap the button again and this time choose **Yes**.',tap:'btn',dialog:{title:'Exit',text:'Do you want to close this screen?',btns:['No','Yes']}},
  {cap:'The Yes lambda calls `finish()`. The screen closes. It was the only screen, so the user is back on the home screen.',tap:'!Yes',dialog:{title:'Exit',text:'Do you want to close this screen?',btns:['No','Yes']},scr:'home',bar:'Home'},
  {cap:'**Rule:** use an AlertDialog when the user must decide something; build it with the Builder, then call `show()`.'}
 ]},

'ListView with an ArrayAdapter':{
 phone:{bar:'Students',ui:[
  {k:'title',t:'Class list'},
  {id:'lv',k:'list',items:[]}]},
 steps:[
  {cap:'The screen has an empty ListView, 200dp tall. The data is an array: Ali, Ahmed, Sara.'},
  {cap:'The ArrayAdapter turns each name into a row and gives the rows to the ListView.',set:{lv:{items:['Ali','Ahmed','Sara']}}},
  {cap:'The user taps the row **Sara**. Its position is 2, so `students[2]` is “Sara”.',tap:'lv',toast:'You tapped Sara'},
  {cap:'Add more names to the array and the adapter makes more rows. The list scrolls if they do not fit.',set:{lv:{items:['Ali','Ahmed','Sara','Hina','Bilal']}}},
  {cap:'**Rule:** data → ArrayAdapter → ListView. Modern apps use RecyclerView for long lists (Lecture 10).'}
 ]},

'Mistake: reading text as a number':{
 phones:[
  {id:'L',title:'✗ Wrong: toInt()',bar:'Calculator',ui:[
   {id:'n1',k:'input',ph:'Number'},
   {id:'add',k:'button',t:'Add'},
   {id:'res',k:'text',t:'Result:'}]},
  {id:'R',title:'✓ Correct: toIntOrNull()',bar:'Calculator',ui:[
   {id:'n1',k:'input',ph:'Number'},
   {id:'add',k:'button',t:'Add'},
   {id:'res',k:'text',t:'Result:'}]}],
 steps:[
  {cap:'Two calculators. The user leaves the box **empty** and taps Add.'},
  {cap:'**Left:** `toInt()` cannot read "" as a number. The app crashes with a NumberFormatException.',tap:'L.add',dialog:{L:{title:'Calculator keeps stopping',btns:['Close app']}},log:'java.lang.NumberFormatException: For input string: ""',note:{L:'❌ Crash'}},
  {cap:'**Right:** `toIntOrNull()` gives null. The code checks it and shows a Toast.',tap:'R.add',toast:{R:'Enter a number'},note:{R:'✅ No crash'}},
  {cap:'**Rule:** user input can be anything. Use `toIntOrNull()` and check for null.',set:{'R.add':{hl:true}}}
 ]},

'Mistake: forgetting the key line':{
 phones:[
  {id:'L',title:'✗ Forgotten lines',bar:'My Application',ui:[
   {id:'txt',k:'title',t:'Hello World',al:'center',inv:true},
   {id:'btn',k:'button',t:'Say hi',al:'center',inv:true}]},
  {id:'R',title:'✓ Correct',bar:'My Application',ui:[
   {id:'txt',k:'title',t:'Hello World',al:'center'},
   {id:'btn',k:'button',t:'Say hi',al:'center'}]}],
 steps:[
  {cap:'Both apps compile and open. **Left:** no `setContentView`. **Right:** `setContentView(binding.root)`.'},
  {cap:'The left screen is empty. The views were inflated in memory but never put on the screen.',note:{L:'❌ Empty screen',R:'✅ Layout shown'}},
  {cap:'Fix the first mistake: add `setContentView(binding.root)`. Now the left screen shows the layout too.',set:{'L.txt':{inv:false},'L.btn':{inv:false}},note:{L:'✅ Layout shown'}},
  {cap:'Tap **Say hi** on both. The left code builds a Toast but forgets `.show()`, so nothing appears.',tap:['L.btn','R.btn'],toast:{R:'Hi'},note:{L:'❌ No Toast',R:'✅ Toast shown'}},
  {cap:'**Rule:** empty screen? Check `setContentView`. No Toast? Check `.show()`.'}
 ]}
});
