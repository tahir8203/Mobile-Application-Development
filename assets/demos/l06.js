/* Lecture 6 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 6 */
MAD.demos(6,{
'Declare permissions in the manifest':{
 phones:[
  {id:'L',title:'✗ No CAMERA line in the manifest',bar:'Photo Diary',ui:[
   {k:'title',t:'My diary'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Take photo'}]},
  {id:'R',title:'✓ `<uses-permission … CAMERA />`',bar:'Photo Diary',ui:[
   {k:'title',t:'My diary'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Take photo'}]}],
 steps:[
  {cap:'Same app, same Kotlin code. Only the manifest is different: the left one has no CAMERA line.'},
  {cap:'The user taps **Take photo** on both phones. Both apps ask for CAMERA at run time.',tap:['L.btn','R.btn']},
  {cap:'**Left:** Android denies at once, with no pop-up, because the permission was never declared. **Right:** the system pop-up appears. The user taps Allow.',toast:{L:'Camera permission denied'},dialog:{R:{title:'Allow Photo Diary to take pictures and record video?',btns:['Don\'t allow','Allow']}},tap:'R.!Allow',note:{L:'❌ No pop-up at all'}},
  {cap:'**Right:** granted, so the camera feature runs. **Left:** the user never even got a choice.',toast:{R:'Camera ready'},note:{L:'❌ Silently denied',R:'✅ Granted'}},
  {cap:'**Rule:** every permission starts with a `<uses-permission>` line. Normal ones (INTERNET) need only that; dangerous ones also need a request.',set:{'R.btn':{hl:true}}}
 ]},

'Requesting with requestPermissions':{
 phone:{bar:'Permission demo',ui:[
  {k:'title',t:'Camera permission'},
  {k:'image',t:'📷'},
  {id:'btn',k:'button',t:'Request permission'}]},
 steps:[
  {cap:'One button. The manifest declares CAMERA, and the user has not answered yet.'},
  {cap:'The user taps the button. `checkSelfPermission` says not granted, so `requestPermissions` runs with request code 101.',tap:'btn'},
  {cap:'Android (not your app) shows the system pop-up. The user taps **Allow**.',dialog:{title:'Allow Permission demo to take pictures and record video?',btns:['Don\'t allow','Allow']},tap:'!Allow'},
  {cap:'Android calls `onRequestPermissionsResult` with code 101 and grantResults[0] = GRANTED.',toast:'Permission Granted',note:'✅ Granted'},
  {cap:'The user taps again. Now `checkSelfPermission` says GRANTED, so there is no pop-up.',tap:'btn',toast:'Permission Already Granted'},
  {cap:'**Rule:** this older style works, but `onRequestPermissionsResult` is deprecated. Read it; write the Activity Result API.',set:{btn:{hl:true}}}
 ]},

'Requesting with the Activity Result API':{
 phones:[
  {id:'L',title:'This user taps Allow',bar:'Camera app',ui:[
   {k:'title',t:'Camera'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Open camera'}]},
  {id:'R',title:'This user taps Don’t allow',bar:'Camera app',ui:[
   {k:'title',t:'Camera'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Open camera'}]}],
 steps:[
  {cap:'Same app on two phones. Neither user has answered the camera question yet.'},
  {cap:'Both users tap **Open camera**. Not granted yet, so `cameraPermission.launch(CAMERA)` runs.',tap:['L.btn','R.btn']},
  {cap:'Android shows the pop-up. The left user taps **Allow**; the right user taps **Don’t allow**.',dialog:{L:{title:'Allow Camera app to take pictures and record video?',btns:['Don\'t allow','Allow']},R:{title:'Allow Camera app to take pictures and record video?',btns:['Don\'t allow','Allow']}},tap:['L.!Allow','R.!Don\'t allow']},
  {cap:'The lambda receives `granted`. **Left:** true → `openCamera()`. **Right:** false → a polite Toast. No crash.',toast:{L:'Camera ready',R:'Camera permission denied'},note:{L:'granted = true',R:'granted = false'}},
  {cap:'**Left**, next tap: already granted, so the camera opens with no pop-up.',tap:'L.btn',toast:{L:'Camera ready'}},
  {cap:'**Rule:** register the launcher once as a property, `launch` it in the click, and handle true **and** false in the lambda.',set:{'L.btn':{hl:true},'R.btn':{hl:true}}}
 ]},

'Explaining why: the rationale':{
 phone:{bar:'Photo Diary',ui:[
  {k:'title',t:'New entry'},
  {k:'image',t:'📷'},
  {id:'btn',k:'button',t:'Add photo'}]},
 steps:[
  {cap:'This user already tapped **Don’t allow** once before.',note:'1 denial so far'},
  {cap:'The user taps **Add photo**. Now `shouldShowRequestPermissionRationale(CAMERA)` returns **true**.',tap:'btn'},
  {cap:'The app shows its **own** AlertDialog first, with one honest sentence. The user taps **Continue**.',dialog:{title:'Camera needed',text:'Photo Diary needs the camera to add pictures to your entries.',btns:['Not now','Continue']},tap:'!Continue'},
  {cap:'Only now the launcher shows the system pop-up. The user understands why and taps **Allow**.',dialog:{title:'Allow Photo Diary to take pictures and record video?',btns:['Don\'t allow','Allow']},tap:'!Allow'},
  {cap:'Granted, so the camera feature runs. Tapping **Not now** would simply close the dialog, and the app would stay usable.',toast:'Camera ready',note:'✅ Granted'},
  {cap:'**Rule:** after a first "No", explain WHY in one honest sentence before asking again. Never trick the user.',set:{btn:{hl:true}}}
 ]},

'Denied twice: open the Settings page':{
 phone:{bar:'Photo Diary',ui:[
  {k:'title',t:'New entry'},
  {k:'image',t:'📷'},
  {id:'btn',k:'button',t:'Add photo'},
  {id:'msg',k:'box',t:'Camera is off. Allow it in Settings to add photos.',hide:true},
  {id:'set',k:'button',t:'Settings',hide:true}],
  screens:{
   info:[{k:'title',t:'Photo Diary'},{k:'text',t:'App info'},{id:'infoList',k:'list',items:['Notifications','**Permissions**','Storage']}],
   camera:[{k:'title',t:'Camera permission'},{id:'alw',k:'check',t:'Allow only while using the app'},{id:'ask',k:'check',t:'Ask every time'},{id:'no',k:'check',t:'Don’t allow',on:true}]}},
 steps:[
  {cap:'This user has tapped **Don’t allow** twice. On Android 11+ the system pop-up will not appear again.',note:'2 denials'},
  {cap:'The user taps **Add photo**. The launcher answers **false** at once — no pop-up appears.',tap:'btn'},
  {cap:'The lambda explains the problem and offers a **Settings** button. Never send users to Settings without saying why.',set:{msg:{hide:false},set:{hide:false}}},
  {cap:'The user taps **Settings**. `openAppSettings()` starts ACTION_APPLICATION_DETAILS_SETTINGS for this app’s package.',tap:'set'},
  {cap:'The App info page of Photo Diary opens. The user taps **Permissions**, then **Camera**.',scr:'info',bar:'App info',tap:'infoList'},
  {cap:'The user picks **Allow only while using the app**.',scr:'camera',bar:'Camera',set:{no:{on:false},alw:{on:true}},tap:'alw'},
  {cap:'Back in the app, the next tap finds the permission granted, so the camera opens.',scr:'main',bar:'Photo Diary',set:{msg:{hide:true},set:{hide:true}},tap:'btn',toast:'Camera ready'},
  {cap:'**Rule:** denied twice = only the App info page can fix it. Explain, then open it with an Intent.',set:{btn:{hl:true}}}
 ]},

'Requesting several permissions':{
 phone:{bar:'Weather',ui:[
  {k:'title',t:'Today’s weather'},
  {k:'image',t:'🌤️'},
  {id:'btn',k:'button',t:'Use my location'}]},
 steps:[
  {cap:'A weather app needs the user’s location.'},
  {cap:'The user taps **Use my location**. The app asks for FINE and COARSE location together, in one `launch()`.',tap:'btn'},
  {cap:'Android 12+ shows **one** pop-up for both. The user can choose **Precise** or **Approximate**.',dialog:{title:'Allow Weather to access this device’s location?',text:'◉ Precise    ○ Approximate',btns:['While using the app','Only this time','Don\'t allow']}},
  {cap:'This user switches to **Approximate** and taps **While using the app**.',dialog:{title:'Allow Weather to access this device’s location?',text:'○ Precise    ◉ Approximate',btns:['While using the app','Only this time','Don\'t allow']},tap:'!While using the app'},
  {cap:'The Map says FINE = false, COARSE = true. The `when` picks the second branch.',toast:'Approximate location on',note:'FINE ✗ · COARSE ✓'},
  {cap:'If the user had tapped **Don’t allow**, both would be false: "Location off — enter your city by hand". The app still works.',note:'No location → type the city'},
  {cap:'**Rule:** ask for related permissions in one pop-up, and handle every answer: precise, approximate or none.',set:{btn:{hl:true}}}
 ]},

'Ask only on Android 13 and newer':{
 phones:[
  {id:'L',title:'Android 14 phone',bar:'Study Planner',ui:[
   {k:'title',t:'Reminders'},
   {k:'image',t:'⏰'},
   {id:'btn',k:'button',t:'Turn on reminders'}]},
  {id:'R',title:'Android 12 phone',bar:'Study Planner',ui:[
   {k:'title',t:'Reminders'},
   {k:'image',t:'⏰'},
   {id:'btn',k:'button',t:'Turn on reminders'}]}],
 steps:[
  {cap:'Same app on two phones. POST_NOTIFICATIONS only exists on Android 13 (API 33, TIRAMISU) and newer.'},
  {cap:'Both users tap **Turn on reminders**. The code checks `Build.VERSION.SDK_INT` first.',tap:['L.btn','R.btn']},
  {cap:'**Left:** SDK_INT ≥ 33, so the launcher shows the pop-up. **Right:** Android 12 skips the request; notifications are allowed by default.',dialog:{L:{title:'Allow Study Planner to send you notifications?',btns:['Don\'t allow','Allow']}},tap:'L.!Allow',toast:{R:'Reminders on'},note:{R:'✅ No pop-up needed'}},
  {cap:'**Left:** the user tapped Allow, so reminders start there too.',toast:{L:'Reminders on'},note:{L:'✅ Granted'}},
  {cap:'Later, both phones show the reminder.',notif:{L:{icon:'⏰',title:'Study Planner',text:'Revise Lecture 6 today'},R:{icon:'⏰',title:'Study Planner',text:'Revise Lecture 6 today'}}},
  {cap:'**Rule:** wrap the request in `if (SDK_INT >= TIRAMISU)`, and declare POST_NOTIFICATIONS in the manifest too.',set:{'L.btn':{hl:true}}}
 ]},

'The photo picker in Kotlin':{
 phone:{bar:'Profile',ui:[
  {k:'title',t:'My profile'},
  {id:'img',k:'image',t:'👤'},
  {id:'btn',k:'button',t:'Choose photo'}],
  screens:{picker:[
   {k:'text',t:'Photos'},
   {k:'row',kids:[{id:'p1',k:'image',t:'🏞️'},{id:'p2',k:'image',t:'🐱'},{id:'p3',k:'image',t:'🌸'}]},
   {k:'row',kids:[{id:'p4',k:'image',t:'🎓'},{id:'p5',k:'image',t:'🍕'},{id:'p6',k:'image',t:'🚗'}]}]}},
 steps:[
  {cap:'A profile screen. The manifest has **no** storage or photo permission.'},
  {cap:'The user taps **Choose photo**. `pickPhoto.launch(…)` runs — and no permission pop-up appears.',tap:'btn'},
  {cap:'The system photo picker opens. It belongs to Android, not your app, and shows only photos (ImageOnly).',scr:'picker',bar:'Select photo'},
  {cap:'The user taps one photo — the cat. Your app will get only this one picture, not the whole gallery.',tap:'p2',set:{p2:{hl:true}}},
  {cap:'The lambda gets that photo’s Uri, and `setImageURI` shows it.',scr:'main',bar:'Profile',set:{img:{t:'🐱'},p2:{hl:false}}},
  {cap:'The user opens the picker again, but presses **Back** without choosing.',scr:'picker',bar:'Select photo',note:'◀ Back'},
  {cap:'The Uri is null, so the app shows a Toast. The old photo stays. No crash.',scr:'main',bar:'Profile',toast:'No photo chosen'},
  {cap:'**Rule:** need a photo from the user? Use the photo picker: no permission, no pop-up, and the user shares only what they choose.',set:{img:{hl:true}}}
 ]},

'Mistake: using the feature without checking':{
 phones:[
  {id:'L',title:'✗ Wrong: no check',bar:'Photo Diary',ui:[
   {k:'title',t:'New entry'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Take photo'}]},
  {id:'R',title:'✓ Correct: check first',bar:'Photo Diary',ui:[
   {k:'title',t:'New entry'},
   {k:'image',t:'📷'},
   {id:'btn',k:'button',t:'Take photo'}]}],
 steps:[
  {cap:'On both phones the user allowed the camera last week, then **removed** it in Settings.'},
  {cap:'The user taps **Take photo** on both phones.',tap:['L.btn','R.btn']},
  {cap:'**Left:** the camera is used without permission, which throws a SecurityException — crash. **Right:** the check fails, so the app asks again.',dialog:{L:{title:'Photo Diary keeps stopping',btns:['Close app']},R:{title:'Allow Photo Diary to take pictures and record video?',btns:['Don\'t allow','Allow']}},tap:'R.!Allow',log:'E/AndroidRuntime: java.lang.SecurityException: Permission Denial … requires android.permission.CAMERA',note:{L:'❌ Crash'}},
  {cap:'**Right:** the user taps Allow, and the camera opens. **Left:** the app is gone.',toast:{R:'Camera ready'},note:{L:'❌ App closed',R:'✅ Works'}},
  {cap:'**Rule:** check the permission every time before using the feature. The user can take it back at any moment.',set:{'R.btn':{hl:true}}}
 ]}
});
