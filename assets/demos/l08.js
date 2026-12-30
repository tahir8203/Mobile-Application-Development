/* Lecture 8 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 8 */
MAD.demos(8,{
'Storing data with the Editor':{
 phone:{bar:'Profile',ui:[
  {k:'title',t:'Your profile'},
  {id:'name',k:'input',ph:'Name'},
  {id:'age',k:'input',ph:'Age'},
  {id:'save',k:'button',t:'Save'}],
  screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'row',kids:[{k:'chip',t:'📞 Phone'},{id:'icon',k:'chip',t:'👤 Profile'}]}]}},
 steps:[
  {cap:'A profile screen. MyPrefs.xml is still empty.',log:'D/Prefs: MyPrefs.xml → (empty)'},
  {cap:'The user types **Ali** and **20**.',set:{name:{t:'Ali'},age:{t:'20'}}},
  {cap:'The user taps **Save**. The code calls `edit()`, then one `put…` per value. Nothing is written yet.',tap:'save',note:'Editor holds the changes…'},
  {cap:'`apply()` saves: memory is updated at once, and MyPrefs.xml is written in the background.',log:['D/Prefs: username → Ali','D/Prefs: userAge → 20','D/Prefs: isLoggedIn → true'],note:'✅ Saved'},
  {cap:'The user closes the app. The file stays in the app’s private folder.',scr:'home',bar:'Home'},
  {cap:'The values are still in MyPrefs.xml, ready to be read when the app opens again (next slide).',tap:'icon',note:'💾 Data survives closing'},
  {cap:'**Rule:** `edit()` → `put…` → `apply()`. Without the last step, nothing is saved.',scr:'main',bar:'Profile',set:{save:{hl:true},name:{t:''},age:{t:''}}}
 ]},

'apply() vs commit()':{
 phones:[
  {id:'L',title:'apply()',bar:'Settings',ui:[
   {k:'title',t:'Appearance'},
   {id:'dark',k:'switch',t:'Dark mode',on:false},
   {id:'lang',k:'button',t:'Language'}]},
  {id:'R',title:'commit() on the main thread',bar:'Settings',ui:[
   {k:'title',t:'Appearance'},
   {id:'dark',k:'switch',t:'Dark mode',on:false},
   {id:'lang',k:'button',t:'Language'}]}],
 steps:[
  {cap:'Same Settings screen. **Left** saves with `apply()`. **Right** saves with `commit()` on the main thread.'},
  {cap:'Both users turn on **Dark mode**. Both save "theme" = "dark".',tap:['L.dark','R.dark'],set:{'L.dark':{on:true},'R.dark':{on:true}}},
  {cap:'**Left:** apply() updates memory and returns at once; the file is written in the background. **Right:** commit() waits until the file is written.',note:{L:'✅ Returns at once',R:'⏳ Waiting for the disk…'}},
  {cap:'With a small file the wait is tiny. With a big file or a slow disk, commit() freezes the screen: the next tap is not handled yet.',tap:['L.lang','R.lang'],toast:{L:'Language'},note:{R:'🧊 Tap waits'}},
  {cap:'In return, commit() tells you if it worked (true / false). apply() returns nothing.',note:{L:'returns nothing',R:'returns true'}},
  {cap:'**Rule:** use `apply()`. Use `commit()` only when you must know at once that saving worked.',set:{'L.dark':{hl:true}}}
 ]},

'Reading data back':{
 phones:[
  {id:'L',title:'Fresh install',bar:'Profile',ui:[
   {k:'title',t:'Saved data'},
   {id:'u',k:'text',t:'username = ?'},
   {id:'a',k:'text',t:'age = ?'},
   {id:'l',k:'text',t:'loggedIn = ?'},
   {id:'load',k:'button',t:'Read'}]},
  {id:'R',title:'After the storing code ran',bar:'Profile',ui:[
   {k:'title',t:'Saved data'},
   {id:'u',k:'text',t:'username = ?'},
   {id:'a',k:'text',t:'age = ?'},
   {id:'l',k:'text',t:'loggedIn = ?'},
   {id:'load',k:'button',t:'Read'}]}],
 steps:[
  {cap:'**Left** was just installed. **Right** already saved Ali, 20 and true.'},
  {cap:'Both users tap **Read**. The code calls `getString`, `getInt` and `getBoolean`, each with a default.',tap:['L.load','R.load']},
  {cap:'**Left:** no keys exist yet, so each call returns its default. **Right:** the saved values come back.',set:{'L.u':{t:'username = Guest',c:'warn'},'L.a':{t:'age = 0',c:'warn'},'L.l':{t:'loggedIn = false',c:'warn'},'R.u':{t:'username = Ali',c:'ok'},'R.a':{t:'age = 20',c:'ok'},'R.l':{t:'loggedIn = true',c:'ok'}},note:{L:'Defaults',R:'Saved values'}},
  {cap:'On the right, `contains("username")` is true, and `prefs.all` logs every saved pair (the order may vary).',log:['D/Prefs: Username is set','D/Prefs: username → Ali','D/Prefs: userAge → 20','D/Prefs: isLoggedIn → true']},
  {cap:'**Rule:** every `get…` needs a sensible default — it is what users see before anything is saved.',set:{'L.u':{hl:true}}}
 ]},

