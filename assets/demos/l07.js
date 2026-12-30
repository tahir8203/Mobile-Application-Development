/* Lecture 7 phone demos (type:'phone' storyboards; format documented above Viz.phone in assets/present.js).
   Key = exact slide title. Check with: node tools/check-demos.js 7 */
MAD.demos(7,{
'View animation vs property animation':{
 phones:[
  {id:'L',title:'View animation · startAnimation()',bar:'Demo',ui:[
   {id:'t',k:'text',t:'Tap the OK button'},
   {id:'btn',k:'button',t:'OK'},
   {id:'out',k:'text',t:'Clicks: 0'}]},
  {id:'R',title:'Property animation · view.animate()',bar:'Demo',ui:[
   {id:'t',k:'text',t:'Tap the OK button'},
   {id:'btn',k:'button',t:'OK'},
   {id:'out',k:'text',t:'Clicks: 0'}]}],
 steps:[
  {cap:'Two phones with the same OK button. **Left:** a view animation (`startAnimation`). **Right:** a property animation (`view.animate()`).'},
  {cap:'Both buttons slide to the right. They **look** exactly the same.',set:{'L.btn':{x:42},'R.btn':{x:42,a:.5}},dur:1100},
  {cap:'Tap the moved button on the **left**: nothing happens. A view animation only changes how the button is **drawn**.',tap:'L.btn',note:{L:'❌ Nothing happens'}},
  {cap:'The dashed box shows where the **real** button still is. Android never moved it.',set:{'L.btn':{g:true}},note:{L:'Dashed box = real button'}},
  {cap:'Tap the **empty old place** on the left: the click works there! Very confusing for the user.',tap:'L.btn@home',set:{'L.out':{t:'Clicks: 1',c:'warn'}},toast:{L:'OK clicked'},note:{L:'⚠️ Tap on empty space clicked it'}},
  {cap:'Tap the button on the **right**: it works. The property animation really changed `translationX` and `alpha`.',tap:'R.btn',set:{'R.out':{t:'Clicks: 1',c:'ok'}},toast:{R:'OK clicked'},note:{R:'✅ Taps follow the button'}},
  {cap:'When the view animation ends, the left button **jumps back** to its old place. The right button **stays** where it moved.',set:{'L.btn':{x:0,g:false}},note:{L:'↩️ Jumped back',R:'Stays at translationX = 200'},dur:0},
  {cap:'**Rule:** moving something the user will tap? Use **property animation** (`view.animate()`). View animation is fine for simple effects on pictures.',set:{'R.btn':{hl:true}}}
 ]},

'Run it from Kotlin':{
 phone:{bar:'Anim Demo',ui:[
  {k:'title',t:'Animations'},
  {id:'img',k:'image',t:'🤖'},
  {k:'row',kids:[{id:'fade',k:'button',t:'Fade'},{id:'move',k:'button',t:'Move'}]}]},
 steps:[
  {cap:'An ImageView (imgAnim) and two buttons: **Fade** and **Move**.'},
  {cap:'The user taps **Fade**. `loadAnimation` reads fade_in.xml, and `startAnimation` begins at alpha 0.0 — invisible.',tap:'fade',set:{img:{a:0}},dur:0},
  {cap:'Over 2000 ms the logo fades in to alpha 1.0.',set:{img:{a:1}},dur:2000,note:'duration = 2000 ms'},
  {cap:'The user taps **Move**. move.xml slides the logo from 0% to 100% of its own width.',tap:'move'},
  {cap:'It slides to the right over 1000 ms.',set:{img:{x:40}},dur:1000},
  {cap:'When the animation ends, the logo **jumps back**. A view animation only changed how it was drawn, not where it really is.',set:{img:{x:0}},dur:0,note:'↩️ Jumped back'},
  {cap:'**Rule:** `loadAnimation` + `startAnimation` plays an XML animation. Fine for simple effects on pictures.',set:{img:{hl:true}}}
 ]},

'Step 2: build, connect and post the notification':{
 phone:{bar:'BSCS App',ui:[
  {k:'title',t:'Class news'},
  {k:'image',t:'🔔'},
  {id:'btn',k:'button',t:'Show notification'}],
  screens:{second:[{k:'title',t:'Second Activity',al:'center'},{k:'text',t:'Opened from the notification',al:'center'}]}},
 steps:[
  {cap:'MainActivity with one button. The channel from Step 1 exists, and the permission is already granted.'},
  {cap:'The user taps the button. `showNotification()` builds the notification for our channel, with a PendingIntent for the tap.',tap:'btn'},
  {cap:'`notify(1, …)` posts it. The channel has HIGH importance, so it pops up as a heads-up at the top.',notif:{icon:'ℹ️',title:'BSCS Notification',text:'This is your first notification'}},
  {cap:'The user taps the notification. Android runs the PendingIntent and opens SecondActivity — even if the app was closed.',scr:'second',bar:'SecondActivity',note:'🔕 Notification removed (setAutoCancel)'},
  {cap:'Calling `notify` again with id 1 would **update** that same notification instead of adding a second one.',scr:'main',bar:'BSCS App',note:'same id = same notification'},
  {cap:'**Rule:** Builder (small icon, title, text) + PendingIntent + `notify()`. `setAutoCancel(true)` removes it after the tap.',set:{btn:{hl:true}}}
 ]},

'Step 3: ask for the permission in context':{
 phone:{bar:'BSCS App',ui:[
  {k:'title',t:'Class news'},
  {k:'text',t:'Get a message when class news arrives.'},
  {id:'btn',k:'button',t:'Notify me'}]},
 steps:[
  {cap:'An Android 13+ phone. The app opens with **no** pop-up: it waits until the user asks for news.'},
  {cap:'The user taps **Notify me**. Now the question makes sense to them.',tap:'btn'},
  {cap:'`notifPermission.launch(POST_NOTIFICATIONS)` shows the system pop-up. The user taps **Allow**.',dialog:{title:'Allow BSCS App to send you notifications?',btns:['Don\'t allow','Allow']},tap:'!Allow'},
  {cap:'granted = true, so `showNotification()` runs and the notification appears.',notif:{icon:'ℹ️',title:'BSCS Notification',text:'This is your first notification'}},
  {cap:'Next tap: already granted, so the launcher answers true at once, with no pop-up.',tap:'btn',notif:{icon:'ℹ️',title:'BSCS Notification',text:'This is your first notification'}},
  {cap:'Had the user tapped **Don’t allow**, the lambda would show "Notifications are off" and the app would keep working.',note:'Denied → Toast, no crash'},
  {cap:'**Rule:** ask for POST_NOTIFICATIONS when the user taps a related button, not the moment the app opens.',set:{btn:{hl:true}}}
 ]},

'Enable / disable Wi-Fi':{
 phones:[
  {id:'L',title:'Old way: isWifiEnabled = true',bar:'Wi-Fi Tool',ui:[
   {k:'title',t:'Wi-Fi'},
   {k:'image',t:'📶'},
   {id:'btn',k:'button',t:'Turn on Wi-Fi'}]},
  {id:'R',title:'Modern way: the Wi-Fi panel',bar:'Wi-Fi Tool',ui:[
   {k:'title',t:'Wi-Fi'},
   {k:'image',t:'📶'},
   {id:'btn',k:'button',t:'Turn on Wi-Fi'}],
   screens:{panel:[
    {k:'title',t:'Internet'},
    {id:'sw',k:'switch',t:'Wi-Fi',on:false},
    {id:'nets',k:'list',items:['UO-Campus','PTCL-BB-4821'],hide:true},
    {id:'done',k:'button',t:'Done',al:'end'}]}}],
 steps:[
  {cap:'Wi-Fi is off on both phones. Both apps target Android 10 or newer.'},
  {cap:'The user taps **Turn on Wi-Fi** on both phones.',tap:['L.btn','R.btn']},
  {cap:'**Left:** `setWifiEnabled` is ignored and returns false — Wi-Fi stays off. **Right:** a Settings panel slides up over the app.',scr:{R:'panel'},bar:{R:'Settings panel'},note:{L:'❌ Nothing happens'}},
  {cap:'**Right:** the user switches Wi-Fi on in the panel. The user decides, not the app.',tap:'R.sw',set:{'R.sw':{on:true},'R.nets':{hide:false}}},
  {cap:'**Right:** the user taps **Done** to close the panel.',tap:'R.done'},
  {cap:'**Right:** back in the app, with Wi-Fi on. **Left:** Wi-Fi is still off.',scr:{R:'main'},bar:{R:'Wi-Fi Tool'},note:{L:'❌ Wi-Fi still off',R:'✅ Wi-Fi on'}},
  {cap:'**Rule:** apps can no longer switch the radios. Open the Wi-Fi panel (`Settings.Panel.ACTION_WIFI`) and let the user decide.',set:{'R.btn':{hl:true}}}
 ]},

'Bluetooth: turn on and list paired devices':{
 phone:{bar:'BT Demo',ui:[
  {k:'title',t:'Bluetooth'},
  {id:'on',k:'button',t:'Turn on Bluetooth'},
  {id:'paired',k:'button',t:'Show paired'},
  {id:'out',k:'list',items:['—']}]},
 steps:[
  {cap:'An Android 12+ phone with Bluetooth off.'},
  {cap:'The user taps **Turn on Bluetooth**. BLUETOOTH_CONNECT is not granted yet, so the app asks for it first.',tap:'on'},
  {cap:'This is the "Nearby devices" pop-up for BLUETOOTH_CONNECT. The user taps **Allow**.',dialog:{title:'Allow BT Demo to find, connect to, and determine the relative position of nearby devices?',btns:['Don\'t allow','Allow']},tap:'!Allow'},
  {cap:'The user taps **Turn on Bluetooth** again. Bluetooth is off, so the app launches `ACTION_REQUEST_ENABLE`.',tap:'on'},
  {cap:'Android shows its own dialog. Only the user can say yes. The user taps **Allow**.',dialog:{text:'BT Demo wants to turn on Bluetooth',btns:['Deny','Allow']},tap:'!Allow'},
  {cap:'resultCode = RESULT_OK, so the lambda shows "Bluetooth is on".',toast:'Bluetooth is on',note:'✅ Bluetooth on'},
  {cap:'The user taps **Show paired**. `bondedDevices` lists devices paired earlier in Settings. It does not scan for new ones.',tap:'paired',set:{out:{items:['Redmi Buds 4','Galaxy Watch']}}},
  {cap:'**Rule:** ask for BLUETOOTH_CONNECT (Android 12+), then ASK the user to turn Bluetooth on. Apps targeting Android 13+ cannot switch it off.',set:{out:{hl:true}}}
 ]},

'Take a photo the easy way':{
 phone:{bar:'Snap',ui:[
  {k:'title',t:'My photo'},
  {id:'img',k:'image',t:'🖼️'},
  {id:'btn',k:'button',t:'Take photo'}],
  screens:{
   cam:[{k:'image',t:'🌳'},{id:'shut',k:'button',t:'⚪ Shutter',al:'center'}],
   review:[{k:'image',t:'🌳'},{k:'row',kids:[{id:'retake',k:'button',t:'↺ Retake'},{id:'ok',k:'button',t:'✓ OK'}]}]}},
 steps:[
  {cap:'The manifest does **not** declare CAMERA, so this app needs no permission at all.'},
  {cap:'The user taps **Take photo**. `takePhoto.launch(null)` asks the phone’s camera app for a picture.',tap:'btn'},
  {cap:'The camera app opens. It is another app, with its own camera permission.',scr:'cam',bar:'Camera'},
  {cap:'The user presses the shutter.',tap:'shut'},
  {cap:'Many camera apps ask to keep the photo. The user taps **OK**.',scr:'review',tap:'ok'},
  {cap:'The camera app closes. The lambda receives a small Bitmap and shows it with `setImageBitmap`.',scr:'main',bar:'Snap',set:{img:{t:'🌳',hl:true}}},
  {cap:'If the user backs out of the camera instead, the Bitmap is null and the app shows "No photo taken". No crash.',toast:'No photo taken',set:{img:{hl:false}}},
  {cap:'**Rule:** need a quick picture? Let the camera app take it with `TakePicturePreview` — no CAMERA permission needed.',set:{btn:{hl:true}}}
 ]},

'Mistake: declaring CAMERA you never asked for':{
 phones:[
  {id:'L',title:'✗ CAMERA declared, then denied',bar:'Snap',ui:[
   {k:'title',t:'My photo'},
   {k:'image',t:'🖼️'},
   {id:'btn',k:'button',t:'Take photo'}]},
  {id:'R',title:'✓ CAMERA not declared',bar:'Snap',ui:[
   {k:'title',t:'My photo'},
   {k:'image',t:'🖼️'},
   {id:'btn',k:'button',t:'Take photo'}],
   screens:{cam:[{k:'image',t:'🌳'},{k:'button',t:'⚪ Shutter',al:'center'}]}}],
 steps:[
  {cap:'Both apps open the camera app with `ACTION_IMAGE_CAPTURE`. The left manifest declares CAMERA; the right one does not.'},
  {cap:'**Left** asks for CAMERA in onCreate. The user taps **Don’t allow**. **Right** asks nothing.',dialog:{L:{title:'Allow Snap to take pictures and record video?',btns:['Don\'t allow','Allow']}},tap:'L.!Don\'t allow',note:{R:'No pop-up needed'}},
  {cap:'Both users tap **Take photo**.',tap:['L.btn','R.btn']},
  {cap:'**Left:** CAMERA is declared but denied, so Android blocks the camera Intent with a SecurityException — crash. **Right:** the camera app opens.',scr:{R:'cam'},bar:{R:'Camera'},dialog:{L:{title:'Snap keeps stopping',btns:['Close app']}},log:'E/AndroidRuntime: java.lang.SecurityException: Permission Denial: starting Intent { act=android.media.action.IMAGE_CAPTURE … }',note:{L:'❌ Crash',R:'✅ Works'}},
  {cap:'**Rule:** only using the camera APP? Do not declare CAMERA. Declared it? Then it must be granted before every launch.',set:{'R.btn':{hl:true}}}
 ]},

'Mistake: notification never appears':{
 phones:[
  {id:'L',title:'✗ No channel, no permission',bar:'News App',ui:[
   {k:'title',t:'Class news'},
   {k:'image',t:'📰'},
   {id:'btn',k:'button',t:'Send news'}]},
  {id:'R',title:'✓ Channel + permission',bar:'News App',ui:[
   {k:'title',t:'Class news'},
   {k:'image',t:'📰'},
   {id:'btn',k:'button',t:'Send news'}]}],
 steps:[
  {cap:'Both phones run Android 14. **Left** skips the channel and never asks for POST_NOTIFICATIONS.'},
  {cap:'The user taps **Send news** on both phones.',tap:['L.btn','R.btn']},
  {cap:'**Left:** no crash, no error on screen — just nothing. **Right:** the channel exists, and the app asks for the permission first.',dialog:{R:{title:'Allow News App to send you notifications?',btns:['Don\'t allow','Allow']}},tap:'R.!Allow',log:'E/NotificationService: No Channel found for pkg=com.example.news, channelId=news …',note:{L:'🤷 Nothing appears'}},
  {cap:'**Right:** after Allow, `notify()` works and the heads-up appears. **Left:** even with a channel, Android 13+ would hide it without the permission.',notif:{R:{icon:'📰',title:'News App',text:'Class moved to Room 12'}},note:{L:'🤷 Still nothing',R:'✅ Shown'}},
  {cap:'**Rule:** channel first, permission second, `notify` last. Check Logcat when a notification is missing.',set:{'R.btn':{hl:true}}}
 ]}
});
