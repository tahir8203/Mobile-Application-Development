/* Lecture 1 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 1 */
MAD.demos(1,{
'What is mobile app development?':{
 phone:{bar:'Campus Eats',ui:[
  {k:'title',t:'Hungry?'},
  {k:'text',t:'Find food near your campus.'},
  {id:'find',k:'button',t:'Use my location'},
  {id:'loc',k:'chip',t:'📍 You are near Gate 2',hide:true},
  {id:'list',k:'list',items:['Pizza Point · 200 m','Chai Corner · 350 m'],hide:true},
  {id:'scan',k:'button',t:'📷 Scan a menu'},
  {id:'cam',k:'image',t:'📷',hide:true}]},
 steps:[
  {cap:'A mobile app on a phone. The user opens it from its icon and it is ready in a second.'},
  {cap:'The user taps with a **finger**, not a mouse. So buttons must be big and easy to hit with a thumb.',tap:'find',dialog:{title:'Allow Campus Eats to access this device’s location?',btns:['Don’t allow','Only this time']}},
  {cap:'Android asks the user first. After **Allow**, the app reads the **GPS sensor** and shows places close by.',tap:'!Only this time',dialog:{title:'Allow Campus Eats to access this device’s location?',btns:['Don’t allow','Only this time']},set:{loc:{hide:false},list:{hide:false}},note:'✅ Uses the phone’s GPS'},
  {cap:'Apps can also use the **camera**. A normal desktop program usually cannot do this so easily.',tap:'scan',set:{cam:{hide:false},list:{hide:true}},note:'📷 Uses the phone’s camera'},
  {cap:'The phone runs on a **battery**. A good app does little work in the background, so the battery lasts.',notif:{icon:'🔋',title:'Battery low',text:'15% remaining'}},
  {cap:'**Rule:** a mobile app = software + a touch-friendly design + the phone’s own features (GPS, camera), used with care for the battery.',set:{find:{hl:true},scan:{hl:true}}}
 ]},

'The same “Hello” screen: native vs web':{
 phones:[
  {id:'L',title:'Native app · XML TextView',bar:'Hello App',ui:[
   {id:'h',k:'title',t:'Hello, students!',al:'center'},
   {id:'info',k:'chip',t:'📦 Installed app',al:'center'}]},
  {id:'R',title:'Web page · HTML <h1>',bar:'Chrome',ui:[
   {id:'url',k:'input',t:'school.edu/hello'},
   {id:'h',k:'title',t:'Hello, students!',al:'center'},
   {id:'err',k:'box',t:'🦖 No internet',hide:true}]}],
 steps:[
  {cap:'Two phones show the same text. **Left:** a native Android `TextView`. **Right:** an HTML heading in the browser.'},
  {cap:'The native screen is part of the installed app. The web page is downloaded from a server each time you open the address.',note:{L:'📦 Comes with the APK',R:'🌐 Comes from a web server'}},
  {cap:'Now turn off the internet. The native screen still opens: its layout is inside the app. A plain web page cannot load.',set:{'R.h':{hide:true},'R.err':{hide:false}},note:{L:'✅ Still works offline',R:'❌ Needs the internet'}},
  {cap:'But the web page needs no install, and the same page works on Android and iPhone. Some web apps can also be built to work offline.',set:{'R.h':{hide:false},'R.err':{hide:true},'R.url':{hl:true}},note:{R:'✅ One codebase, nothing to install'}},
  {cap:'**Rule:** native = best speed and full access to the phone; web = one codebase and no install. Choose by what the project needs.',set:{'L.h':{hl:true},'R.h':{hl:true}}}
 ]},

'Your first look at an Android screen':{
 phone:{bar:'Home screen',ui:[
  {k:'text',t:'Your apps',al:'center'},
  {id:'icon',k:'chip',t:'🟢 FirstApp',al:'center'}],
  screens:{app:[
   {id:'hello',k:'title',t:'Hello World!',al:'center'},
   {k:'text',t:'from activity_main.xml',al:'center'}]}},
 steps:[
  {cap:'The phone’s home screen. Our app **FirstApp** is installed and shows its icon.'},
  {cap:'The user taps the icon. Android creates **MainActivity** and calls its `onCreate` function.',tap:'icon'},
  {cap:'`setContentView(R.layout.activity_main)` puts the XML design on the screen. Now the user sees it.',scr:'app',bar:'FirstApp'},
  {cap:'Next, `Log.d` writes a line to **Logcat** in Android Studio. The user never sees it; it is a note for the developer.',log:'D/MainActivity: onCreate called',set:{hello:{hl:true}}},
  {cap:'**Rule:** a screen opens → Android calls `onCreate` → `setContentView` shows the XML layout.'}
 ]},

'Mistake: “Android = Java only”':{
 phones:[
  {id:'L',title:'✗ Wrong: “Java only”',bar:'Profile',ui:[
   {k:'chip',t:'Written in Java'},
   {id:'out',k:'text',t:'Name: ?'},
   {id:'btn',k:'button',t:'Show name'}]},
  {id:'R',title:'✓ Correct: Kotlin works too',bar:'Profile',ui:[
   {k:'chip',t:'Written in Kotlin'},
   {id:'out',k:'text',t:'Name: ?'},
   {id:'btn',k:'button',t:'Show name'}]}],
 steps:[
  {cap:'The same Profile app, built twice. **Left:** written in Java. **Right:** written in Kotlin.'},
  {cap:'On the phone they look the same. Both are built into the same kind of code and run on the same **Android Runtime**.',log:'Java or Kotlin → bytecode → DEX → Android Runtime (ART)',note:{L:'Runs on ART',R:'Runs on ART'}},
  {cap:'The user has no saved name (the value is **null**). Tap the button in the Java app: it crashes with a NullPointerException.',tap:'L.btn',dialog:{L:{title:'Profile keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: java.lang.NullPointerException',note:{L:'❌ Crash'}},
  {cap:'In Kotlin the compiler forced the developer to handle null before the app could run, so the app shows a safe default.',tap:'R.btn',set:{'R.out':{t:'Name: Guest',c:'ok'}},note:{R:'✅ No crash'}},
  {cap:'**Rule:** you do not need Java first. Start with Kotlin, Google’s preferred language; you can still read Java examples.',set:{'R.btn':{hl:true}}}
 ]}
});