'Removing data and logging out':{
 phone:{bar:'Home',ui:[
  {k:'title',t:'Welcome, Ali'},
  {k:'text',t:'You are logged in.'},
  {id:'out',k:'button',t:'Logout'}],
  screens:{
   login:[{k:'title',t:'Login'},{id:'user',k:'input',ph:'Username'},{id:'pass',k:'input',ph:'Password'},{id:'lg',k:'button',t:'Login'}],
   launcher:[{k:'text',t:'Home screen',al:'center'},{k:'row',kids:[{k:'chip',t:'📞 Phone'},{id:'icon',k:'chip',t:'🎓 MyApp'}]}]}},
 steps:[
  {cap:'The user is logged in. MyPrefs holds username = Ali and isLoggedIn = true.',log:'D/Prefs: username → Ali · isLoggedIn → true'},
  {cap:'The user taps **Logout**. `clear().apply()` deletes every key in MyPrefs.',tap:'out',log:'D/Prefs: MyPrefs.xml → (empty)'},
  {cap:'`startActivity` opens LoginActivity, and `finish()` closes the home screen.',scr:'login',bar:'Login'},
  {cap:'The user presses Back. The old home screen is gone, so the app closes instead of showing it again.',scr:'launcher',bar:'Home screen',note:'◀ Back → app closes'},
  {cap:'The user opens the app again.',tap:'icon'},
  {cap:'isLoggedIn is gone (false), so the app shows the login screen. The user must log in again.',scr:'login',bar:'Login',note:'✅ Logged out for real'},
  {cap:'**Rule:** `remove()` deletes one key, `clear()` deletes them all. Logout = clear, open login, `finish()`.',set:{lg:{hl:true}}}
 ]},

'SharedPrefDemo: the layout and the code':{
 phone:{bar:'SharedPrefDemo',ui:[
  {id:'etName',k:'input',ph:'Enter Name'},
  {id:'etAge',k:'input',ph:'Enter Age'},
  {id:'btnSave',k:'button',t:'Save Data'},
  {id:'btnLoad',k:'button',t:'Load Data'},
  {id:'tvResult',k:'text',t:''}],
  screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'row',kids:[{k:'chip',t:'📞 Phone'},{id:'icon',k:'chip',t:'🗝️ SharedPrefDemo'}]}]}},
 steps:[
  {cap:'The SharedPrefDemo app: two EditTexts, **Save Data**, **Load Data** and a result TextView.'},
  {cap:'The user types **Ali** but forgets the age, then taps Save. `toIntOrNull()` gives null, so nothing is saved.',set:{etName:{t:'Ali'}},tap:'btnSave',toast:'Enter a valid age'},
  {cap:'Now with age **21**. The name and age go into MyPrefs under "username" and "userage".',set:{etAge:{t:'21'}},tap:'btnSave',toast:'Data Saved!'},
  {cap:'The user closes the app completely — even swipes it away from Recents.',scr:'home',bar:'Home screen'},
  {cap:'Later, the user opens the app again.',tap:'icon'},
  {cap:'A fresh screen: the EditTexts are empty. The data lives in the file, not in the views.',scr:'main',bar:'SharedPrefDemo',set:{etName:{t:''},etAge:{t:''}}},
  {cap:'The user taps **Load Data**. getString and getInt read the file: Name: Ali, Age: 21 — it survived.',tap:'btnLoad',set:{tvResult:{t:'Name: Ali · Age: 21',c:'ok',hl:true}}},
  {cap:'**Rule:** SharedPreferences survive closing and restarting the app. They are deleted only by uninstalling or clearing the app’s data.',set:{btnLoad:{hl:true}}}
 ]},

