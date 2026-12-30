/* Lecture 16 phone demos (type:'phone' storyboards; format documented in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 16 */
MAD.demos(16,{
'A Service is NOT a thread':{
 phones:[
  {id:'L',title:'✗ Wrong: download in onStartCommand',bar:'Study App',ui:[
   {id:'go',k:'button',t:'Download notes'},
   {id:'spin',k:'spinner',t:'App is alive'},
   {id:'chk',k:'check',t:'Tick me',on:false}]},
  {id:'R',title:'✓ Correct: coroutine inside the Service',bar:'Study App',ui:[
   {id:'go',k:'button',t:'Download notes'},
   {id:'spin',k:'spinner',t:'App is alive'},
   {id:'chk',k:'check',t:'Tick me',on:false}]}],
 steps:[
  {cap:'Both buttons start a Service that downloads a file. Many students think a Service runs on its own thread. It does **not**.'},
  {cap:'Both users tap **Download**. `onStartCommand` runs on the **main thread** in both apps.',tap:['L.go','R.go'],log:['D/SVC: onStartCommand on main','D/SVC: onStartCommand on main']},
  {cap:'Left: the download runs right there, on the main thread. The spinner freezes.',set:{'L.spin':{t:'Frozen',c:'bad'}},note:{L:'❄️ Frozen'}},
  {cap:'Right: the Service starts a coroutine on `Dispatchers.IO` and returns at once. The screen stays smooth.',tap:['L.chk','R.chk'],set:{'R.chk':{on:true}},log:'D/SVC: download on DefaultDispatcher-worker-1',note:{L:'❌ No reaction',R:'✅ Works'}},
  {cap:'Left: the user\'s tap gets no answer for about 5 seconds, so Android shows the ANR dialog.',dialog:{L:{title:'Study App isn\'t responding',btns:['Close app','Wait']}}},
  {cap:'Right: the download finishes and `stopSelf(startId)` ends the Service.',log:'D/SVC: downloaded · stopSelf',toast:{R:'notes.pdf downloaded'}},
  {cap:'**Rule:** a Service decides **how long** work lives; a thread or coroutine decides **where** it runs.'}
 ]},
'A simple Service':{
 phone:{bar:'Study App',ui:[
  {id:'b1',k:'button',t:'Download notes.pdf'},
  {id:'b2',k:'button',t:'Download slides.pdf'},
  {id:'st',k:'chip',t:'Service: not running'}]},
 steps:[
  {cap:'Two buttons. Each one sends a start request to the same `DownloadService`. Watch the Logcat.'},
  {cap:'Tap the first button. Android creates the Service (`onCreate`, once) and then calls `onStartCommand` #1.',tap:'b1',set:{st:{t:'Service: running',c:'ok'}},log:['D/SVC: onCreate','D/SVC: onStartCommand #1: notes.pdf']},
  {cap:'Tap the second button. The Service already exists, so only `onStartCommand` #2 runs.',tap:'b2',log:'D/SVC: onStartCommand #2: slides.pdf'},
  {cap:'notes.pdf finishes first. `stopSelf(1)` is **ignored**, because request #2 is newer.',log:'D/SVC: downloaded notes.pdf',note:'stopSelf(1) ignored'},
  {cap:'slides.pdf finishes. `stopSelf(2)` matches the newest request, so the Service stops and `onDestroy` runs.',set:{st:{t:'Service: stopped',c:''}},log:['D/SVC: downloaded slides.pdf','D/SVC: onDestroy']},
  {cap:'**Rule:** `onCreate` once, `onStartCommand` per request; stop with `stopSelf(startId)` and clean up in `onDestroy`.'}
 ]},
'Declare and start it':{
 phones:[
  {id:'L',title:'No <service> in the manifest',bar:'Study App',ui:[
   {id:'start',k:'button',t:'Start'},
   {id:'stop',k:'button',t:'Stop'},
   {id:'st',k:'chip',t:'Service: not running'}]},
  {id:'R',title:'<service exported="false">',bar:'Study App',ui:[
   {id:'start',k:'button',t:'Start'},
   {id:'stop',k:'button',t:'Stop'},
   {id:'st',k:'chip',t:'Service: not running'}]}],
 steps:[
  {cap:'The same Activity code in both apps. Only the manifest is different.'},
  {cap:'Tap **Start** on both. Left: Android does not know the class, so nothing starts. `startService` returns null and logs a warning.',tap:['L.start','R.start'],log:'W/ActivityManager: Unable to start service Intent { cmp=…/.DownloadService }: not found',note:{L:'❌ Nothing happens'}},
  {cap:'Right: the Service is declared, so Android creates it and calls `onStartCommand`.',set:{'R.st':{t:'Service: running',c:'ok'}},log:'D/SVC: onCreate · onStartCommand #1: notes.pdf',note:{R:'✅ Running'}},
  {cap:'Tap **Stop** on the right. `stopService` ends it, and `onDestroy` runs.',tap:'R.stop',set:{'R.st':{t:'Service: stopped',c:''}},log:'D/SVC: onDestroy'},
  {cap:'`exported="false"` means other apps cannot start this Service. Only your app can.',note:{R:'Only this app may start it'}},
  {cap:'**Rule:** every Service must be in the manifest; use `exported="false"` when only your app should start it.'}
 ]},
'Foreground Service':{
 phone:{bar:'Music',ui:[
  {k:'image',t:'🎵',al:'center'},
  {k:'title',t:'Lecture 16 recap',al:'center'},
  {id:'st',k:'chip',t:'Stopped',al:'center'},
  {k:'row',kids:[{id:'play',k:'button',t:'Play'},{id:'stop',k:'button',t:'Stop'}]}],
  screens:{home:[{k:'image',t:'📱',al:'center'},{k:'text',t:'Home screen',al:'center'},{id:'shade',k:'box',t:'🎵 Music · Playing: Lecture 16 recap'}]}},
 steps:[
  {cap:'Music must keep playing after the user leaves the app. So `MusicService` is a **foreground service**.'},
  {cap:'Tap **Play**. The app starts the Service, which shows a notification with `startForeground` and starts the MediaPlayer.',tap:'play',set:{st:{t:'Playing',c:'ok'}},notif:{icon:'🎵',title:'Music',text:'Playing: Lecture 16 recap'}},
  {cap:'The user presses **Home**. The app is gone from the screen, but the music keeps playing and the notification stays.',scr:'home',note:'🔊 Still playing'},
  {cap:'The notification cannot be swiped away while the service runs (`setOngoing`). On Android 13+ it needs the POST_NOTIFICATIONS permission to show in the drawer.',set:{shade:{hl:true}}},
  {cap:'Since **Android 14** the service must declare a type (`mediaPlayback`) in the manifest, or `startForeground` throws.',note:'Type required on Android 14+'},
  {cap:'The user opens the app and taps **Stop**. `stopService` → `onDestroy` releases the player, and the notification disappears.',scr:'main',tap:'stop',set:{st:{t:'Stopped',c:''}},log:'D/Music: onDestroy → player released'},
  {cap:'**Rule:** ongoing work the user notices → a foreground service with a notification and a declared type; release everything in `onDestroy`.'}
 ]},
'A bound Service':{
 phone:{bar:'Timer',ui:[
  {id:'st',k:'chip',t:'Not connected',al:'center'},
  {id:'time',k:'title',t:'– s',al:'center'},
  {id:'show',k:'button',t:'Show time'}],
  screens:{home:[{k:'image',t:'📱',al:'center'},{k:'text',t:'Home screen',al:'center'}]}},
 steps:[
  {cap:'The Activity binds to `TimerService` in `onStart()`. Bound means: the Activity can call the Service\'s methods directly.'},
  {cap:'The screen opens. `bindService` creates the Service; it returns its binder in `onBind`.',log:['D/Timer: onCreate','D/Timer: onBind']},
  {cap:'`onServiceConnected` gets the binder and calls `getService()`. Now the Activity has a TimerService object.',set:{st:{t:'Connected',c:'ok'}},log:'D/Main: onServiceConnected'},
  {cap:'Tap **Show time**. The Activity calls `timer?.elapsedSeconds()` like a normal method.',tap:'show',set:{time:{t:'12 s'}}},
  {cap:'The user presses Home. `onStop` calls `unbindService`. No client is left, so the Service is destroyed.',scr:'home',log:['D/Timer: onUnbind','D/Timer: onDestroy']},
  {cap:'**Rule:** bind in `onStart`, unbind in `onStop`; a bound-only Service lives only while someone is bound.'}
 ]},
'WorkManager':{
 phone:{bar:'Photo Backup',ui:[
  {id:'sw',k:'switch',t:'Daily backup',on:false},
  {id:'st',k:'box',t:'Status: off'},
  {id:'wifi',k:'chip',t:'📶 Mobile data'},
  {id:'chg',k:'chip',t:'🔋 Not charging'}]},
 steps:[
  {cap:'A backup that must happen once a day, but only on **Wi-Fi** and **while charging**.'},
  {cap:'Turn on **Daily backup**. The app enqueues a unique periodic work request and returns. Nothing runs yet.',tap:'sw',set:{sw:{on:true},st:{t:'Status: ENQUEUED (waiting for Wi-Fi + charging)',c:'warn'}}},
  {cap:'The user closes the app and even restarts the phone. WorkManager remembers the work.',note:'Survives restarts and reboots'},
  {cap:'At night the phone is on Wi-Fi and charging. Both constraints are met, so WorkManager runs `doWork()` in the background.',set:{wifi:{t:'📶 Wi-Fi',c:'ok'},chg:{t:'🔌 Charging',c:'ok'},st:{t:'Status: RUNNING',c:'warn'}},log:'D/Backup: doWork → uploadPhotos()'},
  {cap:'`doWork` returns `Result.success()`. The next run is planned for about a day later.',set:{st:{t:'Status: done · next run in ~1 day',c:'ok'}},log:'I/WM-WorkerWrapper: Worker result SUCCESS'},
  {cap:'**Rule:** work that must finish but can wait (backup, sync, upload) → WorkManager with constraints.'}
 ]},
'A boot receiver (manifest)':{
 phone:{bar:'Alarm',ui:[
  {k:'image',t:'⏰',al:'center'},
  {id:'time',k:'title',t:'07:30',al:'center'},
  {id:'st',k:'chip',t:'Alarm scheduled',al:'center'}]},
 steps:[
  {cap:'The user saved an alarm for 07:30. The time is kept in SharedPreferences.'},
  {cap:'The phone restarts. Android **forgets every scheduled alarm** on reboot.',set:{st:{t:'Phone restarting…',c:'warn'}},note:'🔄 Reboot'},
  {cap:'After boot, Android sends `BOOT_COMPLETED`. It is one of the few broadcasts a manifest receiver may still get.',log:'I/ActivityManager: BOOT_COMPLETED sent'},
  {cap:'`BootReceiver.onReceive` checks the action, reads 07:30 from SharedPreferences and schedules it again — quickly.',set:{st:{t:'Alarm scheduled again',c:'ok'}},log:'D/BOOT: re-scheduling the alarm for 07:30'},
  {cap:'If no alarm was saved, the receiver simply returns and does nothing.',note:'No saved alarm → nothing'},
  {cap:'**Rule:** use a manifest receiver with RECEIVE_BOOT_COMPLETED to restore saved alarms, and keep `onReceive` short.'}
 ]},
'Register a receiver in code':{
 phone:{bar:'Charging',ui:[
  {k:'image',t:'🔋',al:'center'},
  {id:'st',k:'title',t:'🔋 On battery',al:'center'},
  {id:'reg',k:'chip',t:'Receiver: registered',al:'center'}],
  screens:{home:[{k:'image',t:'📱',al:'center'},{k:'text',t:'Home screen',al:'center'}]}},
 steps:[
  {cap:'In `onStart()` the screen registers a receiver for **power connected** and **power disconnected**.',log:'D/Charging: onStart → registerReceiver'},
  {cap:'The user plugs in the charger. The system sends `ACTION_POWER_CONNECTED`, and `onReceive` updates the text.',set:{st:{t:'🔌 Charging',c:'ok'}}},
  {cap:'The user unplugs it. `ACTION_POWER_DISCONNECTED` arrives.',set:{st:{t:'🔋 On battery',c:''}}},
  {cap:'The user presses **Home**. `onStop()` unregisters the receiver.',scr:'home',log:'D/Charging: onStop → unregisterReceiver'},
  {cap:'Plugged in again while the screen is stopped: nothing is delivered to this app. No work for a hidden screen.',note:'Nothing delivered'},
  {cap:'Since **Android 14**, a receiver for app (non-system) broadcasts must pass an export flag. System-only receivers are exempt, but giving `RECEIVER_EXPORTED` here is always fine.',note:'Flag: Android 14+'},
  {cap:'**Rule:** register in `onStart`, unregister in `onStop`, and pass RECEIVER_EXPORTED or RECEIVER_NOT_EXPORTED.'}
 ]},
'Mistake: long work in onReceive()':{
 phones:[
  {id:'L',title:'✗ Wrong: download in onReceive',bar:'Study App',ui:[
   {id:'spin',k:'spinner',t:'App is alive'},
   {id:'st',k:'box',t:'Download: –'}]},
  {id:'R',title:'✓ Correct: hand it to WorkManager',bar:'Study App',ui:[
   {id:'spin',k:'spinner',t:'App is alive'},
   {id:'st',k:'box',t:'Download: –'}]}],
 steps:[
  {cap:'A broadcast arrives that should start a big download. `onReceive` runs on the **main thread** in both apps.'},
  {cap:'Left: the download runs inside `onReceive`. The main thread is blocked, so the app freezes.',set:{'L.spin':{t:'Frozen',c:'bad'},'L.st':{t:'Download: running in onReceive',c:'warn'}},log:'D/Rx: onReceive → downloadBigFile() on main'},
  {cap:'Right: `onReceive` only enqueues a WorkManager request and returns at once.',set:{'R.st':{t:'Download: queued in WorkManager',c:'ok'}},log:'D/Rx: onReceive → enqueue DownloadWorker'},
  {cap:'Left: `onReceive` takes too long (about 10 s for a foreground app), so Android reports an ANR. The process may also be killed once it returns.',dialog:{L:{title:'Study App isn\'t responding',btns:['Close app','Wait']}},note:{L:'❌ ANR'}},
  {cap:'Right: the worker downloads in the background, even if the app process is gone.',set:{'R.st':{t:'Download: done ✓',c:'ok'}},note:{R:'✅ Finished safely'}},
  {cap:'**Rule:** make a quick decision in `onReceive`; do the real work in WorkManager (or `goAsync()` for a few seconds).'}
 ]}
});
