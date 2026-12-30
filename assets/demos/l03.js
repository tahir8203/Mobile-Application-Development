/* Lecture 3 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 3 */
MAD.demos(3,{
'API levels: minSdk, targetSdk, compileSdk':{
 phones:[
  {id:'L',title:'Old phone · Android 6.0 (API 23)',bar:'Play Store',ui:[
   {k:'title',t:'FirstApp'},
   {k:'chip',t:'minSdk 24'},
   {id:'btn',k:'button',t:'Install'},
   {id:'msg',k:'text',t:'',hide:true}]},
  {id:'R',title:'New phone · Android 14 (API 34)',bar:'Play Store',ui:[
   {k:'title',t:'FirstApp'},
   {k:'chip',t:'minSdk 24'},
   {id:'btn',k:'button',t:'Install'},
   {id:'prog',k:'progress',v:0,hide:true}]}],
 steps:[
  {cap:'Two phones look at the same app. The app has **minSdk 24** (Android 7.0). Each Android version has an API level number.'},
  {cap:'The old phone is API 23, lower than minSdk. It cannot install the app.',tap:'L.btn',set:{'L.btn':{hide:true},'L.msg':{hide:false,t:'Your device isn’t compatible with this version.',c:'bad'}},note:{L:'❌ 23 < 24'}},
  {cap:'The new phone is API 34, higher than minSdk 24, so it installs the app.',tap:'R.btn',set:{'R.btn':{t:'Installing…'},'R.prog':{hide:false,v:100}},note:{R:'✅ 34 ≥ 24'},dur:1100},
  {cap:'**targetSdk** = the newest Android whose rules you tested. Then new phones run your app with their newest behaviour.',set:{'R.btn':{t:'Open'},'R.prog':{hide:true}},note:{R:'Tested with the newest rules'}},
  {cap:'**compileSdk** is only used on the developer’s computer to build the app. The user never sees it.',note:{L:'Lower minSdk = more phones',R:'compileSdk = build tool only'}},
  {cap:'**Rule:** low minSdk = more phones can install; targetSdk and compileSdk = the newest version.',set:{'R.btn':{hl:true}}}
 ]},

'AndroidManifest.xml: the app’s ID card':{
 phone:{bar:'Home screen',ui:[
  {k:'text',t:'All apps',al:'center'},
  {k:'row',kids:[{k:'chip',t:'📷 Camera'},{id:'icon',k:'chip',t:'🟢 FirstApp'}]}],
  screens:{app:[{k:'title',t:'Hello World!',al:'center'}]}},
 steps:[
  {cap:'Android reads the **manifest** when the app is installed. The icon and the name **FirstApp** come from it.',set:{icon:{hl:true}}},
  {cap:'The app appears in the app list because MainActivity has the intent-filter **MAIN + LAUNCHER**.',note:'MAIN + LAUNCHER = show me in the app list'},
  {cap:'The user taps the icon. Android looks in the manifest, finds the launcher screen and opens **MainActivity**.',tap:'icon',set:{icon:{hl:false}}},
  {cap:'MainActivity is on screen. Every screen of the app must be listed in the manifest like this.',scr:'app',bar:'FirstApp'},
  {cap:'**Rule:** the manifest is the app’s ID card: its name, its icon, and the list of its screens.'}
 ]},

'The layout: activity_main.xml':{
 phone:{bar:'FirstApp',ui:[
  {id:'n1',k:'input',ph:'Enter first number',inv:true},
  {id:'n2',k:'input',ph:'Enter second number',inv:true},
  {id:'add',k:'button',t:'Add Numbers',al:'center',inv:true},
  {id:'res',k:'text',t:'Result:',inv:true}]},
 steps:[
  {cap:'The vertical LinearLayout fills the screen. Its children go from top to bottom.'},
  {cap:'Two EditText boxes appear. The grey **hint** tells the user what to type.',set:{n1:{inv:false},n2:{inv:false}}},
  {cap:'Then a Button and a TextView that shows “Result:” at first.',set:{add:{inv:false},res:{inv:false}}},
  {cap:'Tap the first box: Android opens a number keyboard because of `inputType="number"`. The user types 12; the hint goes away.',tap:'n1',set:{n1:{t:'12'}}},
  {cap:'Tap **Add Numbers**: nothing happens yet. XML only describes how the screen looks; the click needs Kotlin code.',tap:'add',note:'No Kotlin code yet → no action'},
  {cap:'**Rule:** XML = how the screen LOOKS. Give every view that Kotlin needs an `android:id`.',set:{add:{hl:true}}}
 ]},

'findViewById vs ViewBinding':{
 phones:[
  {id:'L',title:'Older: findViewById',bar:'FirstApp',ui:[
   {id:'btn',k:'button',t:'Add Numbers'},
   {id:'res',k:'text',t:'Result:'}]},
  {id:'R',title:'Today: ViewBinding',bar:'FirstApp',ui:[
   {id:'btn',k:'button',t:'Add Numbers'},
   {id:'res',k:'text',t:'Result:'}]}],
 steps:[
  {cap:'Two copies of the same screen. Left finds its views with `findViewById`; right uses ViewBinding.'},
  {cap:'When the code is correct, both work the same. Tap the button and the text changes.',tap:['L.btn','R.btn'],set:{'L.res':{t:'Clicked',c:'ok'},'R.res':{t:'Clicked',c:'ok'}}},
  {cap:'Now a small slip on the left: it asks for a `Button` with the id of the TextView. It still compiles.',set:{'L.res':{t:'Result:',c:'',hl:true},'R.res':{t:'Result:',c:''}},note:{L:'Compiles ✔'}},
  {cap:'Run it: the app crashes as the screen opens, with a ClassCastException.',dialog:{L:{title:'FirstApp keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: java.lang.ClassCastException: android.widget.TextView cannot be cast to android.widget.Button',note:{L:'❌ Crash at run time'}},
  {cap:'With ViewBinding, `binding.resultText` already has the right type from the XML. A typo is a red compile error, so it never reaches the phone.',set:{'L.res':{hl:false},'R.res':{hl:true}},note:{R:'✅ Caught before running'}},
  {cap:'**Rule:** learn to read `findViewById`, but write ViewBinding.'}
 ]},

'The calculator in Kotlin (ViewBinding)':{
 phone:{bar:'FirstApp',ui:[
  {id:'n1',k:'input',ph:'Enter first number'},
  {id:'n2',k:'input',ph:'Enter second number'},
  {id:'add',k:'button',t:'Add Numbers',al:'center'},
  {id:'res',k:'text',t:'Result:'}]},
 steps:[
  {cap:'The calculator screen. The click listener is set up in `onCreate` and waits for a tap.'},
  {cap:'The user types 12 and 30.',set:{n1:{t:'12'},n2:{t:'30'}}},
  {cap:'Tap **Add Numbers**. The code reads both boxes, `toIntOrNull` gives 12 and 30, and the sum is shown.',tap:'add',set:{res:{t:'Result: 42',c:'ok'}},note:'✅ 12 + 30 = 42'},
  {cap:'Now the user clears the second box and taps again. `toIntOrNull` gives null for empty text.',set:{n2:{t:''}},tap:'add'},
  {cap:'The `if` sees the null and asks politely. The app does not crash.',set:{res:{t:'Please enter two numbers',c:'warn'}},note:'✅ No crash'},
  {cap:'**Rule:** find the views, wait for a tap, read safely with `toIntOrNull`, then show the result.',set:{add:{hl:true}}}
 ]},

'Debugging with Logcat':{
 phone:{bar:'FirstApp',ui:[
  {k:'title',t:'Hello World!',al:'center'},
  {k:'text',t:'Nothing new on the screen…',al:'center'}]},
 steps:[
  {cap:'Press Run. The app opens on the phone and shows its layout.'},
  {cap:'Inside `onCreate`, `Log.d` writes a message to Logcat with the tag **FirstApp**.',log:'D/FirstApp: onCreate called'},
  {cap:'The next log shows the value of `total`. Now we can see what the code really did.',log:'D/FirstApp: total = 5'},
  {cap:'The phone screen did not change. Log messages are only for the developer, in Android Studio.',note:'👀 Users never see Logcat'},
  {cap:'Logcat shows many system messages. Type `tag:FirstApp` in its search box to see only yours.',log:'(filter: tag:FirstApp)'},
  {cap:'**Rule:** use `Log.d(tag, message)` to check what your code does, and filter Logcat by your tag.'}
 ]},

'Mistake: crashing on empty input':{
 phones:[
  {id:'L',title:'✗ Wrong: toInt()',bar:'FirstApp',ui:[
   {id:'n1',k:'input',ph:'Enter first number'},
   {id:'add',k:'button',t:'Add Numbers'},
   {id:'res',k:'text',t:'Result:'}]},
  {id:'R',title:'✓ Correct: toIntOrNull()',bar:'FirstApp',ui:[
   {id:'n1',k:'input',ph:'Enter first number'},
   {id:'add',k:'button',t:'Add Numbers'},
   {id:'res',k:'text',t:'Result:'}]}],
 steps:[
  {cap:'Two calculators. The user forgets to type a number and taps the button with an **empty** box.'},
  {cap:'**Left:** `toInt()` cannot turn "" into a number. It throws an exception and the app closes.',tap:'L.add',dialog:{L:{title:'FirstApp keeps stopping',btns:['Close app']}},log:['E/AndroidRuntime: FATAL EXCEPTION: main','java.lang.NumberFormatException: For input string: ""'],note:{L:'❌ Crash'}},
  {cap:'**Right:** `toIntOrNull()` returns null instead. The `if` checks it and shows a message.',tap:'R.add',set:{'R.res':{t:'Please enter a number',c:'warn'}},note:{R:'✅ App keeps running'}},
  {cap:'The user types 7 and taps again. The right app works normally.',set:{'R.n1':{t:'7'},'R.res':{t:'Result: 7',c:'ok'}},tap:'R.add'},
  {cap:'**Rule:** text from the user can be anything. Use `toIntOrNull()` and check for null.',set:{'R.add':{hl:true}}}
 ]},

'Mistake: Activity not in the manifest':{
 phones:[
  {id:'L',title:'✗ Wrong: no <activity> entry',bar:'FirstApp',ui:[
   {k:'title',t:'Welcome'},
   {id:'open',k:'button',t:'Open profile'}],
   screens:{profile:[{k:'title',t:'Profile'}]}},
  {id:'R',title:'✓ Correct: ProfileActivity listed',bar:'FirstApp',ui:[
   {k:'title',t:'Welcome'},
   {id:'open',k:'button',t:'Open profile'}],
   screens:{profile:[{k:'title',t:'👤 Profile',al:'center'},{k:'text',t:'Ali · Roll no 7',al:'center'}]}}],
 steps:[
  {cap:'Both apps have a ProfileActivity.kt file. Only the right app lists it in AndroidManifest.xml.'},
  {cap:'**Left:** tap Open profile. Android looks in the manifest, cannot find the screen, and the app crashes.',tap:'L.open',dialog:{L:{title:'FirstApp keeps stopping',btns:['Close app']}},log:'ActivityNotFoundException: Unable to find explicit activity class …ProfileActivity; have you declared this activity in your AndroidManifest.xml?',note:{L:'❌ Crash'}},
  {cap:'**Right:** the screen is listed, so Android opens it.',tap:'R.open',scr:{R:'profile'},bar:{R:'Profile'},note:{R:'✅ Opens'}},
  {cap:'**Rule:** new screen = new `<activity>` in the manifest. File → New → Activity adds it for you.'}
 ]}
});
