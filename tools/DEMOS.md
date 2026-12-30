# Phone demos ("📱 See it run")

A phone demo is a small storyboard: one or two mock Android phones that run the app on screen, step by step,
with one short caption per step. The slide engine (`Viz.phone` in `assets/present.js`) draws it.

- File: `assets/demos/lNN.js` (one per lecture). Key = the **exact slide title** (as `node tools/check-explain.js` uses).
- Check: `node tools/check-demos.js NN` must print `OK`.
- Where it shows:
  - **code / compare / mistake slides** → the slide gets two tabs, **📱 See it run** (opens first) and **📄 Code**.
  - **concept slide with no animation** → the demo becomes the slide's animation.
  - A concept slide that already has an animation (`viz`) cannot take a demo (the checker says so).
- PDF handout: final frame + every caption as a numbered list. So captions must make sense when read alone.

## Format

```js
MAD.demos(7,{
'Exact slide title':{
  phone:{bar:'Login', ui:[ …elements… ], screens:{ home:[ …elements… ] }},   // one phone
  // or two phones side by side (compare / mistake slides):
  // phones:[{id:'L',title:'✗ Wrong: …',bar:'App',ui:[…]},{id:'R',title:'✓ Correct: …',bar:'App',ui:[…]}],
  steps:[
    {cap:'Caption for step 1 (what the user sees).'},
    {cap:'…', set:{btn:{x:40}}, tap:'btn', toast:'Saved', note:'✅ Works', dur:900},
  ]}
});
```

With **one phone**, ids are plain (`'btn'`) and `toast`, `note`, `dialog`, `notif`, `scr`, `bar` are plain values.
With **two phones**, prefix ids with the phone id (`'L.btn'`, `'R.out'`) and give per-phone values: `toast:{L:'…'}`, `note:{L:'…',R:'…'}`, `scr:{R:'home'}`.

### Elements (top to bottom on the screen, like a vertical LinearLayout)

| k | shows | useful fields |
|---|---|---|
| `title` | big bold text | `t` |
| `text` (default) | normal text | `t` |
| `button` | filled pill button | `t` |
| `input` | EditText line | `ph` (hint), `t` (typed text) |
| `image` | a big emoji as the picture | `t:'🐱'` |
| `box` | grey card | `t` |
| `chip` | small label | `t` |
| `list` | list rows (RecyclerView/ListView) | `items:['Ali','Sara']` |
| `progress` | progress bar | `v:0…100` |
| `switch` | Switch with label | `on:true/false`, `t` |
| `check` | CheckBox | `on`, `t` |
| `spinner` | loading circle + text | `t` |
| `divider` | thin line | – |
| `row` | horizontal row | `kids:[…elements…]` |

Every element may have `id` (needed to change it later), `al:'center'|'stretch'|'end'`, and any start value of the properties below.
`t` accepts the portal's markdown: `**bold**`, `` `code` ``.

### Step fields

| field | meaning |
|---|---|
| `cap` | **required.** One or two short sentences, simple English, max 220 characters. Say what happens and why. |
| `set` | change elements: `{id:{props}}`. Changes stay for later steps. |
| `tap` | a finger tap ripple on an element: `'btn'`, `'L.btn'`; `'btn@home'` taps the element's **original** place; `'!Allow'` taps a dialog button of this step. Several: `['a','b']`. |
| `toast` | Toast at the bottom (this step only). |
| `dialog` | `{title, text, btns:['Deny','Allow']}` (this step only). |
| `notif` | heads-up notification `{icon:'🔔', title, text}` (this step only). |
| `note` | small bold line under the phone (this step only), e.g. `'❌ Crash'`, `'✅ Saved'`. |
| `scr` | switch to another screen (`'main'` or a key of `screens`), slides in like a new Activity. |
| `bar` | change the app bar title. |
| `log` | add line(s) to a Logcat box under the phones: `'D/Main: onCreate'`. Use for lifecycle / threads / errors. |
| `dur` | transition time in ms (default 650). `0` = jump (e.g. an animation snapping back). |

### Properties (in `set` or as start values)

`t` text · `ph` hint · `items` list rows · `v` progress · `on` switch/check ·
`x`, `y` move (in % of screen width, `x:40` ≈ 40% to the right) · `a` alpha 0…1 · `s` scale · `r` rotation (deg) ·
`hide:true` = GONE (space closes) · `inv:true` = INVISIBLE (space stays) · `hl:true` highlight ring ·
`c:'ok'|'bad'|'warn'` green/red/amber text (on a button: green/red button) · `g:true` dashed outline left at the element's original place.

## Style rules

1. Show **what the user sees on the phone** when this code runs — the real behaviour, not a diagram.
2. 4–9 steps. First step: the starting screen. Last step: the lesson in one line (`**Rule:** …`).
3. Captions: simple words, short sentences, present tense. Name the API in backticks when it matters.
4. Keep screens light: at most ~8 elements per screen and short texts (the phone is small).
5. Mistake slides: two phones `✗ Wrong` (left) and `✓ Correct` (right); show the bug happening (crash dialog, frozen UI, lost text, nothing happens…).
6. Be truthful to Android behaviour. If something only happens on some versions, say it in the caption.
7. Do not repeat the code; the Code tab shows it.
