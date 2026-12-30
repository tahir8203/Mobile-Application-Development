/* Lecture 9 phone demos (type:'phone' storyboards; format documented above Viz.phone in assets/present.js).
   Key = exact slide title. Check with: node tools/check-demos.js 9 */
MAD.demos(9,{
'Two pairs students mix up':{
 phone:{bar:'Notes',ui:[
   {k:'title',t:'My notes'},
   {k:'list',items:['Buy milk','Lab report','Call Ali']},
   {id:'photo',k:'button',t:'Add photo'}],
  screens:{home:[
   {k:'image',t:'🏠',al:'center'},
   {k:'text',t:'Home screen',al:'center'}]}},
 steps:[
  {cap:'The Notes app opens. `onStart()` makes it **visible**, then `onResume()` makes it **touchable**.',log:['D/LIFECYCLE: onCreate()','D/LIFECYCLE: onStart()','D/LIFECYCLE: onResume()']},
  {cap:'Tap **Add photo**. The camera permission dialog is a system screen on top. The app is still visible behind it, but cannot be touched: only `onPause()` runs.',tap:'photo',dialog:{title:'Allow Notes to take pictures and record video?',btns:['While using the app','Only this time','Don’t allow']},log:'D/LIFECYCLE: onPause()',note:'Visible, not touchable'},
  {cap:'The user answers. The dialog closes and the app is touchable again: `onResume()` runs. It was never stopped.',dialog:{title:'Allow Notes to take pictures and record video?',btns:['While using the app','Only this time','Don’t allow']},tap:'!While using the app',log:'D/LIFECYCLE: onResume()'},
  {cap:'Now press **Home**. The app is completely hidden: `onPause()` and then `onStop()`.',scr:'home',bar:'Launcher',log:['D/LIFECYCLE: onPause()','D/LIFECYCLE: onStop()'],note:'Fully hidden'},
  {cap:'Open the app again from Recents. It becomes visible (`onStart()`), then touchable (`onResume()`).',scr:'main',bar:'Notes',log:['D/LIFECYCLE: onRestart()','D/LIFECYCLE: onStart()','D/LIFECYCLE: onResume()']},
  {cap:'Note: an ordinary AlertDialog inside your **own** Activity does not call `onPause()`. Only another Activity on top (like a system dialog) or split screen does.',set:{photo:{hl:true}}},
  {cap:'**Rule:** visible = started (`onStart`/`onStop`). Touchable = resumed (`onResume`/`onPause`).'}
 ]},

'ActivityLifeCycleDemo: MainActivity.kt':{
 phone:{bar:'Launcher',ui:[
   {k:'title',t:'Activity Life Cycle Demo',al:'center'},
   {k:'text',t:'Open Logcat, filter: LIFECYCLE',al:'center'},
   {k:'text',t:'Then press Home, reopen and rotate',al:'center'}],
  screens:{home:[
   {k:'image',t:'🏠',al:'center'},
   {id:'icon',k:'chip',t:'📱 LifecycleDemo',al:'center'}]}},
 steps:[
  {cap:'The phone’s home screen. The user taps the app icon.',scr:'home',tap:'icon',dur:0},
  {cap:'Android creates MainActivity and calls three callbacks in order. Each one prints its line to Logcat.',scr:'main',bar:'ActivityLifeCycleDemo',log:['D/LIFECYCLE: 1. onCreate()','D/LIFECYCLE: 2. onStart()','D/LIFECYCLE: 3. onResume()']},
  {cap:'Press **Home**. The app loses focus, then becomes hidden. It is stopped, not destroyed.',scr:'home',bar:'Launcher',log:['D/LIFECYCLE: 4. onPause()','D/LIFECYCLE: 5. onStop()']},
  {cap:'Reopen it from Recents. `onRestart()` runs because the Activity still exists. `onCreate()` does **not** run again.',scr:'main',bar:'ActivityLifeCycleDemo',log:['D/LIFECYCLE: 6. onRestart()','D/LIFECYCLE: 2. onStart()','D/LIFECYCLE: 3. onResume()']},
  {cap:'Rotate the phone. Android destroys the Activity and builds a new one, so the full chain runs: down to `onDestroy()`, then up from `onCreate()`.',note:'🔄 Rotated',log:['D/LIFECYCLE: 4. onPause()','D/LIFECYCLE: 5. onStop()','D/LIFECYCLE: 7. onDestroy()','D/LIFECYCLE: 1. onCreate()','D/LIFECYCLE: 2. onStart()','D/LIFECYCLE: 3. onResume()']},
  {cap:'**Rule:** you never call these methods. Android calls them; you only decide what each one does.'}
 ]},

'Mistake: forgetting super':{
 phones:[
  {id:'L',title:'✗ Wrong: no super.onCreate()',bar:'Launcher',ui:[
   {k:'image',t:'🏠',al:'center'},
   {id:'icon',k:'chip',t:'📱 MyApp',al:'center'}],
   screens:{app:[{k:'title',t:'Welcome!',al:'center'},{k:'text',t:'The app is running.',al:'center'}]}},
  {id:'R',title:'✓ Correct: super.onCreate() first',bar:'Launcher',ui:[
   {k:'image',t:'🏠',al:'center'},
   {id:'icon',k:'chip',t:'📱 MyApp',al:'center'}],
   screens:{app:[{k:'title',t:'Welcome!',al:'center'},{k:'text',t:'The app is running.',al:'center'}]}}],
 steps:[
  {cap:'The same app on two phones. **Left:** `onCreate()` forgets `super.onCreate()`. **Right:** it calls it first. Tap the icon on both.',tap:['L.icon','R.icon']},
  {cap:'Right opens normally. Left crashes at once: Android checks that the parent’s `onCreate()` ran, and it did not.',scr:{R:'app'},bar:{R:'MyApp'},dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},note:{L:'❌ Crash',R:'✅ Opens'},log:'E/AndroidRuntime: SuperNotCalledException: Activity did not call through to super.onCreate()'},
  {cap:'The user can only close the app. Logcat names the exact problem: `SuperNotCalledException`.',dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},tap:'L.!Close app'},
  {cap:'The same check exists for `onStart()`, `onResume()`, `onPause()`, `onStop()` and `onDestroy()`. Android Studio also underlines a missing super call.',note:{R:'✅ super first, then your code'}},
  {cap:'**Rule:** every callback calls `super` first (in onCreate, before `setContentView`).'}
 ]},

