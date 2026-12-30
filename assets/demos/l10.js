/* Lecture 10 phone demos (type:'phone' storyboards; format documented above Viz.phone in assets/present.js).
   Key = exact slide title. Check with: node tools/check-demos.js 10 */
MAD.demos(10,{
'ArrayAdapter in action':{
 phone:{bar:'Countries',ui:[
   {k:'title',t:'List of Countries',al:'center'},
   {id:'lv',k:'list',items:['Pakistan','China','United States','Germany','France','Japan','Australia','Turkey']}]},
 steps:[
  {cap:'The app starts. The ArrayAdapter turns each String in `countries` into one row (`simple_list_item_1`).'},
  {cap:'Tap **France**. `setOnItemClickListener` gets position 4 and shows a Toast.',tap:'lv',set:{lv:{items:['Pakistan','China','United States','Germany','**France**','Japan','Australia','Turkey']}},toast:'You selected: France'},
  {cap:'Long-press **China**. The listener removes it from the ArrayList…',tap:'lv',set:{lv:{items:['Pakistan','**China**','United States','Germany','France','Japan','Australia','Turkey']}}},
  {cap:'…and `notifyDataSetChanged()` tells the ListView to redraw. Now 7 countries are shown.',set:{lv:{items:['Pakistan','United States','Germany','France','Japan','Australia','Turkey']}},toast:'Deleted: China'},
  {cap:'**Rule:** data → adapter → ListView. Change the data, then call `notifyDataSetChanged()`.'}
 ]},

'Using the SongAdapter':{
 phone:{bar:'My Music',ui:[
   {id:'lv',k:'list',items:['🎵 **Blinding Lights** · The Weeknd · 3:20','🎵 **Shape of You** · Ed Sheeran · 3:53','🎵 **Levitating** · Dua Lipa · 3:23','🎵 **Bad Guy** · Billie Eilish · 3:14']}]},
 steps:[
  {cap:'The SongAdapter builds each row from `list_item_song.xml`: picture, title, artist and duration.'},
  {cap:'Tap row 2. The click listener reads `songs[2]` and shows a Toast.',tap:'lv',toast:'Now playing: Levitating — Dua Lipa'},
  {cap:'Long-press row 0. `removeSong(0)` removes it from the list and calls `notifyDataSetChanged()`.',tap:'lv',set:{lv:{items:['🎵 **Shape of You** · Ed Sheeran · 3:53','🎵 **Levitating** · Dua Lipa · 3:23','🎵 **Bad Guy** · Billie Eilish · 3:14']}},toast:'Removed: Blinding Lights'},
  {cap:'The screen now shows 3 songs. The ListView asked `getView()` again for each visible row.',note:'3 songs'},
  {cap:'**Rule:** a custom adapter is used exactly like ArrayAdapter: data, adapter, connect, listen.'}
 ]},

'Mistake: changing the data without telling the list':{
 phones:[
  {id:'L',title:'✗ songs.add() only',bar:'My Music',ui:[
   {id:'lv',k:'list',items:['Blinding Lights','Shape of You','Levitating','Bad Guy']},
   {id:'add',k:'button',t:'Add Pasoori'}]},
  {id:'R',title:'✓ songs.add() + notifyDataSetChanged()',bar:'My Music',ui:[
   {id:'lv',k:'list',items:['Blinding Lights','Shape of You','Levitating','Bad Guy']},
   {id:'add',k:'button',t:'Add Pasoori'}]}],
 steps:[
  {cap:'Two music apps with 4 songs. Both buttons add “Pasoori” to the `songs` list.'},
  {cap:'Tap **Add Pasoori** on both. Right redraws and shows 5 songs. Left shows nothing new: the adapter never told the ListView.',tap:['L.add','R.add'],set:{'R.lv':{items:['Blinding Lights','Shape of You','Levitating','Bad Guy','**Pasoori**']}},note:{L:'❌ No change on screen',R:'✅ 5 songs'}},
  {cap:'The song IS in the list in memory, but the screen is out of date. Data and screen no longer match.',note:{L:'⚠️ Data: 5 · Screen: 4'}},
  {cap:'Later the new row may suddenly appear on some redraw, or ListView may crash with an IllegalStateException that asks for `notifyDataSetChanged()`.',note:{L:'❓ Unpredictable'}},
  {cap:'**Rule:** after every change to the data, call `notifyDataSetChanged()`.',set:{'R.add':{hl:true}}}
 ]},

'Connect the RecyclerView':{
 phone:{bar:'Students',ui:[
   {k:'title',t:'My class'},
   {id:'rv',k:'list',items:[]}]},
 steps:[
  {cap:'The screen has a RecyclerView, but no rows yet.'},
  {cap:'Set a `LinearLayoutManager` and the StudentAdapter. Three rows appear, one under the other.',set:{rv:{items:['**Ali** · Marks: 85','**Sara** · Marks: 72','**Hamza** · Marks: 91']}}},
  {cap:'Tap **Sara**. The ViewHolder’s click calls the lambda we passed to the adapter.',tap:'rv',toast:'Sara clicked'},
  {cap:'With `GridLayoutManager(this, 2)` the same adapter would show two columns. Only the LayoutManager changes.'},
  {cap:'**Rule:** RecyclerView needs a LayoutManager and an Adapter.'}
 ]},

'Mistake: forgetting the LayoutManager':{
 phones:[
  {id:'L',title:'✗ Adapter only',bar:'Students',ui:[
   {k:'title',t:'My class'},
   {id:'rv',k:'list',items:[]}]},
  {id:'R',title:'✓ LayoutManager + Adapter',bar:'Students',ui:[
   {k:'title',t:'My class'},
   {id:'rv',k:'list',items:[]}]}],
 steps:[
  {cap:'The same screen on two phones. Both set the StudentAdapter. Only the right one also sets a LayoutManager.'},
  {cap:'Run the apps. Right shows three students. Left stays empty: there is no crash, no red error on screen.',set:{'R.rv':{items:['Ali · Marks: 85','Sara · Marks: 72','Hamza · Marks: 91']}},note:{L:'❌ Empty screen',R:'✅ 3 rows'},log:'E/RecyclerView: No layout manager attached; skipping layout'},
  {cap:'The only clue is one line in Logcat. Without a LayoutManager, RecyclerView does not know where to put the rows.',set:{'L.rv':{g:true}}},
  {cap:'**Rule:** RecyclerView = Adapter + LayoutManager. Empty list? Check the LayoutManager first.'}
 ]},

'Flight search with AutoCompleteTextView':{
 phone:{bar:'Flights',ui:[
   {id:'from',k:'input',ph:'From city'},
   {id:'dFrom',k:'list',items:['Karachi (KHI)'],hide:true},
   {id:'to',k:'input',ph:'To city'},
   {id:'dTo',k:'list',items:['Dubai (DXB)'],hide:true},
   {id:'search',k:'button',t:'Search'},
   {id:'msg',k:'text',t:''}]},
 steps:[
  {cap:'Two AutoCompleteTextViews, each with its own ArrayAdapter of cities.'},
  {cap:'Type “Kar” in **From**. With `completionThreshold="1"` the drop-down already shows the matching city.',set:{from:{t:'Kar'},dFrom:{hide:false}}},
  {cap:'Tap the suggestion. The box is filled and the item click listener shows a Toast.',tap:'dFrom',set:{from:{t:'Karachi (KHI)'},dFrom:{hide:true}},toast:'Departure: Karachi (KHI)'},
  {cap:'Tap **Search** with **To** still empty. The `when` check stops it.',tap:'search',set:{msg:{t:'Please enter destination city.',c:'warn'}}},
  {cap:'Type “Dub” in **To** and pick Dubai (DXB).',set:{to:{t:'Dub'},dTo:{hide:false}}},
  {cap:'Now both boxes are filled with different cities.',tap:'dTo',set:{to:{t:'Dubai (DXB)'},dTo:{hide:true}}},
  {cap:'Tap **Search**: both answers pass the checks.',tap:'search',set:{msg:{t:'Searching flights: Karachi (KHI) ➜ Dubai (DXB)',c:'ok'}}},
  {cap:'**Rule:** AutoCompleteTextView gets its suggestions from an adapter, set with `setAdapter()`.'}
 ]},

'Get the current location (fused provider)':{
 phone:{bar:'My Location',ui:[
   {k:'title',t:'Where am I?'},
   {id:'btn',k:'button',t:'Get location'},
   {id:'sp',k:'spinner',t:'Getting location…',hide:true},
   {id:'lat',k:'text',t:'Latitude: –'},
   {id:'lng',k:'text',t:'Longitude: –'}]},
 steps:[
  {cap:'The app starts without asking anything. It waits for the user to tap the button.'},
  {cap:'Tap **Get location**. The app asks for FINE and COARSE. Android 12+ lets the user pick **Precise** or **Approximate**.',tap:'btn',dialog:{title:'Allow My Location to access this device’s location?',text:'Precise · Approximate',btns:['While using the app','Only this time','Don’t allow']}},
  {cap:'The user allows it. (With **Don’t allow** the app would show “Location permission denied.” and keep working.)',dialog:{title:'Allow My Location to access this device’s location?',text:'Precise · Approximate',btns:['While using the app','Only this time','Don’t allow']},tap:'!While using the app'},
  {cap:'`getCurrentLocation()` asks for a fresh fix. The ProgressBar shows while we wait.',set:{sp:{hide:false}}},
  {cap:'The answer arrives in the success listener. The spinner hides and the numbers appear.',set:{sp:{hide:true},lat:{t:'Latitude: 24.8607',c:'ok'},lng:{t:'Longitude: 67.0011 (± 12 m)',c:'ok'}}},
  {cap:'If location is turned off, the result is `null`. The app shows “No location. Is location turned on?” instead of crashing.',note:'location can be null'},
  {cap:'**Rule:** ask for permission on the tap, show progress, and always handle a `null` location.'}
 ]},

'Address from coordinates with Geocoder':{
 phone:{bar:'My Location',ui:[
   {k:'text',t:'Latitude: 24.8607'},
   {k:'text',t:'Longitude: 67.0011'},
   {id:'btn',k:'button',t:'Show address'},
   {id:'sp',k:'spinner',t:'Looking up address…',hide:true},
   {id:'addr',k:'box',t:'Address will appear here'}]},
 steps:[
  {cap:'We already have the coordinates. Now we want a human address.'},
  {cap:'Tap **Show address**. `Geocoder.isPresent()` is true, so the lookup starts. The screen stays responsive while it waits.',tap:'btn',set:{sp:{hide:false}}},
  {cap:'Android 13+: the answer comes to a listener. Older phones: a coroutine on `Dispatchers.IO`. Either way the text is set on the main thread.',set:{sp:{hide:true},addr:{t:'Karachi, Pakistan · City: Karachi · Country: Pakistan',c:'ok'}}},
  {cap:'On an older phone without internet, the call throws `IOException`. The app shows a friendly message.',set:{addr:{t:'No address (check the internet connection).',c:'warn'}},note:'Offline'},
  {cap:'Some phones have no geocoding service at all. Then the app says so and stops.',set:{addr:{t:'Address lookup is not available on this phone.',c:'warn'}},note:'No service'},
  {cap:'**Rule:** check `isPresent()`, look up off the main thread, and expect empty or null results.'}
 ]},

'Mistake: geocoding on the main thread':{
 phones:[
  {id:'L',title:'✗ getFromLocation() on the main thread',bar:'My Location',ui:[
   {id:'btn',k:'button',t:'Show address'},
   {id:'sw',k:'switch',t:'Save to history',on:false},
   {id:'addr',k:'box',t:'Address: –'}]},
  {id:'R',title:'✓ Listener / background coroutine',bar:'My Location',ui:[
   {id:'btn',k:'button',t:'Show address'},
   {id:'sp',k:'spinner',t:'Looking up…',hide:true},
   {id:'sw',k:'switch',t:'Save to history',on:false},
   {id:'addr',k:'box',t:'Address: –'}]}],
 steps:[
  {cap:'Two apps, slow mobile internet. Left calls the old blocking `getFromLocation()` in the click listener. Right uses the listener or a coroutine.'},
  {cap:'Tap **Show address** on both. Left’s main thread now waits for the network. Right shows a spinner.',tap:['L.btn','R.btn'],set:{'R.sp':{hide:false}},note:{L:'🧊 Frozen',R:'⏳ Working'}},
  {cap:'Tap the switch on both. Left ignores the tap: the screen is frozen. Right reacts at once.',tap:['L.sw','R.sw'],set:{'R.sw':{on:true}},note:{L:'❌ Taps ignored',R:'✅ Responsive'}},
  {cap:'Right gets the address and shows it. Left is still blocked; after about 5 seconds without responding, Android shows the ANR dialog.',set:{'R.sp':{hide:true},'R.addr':{t:'Karachi, Pakistan',c:'ok'}},dialog:{L:{title:'My Location isn’t responding',btns:['Close app','Wait']}}},
  {cap:'**Rule:** slow work off the main thread; update the UI on it.'}
 ]}
});
