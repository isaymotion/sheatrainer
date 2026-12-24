/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Never press an answer or a card rating in a step: those are recorded in Progress. Do not open a single interview either: it replaces the one in progress. */
window.HOWTO = {
  prefix: 'sheatrainer:v1:',
  restore: ['recentPages'],
  quick: ['around', 'respond', 'interview', 'chapters', 'cards', 'display', 'backup'],
  topics: [
    {
      id: 'respond', title: 'Practice what to say', summary: 'Pick a reply and see how it lands',
      body: [
        { steps: ['Tap **Practice** to open **Response practice**.', 'Read what the patient says and does.', 'Tap what you would say. All three replies are then explained, including why one works better.'] },
        'Use the chapter buttons at the top to stay with one chapter.',
        '**Sagot sa Tagalog** shows the patient’s line and the replies in Tagalog, with English underneath. Only some chapters have it so far.'
      ],
      tour: [
        { quick: true, home: true, target: 'main .hub[href="#/practice/all"]', title: 'Practice what to say', text: 'Short patient moments. You choose a reply, then see why it helps or backfires.' },
        { quick: true, at: '#/practice/all', target: 'main .options', title: 'Pick your reply', text: 'Choose what you would really say. Every reply is explained after you choose.' },
        { at: '#/practice/all', target: 'main .filter[href="#/practice/ch1"]', title: 'Stay with one chapter', text: 'These buttons show only the moments from the chapter you are studying.' }
      ]
    },
    {
      id: 'interview', title: 'Try a simulated interview', summary: 'Cases that change with what you say',
      body: [
        'Open **Simulated interviews** from Home or the menu and choose a case.',
        'At each step, choose what to say or do. The patient’s answer depends on your choice, and you get coaching after each one.',
        { list: ['**Blending** (the sunflower) shows how engaged the patient is.', '**Database** shows how much useful information you have gathered.'] },
        'A good interview grows both. At the end, tap **Try a different path** to see what else could happen.',
        'Cases marked **Sa Tagalog** can be switched to Tagalog.',
        { note: 'The cases are made up for teaching and simplified. With real patients, follow your supervisor, the hospital and the law.' }
      ],
      tour: [
        { quick: true, home: true, target: 'main .hub[href="#/simulate"]', title: 'Run a whole interview', text: 'The patient reacts to what you say, and you get coaching after each choice.' },
        { at: '#/simulate', target: 'main .sim-card', title: 'Choose a case', text: 'Each card tells you the setting and your goal. Tap one to begin.' }
      ]
    },
    {
      id: 'chapters', title: 'Study a chapter', summary: 'Study guide, quick review and quiz',
      body: [
        'Tap **Chapters** and pick one of the 18.',
        { list: ['**Study guide**: the chapter explained, starting with the high-yield points.', '**Quick review**: key ideas, a pocket card and vocabulary.'] },
        'In the study guide, **Jump to a section** takes you to one part, dotted words show their definition when you tap them, and the ribbon beside a section title bookmarks it.',
        'When you are ready, take the quiz under **Chapter quizzes** in the menu. Your best score is saved.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="learn"]', { sel: ['#sidenav a[href="#/learn"]'], title: 'Read the chapters', text: 'All 18 chapters are here and listed below this link.' }], title: 'Read the chapters', text: 'A study guide and a quick review for each of the 18 chapters.' },
        { at: '#/learn/ch1/review', target: 'main .seg--links', title: 'Two ways to read', text: 'Study guide is the whole chapter. Quick review has the key ideas, a pocket card and vocabulary.' },
        { at: '#/learn/ch1', target: ['.jump summary', '.jump', '.toc'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' }
      ]
    },
    {
      id: 'listen', title: 'Listen to a chapter', summary: 'Hear the study guides read aloud',
      body: [
        'Tap **Listen** at the top of any study guide. A small player opens at the bottom, and keeps going while you look at other pages. The small speaker beside a section title starts from that section.',
        'In the player you can pause, go back a little, or skip to the next section. Tap the section name to choose another section. Tables are not read out; the voice tells you to look at the screen.',
        'To change the voice or speed, tap **Voice** in the player, or open the menu and tap **Read-aloud voice**. **Device voice** works offline. **Isabella** sounds more natural but needs internet, about 1 MB for each section.',
        { note: 'If a section is not recorded, or was updated after it was recorded, the device voice reads it.' }
      ],
      tour: [
        { optional: true, at: '#/learn/ch1', target: '.listen-btn', title: 'Listen to the chapter', text: 'Reads this study guide aloud, section by section.' },
        { optional: true, at: '#/learn/ch1', target: '.g-listen', title: 'Start from one section', text: 'The small speaker beside a title starts reading from there.' }
      ]
    },
    {
      id: 'cards', title: 'Learn the terms', summary: 'Flashcards and technique drills',
      body: [
        '**Flashcards** cover Shea’s vocabulary. Tap a card to see the definition, then rate yourself: **Again**, **Good** or **Easy**. Cards you know well come back less often.',
        '**Technique drills** show you a line from an interview, and you name the technique. Some drills are in Tagalog.'
      ],
      tour: [
        { quick: true, at: '#/cards/all', target: ['main .flash:not(.flipped)', { sel: 'main .flash', look: true, text: 'Say what the term means, then tap the card to check. This one is already turned over.' }, { sel: 'main .card', look: true, title: 'You are up to date', text: 'No cards are due right now. When they are, they show up here.' }], title: 'Learn the terms', text: 'Say what the term means before you check.', act: 'Tap the card to flip it.', try: true },
        { quick: true, at: '#/cards/all', target: ['#srs-answers', 'main .flash', 'main .card'], title: 'Rate how well you knew it', text: 'Again shows the card later in this session. Good and Easy bring it back after some days.' },
        { at: '#/drills', target: 'main .sim-card', title: 'Name the technique', text: 'Each drill gives you lines from interviews. You say which technique is being used.' }
      ]
    },
    {
      id: 'tagalog', title: 'Practice in Tagalog', summary: 'Every Tagalog interview and drill in one place',
      body: [
        'Tap **Sa Tagalog** on Home or in the menu. It lists the interviews written in Tagalog, the ones you can switch to Tagalog, and the Tagalog drills.',
        { note: 'The Tagalog wording is a draft and still being reviewed. Explanations stay in English.' }
      ],
      tour: [{ at: '#/tagalog', target: 'main .sim-card', title: 'Interviews in Tagalog', text: 'This page gathers all the Tagalog interviews and drills.' }]
    },
    {
      id: 'progress', title: 'See your progress', summary: 'Practice, quizzes and cards by chapter',
      body: ['Tap **Progress** to see what you have done in each chapter and how many flashcards are due. Sections you marked with the ribbon are under **Bookmarks** in the menu.'],
      tour: [{ at: '#/progress', target: 'main h1', title: 'Your progress', text: 'Practice, quizzes, interviews, drills and flashcards, chapter by chapter.' }]
    }
  ]
};