'Back on the first screen: Android 12 changed it':{
 phones:[
  {id:'L',title:'Android 11 and older',bar:'MyApp',ui:[
   {k:'title',t:'New note'},
   {id:'in',k:'input',ph:'Type a note',t:'Buy milk'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'},{k:'text',t:'Home screen',al:'center'}]}},
  {id:'R',title:'Android 12 and newer',bar:'MyApp',ui:[
   {k:'title',t:'New note'},
   {id:'in',k:'input',ph:'Type a note',t:'Buy milk'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'},{k:'text',t:'Home screen',al:'center'}]}}],
 steps:[
  {cap:'The same app on two phones. MainActivity is the first (launcher) screen. The user typed “Buy milk” but did not save it.'},
  {cap:'Press **Back** on both. Android 11 finishes the Activity. Android 12+ only moves it to the background, like Home.',scr:{L:'home',R:'home'},bar:{L:'Launcher',R:'Launcher'},log:['[Android 11]  onPause → onStop → onDestroy','[Android 12+] onPause → onStop'],note:{L:'Destroyed',R:'Only stopped'}},
  {cap:'Open the app again. Left starts from zero: a new Activity, empty box. Right comes back warm with the text still there.',scr:{L:'main',R:'main'},bar:{L:'MyApp',R:'MyApp'},set:{'L.in':{t:''}},log:['[Android 11]  onCreate → onStart → onResume','[Android 12+] onRestart → onStart → onResume'],note:{L:'Cold start',R:'Warm start'}},
  {cap:'On a **second** screen, or after `finish()`, Back still destroys the Activity on every version. Android may also kill a background app later to free memory.'},
  {cap:'**Rule:** to test `onDestroy()` on a new phone, call `finish()` or rotate. Never rely on Back.'}
 ]},

'Save a value with onSaveInstanceState':{
 phones:[
  {id:'L',title:'✗ Plain var count only',bar:'Counter',ui:[
   {id:'cnt',k:'title',t:'0',al:'center'},
   {id:'add',k:'button',t:'+',al:'center'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'}]}},
  {id:'R',title:'✓ Saved in the Bundle',bar:'Counter',ui:[
   {id:'cnt',k:'title',t:'0',al:'center'},
   {id:'add',k:'button',t:'+',al:'center'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'}]}}],
 steps:[
  {cap:'Two counters. **Left:** `count` is a plain variable. **Right:** it is also saved in `onSaveInstanceState()`.'},
  {cap:'Tap **+** three times on both phones. Both show 3.',tap:['L.add','R.add'],set:{'L.cnt':{t:'3'},'R.cnt':{t:'3'}}},
  {cap:'Press Home and come back. Both still show 3: the Activity was only stopped, not destroyed.',scr:{L:'home',R:'home'},bar:{L:'Launcher',R:'Launcher'}},
  {cap:'Back in the app: 3 on both phones.',scr:{L:'main',R:'main'},bar:{L:'Counter',R:'Counter'}},
  {cap:'Now **rotate** both. Android destroys the Activity and creates a new one. Left starts again at 0. Right reads 3 back from `savedInstanceState`.',set:{'L.cnt':{t:'0',c:'bad'},'R.cnt':{t:'3',c:'ok'}},note:{L:'❌ Lost after rotation',R:'✅ Still 3'},log:['R: onSaveInstanceState → putInt("count", 3)','both: onDestroy → new onCreate','R: getInt("count") → 3']},
  {cap:'**Rule:** small values that must survive rotation go into the Bundle in `onSaveInstanceState()`.'}
 ]},

'Keep it in a ViewModel':{
 phone:{bar:'Counter',ui:[
   {id:'cnt',k:'title',t:'0',al:'center'},
   {id:'add',k:'button',t:'+',al:'center'},
   {k:'text',t:'count lives in CounterViewModel',al:'center'}],
  screens:{home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'📱 Counter',al:'center'}]}},
 steps:[
  {cap:'The counter is stored in a `CounterViewModel`, not in the Activity.'},
  {cap:'Tap **+** three times. `vm.count` becomes 3.',tap:'add',set:{cnt:{t:'3'}}},
  {cap:'Rotate the phone. A new MainActivity is created, but `by viewModels()` gives it the **same** ViewModel. The screen shows 3.',note:'🔄 Rotated: still 3',set:{cnt:{c:'ok'}},log:['D/Main: onDestroy()  (rotation)','D/Main: onCreate()   same CounterViewModel, count = 3']},
  {cap:'Now swipe the app away in Recents. The Activity finishes for good, so its ViewModel is cleared too.',scr:'home',bar:'Launcher',log:'D/Main: onDestroy()  (finished) → ViewModel cleared'},
  {cap:'Open the app again: a new ViewModel, so the counter starts at 0.',scr:'main',bar:'Counter',set:{cnt:{t:'0',c:null}}},
  {cap:'**Rule:** screen data that must survive rotation lives in a ViewModel. It is not kept when the screen is closed for good.'}
 ]},

'Your SplashScreenDemo: SplashActivity.kt':{
 phone:{bar:'Launcher',ui:[
   {k:'image',t:'🚀',al:'center'},
   {k:'title',t:'SplashScreenDemo',al:'center'},
   {id:'timer',k:'chip',t:'⏱ 0 s',al:'center'}],
  screens:{
   home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'🚀 SplashScreenDemo',al:'center'}],
   sys:[{k:'image',t:'🟦',al:'center'},{k:'text',t:'System splash (app icon)',al:'center'}],
   mainact:[{k:'title',t:'Welcome!'},{k:'text',t:'This is MainActivity.'}]}},
 steps:[
  {cap:'The home screen. The user taps the app icon.',scr:'home',tap:'icon',dur:0},
  {cap:'On Android 12+ the system first shows its own splash with the app icon. Every app gets this one.',scr:'sys',bar:''},
  {cap:'Then SplashActivity shows `activity_splash`. The `Handler` starts a 3-second timer.',scr:'main',bar:'SplashScreenDemo',note:'Second splash on Android 12+'},
  {cap:'The user waits… even if the app was ready long ago. The timer is fixed.',set:{timer:{t:'⏱ 3 s',c:'warn'}}},
  {cap:'After 3 s: `startActivity()` opens MainActivity and `finish()` closes the splash.',scr:'mainact',bar:'MainActivity',log:'D/Splash: 3000 ms → startActivity(MainActivity), finish()'},
  {cap:'Press Back: the app goes away. The splash does not come back, because it was finished.',scr:'home',bar:'Launcher',note:'✅ No splash on Back'},
  {cap:'**Rule:** this old way works, but it waits a fixed time and shows two splashes on Android 12+. New apps use the SplashScreen API.'}
 ]},

'installSplashScreen() in MainActivity':{
 phone:{bar:'Launcher',ui:[
   {k:'title',t:'Welcome!'},
   {k:'text',t:'Settings loaded.'},
   {k:'switch',t:'Dark mode',on:true}],
  screens:{
   home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'🚀 SplashScreenDemo',al:'center'}],
   splash:[{k:'image',t:'🚀',al:'center'},{id:'st',k:'text',t:'Blue background · app icon',al:'center'}]}},
 steps:[
  {cap:'The home screen. The user taps the app icon.',scr:'home',tap:'icon',dur:0},
  {cap:'The splash appears at once. The system draws it from the splash theme (`Theme.App.Starting`): background colour and icon.',scr:'splash',bar:''},
  {cap:'`installSplashScreen()` runs before `super.onCreate()`. `setKeepOnScreenCondition` keeps the splash while `vm.isReady` is false.',note:'isReady = false → splash stays',log:'D/Main: loadSettings() started'},
  {cap:'Settings are loaded, `isReady` becomes true, and the splash goes away. MainActivity shows with the normal theme.',scr:'main',bar:'SplashScreenDemo',log:'D/Main: isReady = true → splash removed'},
  {cap:'No SplashActivity, no fixed delay. Press Back and you leave the app; there is no extra splash screen to come back to.',scr:'home',bar:'Launcher'},
  {cap:'**Rule:** call `installSplashScreen()` before `super.onCreate()`, and keep the splash only until the app is ready.'}
 ]},

'Mistake: heavy work in onPause()':{
 phones:[
  {id:'L',title:'✗ Slow work in onPause()',bar:'Gallery',ui:[
   {k:'title',t:'My photos'},
   {k:'list',items:['🌄 Trip.jpg','🐱 Cat.jpg','🎂 Party.jpg']},
   {id:'go',k:'button',t:'Open camera'}],
   screens:{cam:[{k:'image',t:'📷',al:'center'},{k:'text',t:'Camera ready',al:'center'}]}},
  {id:'R',title:'✓ Quick onPause(), save in onStop()',bar:'Gallery',ui:[
   {k:'title',t:'My photos'},
   {k:'list',items:['🌄 Trip.jpg','🐱 Cat.jpg','🎂 Party.jpg']},
   {id:'go',k:'button',t:'Open camera'}],
   screens:{cam:[{k:'image',t:'📷',al:'center'},{k:'text',t:'Camera ready',al:'center'}]}}],
 steps:[
  {cap:'Two gallery apps. Both open a camera screen when you tap the button.'},
  {cap:'Tap **Open camera** on both. The next screen cannot start until the old screen’s `onPause()` returns.',tap:['L.go','R.go'],log:['L: onPause → uploadAllPhotos()… saveDatabase()…','R: onPause → player.pause()  (done)']},
  {cap:'Right: the camera opens at once. Left: the user is stuck on the old screen while `onPause()` uploads and saves.',scr:{R:'cam'},bar:{R:'Camera'},note:{L:'⏳ Waiting…',R:'✅ Opens at once'}},
  {cap:'Left finally opens, seconds late. If the main thread is blocked too long, Android can even show “isn’t responding”.',scr:{L:'cam'},bar:{L:'Camera'},note:{L:'🐢 Opened late'}},
  {cap:'Right saves the draft in `onStop()`, after the camera is already on screen. The user never waits.',log:'R: onStop → saveDraft()',note:{R:'Saved in onStop()'}},
  {cap:'**Rule:** onPause: pause, quickly. onStop: save and release. Very slow work belongs on a background thread.'}
 ]}
});
