/* Lecture 14 phone demos (type:'phone' storyboards; format documented in tools/DEMOS.md).
   Key = exact slide title. Check with: node tools/check-demos.js 14 */
MAD.demos(14,{
'Request and give back audio focus':{
 phone:{bar:'My Music',ui:[
  {k:'image',t:'🎵',al:'center'},
  {k:'title',t:'Lecture 14 recap',al:'center'},
  {id:'state',k:'chip',t:'Stopped',al:'center'},
  {id:'pos',k:'progress',v:0},
  {k:'row',kids:[{id:'play',k:'button',t:'Play'},{id:'stop',k:'button',t:'Stop'}]}]},
 steps:[
  {cap:'A music app that asks for **audio focus** before it plays. Only one app should use the speaker at a time.'},
  {cap:'Tap **Play**. `requestAudioFocus` returns GRANTED, so the player starts.',tap:'play',set:{state:{t:'Playing',c:'ok'},pos:{v:20}},log:'D/Focus: request → GRANTED'},
  {cap:'A phone call comes in. Android sends `AUDIOFOCUS_LOSS_TRANSIENT`, and the listener pauses the music.',set:{state:{t:'Paused (call)',c:'warn'}},notif:{icon:'📞',title:'Incoming call',text:'Sara Khan'},log:'D/Focus: LOSS_TRANSIENT → pause'},
  {cap:'The call ends. Android sends `AUDIOFOCUS_GAIN`, and the music continues from the same place.',set:{state:{t:'Playing',c:'ok'},pos:{v:45}},log:'D/Focus: GAIN → start'},
  {cap:'The user opens another music app. Focus is lost for good (`AUDIOFOCUS_LOSS`), so our app pauses.',set:{state:{t:'Paused (other app)',c:'warn'}},log:'D/Focus: LOSS → pause'},
  {cap:'Tap **Stop**. The app pauses and calls `abandonAudioFocusRequest` with the **same** request object.',tap:'stop',set:{state:{t:'Stopped',c:''},pos:{v:0}},log:'D/Focus: abandoned'},
  {cap:'**Rule:** ask for focus before playing, react to focus changes, and give focus back when you stop.'}
 ]},
'A simple player':{
 phone:{bar:'Simple Player',ui:[
  {k:'image',t:'🎧',al:'center'},
  {id:'state',k:'chip',t:'No player',al:'center'},
  {id:'pos',k:'progress',v:0},
  {k:'row',kids:[{id:'play',k:'button',t:'Play'},{id:'pause',k:'button',t:'Pause'},{id:'resume',k:'button',t:'Resume'}]},
  {id:'count',k:'text',t:'Players in memory: 0'}]},
 steps:[
  {cap:'A small player with Play, Pause and Resume. No MediaPlayer exists yet.'},
  {cap:'Tap **Play**. `MediaPlayer.create()` makes and prepares a player, and `start()` plays the song.',tap:'play',set:{state:{t:'Playing',c:'ok'},pos:{v:25},count:{t:'Players in memory: 1'}}},
  {cap:'Tap **Pause**. The music stops at this point.',tap:'pause',set:{state:{t:'Paused',c:'warn'}}},
  {cap:'Tap **Resume**. `start()` continues from the same place.',tap:'resume',set:{state:{t:'Playing',c:'ok'},pos:{v:60}}},
  {cap:'Tap **Play** twice quickly. Each play first calls `stop()`, which releases the old player. Still only one player.',tap:'play',set:{pos:{v:5},count:{t:'Players in memory: 1',c:'ok'}},note:'✅ Only one player'},
  {cap:'The song ends. The completion listener calls `release()`, and the player becomes null.',set:{state:{t:'No player',c:''},pos:{v:0},count:{t:'Players in memory: 0'}},log:'D/Player: completed → released'},
  {cap:'**Rule:** one player at a time — release the old one before you create a new one, and release when it ends.'}
 ]},
'Mistake: a new player on every tap':{
 phones:[
  {id:'L',title:'✗ Wrong: create() on every tap',bar:'Beep',ui:[
   {k:'image',t:'🔔',al:'center'},
   {id:'btn',k:'button',t:'Beep'},
   {id:'count',k:'text',t:'Players alive: 0'}]},
  {id:'R',title:'✓ Correct: release, then create',bar:'Beep',ui:[
   {k:'image',t:'🔔',al:'center'},
   {id:'btn',k:'button',t:'Beep'},
   {id:'count',k:'text',t:'Players alive: 0'}]}],
 steps:[
  {cap:'Two apps with a **Beep** button. Watch how many MediaPlayers stay in memory.'},
  {cap:'Tap once on each. Both play the beep.',tap:['L.btn','R.btn'],set:{'L.count':{t:'Players alive: 1'},'R.count':{t:'Players alive: 1'}}},
  {cap:'Tap fast five more times. Left: every tap makes a **new** player and none is released. The beeps overlap.',tap:['L.btn','R.btn'],set:{'L.count':{t:'Players alive: 6',c:'warn'},'R.count':{t:'Players alive: 1',c:'ok'}},note:{L:'⚠️ Sounds overlap'}},
  {cap:'Right: each tap releases the old player first, and the beep releases itself when it ends.',set:{'R.count':{t:'Players alive: 0',c:'ok'}},note:{R:'✅ Always released'}},
  {cap:'Left after 20+ taps: the old players still hold the audio hardware. On older phones new players fail and stay silent.',set:{'L.count':{t:'Players alive: 25',c:'bad'}},log:'E/MediaPlayer: error (-19, 0)',note:{L:'❌ No more sound'}},
  {cap:'**Rule:** create → use → `release()`. For many short sounds, use **SoundPool**.'}
 ]},
'Recording audio':{
 phone:{bar:'Voice Recorder',ui:[
  {k:'image',t:'🎙️',al:'center'},
  {id:'state',k:'chip',t:'Idle',al:'center'},
  {k:'row',kids:[{id:'rec',k:'button',t:'Record'},{id:'stop',k:'button',t:'Stop'}]},
  {id:'files',k:'list',items:[]}]},
 steps:[
  {cap:'A simple voice recorder. `MediaRecorder` must be set up in a fixed order: source, format, encoder, file, prepare, start.'},
  {cap:'Tap **Record**. The microphone records into `REC_1.m4a`.',tap:'rec',set:{state:{t:'● Recording…',c:'bad'}}},
  {cap:'The user speaks for a few seconds, then taps **Stop**. `stop()` returns true and the file is saved.',tap:'stop',set:{state:{t:'Saved',c:'ok'},files:{items:['REC_1.m4a']}},note:'✅ REC_1.m4a saved'},
  {cap:'Now tap **Record** and **Stop** at once. No audio data arrived, so `stop()` throws a RuntimeException.',tap:['rec','stop'],set:{state:{t:'Too short',c:'warn'}},log:'E/MediaRecorder: stop failed: -1007'},
  {cap:'The class catches it, deletes the broken file, and returns false. The list shows only good recordings.',set:{files:{items:['REC_1.m4a']}},note:'REC_2.m4a deleted'},
  {cap:'Calling the steps in the wrong order (encoder before format) throws `IllegalStateException`.',note:'⚠️ Order matters'},
  {cap:'**Rule:** follow the recipe in order, and check `stop()` — a too-short recording must be deleted.'}
 ]},
'Accessing files from ROM and SD card':{
 phone:{bar:'Storage Example',ui:[
  {id:'note',k:'input',ph:'Text to save'},
  {k:'row',kids:[{id:'write',k:'button',t:'Save'},{id:'read',k:'button',t:'Read'}]},
  {id:'out',k:'box',t:'note.txt: –'},
  {k:'divider'},
  {id:'newrec',k:'button',t:'New recording file'},
  {id:'list',k:'list',items:[]}]},
 steps:[
  {cap:'Top half: a private file in internal storage. Bottom half: recordings in the app\'s own external folder.'},
  {cap:'Type “Lecture 14” and tap **Save**. It is written to `note.txt` in internal storage. Only this app can read it.',set:{note:{t:'Lecture 14'}},tap:'write',toast:'Saved'},
  {cap:'Tap **Read**. The text comes back from the file.',tap:'read',set:{out:{t:'note.txt: Lecture 14',c:'ok'}}},
  {cap:'Tap **New recording file**. `REC_1.m4a` is made in `getExternalFilesDir()`. No permission is needed for this folder.',tap:'newrec',set:{list:{items:['REC_1.m4a']}}},
  {cap:'The app calls `deleteRecording("REC_1.m4a")`. It returns true, the file is gone, and the list is empty again.',set:{list:{items:[]}},toast:'Deleted'},
  {cap:'Shared storage can be missing, so `getExternalFilesDir()` may return null. The code uses `?.` instead of `!!`.',note:'No crash if storage is missing'},
  {cap:'**Rule:** private data → internal files; app recordings → `getExternalFilesDir()`. Both are removed when the app is uninstalled.'}
 ]},
'MainActivity 1/3: setup, volume and the list':{
 phone:{bar:'Audio Recorder',ui:[
  {id:'status',k:'text',t:'Status: idle'},
  {k:'row',kids:[{id:'rec',k:'button',t:'Record'},{id:'stoprec',k:'button',t:'Stop'}]},
  {k:'text',t:'Volume'},
  {id:'vol',k:'progress',v:50},
  {id:'list',k:'list',items:['REC_20261126_101500.m4a']}]},
 steps:[
  {cap:'When the screen opens, the volume bar is set to the phone\'s **music volume**, and the list shows saved recordings.'},
  {cap:'The user drags the volume bar up. `setStreamVolume(STREAM_MUSIC)` changes the real phone volume.',set:{vol:{v:80,hl:true}},note:'Same as the side volume keys'},
  {cap:'Tap **Record**. The app asks for the microphone with the Activity Result launcher.',tap:'rec',set:{vol:{hl:false}},dialog:{title:'Allow Audio Recorder to record audio?',btns:['While using the app','Only this time','Don\'t allow']}},
  {cap:'The user taps **Don\'t allow**. The callback gets `granted = false`, and the status says so.',tap:'!Don\'t allow',dialog:{title:'Allow Audio Recorder to record audio?',btns:['While using the app','Only this time','Don\'t allow']},set:{status:{t:'Status: microphone permission denied',c:'bad'}}},
  {cap:'Next time the user allows it. Now `startRecording()` runs.',tap:['rec','!While using the app'],dialog:{title:'Allow Audio Recorder to record audio?',btns:['While using the app','Only this time','Don\'t allow']},set:{status:{t:'Status: recording…',c:'warn'}}},
  {cap:'**Rule:** read the system volume once, change it only when the user drags, and ask for the microphone right before recording.'}
 ]},
'MainActivity 2/3: recording':{
 phone:{bar:'Audio Recorder',ui:[
  {id:'status',k:'text',t:'Status: idle'},
  {k:'row',kids:[{id:'rec',k:'button',t:'Record'},{id:'stoprec',k:'button',t:'Stop',a:.4}]},
  {id:'list',k:'list',items:['REC_20261126_093000.m4a']}]},
 steps:[
  {cap:'Before recording, **Stop** is disabled. Only **Record** can be tapped.'},
  {cap:'Tap **Record** (permission already allowed). A time-stamped file is made, and the buttons swap.',tap:'rec',set:{status:{t:'Status: recording…',c:'warn'},rec:{a:.4},stoprec:{a:1}}},
  {cap:'The user speaks, then taps **Stop**. The file is saved and appears at the top of the list.',tap:'stoprec',set:{status:{t:'Status: saved → REC_20261126_101500.m4a',c:'ok'},rec:{a:1},stoprec:{a:.4},list:{items:['REC_20261126_101500.m4a','REC_20261126_093000.m4a']}}},
  {cap:'Record again and tap **Stop** at once. The recorder had no audio, so the file is deleted and the message is honest.',tap:['rec','stoprec'],set:{status:{t:'Status: too short, not saved',c:'bad'}},note:'No broken file in the list'},
  {cap:'**Rule:** the status text and the buttons must always match what really happened.'}
 ]},
'MainActivity 3/3: playback and clean-up':{
 phone:{bar:'Audio Recorder',ui:[
  {id:'status',k:'text',t:'Status: idle'},
  {id:'seek',k:'progress',v:0},
  {k:'row',kids:[{id:'pause',k:'button',t:'Pause'},{id:'stop',k:'button',t:'Stop'}]},
  {id:'list',k:'list',items:['REC_20261126_101500.m4a','REC_20261126_093000.m4a']}]},
 steps:[
  {cap:'Two saved recordings. Tapping a row plays it.'},
  {cap:'Tap the first recording. One MediaPlayer is prepared and starts.',tap:'list',set:{status:{t:'Status: playing → REC_…101500.m4a',c:'ok'},seek:{v:10}}},
  {cap:'A `Handler` updates the SeekBar about every second, so it follows the playback.',set:{seek:{v:45}},dur:1200},
  {cap:'Tap **Pause**: playback stops. Tap again: it continues.',tap:'pause',set:{status:{t:'Status: paused',c:'warn'}}},
  {cap:'The clip ends. The player is released, the Handler callbacks are removed, and the SeekBar goes back to 0.',set:{status:{t:'Status: idle',c:''},seek:{v:0}},log:'D/Player: completed → released'},
  {cap:'The user presses **Home** while recording. `onStop()` stops the recorder and saves the file properly.',log:'D/Main: onStop → recording saved, player released',note:'Nothing keeps running'},
  {cap:'**Rule:** one player at a time, remove Handler callbacks when playback stops, and release everything in `onStop()`.'}
 ]}
});
