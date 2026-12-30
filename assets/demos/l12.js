/* Lecture 12 phone demos (type:'phone' storyboards; format documented above Viz.phone in assets/present.js).
   Key = exact slide title. Check with: node tools/check-demos.js 12 */
MAD.demos(12,{
'Mistake: “test mode” forever':{
 phones:[
  {id:'L',title:'✗ Test-mode rules shipped',bar:'Student Cloud',ui:[
   {k:'title',t:'Students'},
   {id:'lv',k:'list',items:['Ali | 20 | Okara','Sara | 22 | Lahore','Hamza | 21 | Multan']}]},
  {id:'R',title:'✓ Rules: auth != null',bar:'Student Cloud',ui:[
   {k:'title',t:'Students'},
   {id:'lv',k:'list',items:['Ali | 20 | Okara','Sara | 22 | Lahore','Hamza | 21 | Multan']}]}],
 steps:[
  {cap:'The same app on two phones, each with its own database. Left still has `.read: true, .write: true`. Right allows signed-in users only.'},
  {cap:'A stranger finds the database URL and sends a delete request from a laptop. They are not signed in to the app.',log:['Stranger → DELETE /Students  (no sign-in)']},
  {cap:'Left: the rules say yes, so the data is gone and the live list empties on every phone. Right: the server refuses.',set:{'L.lv':{items:['No Records Found'],c:'bad'}},log:['Left database:  200 OK — Students deleted','Right database: 401 Permission denied'],note:{L:'❌ Data deleted by a stranger',R:'✅ Permission denied'}},
  {cap:'Rules run on Google’s server, not in your app. Hiding the URL or checking in Kotlin does not protect the data.'},
  {cap:'**Rule:** before anyone else uses your app, lock the rules (`auth != null` or owner-only).'}
 ]},

'Register: createUserWithEmailAndPassword':{
 phone:{bar:'Register',ui:[
   {id:'email',k:'input',ph:'Email'},
   {id:'pass',k:'input',ph:'Password'},
   {id:'conf',k:'input',ph:'Confirm Password'},
   {id:'reg',k:'button',t:'Register'}],
  screens:{login:[
   {k:'input',ph:'Email'},
   {k:'input',ph:'Password'},
   {k:'button',t:'Login'}]}},
 steps:[
  {cap:'The register screen. Empty boxes → **Register**: the first check stops it before Firebase is called.',tap:'reg',toast:'Please fill all fields'},
  {cap:'Password “123” is too short. Firebase needs at least 6 characters, so we check it ourselves first.',set:{email:{t:'ali@gmail.com'},pass:{t:'•••'},conf:{t:'•••'}},tap:'reg',toast:'Password must be at least 6 characters'},
  {cap:'The two passwords do not match.',set:{pass:{t:'••••••'},conf:{t:'•••••••'}},tap:'reg',toast:'Passwords do not match'},
  {cap:'All good. `createUserWithEmailAndPassword()` sends the request. The answer comes a moment later in the listener.',set:{conf:{t:'••••••'}},tap:'reg'},
  {cap:'Success: “Account created”, LoginActivity opens. The user now appears in Console → Authentication → Users with a UID.',scr:'login',bar:'Login',toast:'Account created',note:'☁️ Users: ali@gmail.com'},
  {cap:'Someone later registers the same email again. Firebase refuses and the listener shows its message.',scr:'main',bar:'Register',tap:'reg',toast:'Failed: The email address is already in use by another account.'},
  {cap:'**Rule:** check the boxes first, then call Firebase and handle success and failure in the listener.'}
 ]},

'Sign in: signInWithEmailAndPassword':{
 phone:{bar:'Login',ui:[
   {id:'email',k:'input',ph:'Email'},
   {id:'pass',k:'input',ph:'Password'},
   {id:'login',k:'button',t:'Login'},
   {k:'text',t:'No account? Sign up',al:'center'}],
  screens:{
   home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'☁️ Student Cloud',al:'center'}],
   app:[{k:'title',t:'Students'},{k:'list',items:['Ali | 20 | Okara','Sara | 22 | Lahore']}]}},
 steps:[
  {cap:'The login screen. The user types the email and a wrong password.',set:{email:{t:'ali@gmail.com'},pass:{t:'•••••'}}},
  {cap:'`signInWithEmailAndPassword()` fails. Firebase does not say whether the email or the password was wrong.',tap:'login',toast:'Invalid email or password'},
  {cap:'The right password: the task succeeds, MainActivity opens and LoginActivity finishes.',set:{pass:{t:'••••••'}},tap:'login'},
  {cap:'The user is in the app.',scr:'app',bar:'Student Cloud'},
  {cap:'Close the app and open it again tomorrow. Firebase remembers the user on the phone.',scr:'home',bar:'Launcher',tap:'icon@home'},
  {cap:'In `onStart()`, `currentUser` is not null, so the login screen is skipped and MainActivity opens directly.',scr:'app',bar:'Student Cloud',note:'✅ No second login'},
  {cap:'**Rule:** sign in once; check `auth.currentUser` in `onStart()` to skip the login screen.'}
 ]},

