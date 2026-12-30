/* Lecture 11 phone demos (type:'phone' storyboards; format documented above Viz.phone in assets/present.js).
   Key = exact slide title. Check with: node tools/check-demos.js 11 */
MAD.demos(11,{
'Mistake: UPDATE or DELETE without WHERE':{
 phones:[
  {id:'L',title:'✗ No WHERE',bar:'Students',ui:[
   {id:'lv',k:'list',items:['1 | Ali | 20','2 | Sara | 21','3 | Hamza | 19']},
   {id:'up',k:'button',t:'Set age of id 1 to 22'},
   {id:'del',k:'button',t:'Delete id 1'}]},
  {id:'R',title:'✓ WHERE id = 1',bar:'Students',ui:[
   {id:'lv',k:'list',items:['1 | Ali | 20','2 | Sara | 21','3 | Hamza | 19']},
   {id:'up',k:'button',t:'Set age of id 1 to 22'},
   {id:'del',k:'button',t:'Delete id 1'}]}],
 steps:[
  {cap:'The same students table on two phones. Both buttons are meant to change only student **1**.'},
  {cap:'Tap the update button. Right changes one row. Left forgot WHERE, so **every** student is now 22.',tap:['L.up','R.up'],set:{'L.lv':{items:['1 | Ali | 22','2 | Sara | 22','3 | Hamza | 22']},'R.lv':{items:['1 | Ali | 22','2 | Sara | 21','3 | Hamza | 19']}},note:{L:'❌ 3 rows changed',R:'✅ 1 row changed'}},
  {cap:'Tap the delete button. Right removes only Ali. Left empties the whole table.',tap:['L.del','R.del'],set:{'L.lv':{items:['No records found']},'R.lv':{items:['2 | Sara | 21','3 | Hamza | 19']}},note:{L:'❌ Table empty',R:'✅ 1 row deleted'}},
  {cap:'There was no warning and there is no undo. SQL did exactly what it was told.',set:{'L.lv':{c:'bad'}}},
  {cap:'**Rule:** before running UPDATE or DELETE, read the WHERE out loud.'}
 ]},

'The database helper':{
 phone:{bar:'Students',ui:[
   {k:'title',t:'StudentDB'},
   {id:'lv',k:'list',items:['No records found']},
   {id:'ins',k:'button',t:'Insert Student'}],
  screens:{home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'📱 Students',al:'center'}]}},
 steps:[
  {cap:'First run after installing. The database file `StudentDB` does not exist yet.'},
  {cap:'The first time the app uses the database, the helper creates the file and calls `onCreate()`. The table is made.',tap:'ins',log:'D/DB: onCreate() → CREATE TABLE students',set:{lv:{items:['1 | Ali | 21']}}},
  {cap:'Insert one more student. The rows are saved in the file on the phone.',tap:'ins',set:{lv:{items:['1 | Ali | 21','2 | Sara | 20']}}},
  {cap:'Close the app and open it again. The file exists with version 1, so neither `onCreate()` nor `onUpgrade()` runs. The data is still there.',scr:'home',bar:'Launcher',tap:'icon@home'},
  {cap:'Back in the app: both students are still in the list.',scr:'main',bar:'Students',note:'✅ Data kept'},
  {cap:'A new app version sets `DATABASE_VERSION = 2`. On start, `onUpgrade()` runs. Our simple version drops the table and creates it again.',log:'D/DB: onUpgrade(1 → 2) → DROP TABLE, onCreate()',set:{lv:{items:['No records found'],c:'bad'}},note:'⚠️ Old data lost'},
  {cap:'**Rule:** `onCreate()` runs once per install; `onUpgrade()` runs when the version goes up. Real apps use ALTER TABLE to keep data.'}
 ]},

'Insert and read':{
 phone:{bar:'Students',ui:[
   {id:'name',k:'input',ph:'Student Name'},
   {id:'age',k:'input',ph:'Student Age'},
   {id:'ins',k:'button',t:'Insert'},
   {id:'view',k:'button',t:'View all'},
   {id:'out',k:'box',t:'—'}],
  screens:{home:[{k:'image',t:'🏠',al:'center'},{id:'icon',k:'chip',t:'📱 Students',al:'center'}]}},
 steps:[
  {cap:'An empty form and an empty table.'},
  {cap:'Type Ali, 21 and tap **Insert**. ContentValues carries the row into `insert()`, which returns the new id: 1.',set:{name:{t:'Ali'},age:{t:'21'}},tap:'ins',toast:'New id: 1'},
  {cap:'Insert Sara, 20. SQLite gives her id 2 by itself.',set:{name:{t:'Sara'},age:{t:'20'}},tap:'ins',toast:'New id: 2'},
  {cap:'Tap **View all**. `rawQuery()` returns a Cursor; the loop turns each row into a Student. `use { }` closes the Cursor.',tap:'view',set:{out:{t:'1 | Ali | 21 · 2 | Sara | 20'}}},
  {cap:'Close the app completely and open it again. Tap **View all**: both rows are still there, because they are in a file on the phone.',scr:'home',bar:'Launcher',tap:'icon@home'},
  {cap:'Same two students after the restart.',scr:'main',bar:'Students',set:{name:{t:''},age:{t:''}},tap:'view',note:'✅ Stored on the phone'},
  {cap:'**Rule:** insert with ContentValues, read with a Cursor, and close it with `use { }`.'}
 ]},