'Write and read a private file':{
 phone:{bar:'Notes',ui:[
  {k:'title',t:'My note'},
  {id:'note',k:'input',ph:'Write a note'},
  {id:'save',k:'button',t:'Save'}],
  screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'row',kids:[{k:'chip',t:'📞 Phone'},{id:'icon',k:'chip',t:'📝 Notes'}]}]}},
 steps:[
  {cap:'A tiny notes app. On first start `readNote()` finds no file and returns "" — an empty note, no crash.',note:'📄 note.txt: not created yet'},
  {cap:'The user writes **Buy milk** and taps Save. `openFileOutput` creates note.txt in the app’s private folder.',set:{note:{t:'Buy milk'}},tap:'save',note:'✅ note.txt written'},
  {cap:'The user closes the app.',scr:'home',bar:'Home screen'},
  {cap:'Later, the user opens the app again.',tap:'icon'},
  {cap:'In onCreate, `readNote()` reads note.txt, and the EditText shows **Buy milk** again.',scr:'main',bar:'Notes',set:{note:{t:'Buy milk',hl:true}}},
  {cap:'Other apps cannot read note.txt. Uninstalling the app deletes it.',note:'🔒 Private to this app'},
  {cap:'**Rule:** longer private text → a file with `openFileOutput` / `openFileInput`. Small settings → SharedPreferences.',set:{note:{hl:false},save:{hl:true}}}
 ]},

'Mistake: forgetting apply()':{
 phones:[
  {id:'L',title:'✗ Wrong: no apply()',bar:'MyApp',ui:[
   {id:'name',k:'input',ph:'Username'},
   {id:'save',k:'button',t:'Save'},
   {id:'info',k:'text',t:''}],
   screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'image',t:'📱'}]}},
  {id:'R',title:'✓ Correct: ends with apply()',bar:'MyApp',ui:[
   {id:'name',k:'input',ph:'Username'},
   {id:'save',k:'button',t:'Save'},
   {id:'info',k:'text',t:''}],
   screens:{home:[{k:'text',t:'Home screen',al:'center'},{k:'image',t:'📱'}]}}],
 steps:[
  {cap:'Same screen on both phones. The only difference: the right code ends with `.apply()`.'},
  {cap:'Both users type **Ali** and tap Save. No error on either phone.',set:{'L.name':{t:'Ali'},'R.name':{t:'Ali'}},tap:['L.save','R.save']},
  {cap:'Both users close the app.',scr:{L:'home',R:'home'},bar:{L:'Home screen',R:'Home screen'}},
  {cap:'They open the app again. **Left:** the Editor was never applied, so nothing was written. **Right:** Ali is still there.',scr:{L:'main',R:'main'},bar:{L:'MyApp',R:'MyApp'},set:{'L.name':{t:''},'R.name':{t:''},'L.info':{t:'Saved name: (none)',c:'bad'},'R.info':{t:'Saved name: Ali',c:'ok'}},note:{L:'❌ Lost',R:'✅ Saved'}},
  {cap:'The left bug is silent: no crash, no warning — the data is simply gone.',note:{L:'⚠️ No error anywhere'}},
  {cap:'**Rule:** every `edit()` must end with `apply()` (or `commit()`).',set:{'R.info':{hl:true}}}
 ]},

'Mistake: storing passwords in plain text':{
 phones:[
  {id:'L',title:'✗ Wrong: password saved',bar:'Login',ui:[
   {k:'title',t:'Login'},
   {k:'input',ph:'Username',t:'ali'},
   {k:'input',ph:'Password',t:'••••••••'},
   {id:'lg',k:'button',t:'Login'}],
   screens:{file:[{k:'text',t:'📂 shared_prefs/MyPrefs.xml'},{id:'f',k:'box',t:'`password` = **ali12345**'}]}},
  {id:'R',title:'✓ Correct: flag + token',bar:'Login',ui:[
   {k:'title',t:'Login'},
   {k:'input',ph:'Username',t:'ali'},
   {k:'input',ph:'Password',t:'••••••••'},
   {id:'lg',k:'button',t:'Login'}],
   screens:{file:[{k:'text',t:'📂 shared_prefs/MyPrefs.xml'},{id:'f',k:'box',t:'`isLoggedIn` = true · `authToken` = eyJhbGci…'}]}}],
 steps:[
  {cap:'Both users log in. **Left** saves the password in SharedPreferences. **Right** saves only a login flag and a token from the server.'},
  {cap:'Both users tap **Login**. Both apps work the same on screen.',tap:['L.lg','R.lg'],note:{L:'✅ Logged in',R:'✅ Logged in'}},
  {cap:'But on a rooted phone, or from a backup, MyPrefs.xml is just a readable text file.',scr:{L:'file',R:'file'},bar:{L:'File viewer',R:'File viewer'}},
  {cap:'**Left:** the password is there in plain text — and people reuse passwords. **Right:** no password; the server can cancel a stolen token.',set:{'L.f':{c:'bad',hl:true},'R.f':{c:'ok'}},note:{L:'❌ Password readable',R:'✅ No password stored'}},
  {cap:'**Rule:** never store passwords. Store a login flag or a token; real secrets go through the Android Keystore.',set:{'R.f':{hl:true}}}
 ]}
});