'Store a single value':{
 phone:{bar:'School',ui:[
   {k:'title',t:'School name'},
   {id:'in',k:'input',ph:'School name',t:'GES 53/2-L Okara'},
   {id:'save',k:'button',t:'Save'}]},
 steps:[
  {cap:'A reference points to the node `SchoolName` in the tree. Nothing is written yet.'},
  {cap:'Tap **Save**. `setValue()` writes the text; when the server confirms, the success listener shows a Toast.',tap:'save',toast:'Saved',note:'☁️ SchoolName: "GES 53/2-L Okara"'},
  {cap:'Change the text and save again. `setValue()` **replaces** the old value at that node.',set:{in:{t:'Govt High School Okara'}},tap:'save',toast:'Saved',note:'☁️ SchoolName: "Govt High School Okara"'},
  {cap:'Offline? No Toast yet. The write waits in the local cache and is sent when the internet comes back; then “Saved” appears.',note:'📴 Waiting for the network'},
  {cap:'If the rules deny the write, the failure listener runs instead.',tap:'save',toast:'Error: Firebase Database error: Permission denied',note:'❌ Rules said no'},
  {cap:'**Rule:** `getReference()` picks the address, `setValue()` writes there, and the listeners tell you the result.'}
 ]},

'Add many records with push()':{
 phone:{bar:'Add student',ui:[
   {id:'name',k:'input',ph:'Name'},
   {id:'age',k:'input',ph:'Age'},
   {id:'city',k:'input',ph:'City'},
   {id:'save',k:'button',t:'Save'}]},
 steps:[
  {cap:'The `Students` node is empty in the console.',note:'☁️ Students: (empty)'},
  {cap:'Save Sara. `push()` makes a new unique key, then `setValue()` writes the object under it.',set:{name:{t:'Sara'},age:{t:'22'},city:{t:'Lahore'}},tap:'save',note:'☁️ -Nx7aK3f…: Sara'},
  {cap:'Save Hamza. Another new key, so a second record is **added**, not replaced.',set:{name:{t:'Hamza'},age:{t:'21'},city:{t:'Multan'}},tap:'save',note:'☁️ -Nx7aK3f…: Sara · -Nx7bQ9z…: Hamza'},
  {cap:'Push keys are based on time, so the records stay in the order they were added.'},
  {cap:'Compare: with a fixed `child("student1")` the second save would replace Sara with Hamza.',note:'student1: Hamza (Sara gone)'},
  {cap:'**Rule:** one record per item? Use `push()`. It is Firebase’s AUTOINCREMENT.'}
 ]},

'Read once':{
 phones:[
  {id:'L',title:'Student’s phone · read once',bar:'School',ui:[
   {k:'title',t:'Your school'},
   {id:'school',k:'box',t:'…'}],
   screens:{other:[{k:'title',t:'Timetable'},{k:'text',t:'(another screen)'}]}},
  {id:'R',title:'Teacher’s phone · edits the name',bar:'Admin',ui:[
   {id:'in',k:'input',ph:'School name',t:'GES 53/2-L Okara'},
   {id:'save',k:'button',t:'Save'}]}],
 steps:[
  {cap:'The student opens the screen. `addListenerForSingleValueEvent()` delivers one snapshot.',set:{'L.school':{t:'GES 53/2-L Okara'}}},
  {cap:'The teacher changes the name and saves.',set:{'R.in':{t:'Govt High School Okara'}},tap:'R.save',toast:{R:'Saved'}},
  {cap:'The student’s screen does **not** change. A single-value listener stops after its first answer.',set:{'L.school':{c:'warn'}},note:{L:'⚠️ Old value'}},
  {cap:'The student leaves the screen and comes back. A new read runs and gets the new name.',scr:{L:'other'},bar:{L:'Timetable'}},
  {cap:'Back on the school screen: fresh data.',scr:{L:'main'},bar:{L:'School'},set:{'L.school':{t:'Govt High School Okara',c:'ok'}},note:{L:'✅ Read again'}},
  {cap:'**Rule:** read once for data that rarely changes. For live data, use `addValueEventListener()`.'}
 ]},

'Read in real time':{
 phones:[
  {id:'L',title:'Phone A',bar:'Students',ui:[
   {id:'in',k:'input',ph:'Name'},
   {id:'save',k:'button',t:'Save'},
   {id:'res',k:'box',t:'No Records Found'}]},
  {id:'R',title:'Phone B',bar:'Students',ui:[
   {id:'in',k:'input',ph:'Name'},
   {id:'save',k:'button',t:'Save'},
   {id:'res',k:'box',t:'No Records Found'}]}],
 steps:[
  {cap:'Two phones, same app, same `Students` node. Each attached `addValueEventListener()`. It runs once at the start: no records.'},
  {cap:'Phone B saves Ali. Its own listener fires at once from the local cache.',set:{'R.in':{t:'Ali'},'R.res':{t:'Ali | 20 | Okara'}},tap:'R.save'},
  {cap:'A moment later the server sends the change to Phone A. Its `onDataChange()` runs and the list updates by itself.',set:{'R.in':{t:''},'L.res':{t:'Ali | 20 | Okara'}},note:{L:'✅ Updated live'}},
  {cap:'Phone A saves Sara. Both lists now show two students, with no refresh button.',set:{'L.in':{t:'Sara'},'L.res':{t:'Ali | 20 | Okara · Sara | 22 | Lahore'},'R.res':{t:'Ali | 20 | Okara · Sara | 22 | Lahore'}},tap:'L.save',note:{R:'✅ Updated live'}},
  {cap:'Each time, the listener gets a snapshot of the **whole** node and rebuilds the text.'},
  {cap:'**Rule:** `addValueEventListener()` = live data from every phone, delivered again after each change.'}
 ]},