'Update and delete':{
 phone:{bar:'Students',ui:[
   {id:'lv',k:'list',items:['1 | Ali | 21','2 | Sara | 20']},
   {id:'id',k:'input',ph:'Student ID'},
   {id:'name',k:'input',ph:'Name'},
   {id:'age',k:'input',ph:'Age'},
   {k:'row',kids:[{id:'up',k:'button',t:'Update'},{id:'del',k:'button',t:'Delete'}]}]},
 steps:[
  {cap:'Two students in the table. Update and delete both need an id.'},
  {cap:'Id 1, Ahmed, 22 → **Update**. `update()` returns 1: one row changed.',set:{id:{t:'1'},name:{t:'Ahmed'},age:{t:'22'}},tap:'up'},
  {cap:'The list shows the new name and age.',set:{lv:{items:['1 | **Ahmed** | 22','2 | Sara | 20']}},toast:'1 row changed'},
  {cap:'Try id 99. No row matches the WHERE, so `update()` returns 0. Nothing changes.',set:{id:{t:'99'},name:{t:'X'},age:{t:'1'}},tap:'up',toast:'0 rows changed'},
  {cap:'Id 2 → **Delete**. `delete()` returns 1 and Sara is gone.',set:{id:{t:'2'},name:{t:''},age:{t:''},lv:{items:['1 | Ahmed | 22']}},tap:'del',toast:'1 row deleted'},
  {cap:'**Rule:** update and delete use `"id = ?"` plus the value; check the returned count to know if a row matched.'}
 ]},

'MainActivity: connect the buttons':{
 phone:{bar:'Student CRUD',ui:[
   {id:'id',k:'input',ph:'Student ID (for Update/Delete)'},
   {id:'name',k:'input',ph:'Student Name'},
   {id:'age',k:'input',ph:'Student Age'},
   {k:'row',kids:[{id:'ins',k:'button',t:'Insert'},{id:'view',k:'button',t:'View'}]},
   {k:'row',kids:[{id:'up',k:'button',t:'Update'},{id:'del',k:'button',t:'Delete'}]},
   {id:'out',k:'text',t:''}]},
 steps:[
  {cap:'The app from your notes: three boxes and four buttons. The DatabaseHelper is created in `onCreate()`.'},
  {cap:'Type Ali, leave Age empty, tap **Insert**. `toIntOrNull()` gives null, so the check stops it.',set:{name:{t:'Ali'}},tap:'ins',toast:'Enter a name and a valid age'},
  {cap:'Add the age and insert again. Then do the same for Sara, 20.',set:{age:{t:'21'}},tap:'ins',toast:'Student inserted with id 1'},
  {cap:'Tap **View**. Every row is listed in the TextView.',set:{name:{t:''},age:{t:''},out:{t:'ID: 1 | Name: Ali | Age: 21 · ID: 2 | Name: Sara | Age: 20'}},tap:'view'},
  {cap:'Id 1, Ahmed, 22 → **Update**.',set:{id:{t:'1'},name:{t:'Ahmed'},age:{t:'22'}},tap:'up',toast:'Student updated'},
  {cap:'Id 9 → **Update**. No such student, so 0 rows change and the app says so.',set:{id:{t:'9'}},tap:'up',toast:'No student with id 9'},
  {cap:'Id 2 → **Delete**, then **View** again.',set:{id:{t:'2'},name:{t:''},age:{t:''},out:{t:'ID: 1 | Name: Ahmed | Age: 22'}},tap:['del','view'],toast:'Student deleted'},
  {cap:'**Rule:** read the boxes, check them, call the helper, show the result. Close the helper in `onDestroy()`.'}
 ]},

