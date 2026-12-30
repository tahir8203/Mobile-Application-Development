/* Lecture 5 phone demos (type:'phone' storyboards; format in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 5 */
MAD.demos(5,{
'Every screen must be in the manifest':{
 phones:[
  {id:'L',title:'✗ No line for SecondActivity',bar:'MyApp',ui:[
   {k:'title',t:'Main screen'},
   {id:'btn',k:'button',t:'Open second screen'}],
   screens:{second:[{k:'title',t:'Welcome to Second Activity',al:'center'}]}},
  {id:'R',title:'✓ `<activity android:name=".SecondActivity" />`',bar:'MyApp',ui:[
   {k:'title',t:'Main screen'},
   {id:'btn',k:'button',t:'Open second screen'}],
   screens:{second:[{k:'title',t:'Welcome to Second Activity',al:'center'}]}}],
 steps:[
  {cap:'Two copies of the same app. **Left:** the manifest has no line for SecondActivity. **Right:** it has one.'},
  {cap:'Both apps start fine. The launcher opens MainActivity, because only it has the MAIN + LAUNCHER intent-filter.',note:{L:'✅ App opens',R:'✅ App opens'}},
  {cap:'The user taps **Open second screen** on both phones.',tap:['L.btn','R.btn']},
  {cap:'**Left:** Android cannot find SecondActivity in the manifest, so the app crashes. **Right:** the second screen slides in.',scr:{R:'second'},bar:{R:'SecondActivity'},dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: ActivityNotFoundException: Unable to find explicit activity class {…/SecondActivity}',note:{L:'❌ Crash',R:'✅ Opens'}},
  {cap:'**Rule:** every Activity you create needs its own `<activity>` line in the manifest. Android Studio’s wizard adds it for you.',set:{'R.btn':{hl:true}}}
 ]},

'Sending data':{
 phone:{bar:'MainActivity',ui:[
  {k:'text',t:'Your name'},
  {id:'edt',k:'input',ph:'Enter your name'},
  {id:'btn',k:'button',t:'Send'}],
  screens:{second:[{id:'w',k:'title',t:'Welcome Ali',al:'center'}]}},
 steps:[
  {cap:'MainActivity shows an EditText and a **Send** button.'},
  {cap:'The user types **Ali**.',set:{edt:{t:'Ali'}}},
  {cap:'The user taps **Send**. The code reads the text and attaches it to an explicit Intent with `putExtra`.',tap:'btn',note:'📦 Intent → SecondActivity · USERNAME = "Ali"'},
  {cap:'`startActivity` hands the Intent to Android. SecondActivity slides in on top and shows the name it received.',scr:'second',bar:'SecondActivity'},
  {cap:'The user presses Back. SecondActivity closes. MainActivity was only stopped, so **Ali** is still typed in the box.',scr:'main',bar:'MainActivity',note:'◀ Back'},
  {cap:'**Rule:** explicit Intent + `putExtra` + `startActivity` = open your own screen and give it data.',set:{btn:{hl:true}}}
 ]},

'Receiving data':{
 phones:[
  {id:'L',title:'Opened with "Ali"',bar:'MainActivity',ui:[
   {k:'text',t:'Name: Ali'},
   {id:'btn',k:'button',t:'Send'}],
   screens:{second:[{id:'w',k:'title',t:'Welcome to Second Activity',al:'center'}]}},
  {id:'R',title:'Opened with no extra',bar:'MainActivity',ui:[
   {k:'text',t:'(no name attached)'},
   {id:'btn',k:'button',t:'Open'}],
   screens:{second:[{id:'w',k:'title',t:'Welcome to Second Activity',al:'center'}]}}],
 steps:[
  {cap:'**Left:** the Intent carries the extra "Ali". **Right:** another button opens the same screen without any extra.'},
  {cap:'Both users tap the button. SecondActivity starts and reads `intent.getStringExtra(EXTRA_USERNAME)`.',tap:['L.btn','R.btn']},
  {cap:'**Left:** the key is found, so it shows **Welcome Ali**. **Right:** nothing is found, getStringExtra returns null, and `?: "Guest"` steps in.',scr:{L:'second',R:'second'},bar:{L:'SecondActivity',R:'SecondActivity'},set:{'L.w':{t:'Welcome Ali',c:'ok'},'R.w':{t:'Welcome Guest',c:'ok'}}},
  {cap:'Without `?:` the right phone would show **Welcome null** — the null is turned into text. No crash, just an ugly screen.',set:{'R.w':{t:'Welcome null',c:'bad'}},note:{R:'❌ Without ?:'}},
  {cap:'With the Elvis operator the right phone shows a friendly default again.',set:{'R.w':{t:'Welcome Guest',c:'ok'}},note:{R:'✅ With ?: "Guest"'}},
  {cap:'**Rule:** `getStringExtra` can return null. Always give a default with `?:`.',set:{'L.w':{hl:true},'R.w':{hl:true}}}
 ]},

'Getting a result back':{
 phone:{bar:'MainActivity',ui:[
  {k:'text',t:'Your city'},
  {id:'city',k:'title',t:'—'},
  {id:'pick',k:'button',t:'Pick a city'}],
  screens:{city:[
   {k:'text',t:'Choose your city'},
   {id:'lst',k:'list',items:['Lahore','Okara','Multan']}]}},
 steps:[
  {cap:'MainActivity shows the chosen city (none yet) and a **Pick a city** button.'},
  {cap:'The user taps **Pick a city**. `pickCity.launch(…)` opens CityActivity.',tap:'pick'},
  {cap:'CityActivity shows a list of cities.',scr:'city',bar:'CityActivity'},
  {cap:'The user taps **Okara**. CityActivity calls `setResult(RESULT_OK, …)` with the city, then `finish()`.',tap:'lst',set:{lst:{items:['Lahore','**Okara** ✓','Multan']}}},
  {cap:'CityActivity closes. The answer arrives in the lambda: resultCode is RESULT_OK, so the TextView shows **Okara**.',scr:'main',bar:'MainActivity',set:{city:{t:'Okara',c:'ok'},lst:{items:['Lahore','Okara','Multan']}}},
  {cap:'The user opens the picker again, but this time presses **Back** without choosing.',scr:'city',bar:'CityActivity',note:'◀ Back'},
  {cap:'resultCode is now RESULT_CANCELED. The lambda skips the update, so **Okara** stays.',scr:'main',bar:'MainActivity',note:'RESULT_CANCELED → no change'},
  {cap:'**Rule:** need an answer from another screen? `registerForActivityResult` + `launch`; check `resultCode` in the lambda.',set:{city:{hl:true}}}
 ]},

'Calling: dial vs call directly':{
 phones:[
  {id:'L',title:'✓ ACTION_DIAL',bar:'MyApp',ui:[
   {k:'title',t:'Help desk'},
   {k:'text',t:'0300 1234567'},
   {id:'call',k:'button',t:'Call'}],
   screens:{
    dial:[{k:'text',t:'Phone'},{k:'title',t:'0300 1234567',al:'center'},{id:'dial',k:'button',t:'📞 Call',al:'center'}],
    calling:[{k:'title',t:'Calling…',al:'center'},{k:'text',t:'0300 1234567',al:'center'},{k:'image',t:'📞'}]}},
  {id:'R',title:'ACTION_CALL + CALL_PHONE',bar:'MyApp',ui:[
   {k:'title',t:'Help desk'},
   {k:'text',t:'0300 1234567'},
   {id:'call',k:'button',t:'Call'}],
   screens:{
    calling:[{k:'title',t:'Calling…',al:'center'},{k:'text',t:'0300 1234567',al:'center'},{k:'image',t:'📞'}]}}],
 steps:[
  {cap:'Same help-desk screen. **Left** uses `ACTION_DIAL`. **Right** uses `ACTION_CALL`.'},
  {cap:'The user taps **Call** on both phones.',tap:['L.call','R.call']},
  {cap:'**Left:** the dialer opens with the number typed in. No permission. **Right:** CALL_PHONE is dangerous, so Android asks first (Android 6.0+).',scr:{L:'dial'},bar:{L:'Phone'},dialog:{R:{title:'Allow MyApp to make and manage phone calls?',btns:['Don\'t allow','Allow']}},tap:'R.!Allow'},
  {cap:'**Right:** after Allow, the call starts at once. **Left:** nothing happens until the user presses Call in the dialer.',scr:{R:'calling'},bar:{R:'Phone'},tap:'L.dial',note:{L:'The user decides',R:'📞 Calls straight away'}},
  {cap:'**Left:** the user pressed Call, so now the call starts. Same result, but the user stayed in control and the app needed no permission.',scr:{L:'calling'}},
  {cap:'Forgot the run-time request on the right? Then `startActivity` throws a SecurityException and the app crashes.',note:{R:'⚠️ No request → SecurityException'}},
  {cap:'**Rule:** use `ACTION_DIAL`. `ACTION_CALL` needs CALL_PHONE in the manifest **and** a run-time request.',set:{'L.dial':{hl:true}}}
 ]},

'Sending an SMS the safe way':{
 phone:{bar:'MyApp',ui:[
  {k:'title',t:'Class rep'},
  {k:'text',t:'0300 1234567'},
  {id:'sms',k:'button',t:'Send SMS'}],
  screens:{msg:[
   {k:'text',t:'To: 0300 1234567'},
   {k:'divider'},
   {id:'body',k:'box',t:'Hello from my app'},
   {id:'send',k:'button',t:'Send ➤',al:'end'}]}},
 steps:[
  {cap:'A contact screen with a **Send SMS** button.'},
  {cap:'The user taps **Send SMS**. The app builds an `ACTION_SENDTO` Intent with `smsto:` and the number.',tap:'sms'},
  {cap:'Android opens the phone’s SMS app. The number and the text ("sms_body") are already filled in.',scr:'msg',bar:'Messages'},
  {cap:'The user can still change the text. Nothing has been sent yet.',set:{body:{t:'Hello from my app 👋'}}},
  {cap:'The user presses **Send** in the SMS app. Your app never sent anything itself, so it needs no SEND_SMS permission.',tap:'send',note:'✅ Sent by the user'},
  {cap:'On a tablet with no SMS app, `startActivity` would throw ActivityNotFoundException. The try/catch shows a Toast instead.',scr:'main',bar:'MyApp',toast:'No SMS app found',note:'📱 Tablet without an SMS app'},
  {cap:'**Rule:** let the SMS app do the sending with `ACTION_SENDTO` + `smsto:`. No permission, and the user presses Send.',set:{sms:{hl:true}}}
 ]},

'SmsManager code (for learning)':{
 phone:{bar:'MyApp',ui:[
  {id:'ph',k:'input',ph:'Phone number'},
  {id:'msg',k:'input',ph:'Message'},
  {id:'btn',k:'button',t:'Send'}]},
 steps:[
  {cap:'Two EditTexts and a **Send** button. The manifest declares SEND_SMS.'},
  {cap:'The user types a number and a message.',set:{ph:{t:'03001234567'},msg:{t:'Class is at 10'}}},
  {cap:'The user taps **Send**. `checkSelfPermission` says SEND_SMS is not granted yet.',tap:'btn'},
  {cap:'`askSms.launch` shows the system pop-up. The user taps **Allow**.',dialog:{title:'Allow MyApp to send and view SMS messages?',btns:['Don\'t allow','Allow']},tap:'!Allow'},
  {cap:'The lambda gets granted = true and calls `sendSms()`. SmsManager sends the text in the background — no SMS app opens.',toast:'SMS sent',note:'✉️ Sent directly by the app'},
  {cap:'The user taps **Send** again. The permission is already granted, so it sends at once with no pop-up.',tap:'btn',toast:'SMS sent'},
  {cap:'**Rule:** SmsManager needs SEND_SMS and a run-time request. Google Play allows it mainly for default SMS apps, so normal apps use `ACTION_SENDTO`.',set:{btn:{hl:true}}}
 ]},

'Mistake: no app can handle the Intent':{
 phones:[
  {id:'L',title:'✗ Wrong: no try / catch',bar:'MyApp',ui:[
   {k:'title',t:'Contact us'},
   {k:'image',t:'✉️'},
   {id:'mail',k:'button',t:'Send email'}]},
  {id:'R',title:'✓ Correct: try / catch',bar:'MyApp',ui:[
   {k:'title',t:'Contact us'},
   {k:'image',t:'✉️'},
   {id:'mail',k:'button',t:'Send email'}]}],
 steps:[
  {cap:'Both apps run on an emulator with **no email app** set up.'},
  {cap:'The user taps **Send email** on both phones. Both call `startActivity` with an implicit Intent.',tap:['L.mail','R.mail']},
  {cap:'No app matches the Intent. **Left:** ActivityNotFoundException is not caught — crash. **Right:** the catch block shows a Toast.',dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},toast:{R:'No app found'},log:'E/AndroidRuntime: ActivityNotFoundException: No Activity found to handle Intent { act=android.intent.action.SENDTO dat=mailto: }',note:{L:'❌ Crash',R:'✅ App keeps running'}},
  {cap:'**Left:** the user taps Close app and loses their place. **Right:** the user can keep using the app.',dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},tap:'L.!Close app'},
  {cap:'**Rule:** you never know which apps a phone has. Wrap every implicit Intent in try / catch.',set:{'R.mail':{hl:true}}}
 ]},

'Mistake: keys that do not match':{
 phones:[
  {id:'L',title:'✗ Wrong: "USERNAME" vs "Username"',bar:'MainActivity',ui:[
   {id:'edt',k:'input',ph:'Name',t:'Sara'},
   {id:'btn',k:'button',t:'Send'}],
   screens:{second:[{id:'w',k:'title',t:'Welcome …',al:'center'}]}},
  {id:'R',title:'✓ Correct: one shared constant',bar:'MainActivity',ui:[
   {id:'edt',k:'input',ph:'Name',t:'Sara'},
   {id:'btn',k:'button',t:'Send'}],
   screens:{second:[{id:'w',k:'title',t:'Welcome …',al:'center'}]}}],
 steps:[
  {cap:'Both apps send the name **Sara** to SecondActivity.'},
  {cap:'The user taps **Send** on both phones.',tap:['L.btn','R.btn']},
  {cap:'**Left:** sent with "USERNAME", read with "Username". Capitals differ, so the key is not found: null → **Welcome null**.',scr:{L:'second',R:'second'},bar:{L:'SecondActivity',R:'SecondActivity'},set:{'L.w':{t:'Welcome null',c:'bad'},'R.w':{t:'Welcome Sara',c:'ok'}}},
  {cap:'The bug is silent: no crash and no error in Logcat. **Right:** both screens use `SecondActivity.EXTRA_USERNAME`, so the key always matches.',note:{L:'⚠️ No error anywhere',R:'✅ Same key'}},
  {cap:'**Rule:** keep keys in a companion object, and always give a default with `?:`.',set:{'R.w':{hl:true}}}
 ]}
});
