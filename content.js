// Guide pages and checkpoint definitions (text follows the PDF; shortened where noted in the Guide's "Phone vs PDF" section).
window.BSLC = {
  links: {
    signbank: "https://bslsignbank.ucl.ac.uk",
    practice: "https://bslsignbank.ucl.ac.uk/spell/practice.html",
    signbsl: "https://www.signbsl.com",
    zone: "https://www.bslzone.co.uk",
    surrey: "https://bsl.surrey.ac.uk",
    corpus: "https://bslcorpusproject.org"
  },

  guide: [
    { id: "start", title: "Read this first", html: `
<p>This is the phone version of <b>BSL from Zero</b>: the same 16 weeks, 112 days, 1,239 signs and 4 checkpoints as the PDF, on the same day numbers. Day 23 here is Day 23 in the book.</p>
<p>Every task here is something you <b>do</b>, then tick to <b>confirm</b>. Nothing asks you to type answers or upload proof. Quizzes work by <b>reveal and self-mark</b>: you see the question, answer it in your head or with your hands, tap to see the answer, then mark yourself right or wrong.</p>
<p><b>The one rule:</b> never skip a review day. You can split a heavy lesson over two days or repeat one. But the review days are what turn looked-up signs into vocabulary you can actually use.</p>` },
    { id: "session", title: "Your daily session (about 45 min)", html: `
<ol>
<li><b>Fingerspelling warm-up (5 min):</b> SignBank practice (10 words), then spell the day's list 3 times, eyes off your hands.</li>
<li><b>Spaced review (8 min):</b> flashcards of the last lesson's signs, then older signs from about 2, 4, 7, 12, 20, 33 and 54 lessons back.</li>
<li><b>New signs (15 min):</b> look each one up on video, check handshape, location, movement, orientation and mouthing, then sign it 5 times.</li>
<li><b>Grammar (7 min):</b> read the explanation, sign the model sentences 3 times, then sign them again from the English only.</li>
<li><b>Questions (7 min):</b> reveal and self-mark today's questions, plus questions pulled from earlier lessons.</li>
<li><b>Production (3 min):</b> film the task on your camera roll and watch it back once.</li>
</ol>
<p>From Week 5, add 5 minutes of BSL Zone shadowing. From Week 9, watch with subtitles off first.</p>` },
    { id: "flex", title: "Flex rules and review-day decisions", html: `
<ul>
<li><b>Heavy lesson?</b> Split it over two days. The second day is steps 1, 2 and 4–6.</li>
<li><b>Missed days?</b> Pick up where you stopped. Never do two new lessons in one day.</li>
<li><b>Review-day decision:</b> 85% or more of the week's signs recalled, move on. 70–84%, re-drill your misses for 10 minutes before each of the next 3 lessons. Below 70%, repeat steps 2–5 of your two weakest lessons before starting the new week.</li>
<li><b>Can't find a sign?</b> Try SignBSL, then SignBank. If neither has it, fingerspell it and add it to your gap list.</li>
</ul>` },
    { id: "lookup", title: "Looking up a sign properly", html: `
<p>For every sign, check:</p>
<ul>
<li><b>Handshape:</b> what it starts as, and whether it changes.</li>
<li><b>Location:</b> neutral space, face, chest or the other hand.</li>
<li><b>Movement:</b> direction, repetitions, size and speed.</li>
<li><b>Orientation:</b> which way the palm faces and the fingers point.</li>
<li><b>Hands:</b> one or two, and whether the base hand moves.</li>
<li><b>Non-manuals:</b> mouth pattern, eyebrows, head.</li>
<li><b>Variants:</b> for signs marked <span class="rbadge">R</span>, check SignBank's regional pages and learn the Manchester or North West form.</li>
</ul>
<p>Then watch 3 times, sign along twice, and sign 3 times without the video.</p>` },
    { id: "notation", title: "Notation key", html: `
<table class="kv">
<tr><td><b>CAPITALS</b></td><td>One sign (a gloss: a label, not a translation)</td></tr>
<tr><td><b>THANK-YOU</b></td><td>One sign that needs several English words</td></tr>
<tr><td><b>Y-A-M-Y</b></td><td>Fingerspelled</td></tr>
<tr><td><b>IX(a)</b></td><td>Point to the person or thing placed at spot a</td></tr>
<tr><td><b>ME-ASK-YOU</b></td><td>Directional verb moving between locations</td></tr>
<tr><td><b>MY, YOUR</b></td><td>Possessive (flat hand)</td></tr>
<tr><td><span class="tag">[wh]</span></td><td>Wh-question face (brows down, head forward)</td></tr>
<tr><td><span class="tag">[y/n]</span></td><td>Yes/no question face (brows up)</td></tr>
<tr><td><span class="tag">[hs]</span> <span class="tag">[nod]</span></td><td>Headshake (negation) and nod (affirmation)</td></tr>
<tr><td><span class="tag">[top]</span></td><td>Topic: brows up, brief hold before the comment</td></tr>
<tr><td><span class="tag">[rq]</span></td><td>Rhetorical question, answered straight away</td></tr>
<tr><td><span class="tag">[cond]</span></td><td>Condition (brows up, then a pause)</td></tr>
<tr><td><b>CL:…</b></td><td>Depicting sign (classifier)</td></tr>
<tr><td><b>RS(x):</b></td><td>Role shift: signing as person x</td></tr>
<tr><td><b>++</b></td><td>Sign repeated (plural or repeated action)</td></tr>
<tr><td><b>2-WEEKS</b></td><td>Number incorporated into the sign</td></tr>
<tr><td><b>(SASS: …)</b></td><td>Size-and-shape specifier</td></tr>
</table>` },
    { id: "fs", title: "Fingerspelling programme", html: `
<p>BSL fingerspelling is two-handed. The vowels are touches on your non-dominant fingertips: thumb A, index E, middle I, ring O, little U. Use the vowels as anchors when you read a speller.</p>
<ul>
<li><b>Daily:</b> SignBank practice (10 words), reading the shape of the whole word. Then the day's letter-cluster list, 3 times each, at a steady rhythm.</li>
<li><b>Weekly timed test (review days):</b> always the same five words, so the times are comparable: <b>MOHAMMED · YAMMAN · ENGINEER · WAREHOUSE · COMPOSITE</b>. Use the built-in stopwatch.</li>
<li><b>At work:</b> keep spelling the town names on parcels as soon as you read them.</li>
</ul>` },
    { id: "resources", title: "Resources", html: `
<ul class="links">
<li><a href="https://www.signbsl.com" target="_blank" rel="noopener">SignBSL</a>: a large video dictionary with several variants side by side. Try it first.</li>
<li><a href="https://bslsignbank.ucl.ac.uk" target="_blank" rel="noopener">BSL SignBank</a>: the research dictionary, with regional pages and the fingerspelling practice tool.</li>
<li><a href="https://www.bslzone.co.uk" target="_blank" rel="noopener">BSL Zone</a>: programmes made in BSL. Your comprehension and shadowing source.</li>
<li><a href="https://bsl.surrey.ac.uk" target="_blank" rel="noopener">University of Surrey BSL pages</a>: non-manuals, signing space, mouth patterns.</li>
<li><a href="https://bslcorpusproject.org" target="_blank" rel="noopener">BSL Corpus Project</a>: real signers from eight cities, including Manchester (after Week 8).</li>
</ul>` },
    { id: "apps", title: "Loop and Keep", html: `
<ul>
<li><b>Fingerspelling</b> → step 1 · <b>Vocab</b> → steps 2–3 · <b>Selfie retell</b> → step 6 · <b>Gap list</b> → the Gap list page here · <b>Spelling speed</b> → the review-day stopwatch · <b>Shadowing</b> → create it in Week 5.</li>
<li>Add one Loop habit, <b>Workbook day done</b>, and tick it when you mark a day complete here.</li>
<li>Keep no longer needs the phase notes. The gap list lives in the app now.</li>
</ul>` },
    { id: "differences", title: "Phone vs PDF: what's different", html: `
<p>The content, day numbers, signs, sentences, questions, answers and review selections are <b>identical</b> to the PDF. These things work differently on the phone:</p>
<ul>
<li><b>Ticks instead of writing.</b> The PDF has answer lines. Here you reveal the answer and self-mark ✓ or ✗. Translations work the same way: say or sign the gloss, then reveal the model.</li>
<li><b>Flashcards for review.</b> Spaced review, the weekly retest and the checkpoint audits run as cards: meaning on the front, sign on the back. You still sign each one before revealing it. Missed cards can go straight to your gap list.</li>
<li><b>Built-in answers.</b> The PDF's answer key (Appendix A) is inside each question here, behind a tap.</li>
<li><b>Stopwatch.</b> The timed tests use a built-in stopwatch, and the times go into Logs automatically.</li>
<li><b>Logs fill themselves.</b> The Progress dashboard and fingerspelling logs (Appendix D) are built from your ticks and scores. Nothing to copy.</li>
<li><b>Free navigation.</b> You can move forwards and backwards freely. A soft banner tells you when earlier pages aren't marked complete, but nothing is locked.</li>
<li><b>Look-up links.</b> Each sign links to its SignBSL page and a SignBank search. The links go to the dictionary sites, so a few may land on a search page rather than the exact sign.</li>
<li><b>Writing prompts became ticks.</b> Reflection lines and 'evidence' columns in the checkpoints are now confirmations. The only typing is optional: gap-list items and BSL Zone programme names.</li>
<li><b>Not included:</b> the PDF's sign index is here as a searchable list. The regional checklist is a filter in that list. The grammar index, sources and Cycle 2 plan stay in the PDF.</li>
</ul>` },
    { id: "backup", title: "Your data and backups", html: `
<p>Everything you tick is saved <b>only on this phone</b>, in this browser. Nothing is sent anywhere.</p>
<p>Because of that, clearing browser data or switching phones would wipe your progress. Use <b>Backup → Export</b> every week or so and keep the file somewhere safe. <b>Import</b> restores it.</p>` }
  ],

  honesty: "Film the task, then wait at least a day before marking it, with the criteria open. If you're unsure whether something earns a point, it doesn't. These pass bars are deliberately stricter than Signature's, because self-marking is generous.",

  cp: {
    1: {
      title: "Level 1 foundations: a BSL101-style conversation", day: 28,
      intro: "Signature's BSL101 is a conversation of up to 5 minutes, pass mark 85% (15/18). You simulate it: read each prompt, then answer straight to camera as if a Deaf person had asked you. Keep it under 5 minutes.",
      prompts: [
        ["Greet the person, using a time-of-day greeting", "1.1 greet", "1, 27"],
        ["Fingerspell your full name clearly", "1.2 spell names", "2"],
        ["Ask the person's name", "1.4 questions", "2, 3"],
        ["Say where you live, spelling the town", "1.2 / 1.5", "5"],
        ["Say where you're from", "1.5 personal info", "5"],
        ["Pretend you missed something: ask them to repeat and to slow down", "1.3 clarification", "4"],
        ["Ask them to fingerspell a word", "1.3 clarification", "4"],
        ["Introduce your family with a list buoy", "1.5 personal info", "6"],
        ["Give your age and a family member's age", "2.1 numbers: people", "8, 9"],
        ["Say what time you start and finish work", "2.1 numbers: time", "12"],
        ["Say the price of something you bought this week", "2.1 numbers: money", "10"],
        ["Give your birthday as a date", "2.1 numbers: dates", "13"],
        ["Describe today's weather, with intensity", "3.1 weather", "15"],
        ["Ask about tomorrow's weather", "3.2 weather", "16"],
        ["Say how you travel to work and how long it takes", "4.1 travel", "17, 18"],
        ["Give directions from home to a nearby shop, using space", "5.1 directions", "19"],
        ["Ask where the toilet or lift is in a building", "5.2 directions", "20"],
        ["Close the conversation politely", "1.1 take leave", "1, 27"]
      ],
      pointRule: "A prompt earns its point only if the signs are recognisable, the order is BSL rather than English, and question prompts have the right face.",
      bar: 16, auditBar: 34,
      outcome: "Both bars met: start Week 5. Missed the conversation bar: spend 3 days re-doing the 'Re-do days' lessons for each prompt you missed, then refilm only those prompts. Missed the audit bar: re-drill every missed sign daily for 3 days."
    },
    2: {
      title: "Level 1 mock: BSL102 and BSL103-style title conversations", day: 56,
      intro: "Signature assesses BSL102 and BSL103 as title conversations of 4–5 minutes that must include numbers. Under 4 minutes is a fail, and speech or SSE earns nothing. Each is marked /40, and Signature's pass mark is 50%. You film two 4–5 minute monologues, one per unit.",
      titlesA: ["Describe someone you know", "Talk about your pet or an animal", "Something you enjoy doing", "Food and drink you like or dislike"],
      titlesB: ["Something you do in your daily life", "Something you do regularly", "How you travel", "Your experience of the weather"],
      prep: ["Prepared 10 min per title with keyword boxes (no English sentences)", "Included at least 5 numbers in each recording", "Filmed Recording A (4–5 min)", "Filmed Recording B (4–5 min)", "Waited a day before marking"],
      crit: [
        ["Pace and flow", "Steady, no long freezes, natural rhythm", 4],
        ["Signing space", "Natural space, used rather than cramped", 4],
        ["Placement", "Placed and referred back to consistently", 4],
        ["Facial expression and NMF", "Question faces, headshake and nod, intensity, mouthing", 4, "e"],
        ["BSL structure and order", "Topic-comment, time first, wh-sign at the end, rhetorical questions", 4, "e"],
        ["Vocabulary for the title", "Range and accuracy from Weeks 1–8", 4],
        ["Handshape, location, orientation", "Signs formed correctly", 4],
        ["Fingerspelling", "Clear, natural pace, used appropriately", 4],
        ["Numbers", "At least 5 included and correct", 4],
        ["Clarity and self-repair", "Fixes mistakes smoothly; meaning always recoverable", 4]
      ],
      scale: "Score each 0–4: 0 absent, 1 rarely right, 2 right sometimes, 3 mostly right, 4 consistently right.",
      bar: 28, essentialMin: 3, auditBar: 51, sbBar: 15,
      outcome: "All bars met: you're working at Signature Level 1 standard, so start Week 9. Missed a recording: re-film it after 3 days focused on its two lowest criteria. Missed the audit: re-drill your misses for 3 days."
    },
    3: {
      title: "Theme 1: BSL201-style receptive test and BSL202-style presentation", day: 84,
      intro: "BSL201 is a signed story in 4 sections with 3 questions each (12). It can't be paused, and the pass mark is 75% (9/12). BSL202 is a 3–5 minute presentation after 30 minutes' preparation, marked /30, and it fails if under 3 minutes, off-theme or in SSE.",
      receptive: ["Chose an unseen BSL Zone drama or story (10–15 min)", "Split it into 4 sections", "Watched each section once, subtitles off, no pausing", "After each section, answered: who is involved, where and when, what happened and why", "Rewatched with subtitles and marked the answers"],
      topics: ["A person who has influenced you", "Your daily routine, and how it has changed in 5 years", "A memorable event", "Your health and wellbeing habits", "Your work: past, present and future"],
      prep: ["Prepared 30 min with keyword boxes only", "Opened by fingerspelling your full name and signing the topic", "Filmed 3–5 min", "Waited a day before marking"],
      crit: [
        ["Clear meaning and context", "The viewer always knows what you're talking about", 2],
        ["Pace and flow", "Natural pace, no long freezes", 2],
        ["Signing space", "Used well and consistently", 2],
        ["Placements and referents", "Placed once and pointed back to", 4],
        ["Role shift", "At least one clear shift in and back", 2],
        ["Vocabulary", "Range and accuracy from Weeks 1–12", 4],
        ["Handshape and movement", "Accurate, with aspect where natural", 4],
        ["Fingerspelling", "Clear, natural speed", 2],
        ["BSL sign order (essential)", "BSL order throughout", 4, "e"],
        ["Non-manual features (essential)", "Question faces, negation, intensity, mouth patterns", 4, "e"]
      ],
      recBar: 9, bar: 20, essentialMin: 3, auditBar: 51,
      outcome: "All bars met: start Week 13. Receptive below 9/12: add 10 minutes of subtitle-off BSL Zone every day in Weeks 13–14. Presentation below the bar: re-film it after 3 days focused on the two lowest criteria."
    },
    4: {
      title: "Final: presentation, conversation simulation and full audit", day: 112,
      intro: "A BSL202-style presentation on one optional theme, a BSL203-style conversation simulation on a different theme, a whole-book vocabulary audit, and your fingerspelling compared with Day 0.",
      themes: ["Eating & Drinking", "Spending & Shopping", "Travel & Holidays"],
      convIntro: "Use a different theme from your presentation. Read each question, answer it in BSL straight away for 15–30 seconds, then sign one follow-up question back (WHY, HOW or WHEN). Include at least two clarification moves (AGAIN PLEASE, MEAN WHAT, a confirmation check). Keep filming without stopping until you reach 6–7 minutes.",
      everyday: ["What do you do for work at the moment?", "How did you get here today?", "Tell me about your family.", "What did you do last weekend?", "What are your plans for next year?"],
      themeQs: {
        "Eating & Drinking": ["What did you eat yesterday?", "What's your favourite meal, and how do you make it?", "Tell me about a meal out that went well or badly.", "Compare food in Nigeria and the UK.", "Do you think people eat too much fast food?", "Who does the cooking at home?", "Do you prefer cooking or eating out, and why?", "How do you pay when you eat out? Do you tip?"],
        "Spending & Shopping": ["Where do you usually do your food shopping?", "Tell me about something you returned.", "Do you prefer shopping online or in shops?", "How do you budget each month?", "Tell me about a bargain or a rip-off.", "Compare two phones (or other things) you might buy.", "What services do you pay for each month?", "How does a parcel get from a warehouse to the customer?"],
        "Travel & Holidays": ["Where did you go on your last holiday?", "Tell me about a journey that went wrong.", "Hotel, B&B or camping: which do you prefer?", "Compare two trips you've taken.", "Where would you like to go next, and why?", "How do you usually travel long distances?", "Tell me about the best view you've seen.", "What's the weather like where your family lives?"]
      },
      convCrit: [
        ["Fluency of conversation", "Keeps going, recovers, natural rhythm", 4],
        ["Turn-taking", "Clear end-of-turn signals, smooth transitions", 4],
        ["Answers relevant", "Each answer addresses the question", 2],
        ["Answers complete", "Detail: reason, example, time", 2],
        ["Fingerspelling, receptive", "SignBank 20: 18+ = 2, 14–17 = 1", 2],
        ["Vocabulary", "Range and accuracy, including theme vocabulary", 4],
        ["Questions asked", "A follow-up after every answer", 2],
        ["Fingerspelling, productive", "Clear and natural", 2],
        ["BSL sign order (essential)", "BSL order throughout", 4, "e"],
        ["Non-manual features (essential)", "Question faces, negation and affirmation, intensity", 4, "e"]
      ],
      presBar: 21, convBar: 21, essentialMin: 3, auditBar: 106,
      outcome: "If you meet the bars for the presentation, conversation and audit, you've covered Level 1 to standard and all of Level 2's content once, at foundation level. Level 2 takes about 150 hours of study in total, so a second, deeper pass (Cycle 2, in the PDF's Appendix H) is what turns this into Level 2 fluency."
    }
  }
};