'RegisterActivity and LoginActivity':{
 phone:{bar:'Login',ui:[
   {id:'lUser',k:'input',ph:'User Name'},
   {id:'lPass',k:'input',ph:'Password'},
   {id:'signIn',k:'button',t:'SIGN IN'},
   {id:'signUp',k:'button',t:'SIGNUP'}],
  screens:{
   reg:[
    {id:'rUser',k:'input',ph:'User Name'},
    {id:'rPass',k:'input',ph:'Password'},
    {id:'rConf',k:'input',ph:'Confirm Password'},
    {id:'create',k:'button',t:'CREATE ACCOUNT'}],
   welcome:[
    {k:'image',t:'👋',al:'center'},
    {k:'title',t:'Welcome, ali',al:'center'}]}},
 steps:[
  {cap:'The app opens on LoginActivity. No account exists yet, so the user taps **SIGNUP**.',tap:'signUp'},
  {cap:'RegisterActivity opens. Tapping **CREATE ACCOUNT** with empty boxes fails the first `when` check.',scr:'reg',bar:'Register',tap:'create',toast:'Please fill all fields'},
  {cap:'The two passwords are different, so the second check stops it.',set:{rUser:{t:'ali'},rPass:{t:'••••'},rConf:{t:'•••••'}},tap:'create',toast:'Passwords do not match'},
  {cap:'Fix the password. `userExists()` is false, `insertEntry()` saves the row, and the app goes to Login.',set:{rConf:{t:'••••'}},tap:'create',toast:'Account created'},
  {cap:'Back on Login. A wrong password: `checkUser()` finds no matching row.',scr:'main',bar:'Login',set:{lUser:{t:'ali'},lPass:{t:'•••••'}},tap:'signIn',toast:'Invalid username or password'},
  {cap:'The right password: `checkUser()` finds the row, and an Intent with the extra `USER_NAME` opens WelcomeActivity.',set:{lPass:{t:'••••'}},tap:'signIn',toast:'Login successful'},
  {cap:'WelcomeActivity reads the extra and greets the user.',scr:'welcome',bar:'Welcome'},
  {cap:'**Rule:** Register = check, then insert. Login = SELECT with ? placeholders, then open the next screen.'}
 ]},

'Mistake: building SQL by joining strings':{
 phones:[
  {id:'L',title:'✗ Joined strings',bar:'Login',ui:[
   {id:'user',k:'input',ph:'User Name'},
   {id:'pass',k:'input',ph:'Password'},
   {id:'go',k:'button',t:'SIGN IN'}],
   screens:{in:[{k:'image',t:'🔓',al:'center'},{k:'title',t:'Welcome, admin',al:'center'}]}},
  {id:'R',title:'✓ ? placeholders',bar:'Login',ui:[
   {id:'user',k:'input',ph:'User Name'},
   {id:'pass',k:'input',ph:'Password'},
   {id:'go',k:'button',t:'SIGN IN'}],
   screens:{in:[{k:'image',t:'🔓',al:'center'},{k:'title',t:'Welcome, admin',al:'center'}]}}],
 steps:[
  {cap:'Two login screens. **Left** puts the typed text straight into the SQL string. **Right** uses `?` and `arrayOf(user, pass)`.'},
  {cap:'A real user named **O’Brien** signs in. Her apostrophe ends the SQL string early on the left: syntax error, crash.',set:{'L.user':{t:'O\'Brien'},'R.user':{t:'O\'Brien'},'L.pass':{t:'••••'},'R.pass':{t:'••••'}},tap:['L.go','R.go'],dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},toast:{R:'Invalid username or password'},log:'E/SQLiteLog: near "Brien": syntax error'},
  {cap:'Now an attacker types `admin\' --` and any password. On the left, `--` turns the password check into a comment.',set:{'L.user':{t:'admin\' --'},'R.user':{t:'admin\' --'},'L.pass':{t:'xyz'},'R.pass':{t:'xyz'}},tap:['L.go','R.go']},
  {cap:'Left logs in as admin without the password. Right treats the whole text as a plain user name: no such user.',scr:{L:'in'},bar:{L:'Welcome'},toast:{R:'Invalid username or password'},note:{L:'❌ Logged in without password',R:'✅ Blocked'}},
  {cap:'**Rule:** never join user text into SQL. Use `?` and pass the values in `arrayOf(…)`.'}
 ]},

'Filters in Kotlin with query()':{
 phone:{bar:'Search',ui:[
   {k:'text',t:'Rows: Ali 21 · Sara 20 · Hamza 22 · Sana 21 · Saad 22'},
   {id:'min',k:'input',ph:'Minimum age'},
   {id:'start',k:'input',ph:'Name starts with'},
   {id:'go',k:'button',t:'Search'},
   {id:'res',k:'list',items:[]}]},
 steps:[
  {cap:'Five students in the table. The search screen builds a filter with `query()`.'},
  {cap:'Minimum age 21, name starts with S → **Search**. The WHERE is `age >= ? AND name LIKE ?` with the values 21 and S%.',set:{min:{t:'21'},start:{t:'S'}},tap:'go'},
  {cap:'Two rows match, sorted by age, highest first (`age DESC`).',set:{res:{items:['Saad (22)','Sana (21)']}}},
  {cap:'Change the minimum age to 20. Sara now matches too.',set:{min:{t:'20'},res:{items:['Saad (22)','Sana (21)','Sara (20)']}},tap:'go'},
  {cap:'Minimum 22, starts with H → only Hamza.',set:{min:{t:'22'},start:{t:'H'},res:{items:['Hamza (22)']}},tap:'go'},
  {cap:'**Rule:** `query()` builds the SELECT from parts; the filter values still go in as `?` arguments.'}
 ]}
});
