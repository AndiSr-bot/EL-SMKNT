/* =====================================================================
   INTERFACE TEXT (English)
   ---------------------------------------------------------------------
   Every button, menu, hint, and message lives here.
   Use {name} placeholders for values that are filled in by the app.
   Learning content (texts, questions, vocabulary) lives in data.js.
   ===================================================================== */

window.UI_TEXT = {
  /* header & footer */
  'app.subject': 'English • Grade XI SMK',
  'app.footer': 'Descriptive Text Explorer • English learning media for Grade XI SMK • Progress is saved automatically on this device',
  'header.xp': 'Experience points (XP)',
  'header.sound': 'Sound on/off',
  'header.report': 'My report',
  'student': 'Student',
  'sound.on': 'Sound on',
  'sound.off': 'Sound off',

  /* navigation */
  'nav.home': 'Home', 'nav.lesson': 'Lesson', 'nav.games': 'Games', 'nav.practice': 'Practice', 'nav.report': 'Report',
  'back.home': 'Home', 'back.games': 'All Games', 'back.practice': 'All Practice',

  /* modules */
  'mod.materi.title': 'Lesson & Examples', 'mod.materi.desc': 'Definition, structure, language features, and an interactive text breakdown.',
  'mod.detektif.title': 'Description Detective', 'mod.detektif.desc': 'Look closely at the picture and choose the sentence that describes it correctly.',
  'mod.kata.title': 'Word Match', 'mod.kata.desc': 'Pair English words with their meanings, then check all your answers at the end.',
  'mod.susun.title': 'Sentence Order', 'mod.susun.desc': 'Drag the jumbled sentences into a well-ordered descriptive paragraph.',
  'mod.tulis.title': "Let's Create Your Own Descriptive Text!", 'mod.tulis.desc': 'Choose a picture of a place at school and write your own descriptive text about it.',
  'mod.tp.title': 'TP 1–5 Practice', 'mod.tp.desc': 'Reading practice with descriptive texts and an explanation after every question.',
  'mod.tka.title': 'TKA Simulation', 'mod.tka.desc': 'Feel the real TKA exam: a timer, question numbers, and a "not sure" flag.',
  'mod.kuis.title': 'Final Quiz', 'mod.kuis.desc': 'Test your understanding of everything about Descriptive Text.',

  /* module cards & status */
  'card.done': 'Done', 'card.replay': 'Replay', 'card.continue': 'Continue', 'card.start': 'Start',
  'status.materiDone': 'Understanding check: {n}', 'status.materiRead': '{n}/5 parts read',
  'status.best': 'Best score: {n}', 'status.bestOf': 'Best score: {n}/{t}', 'status.bestPoints': 'Best points: {n}',
  'status.notPlayed': 'Not played yet', 'status.notDone': 'Not done yet',
  'status.written': 'Written: {place} ({n} words)', 'status.draft': 'Draft saved',
  'status.rounds': '{n}/{t} rounds finished', 'status.texts': '{n}/{t} texts ordered',

  /* levels & badges */
  'level.0': 'Beginner', 'level.1': 'Explorer', 'level.2': 'Word Detective', 'level.3': 'Description Expert', 'level.4': 'Descriptive Master',
  'toast.levelUp': 'Level up! You are now a {name} {icon}',
  'toast.newBadge': 'New badge: {name}!',
  'badge.reader.name': 'Keen Reader', 'badge.reader.desc': 'Finish the lesson & understanding check',
  'badge.detective.name': 'Sharp Detective', 'badge.detective.desc': 'Get a perfect score in Detective',
  'badge.dictionary.name': 'Walking Dictionary', 'badge.dictionary.desc': 'Finish every Word Match round',
  'badge.builder.name': 'Master Builder', 'badge.builder.desc': 'Order one paragraph perfectly',
  'badge.tka.name': 'TKA Ready', 'badge.tka.desc': 'Score 80+ in the TKA Simulation',
  'badge.perfect.name': 'Perfect Score', 'badge.perfect.desc': 'Score 100 in any practice',
  'badge.writer.name': 'Young Writer', 'badge.writer.desc': 'Finish your own descriptive text',
  'badge.master.name': 'Descriptive Master', 'badge.master.desc': 'Reach the highest level',

  /* general */
  'tts.unsupported': 'This device does not support text-to-speech yet.',
  'stars.aria': '{n} of {t} stars',
  'listen': '🔊 Listen',
  'tr.see': '🌐 See translation', 'tr.hide': '🙈 Hide translation',
  'correct': 'Correct', 'wrong': 'Wrong',
  'playAgain': '🔄 Play again', 'tryAgain': '🔄 Try again', 'nextGame': 'Next game →', 'seeResult': 'See result 🏁',
  'newRecord': ' — new record! 🎉', 'points': 'points', 'best': 'Best:',

  /* identity */
  'id.title': 'Welcome, SMK Student!',
  'id.sub': 'Please fill in your details first. Your scores and progress will be saved automatically.',
  'id.avatar': 'Choose your avatar', 'id.name': 'Full name', 'id.namePh': 'e.g. Ahmad Rizky Pratama',
  'id.class': 'Class & major', 'id.classPh': 'e.g. XI TKJ 1', 'id.roll': 'Roll no. / NIS', 'id.rollPh': 'e.g. 05',
  'id.start': 'Start Learning 🚀', 'id.cancel': 'Cancel', 'id.welcome': 'Hi, {name}! Enjoy learning 🎉',
  'id.resetConfirm': 'Switch student? All progress and scores on this device will be deleted. Make sure the scores have been sent or downloaded first.',

  /* report */
  'rep.time': 'Time', 'rep.name': 'Student Name', 'rep.class': 'Class', 'rep.roll': 'Roll No. / NIS', 'rep.xp': 'Total XP',
  'rep.level': 'Level', 'rep.progress': 'Learning Progress', 'rep.badges': 'Badges', 'rep.item': 'Item', 'rep.value': 'Value',
  'rep.file': 'Report_DescriptiveText',
  'rep.downloaded': 'Report downloaded!',
  'rep.notSetup': 'Automatic sending is not set up yet. The report was downloaded as a file instead.',
  'rep.sending': 'Sending...', 'rep.sent': 'Scores sent to your teacher!', 'rep.failed': 'Sending failed. The report was downloaded as a backup.',
  'rep.title': 'Report Card', 'rep.sub': 'A summary of your scores, XP, and badges.', 'rep.rollShort': 'Roll no.',
  'rep.progressLbl': 'Learning progress', 'rep.send': '📤 Send Scores to Teacher', 'rep.download': '📥 Download', 'rep.print': '🖨️ Print',
  'rep.edit': '✏️ Edit details', 'rep.switch': '🔄 Switch student', 'rep.byActivity': 'Scores by activity',
  'rep.activity': 'Activity', 'rep.result': 'Result', 'rep.badgesHead': 'Badges ({n}/{t})',
  'rep.writing': 'My Descriptive Text',

  /* home */
  'home.hi': 'Hi, {name}!',
  'home.intro': "Let's learn <b>Descriptive Text</b> while playing. Collect XP, unlock badges, and get ready for the TKA!",
  'home.maxLevel': 'Max level!', 'home.mobileProgress': '📈 Progress: {p}% • 🏅 {n}/{t} badges',
  'home.continue': 'Continue', 'home.start': 'Start', 'home.seeReport': 'See Report 🏅', 'home.progress': 'Progress',
  'home.step': 'Step {n}', 'home.learn': '📖 Learn the Lesson', 'home.play': '🎮 Play the Games', 'home.practice': '📝 Practice & TKA',
  'home.tipTitle': 'Study tip',
  'home.tip': 'Read the lesson first, then play the games to build your vocabulary. Finally, try the practice questions and the TKA simulation.',
  'home.seeAll': 'See all', 'home.collection': 'Collection', 'home.badges': '🏅 Your Badges ({n}/{t})', 'home.myReport': 'My report',
  'hub.games': 'Fun Games', 'hub.gamesDesc': 'Learn vocabulary and text structure while playing.',
  'hub.practice': 'Practice', 'hub.practiceDesc': 'Sharpen your reading skills with descriptive texts and get ready for the TKA.',

  /* lesson */
  'les.sub': 'Learn the Lesson!',
  'les.step.def': 'Definition', 'les.step.fungsi': 'Purpose', 'les.step.struktur': 'Structure',
  'les.step.kaidah': 'Language Features', 'les.step.bedah': 'Text Breakdown', 'les.step.cek': 'Check Yourself',
  'les.prev': '← Previous', 'les.next': 'Next →', 'les.toCheck': 'Check Yourself →',
  'les.eyebrow': 'Step {n} • {name}',
  'les.defTitle': 'What is Descriptive Text?',
  'les.eg': 'e.g.',
  'les.focus': '💡 In this module we focus on describing <b>places at school</b>: the computer lab, cooperative, photo studio, classroom, and office.',
  'les.whyTitle': 'Why do we write this text?',
  'les.rememberTitle': '🎯 An easy way to remember',
  'les.remember': 'Imagine you are a "camera" made of words. Your job is to help the reader <b>picture</b> the place without seeing it.',
  'les.structTitle': 'A descriptive text has 2 parts',
  'les.structSub': 'Remember the order: <b>introduce it first</b>, then <b>give the details</b>.',
  'les.part': 'Part {n}',
  'les.featTitle': '4 language features of descriptive text', 'les.featSub': '👆 Tap each card to flip it and see examples.',
  'les.tapFlip': 'Tap to see examples ↻', 'les.examples': 'Examples:',
  'les.breakTitle': "Let's break down the text! 🔬",
  'les.breakSub': 'Choose a place, then switch on the highlighters to see the structure and language features.',
  'les.tStruct': 'Structure', 'les.tAdj': 'Adjectives', 'les.tVerb': 'Simple Present',
  'les.lAdj': 'Adjective', 'les.lVerb': 'Simple Present verb',
  'les.checkTitle': "Let's check what you learned! ✅",
  'les.checkSub': '📝 Answer {t} short questions. Tap the answer you think is correct (A, B, C, or D), then read the explanation.',
  'les.ok': '🎉 Correct!', 'les.no': '😅 Not quite', 'les.nextQ': 'Next question →', 'les.seeRes': 'See result →',
  'les.score': 'Score',
  'les.r100': 'Perfect! You are ready to move on 🚀', 'les.r66': 'Well done! You understand the lesson 👍', 'les.rLow': "That's okay, read it once more 💪",
  'les.correctOf': '{n} of {t} correct.', 'les.marked': ' Lesson marked as done!',
  'les.again': 'Try again', 'les.toGames': 'Go to Games 🎮',

  /* detective */
  'det.sub': 'Pay attention to colors, numbers, and positions. Which sentence is the most ACCURATE?',
  'det.case': 'Case', 'det.look': '🔍 Look closely', 'det.q': 'Which sentence is TRUE?', 'det.qSub': 'Choose the sentence that matches the picture.',
  'det.ok': '🎉 Spot on! +10', 'det.no': '🔎 Look more carefully...', 'det.next': 'Next case →',
  'det.r3': 'The sharpest detective!', 'det.r2': 'Great observation!', 'det.r1': "Let's look more carefully next time!",
  'det.score': 'Your score: <b>{n}/{t}</b>',

  /* word match */
  'kata.sub': 'Pair every English word with its meaning. Your answers are checked at the end!',
  'kata.sec': 'sec', 'kata.paired': 'paired', 'kata.words': '🇬🇧 English', 'kata.meaning': '💬 Meaning',
  'kata.hintTitle': '💡 How to play',
  'kata.hint': 'Tap a word, then tap its meaning to pair them. Changed your mind? Tap a paired card to undo it. When every word is paired, press <b>Check answers</b>.',
  'kata.clear': '↺ Clear all', 'kata.check': '✔️ Check answers',
  'kata.r3': 'Perfect! Every pair is correct!', 'kata.r2': 'Great job, almost all correct!', 'kata.r1': 'Good try! Check the answers below and play again.',
  'kata.stats': 'Correct: <b>{c}/{t}</b> • Time: <b>{s} seconds</b>', 'kata.bestTime': ' • Best time! ⚡', 'kata.nextRound': 'Next round →',
  'kata.review': '📋 Your answers', 'kata.yours': 'Your answer:', 'kata.right': 'Correct answer:',

  /* sentence order */
  'sus.sub': 'Drag the sentences (or use the arrow buttons) until they form a well-ordered paragraph.',
  'sus.hintTitle': '💡 Hint',
  'sus.hint': 'The first sentence is usually the <b>Identification</b> (it introduces the place). The next sentences are the <b>Description</b> (details about objects, colors, and positions).',
  'sus.shuffle': '🔀 Shuffle', 'sus.check': '✔️ Check answer', 'sus.drag': 'Drag', 'sus.up': 'Move up', 'sus.down': 'Move down',
  'sus.perfect': '🎉 Perfect! Score {s}/100', 'sus.perfectSub': 'Your paragraph flows nicely from Identification to Description.',
  'sus.partial': 'Score {s}/100 — {n}/{t} sentences in the right place',
  'sus.partialSub': 'Sentences in red are still in the wrong place. Move them again, then check once more!',
  'sus.showOrder': 'Show the correct order',

  /* writing practice */
  'tulis.sub': 'Look at a picture of a place at school and write your own descriptive text about it.',
  'tulis.choose': 'Choose the place!',
  'tulis.chooseSub': 'Tap one of the pictures below to start writing.',
  'tulis.change': '← Choose another place',
  'tulis.look': '🔍 Look closely at the picture, then describe what you see.',
  'tulis.tipTitle': '✍️ Writing tips',
  'tulis.tip': 'Start with the <b>Identification</b>: introduce the place, for example "{starter}". Then write the <b>Description</b>: describe the objects, colors, sizes, and positions you see in the picture.',
  'tulis.bank': '💡 Word bank', 'tulis.bankSub': 'Tap a word to add it to your text.',
  'tulis.writeTitle': '📝 Your descriptive text',
  'tulis.placeholder': 'Write your text here...',
  'tulis.words': '{n} words', 'tulis.saved': '💾 Saved automatically',
  'tulis.checkTitle': '✅ Checklist',
  'tulis.c1': 'Introduce the place (Identification)',
  'tulis.c2': 'Use at least 3 adjectives ({n} found)',
  'tulis.c3': 'Use Simple Present (is, are, has, have ...)',
  'tulis.c4': 'Write at least {min} words ({n}/{min})',
  'tulis.finish': '✅ Finish', 'tulis.needWords': 'Write at least {min} words to finish',
  'tulis.doneTitle': 'Awesome, writer! 🎉',
  'tulis.doneSub': 'You wrote {n} words about the {place}.',
  'tulis.doneNote': 'Your text is saved in your Report and will be sent to your teacher together with your scores.',
  'tulis.edit': '✏️ Edit my text', 'tulis.another': '🔄 Choose another place',

  /* practice */
  'q.msg100': 'Perfect! 🏆', 'q.sub100': 'You answered every question correctly. Outstanding!',
  'q.msg80': 'Excellent! 🌟', 'q.sub80': 'Your understanding is very good. Keep it up!',
  'q.msg60': 'Good job! 👍', 'q.sub60': 'Almost perfect. Read the explanations for the questions you missed.',
  'q.msgLow': 'Keep going! 💪', 'q.subLow': 'Read the explanations below, then try again. You can do it!',
  'q.question': 'Question', 'q.text': 'Text:', 'q.yours': 'Your answer:', 'q.none': '— (not answered)', 'q.right': 'Correct answer:',
  'q.expl': 'Explanation:', 'q.count': '📝 {n} questions', 'q.best': '🏅 Best: {n}', 'q.taken': 'Taken {n}×', 'q.notTaken': 'Not taken yet',
  'q.retry': 'Try again 🔄', 'q.start': 'Start now 🚀', 'q.streak': '🔥 {n} in a row', 'q.read': 'Read the text',
  'q.cheers': 'Correct! 🎉|Spot on! ✨|Brilliant! 🔥|Awesome! 🌟', 'q.notQuite': 'Not quite 😅',
  'q.next': 'Next question →', 'q.seeScore': 'See score 🏁', 'q.score': 'Score',
  'q.correctN': '✓ {n} correct', 'q.wrongN': '✗ {n} wrong', 'q.record': '🏅 New record!', 'q.more': 'More practice →', 'q.explanations': '📋 Explanations',
  'q.rule1': 'Questions appear <b>one at a time</b>.',
  'q.rule2': 'After answering, you immediately see whether you are <b>right or wrong</b>, with an <b>explanation</b>.',
  'q.rule3': 'Answer correctly in a row to build a 🔥 <b>streak</b>!',
  'q.rule4': 'Your best score is saved in your Report.',

  /* TKA */
  'tka.leave': 'The TKA simulation is in progress. If you leave now, your answers will be lost. Are you sure you want to leave?',
  'tka.bar': 'English', 'tka.qOf': 'Question {n}/{t}', 'tka.qOfLong': 'Question {n} of {t}',
  'tka.grid': 'Questions', 'tka.answered': 'Answered', 'tka.unsure': 'Not sure', 'tka.empty': 'Not answered',
  'tka.submit': 'Finish & Submit', 'tka.timeUp': "Time's up! Your answers were submitted automatically.",
  'tka.prev': '← Previous', 'tka.next': 'Next →', 'tka.finish': 'Finish ✓',
  'tka.confirmTitle': 'Submit your answers?', 'tka.confirmSub': 'Double-check before you submit.',
  'tka.cAnswered': 'Answered', 'tka.cEmpty': 'Empty', 'tka.cUnsure': 'Not sure',
  'tka.emptyWarn': '{n} question(s) still empty', 'tka.emptyWarnSub': 'Empty answers count as wrong. Are you sure you want to submit?',
  'tka.checkAgain': 'Check again', 'tka.yes': 'Yes, submit',
  'tka.score': 'TKA Score', 'tka.time': '⏱️ {m} min {s} sec', 'tka.retake': '🔄 Retake simulation', 'tka.seeReport': 'See report 🏅',
  'tka.skills': '📊 Skills by question type', 'tka.skillsSub': 'See which skills still need practice.',
  'tka.rule1': 'You have <b>{m} minutes</b>. Your answers are submitted automatically when time runs out.',
  'tka.rule2': 'Read each <b>text</b> carefully before answering.',
  'tka.rule3': 'Move between questions with the buttons or the <b>question grid</b>.',
  'tka.rule4': 'Tick <b>Not sure</b> if you are unsure, then check those questions again at the end.',
  'tka.rule5': 'Your score and explanations appear <b>after you submit</b>, just like a real exam.'
};
