/* Lecture 13 phone demos (type:'phone' storyboards; format documented in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 13 */
MAD.demos(13,{
'PHP: insert a student':{
 phone:{bar:'Student Manager',ui:[
  {id:'name',k:'input',ph:'Student name'},
  {id:'roll',k:'input',ph:'Roll number'},
  {id:'marks',k:'input',ph:'Marks'},
  {id:'save',k:'button',t:'Save to MySQL'},
  {id:'wait',k:'spinner',t:'Saving…',hide:true},
  {id:'reply',k:'box',t:'Server reply appears here',a:.5}]},
 steps:[
  {cap:'The app has three boxes and a **Save** button. The button sends the values to `insert.php` with a POST request.'},
  {cap:'The user types a name, a roll number and marks.',set:{name:{t:'Ali Raza'},roll:{t:'2025-CS-01'},marks:{t:'85'}}},
  {cap:'Tap **Save**. The phone sends `name`, `roll_no` and `marks`. PHP reads them from `$_POST`.',tap:'save',set:{wait:{hide:false}}},
  {cap:'The values pass the checks. A **prepared statement** saves the row in MySQL, and PHP answers with JSON.',set:{wait:{hide:true},reply:{t:'`{"success":true, "message":"Student saved", "id":1}`',a:1,c:'ok'}},toast:'Student saved',note:'✅ Row 1 in MySQL'},
  {cap:'Now try again with an empty roll number and marks “abc”.',set:{name:{t:'Ali Raza'},roll:{t:''},marks:{t:'abc'},reply:{t:'Server reply appears here',a:.5,c:''}}},
  {cap:'PHP refuses the bad input. It answers with **status code 400** and a JSON message. Nothing is saved.',tap:'save',set:{reply:{t:'400 · Name, roll number and whole-number marks are required',a:1,c:'bad'}},note:'❌ Not saved'},
  {cap:'**Rule:** the PHP script checks the input, saves it with a prepared statement, and always answers in JSON.',set:{reply:{hl:true}}}
 ]},
'PHP: read students as JSON':{
 phone:{bar:'Student Manager',ui:[
  {id:'load',k:'button',t:'Load all students'},
  {id:'wait',k:'spinner',t:'Loading…',hide:true},
  {id:'json',k:'box',t:'fetch.php reply',a:.5},
  {id:'list',k:'list',items:[]}]},
 steps:[
  {cap:'The list is empty. The **Load** button asks `fetch.php` for every student.'},
  {cap:'Tap **Load**. PHP runs a SELECT and puts each row into an array.',tap:'load',set:{wait:{hide:false}}},
  {cap:'`json_encode` turns the whole array into one JSON text. This is what the phone receives.',set:{wait:{hide:true},json:{t:'`[{"id":"1","name":"Ali Raza",…},{"id":"2","name":"Sara Khan",…}]`',a:1}}},
  {cap:'The app reads the JSON array. Each object becomes one row in the list.',set:{list:{items:['Ali Raza (2025-CS-01) — 85','Sara Khan (2025-CS-02) — 92']}},note:'✅ 2 rows from MySQL'},
  {cap:'Note: the marks come as text ("85"), because mysqli gives numbers as strings. `getInt()` still reads them.',set:{json:{hl:true}}},
  {cap:'If the table is empty, PHP sends `[]` and the list stays empty. No crash.',set:{json:{t:'`[]`',hl:false},list:{items:[]}},note:'Empty table → []'},
  {cap:'**Rule:** PHP collects the rows into an array and sends one JSON text; the app turns it back into list rows.'}
 ]},
'Mistake: putting user input inside the SQL text':{
 phones:[
  {id:'L',title:'✗ Wrong: input inside the SQL',bar:'Student Manager',ui:[
   {id:'name',k:'input',ph:'Student name'},
   {id:'save',k:'button',t:'Save'},
   {id:'out',k:'box',t:'Server reply',a:.5}]},
  {id:'R',title:'✓ Correct: prepared statement',bar:'Student Manager',ui:[
   {id:'name',k:'input',ph:'Student name'},
   {id:'save',k:'button',t:'Save'},
   {id:'out',k:'box',t:'Server reply',a:.5}]}],
 steps:[
  {cap:'Two versions of the same app. **Left:** PHP glues the name into the SQL text. **Right:** PHP uses `prepare` + `bind_param`.'},
  {cap:'Both users type a real name with an apostrophe: **O\'Brien**.',set:{'L.name':{t:'O\'Brien'},'R.name':{t:'O\'Brien'}}},
  {cap:'Left: the apostrophe ends the SQL text too early. MySQL gives a syntax error and the student is not saved.',tap:'L.save',set:{'L.out':{t:'Error: SQL syntax error',a:1,c:'bad'}},note:{L:'❌ Not saved'}},
  {cap:'Right: the name goes in as a **value**, not as SQL. It is saved exactly as typed.',tap:'R.save',set:{'R.out':{t:'Student saved',a:1,c:'ok'}},toast:{R:'Student saved'},note:{R:'✅ O\'Brien saved'}},
  {cap:'Worse: an attacker can type SQL instead of a name. On the left it can change the query, and the server is open to everyone.',set:{'L.name':{t:'x\'); DROP TABLE…'},'R.name':{t:'x\'); DROP TABLE…'}},note:{L:'⚠️ Attacker controls the SQL',R:'Stored as plain text'}},
  {cap:'**Rule:** user input always goes through a prepared statement (`?` + `bind_param`), never inside the SQL text.',set:{'R.out':{hl:true}}}
 ]},
'AsyncTask (as in the course outline)':{
 phone:{bar:'AsyncTask demo',ui:[
  {id:'go',k:'button',t:'Start task'},
  {id:'wait',k:'spinner',t:'Working…',hide:true},
  {id:'out',k:'text',t:'Result: –'}]},
 steps:[
  {cap:'A button starts an AsyncTask. Watch the three callbacks run in order.'},
  {cap:'`onPreExecute` runs on the **UI thread** first. It shows the progress spinner.',tap:'go',set:{wait:{hide:false}},log:'D/Task: onPreExecute (main)'},
  {cap:'`doInBackground` runs on a **background thread**. The slow network work happens here. The screen stays smooth.',log:'D/Task: doInBackground (AsyncTask #1)',note:'Screen still responds'},
  {cap:'`onPostExecute` runs on the **UI thread** again with the result. Now it is safe to change views.',set:{wait:{hide:true},out:{t:'Result: result text',c:'ok'}},log:'D/Task: onPostExecute (main)'},
  {cap:'Remember: AsyncTask is **deprecated since API 30** (Android 11). It still works, but new code uses coroutines.',note:'⚠️ Deprecated in API 30'},
  {cap:'**Rule:** before (UI) → slow work (background) → after (UI). This idea stays the same with coroutines.'}
 ]},
'Internet permission & cleartext':{
 phones:[
  {id:'L',title:'No INTERNET / cleartext blocked',bar:'Student Manager',ui:[
   {id:'load',k:'button',t:'Load all students'},
   {id:'out',k:'box',t:'–',a:.5},
   {id:'list',k:'list',items:[]}]},
  {id:'R',title:'INTERNET + config for 10.0.2.2',bar:'Student Manager',ui:[
   {id:'load',k:'button',t:'Load all students'},
   {id:'out',k:'box',t:'–',a:.5},
   {id:'list',k:'list',items:[]}]}],
 steps:[
  {cap:'Same app twice. **Left:** the manifest has no INTERNET permission. **Right:** INTERNET plus a network security config.'},
  {cap:'Left: tap **Load**. Without INTERNET the app may not open any network socket. The socket is refused and the call fails.',tap:'L.load',set:{'L.out':{t:'Operation not permitted (no INTERNET)',a:1,c:'bad'}},log:'E/Api: SocketException: socket failed: EPERM',note:{L:'❌ No network'}},
  {cap:'Left, INTERNET added but no config: since **Android 9** plain `http://` is blocked by default.',set:{'L.out':{t:'Cleartext HTTP to 10.0.2.2 not permitted',c:'bad'}},log:'E/Api: UnknownServiceException: CLEARTEXT communication to 10.0.2.2 not permitted',note:{L:'❌ Blocked on Android 9+'}},
  {cap:'Right: the config allows plain HTTP **only for 10.0.2.2**. The request goes through and the list fills.',tap:'R.load',set:{'R.out':{t:'200 OK',a:1,c:'ok'},'R.list':{items:['Ali Raza (2025-CS-01) — 85','Sara Khan (2025-CS-02) — 92']}},note:{R:'✅ Loaded'}},
  {cap:'Any other `http://` address is still blocked on the right. Only HTTPS works there.',note:{R:'Other sites: HTTPS only'}},
  {cap:'**Rule:** add INTERNET to the manifest, and allow plain HTTP only for your test PC; everything else stays HTTPS.'}
 ]},
'Mistake: “localhost” from the emulator':{
 phones:[
  {id:'L',title:'✗ Wrong: http://localhost/',bar:'Student Manager',ui:[
   {id:'load',k:'button',t:'Load all students'},
   {id:'wait',k:'spinner',t:'Loading…',hide:true},
   {id:'list',k:'list',items:[]}]},
  {id:'R',title:'✓ Correct: http://10.0.2.2/',bar:'Student Manager',ui:[
   {id:'load',k:'button',t:'Load all students'},
   {id:'wait',k:'spinner',t:'Loading…',hide:true},
   {id:'list',k:'list',items:[]}]}],
 steps:[
  {cap:'XAMPP runs on your PC. Both apps run in the emulator. Only the address is different.'},
  {cap:'Both users tap **Load**.',tap:['L.load','R.load'],set:{'L.wait':{hide:false},'R.wait':{hide:false}}},
  {cap:'Left: `localhost` means the **emulator itself**. No web server runs there, so the connection is refused.',set:{'L.wait':{hide:true}},toast:{L:'Could not load students'},log:'E/Api: ConnectException: Connection refused',note:{L:'❌ Connection refused'}},
  {cap:'Right: `10.0.2.2` is the emulator\'s special name for your PC. Apache answers and the list fills.',set:{'R.wait':{hide:true},'R.list':{items:['Ali Raza (2025-CS-01) — 85','Sara Khan (2025-CS-02) — 92']}},note:{R:'✅ Reached the PC'}},
  {cap:'On a **real phone** use the PC\'s Wi-Fi IP (from `ipconfig`), e.g. 192.168.1.5. Both must be on the same Wi-Fi.',note:{L:'Real phone: PC\'s Wi-Fi IP',R:'Emulator only: 10.0.2.2'}},
  {cap:'**Rule:** emulator → 10.0.2.2; real phone → the PC\'s Wi-Fi IP; live server → https://your-domain.'}
 ]},
'The app with AsyncTask (outline version)':{
 phone:{bar:'Student Manager',ui:[
  {id:'name',k:'input',ph:'Student name'},
  {id:'roll',k:'input',ph:'Roll number'},
  {id:'marks',k:'input',ph:'Marks'},
  {id:'save',k:'button',t:'Save to MySQL'},
  {id:'load',k:'button',t:'Load all students'},
  {id:'list',k:'list',items:['Ali Raza (2025-CS-01) — 85']}]},
 steps:[
  {cap:'The complete app. One student is already in MySQL.'},
  {cap:'The user types marks “abc” and taps **Save**. `toIntOrNull` catches it before anything is sent.',set:{name:{t:'Sara Khan'},roll:{t:'2025-CS-02'},marks:{t:'abc'}},tap:'save',toast:'Please fill all fields',note:'Nothing sent to the server'},
  {cap:'Correct the marks to 92 and tap **Save**. `InsertTask` calls `insert.php` in `doInBackground`.',set:{marks:{t:'92'}},tap:'save',log:'D/InsertTask: doInBackground → insert.php'},
  {cap:'`onPostExecute` shows the server\'s message, then starts `FetchTask` to reload the list.',toast:'Student saved',log:'D/FetchTask: doInBackground → fetch.php'},
  {cap:'FetchTask downloads the JSON and fills the ListView on the UI thread. Sara is now in the list.',set:{name:{t:''},roll:{t:''},marks:{t:''},list:{items:['Ali Raza (2025-CS-01) — 85','Sara Khan (2025-CS-02) — 92']}},note:'✅ List from MySQL'},
  {cap:'Now Apache is stopped in XAMPP. Tap **Load**: the error is caught and a Toast explains it. The app does not crash.',tap:'load',toast:'Could not load students',note:'Server off → message, no crash'},
  {cap:'**Rule:** network work in `doInBackground`, Toasts and list updates in `onPostExecute`.'}
 ]},
'The app with coroutines (modern version)':{
 phone:{bar:'Student Manager',ui:[
  {id:'name',k:'input',ph:'Student name'},
  {id:'roll',k:'input',ph:'Roll number'},
  {id:'marks',k:'input',ph:'Marks'},
  {id:'save',k:'button',t:'Save to MySQL'},
  {id:'load',k:'button',t:'Load all students'},
  {id:'list',k:'list',items:['Ali Raza (2025-CS-01) — 85']}]},
 steps:[
  {cap:'The same screen, now with coroutines. The user fills in Sara\'s details.',set:{name:{t:'Sara Khan'},roll:{t:'2025-CS-02'},marks:{t:'92'}}},
  {cap:'Tap **Save**. `lifecycleScope.launch` starts on the main thread, then `withContext(Dispatchers.IO)` sends the request in the background.',tap:'save',log:['D/App: launch on main','D/App: insert on DefaultDispatcher-worker-1']},
  {cap:'Back on the main thread, the Toast shows the server\'s message.',toast:'Student saved',log:'D/App: back on main'},
  {cap:'`loadStudents()` downloads the list in the background and fills it on the main thread.',set:{name:{t:''},roll:{t:''},marks:{t:''},list:{items:['Ali Raza (2025-CS-01) — 85','Sara Khan (2025-CS-02) — 92']}},note:'✅ Saved and reloaded'},
  {cap:'Apache stopped, tap **Load**: the `IOException` is caught. The user sees a message, not a crash.',tap:'load',toast:'Could not load students'},
  {cap:'If the user leaves the screen during a request, `lifecycleScope` cancels the coroutine. No result arrives at a dead screen.',note:'Cancelled with the screen'},
  {cap:'**Rule:** `lifecycleScope.launch` + `withContext(Dispatchers.IO)` = background network, then the UI — no extra class.'}
 ]}
});
