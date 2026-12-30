/* Lecture 15 phone demos (type:'phone' storyboards; format documented in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 15 */
MAD.demos(15,{
'Thread and Runnable':{
 phone:{bar:'Threads',ui:[
  {id:'go',k:'button',t:'Start both threads'},
  {id:'a',k:'box',t:'A (extends Thread): waiting'},
  {id:'b',k:'box',t:'B (Runnable): waiting'},
  {id:'spin',k:'spinner',t:'UI still smooth'}]},
 steps:[
  {cap:'Two background jobs that add 1 to 1,000,000. **A** extends Thread. **B** is a Runnable handed to a Thread.'},
  {cap:'Tap the button. `start()` launches each job on its **own** thread. The main thread does not wait.',tap:'go',set:{a:{t:'A: running on “counter”',c:'warn'},b:{t:'B: running on “worker-1”',c:'warn'}},log:'I/System.out: main keeps going on main'},
  {cap:'B finishes first this time. It prints its sum and its thread name.',set:{b:{t:'B: sum = 500000500000',c:'ok'}},log:'I/System.out: B: sum = 500000500000 on worker-1'},
  {cap:'Then A finishes. On another run A may finish first — the order is **not fixed**, because they run at the same time.',set:{a:{t:'A: sum = 500000500000',c:'ok'}},log:'I/System.out: A: sum = 500000500000 on counter'},
  {cap:'All the while the spinner kept turning: the main thread was free.',note:'✅ No freeze'},
  {cap:'**Rule:** put the work in a Runnable and give it to a thread with `start()`; never expect a fixed order.'}
 ]},
'The start() vs run() trap':{
 phone:{bar:'Start vs run',ui:[
  {id:'run',k:'button',t:'t.run()'},
  {id:'start',k:'button',t:'t.start()'},
  {id:'again',k:'button',t:'t.start() again'},
  {id:'out',k:'box',t:'Runs on: –'}]},
 steps:[
  {cap:'One Thread object named “worker”. Its job prints the name of the thread it runs on.'},
  {cap:'Tap `run()`. It is only a normal method call, so the job runs on **main**. No new thread is made.',tap:'run',set:{out:{t:'Runs on: main',c:'bad'}},log:'I/System.out: work on main'},
  {cap:'Tap `start()`. Now Android makes a new thread, and the job runs on **worker**.',tap:'start',set:{out:{t:'Runs on: worker',c:'ok'}},log:'I/System.out: work on worker'},
  {cap:'Tap `start()` a second time. A thread can be started only **once**, so it throws.',tap:'again',set:{out:{t:'IllegalThreadStateException',c:'bad'}},log:'E/AndroidRuntime: java.lang.IllegalThreadStateException',dialog:{title:'MyApp keeps stopping',btns:['Close app']},note:'❌ Crash'},
  {cap:'**Rule:** `start()` = a new thread, once. `run()` = just a method call on the current thread.'}
 ]},
'Back to the UI thread':{
 phone:{bar:'Downloader',ui:[
  {id:'load',k:'button',t:'Load'},
  {id:'bar',k:'spinner',t:'Downloading…',hide:true},
  {id:'res',k:'text',t:'Result: –'},
  {id:'chk',k:'check',t:'I can still tick this',on:false}]},
 steps:[
  {cap:'The **Load** button starts a slow download. The result must be shown in a TextView.'},
  {cap:'Tap **Load**. On the main thread the spinner appears, then a new Thread starts the download.',tap:'load',set:{bar:{hide:false}},log:['D/Main: progressBar shown (main)','D/Main: slowDownload() on Thread-2']},
  {cap:'During the download the screen still works. The user can tick the checkbox.',tap:'chk',set:{chk:{on:true}},note:'✅ UI responds'},
  {cap:'The worker cannot touch views. It hands the result to the main thread with `runOnUiThread`.',log:'D/Main: runOnUiThread → main'},
  {cap:'On the main thread the spinner hides and the text is set.',set:{bar:{hide:true},res:{t:'Result: 42 new messages',c:'ok'}}},
  {cap:'**Rule:** slow work on a worker thread; view changes back on the main thread (`runOnUiThread`, `view.post`, or a Handler).'}
 ]},
'Mistake: changing a view from a worker thread':{
 phones:[
  {id:'L',title:'✗ Wrong: set text on the worker',bar:'Downloader',ui:[
   {id:'load',k:'button',t:'Load'},
   {id:'res',k:'text',t:'Result: –'}]},
  {id:'R',title:'✓ Correct: runOnUiThread',bar:'Downloader',ui:[
   {id:'load',k:'button',t:'Load'},
   {id:'res',k:'text',t:'Result: –'}]}],
 steps:[
  {cap:'Both apps download on a worker thread. Only the line that sets the text is different.'},
  {cap:'Both users tap **Load**. The download runs in the background on both phones.',tap:['L.load','R.load'],log:'D/Main: slowDownload() on Thread-2'},
  {cap:'Left: the worker sets the TextView itself. The UI toolkit is not thread-safe, so Android throws.',log:'E/AndroidRuntime: CalledFromWrongThreadException: Only the original thread that created a view hierarchy can touch its views.',dialog:{L:{title:'MyApp keeps stopping',btns:['Close app']}},note:{L:'❌ Crash'}},
  {cap:'Right: the worker passes the result to `runOnUiThread`. The main thread sets the text.',set:{'R.res':{t:'Result: 42 new messages',c:'ok'}},note:{R:'✅ Text shown'}},
  {cap:'Sometimes the wrong version does **not** crash at once. That makes the bug even harder to find.',note:{L:'⚠️ May crash only sometimes'}},
  {cap:'**Rule:** work in the background; touch views only on the main thread.'}
 ]},
'Executors: a thread pool':{
 phones:[
  {id:'L',title:'Pool with 1 thread',bar:'Thumbnails',ui:[
   {id:'go',k:'button',t:'Make 8 thumbnails'},
   {id:'p',k:'progress',v:0},
   {id:'t',k:'text',t:'Done: 0 / 8'}]},
  {id:'R',title:'Pool with 4 threads',bar:'Thumbnails',ui:[
   {id:'go',k:'button',t:'Make 8 thumbnails'},
   {id:'p',k:'progress',v:0},
   {id:'t',k:'text',t:'Done: 0 / 8'}]}],
 steps:[
  {cap:'Each phone makes 8 thumbnails. Each one takes 0.5 s. Left: a pool with **1** worker. Right: a pool with **4** workers.'},
  {cap:'Tap on both. The 8 jobs are **submitted** to the pool; the pool\'s workers take them one by one.',tap:['L.go','R.go']},
  {cap:'After 0.5 s: left has done 1 photo. Right has done 4 at the same time.',set:{'L.p':{v:12},'L.t':{t:'Done: 1 / 8'},'R.p':{v:50},'R.t':{t:'Done: 4 / 8'}}},
  {cap:'After about 1 s the right phone is finished. The same 4 workers were **reused** for the next 4 jobs.',set:{'L.p':{v:25},'L.t':{t:'Done: 2 / 8'},'R.p':{v:100},'R.t':{t:'Done: 8 / 8 · 1045 ms',c:'ok'}},note:{R:'✅ ~1 s'}},
  {cap:'The left phone needs about 4 s, because one worker does all 8 jobs in a row.',set:{'L.p':{v:100},'L.t':{t:'Done: 8 / 8 · 4137 ms',c:'warn'}},note:{L:'~4 s'},dur:1200},
  {cap:'**Rule:** do not make a new thread for every job; submit jobs to a thread pool (`Executors`) that reuses a few workers.'}
 ]},
'A real race condition':{
 phone:{bar:'Race',ui:[
  {id:'go',k:'button',t:'Run 2 threads × 100,000'},
  {id:'u',k:'box',t:'unsafe (plain Int): –'},
  {id:'s',k:'box',t:'safe (AtomicInteger): –'},
  {k:'text',t:'Expected: 200000'}]},
 steps:[
  {cap:'Two threads each add 1 to two counters 100,000 times. The right answer is 200,000.'},
  {cap:'Run 1. The plain Int **lost** updates: both threads read the same old value and wrote it back.',tap:'go',set:{u:{t:'unsafe (plain Int): 189235',c:'bad'},s:{t:'safe (AtomicInteger): 200000',c:'ok'}}},
  {cap:'Run 2. This time the plain Int is correct — only by **luck**.',tap:'go',set:{u:{t:'unsafe (plain Int): 200000',c:'warn'}},note:'⚠️ Correct by luck'},
  {cap:'Run 3. Wrong again, with a different number. The AtomicInteger is right every time.',tap:'go',set:{u:{t:'unsafe (plain Int): 173059',c:'bad'}},note:'Different every run'},
  {cap:'**Rule:** when threads share data, use an atomic type or a `synchronized` block — tests that pass once prove nothing.'}
 ]},
'The refresh button with a coroutine':{
 phone:{bar:'Downloader',ui:[
  {id:'load',k:'button',t:'Load'},
  {id:'bar',k:'spinner',t:'Downloading…',hide:true},
  {id:'res',k:'text',t:'Result: –'},
  {id:'chk',k:'check',t:'I can still tick this',on:false}]},
 steps:[
  {cap:'The same Load button, now written with `lifecycleScope.launch`.'},
  {cap:'Tap **Load**. The coroutine starts on the main thread and shows the spinner.',tap:'load',set:{bar:{hide:false}},log:'D/Main: progressBar shown (main)'},
  {cap:'`withContext(Dispatchers.IO)` runs the download on a background worker. The main thread is free.',tap:'chk',set:{chk:{on:true}},log:'D/Main: slowDownload() on DefaultDispatcher-worker-1',note:'✅ UI responds'},
  {cap:'The result comes back to the main thread. The spinner hides and the text is set — no `runOnUiThread` needed.',set:{bar:{hide:true},res:{t:'Result: 42 new messages',c:'ok'}},log:'D/Main: text set (main)'},
  {cap:'If the user leaves the screen during the download, the coroutine is cancelled with it. Nothing touches a dead screen.',note:'Cancelled in onDestroy'},
  {cap:'**Rule:** `lifecycleScope.launch` + `withContext(Dispatchers.IO)` = the same steps as a Thread, without nested callbacks.'}
 ]},
'Mistake: calling run() instead of start()':{
 phones:[
  {id:'L',title:'✗ Wrong: Thread { … }.run()',bar:'Downloader',ui:[
   {id:'load',k:'button',t:'Load'},
   {id:'spin',k:'spinner',t:'Loading…'},
   {id:'chk',k:'check',t:'Tick me',on:false}]},
  {id:'R',title:'✓ Correct: Thread { … }.start()',bar:'Downloader',ui:[
   {id:'load',k:'button',t:'Load'},
   {id:'spin',k:'spinner',t:'Loading…'},
   {id:'chk',k:'check',t:'Tick me',on:false}]}],
 steps:[
  {cap:'Both apps call `slowDownload()` inside a Thread. Left calls `run()`, right calls `start()`. Both compile.'},
  {cap:'Both users tap **Load**.',tap:['L.load','R.load'],log:['D/Main: slowDownload() on main','D/Main: slowDownload() on Thread-2']},
  {cap:'Left: `run()` made **no** new thread. The download runs on the main thread, and the spinner freezes.',set:{'L.spin':{t:'Loading… (frozen)',c:'bad'}},note:{L:'❄️ Frozen'}},
  {cap:'The user taps the checkbox. Right: it ticks at once. Left: nothing happens — the main thread is busy.',tap:['L.chk','R.chk'],set:{'R.chk':{on:true}},note:{L:'❌ No reaction',R:'✅ Works'}},
  {cap:'After about 5 seconds without an answer to the tap, Android shows the ANR dialog on the left.',dialog:{L:{title:'MyApp isn\'t responding',btns:['Close app','Wait']}},note:{L:'ANR'}},
  {cap:'**Rule:** `start()` = new thread. `run()` = just a method call on the current (main) thread.'}
 ]}
});