'Mistake: a listener that is never removed':{
 phones:[
  {id:'L',title:'✗ Added in onCreate, never removed',bar:'Students',ui:[
   {k:'title',t:'Students'},
   {id:'res',k:'box',t:'Ali | 20 | Okara'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'},{k:'text',t:'Home screen',al:'center'}]}},
  {id:'R',title:'✓ onStart add / onStop remove',bar:'Students',ui:[
   {k:'title',t:'Students'},
   {id:'res',k:'box',t:'Ali | 20 | Okara'}],
   screens:{home:[{k:'image',t:'🏠',al:'center'},{k:'text',t:'Home screen',al:'center'}]}}],
 steps:[
  {cap:'Both apps show a live list. Left adds the listener in `onCreate()`. Right adds it in `onStart()`.',log:['L: listener added (onCreate)','R: listener added (onStart)']},
  {cap:'Press Home on both. Right removes its listener in `onStop()`. Left keeps it attached.',scr:{L:'home',R:'home'},bar:{L:'Launcher',R:'Launcher'},log:'R: listener removed (onStop)'},
  {cap:'Another user adds Sara. Left still downloads and handles the change while hidden, using data and battery.',log:'L: onDataChange()  ← app is hidden',note:{L:'⚠️ Still listening',R:'✅ Quiet'}},
  {cap:'Back in the app. Right adds the listener again and gets the latest list at once.',scr:{L:'main',R:'main'},bar:{L:'Students',R:'Students'},set:{'L.res':{t:'Ali | 20 | Okara · Sara | 22 | Lahore'},'R.res':{t:'Ali | 20 | Okara · Sara | 22 | Lahore'}},log:'R: listener added (onStart)'},
  {cap:'Now rotate. Left runs `onCreate()` again and adds a **second** listener; the old one still holds the destroyed screen.',note:{L:'❌ 2 listeners now'},log:['L: listener added (onCreate) → 2 listeners','R: onStop remove → onStart add → 1 listener']},
  {cap:'**Rule:** attach in `onStart()`, remove in `onStop()`.'}
 ]},

'MainActivity: save, live list, logout':{
 phone:{bar:'Student Cloud',ui:[
   {id:'name',k:'input',ph:'Student Name'},
   {id:'age',k:'input',ph:'Student Age'},
   {id:'city',k:'input',ph:'City'},
   {id:'save',k:'button',t:'Save to Cloud'},
   {id:'res',k:'box',t:'No Records Found'},
   {id:'out',k:'button',t:'Logout'}],
  screens:{
   home:[{k:'image',t:'🏠',al:'center'},{k:'text',t:'Home screen',al:'center'}],
   login:[{k:'input',ph:'Email'},{k:'input',ph:'Password'},{k:'button',t:'Login'}]}},
 steps:[
  {cap:'After login, MainActivity starts. `onStart()` attaches the listener; the database is still empty.',log:'onStart → listener added'},
  {cap:'Tap **Save to Cloud** with Age empty. The check stops it before anything is sent.',set:{name:{t:'Ali'},city:{t:'Okara'}},tap:'save',toast:'Please fill all fields'},
  {cap:'Fill in the age and save. `push().setValue()` adds the student. On success the boxes clear, and the listener updates the list.',set:{age:{t:'20'}},tap:'save'},
  {cap:'The new student is in the live list.',set:{name:{t:''},age:{t:''},city:{t:''},res:{t:'Ali | 20 yrs | Okara'}},toast:'Saved to cloud'},
  {cap:'Press Home. `onStop()` removes the listener, so the hidden app downloads nothing.',scr:'home',bar:'Launcher',log:'onStop → listener removed'},
  {cap:'Meanwhile a classmate added Sara. Back in the app, `onStart()` attaches the listener again and the list is up to date.',scr:'main',bar:'Student Cloud',set:{res:{t:'Ali | 20 yrs | Okara · Sara | 22 yrs | Lahore'}},log:'onStart → listener added'},
  {cap:'Tap **Logout**. `signOut()` forgets the user on this phone.',tap:'out'},
  {cap:'MainActivity finishes and LoginActivity opens. Next time the app starts, the login screen is shown.',scr:'login',bar:'Login'},
  {cap:'**Rule:** save with `push().setValue()`, listen between onStart and onStop, and `signOut()` to log out.'}
 ]}
});
