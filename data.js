/* =====================================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Everything visible on the page comes from here. No design changes needed.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- Site settings ---------- */
  settings: {
    // While true, empty video slots and missing case-study fields show a
    // dashed "to add" label so you can see what still needs content.
    // Set to false before you share the site publicly.
    draftMode: false,
    // Show your WhatsApp / Telegram number in the contact section?
    showPhone: true
  },

  /* ---------- Identity (from resume) ---------- */
  person: {
    name: "Angelyn Serpa Juan",
    shortName: "Angelyn",
    title: "AI Video Creator & Graphic Designer",
    location: "Nueva Ecija, Philippines",
    availability: "Part-time · Flexible across EST/PST, GMT and AEST",
    headline: ["AI-Powered Visuals.", "Built to Make Brands Stand Out."],
    intro: "I create cinematic AI videos, product commercials, and scroll-stopping ad creatives using AI-powered production workflows."
  },

  /* ---------- New site copy: written to a client, as one story ----------
     Every line is about what the client gets. Edit freely. */
  hero: {
    kicker: "AI video ads for brands that need attention",
    // big headline: lead line, then "I make the one they ___" with the last words rolling
    lead: "Your customers scroll past ads all day.",
    rollLead: "I make the one they",
    words: ["stop for.", "remember.", "click.", "buy from."],
    intro: "I'm Angelyn. I make short-form ads that stop your customer in the first 3 seconds and carry them all the way to your product.",
    proof: [{ b: "10.97×", t: "ROAS on a Black Friday ad" }, "Ads for an 8-figure e-commerce brand", "English · Danish · Taglish"]
  },

  /* Results panel: real Meta Ads numbers. Each stat links to the ad that earned it.
     Keep every figure exactly as it appears in the ads dashboard. */
  results: {
    lead: "An 8-figure e-commerce brand ran my AI video ads in its Black Friday / Cyber Monday testing campaign on Meta. These are the top numbers from that test.",
    window: "BFCM 2026 · Meta Ads · Creative test",
    kpis: [
      { value: 10.97, decimals: 2, unit: "×", label: "Best ROAS", note: "$1 in ad spend brought back $10.97", big: true,
        spark: [0, 0, 0.43, 10.97], sparkNote: "4 hooks tested, 1 clear winner", ad: "Black Friday urgency ad · hook 4" },
      { value: 6.67, decimals: 2, unit: "%", label: "Best click-through rate", viz: "dots", note: "≈ 1 in 15 viewers clicked", ad: "Holiday gift-list UGC · hook 1" },
      { value: 52.1, decimals: 1, unit: "%", label: "Best hook rate", viz: "meter", note: "Over half kept watching past 3 sec", ad: "Holiday gift-list UGC · hook 3" },
      { value: 3.11, decimals: 2, unit: "×", label: "2nd-best ROAS", viz: "pair", note: "An 86-second story that paid back 3×", ad: "Holiday gift-list UGC · hook 1" }
    ],
    /* Leaderboard tabs: top hooks per metric, real figures only */
    boards: [
      { name: "Hook rate", unit: "%", decimals: 1, max: 60, rows: [
        { ad: "Holiday gift-list UGC", hook: "Hook 3", v: 52.1 },
        { ad: "Holiday gift-list UGC", hook: "Hook 1", v: 48.1 },
        { ad: "Holiday gift-list UGC", hook: "Hook 4", v: 36.0 },
        { ad: "Black Friday urgency", hook: "Hook 1", v: 35.5 } ] },
      { name: "Click-through", unit: "%", decimals: 2, max: 7.5, rows: [
        { ad: "Holiday gift-list UGC", hook: "Hook 1", v: 6.67 },
        { ad: "Holiday gift-list UGC", hook: "Hook 3", v: 5.49 },
        { ad: "Holiday gift-list UGC", hook: "Hook 4", v: 3.39 },
        { ad: "Black Friday urgency", hook: "Hook 4", v: 2.78 } ] },
      { name: "ROAS", unit: "×", decimals: 2, max: 12, rows: [
        { ad: "Black Friday urgency", hook: "Hook 4", v: 10.97 },
        { ad: "Holiday gift-list UGC", hook: "Hook 1", v: 3.11 } ] }
    ],
    ticker: ["10.97× ROAS", "6.67% CTR", "52.1% hook rate", "3.11× ROAS", "8 hooks tested", "2 winning ads"],
    source: "Meta Ads, BFCM testing campaign for an 8-figure e-commerce brand, ads launched 15 and 22 November 2026. Every figure is a real result from one hook variation."
  },

  /* Chapter 3: one real ad broken down beat by beat (frames are fam-beat-01.webp ... fam-beat-08.webp).
     brand / promise fill the intro line under the heading. */
  anatomy: {
    project: "stepprs-xmas-fam",
    brand: "Stepprs",
    promise: "from “insoles? for Christmas?” to a five-pair order",
    beats: [
      { t: "0:00", name: "The hook", img: "fam-beat-01.webp",
        text: "“I know it's not even December yet, but I've already figured out what I'm getting my entire family for Christmas.” Every holiday shopper wants that answer.",
        why: "Open a loop" },
      { t: "0:10", name: "The objection", img: "fam-beat-02.webp",
        text: "The insoles appear, and she says what the viewer is thinking: “Insoles don't sound like the most exciting Christmas present, but hear me out.”",
        why: "Say the doubt out loud" },
      { t: "0:16", name: "Dad", img: "fam-beat-03.webp",
        text: "He's in steel-toe boots all day and comes home complaining about his feet. The first core customer, shown in his warehouse.",
        why: "Customer one: the boot wearer" },
      { t: "0:26", name: "Mum", img: "fam-beat-04.webp",
        text: "A nurse on 12-hour shifts who barely sits down. Arch support and massage-point cushioning land as callouts while she walks the corridor.",
        why: "Customer two: the shift worker" },
      { t: "0:37", name: "Brother", img: "fam-beat-05.webp",
        text: "He's tried so many different shoes for his heel pain. Supportive arches and shock-absorbing cushioning, framed as comfort, never as a cure.",
        why: "Customer three: tried everything" },
      { t: "0:48", name: "Grandma", img: "fam-beat-06.webp",
        text: "Her feet are sore by the end of every day. The checklist ticks off one more name, and every viewer has spotted someone they're buying for.",
        why: "Everyone sees their own family" },
      { t: "1:03", name: "The offer", img: "fam-beat-07.webp",
        text: "Five labelled pairs, one per person. The Black Friday deal: five pairs for less than the price of two.",
        why: "Make the bundle the obvious buy" },
      { t: "1:14", name: "The safety net", img: "fam-beat-08.webp",
        text: "A 90-day money-back guarantee, then the close: “If you're stuck on what to get your family this Christmas, this is one Black Friday deal worth grabbing.”",
        why: "Remove the last risk" }
    ]
  },

  /* Chapter 2: hook testing. Each set plays the first 6 s of its 4 variations (files named <variant>-hook.mp4). */
  hookLab: [
    { name: "BFCM Gift for Him", project: "stepprs-solebrace", note: "Same kitchen, same body, same offer. Only the opening line changes." },
    { name: "3, 2, 1 Reveal", project: "stepprs-321-reveal", note: "Same countdown reveal, four different customers and their pain." },
    { name: "Never Again", project: "stepprs-neveragain", note: "Same structure, four different jobs, four different complaints." }
  ],

  /* Hero reel: the ads that play in the top section, split into three moving columns */
  heroReel: ["stepprs-321-reveal", "facelove-photo-quiz", "klyr-man-interview", "dgraca-brut", "sunster-mascot",
    "swarva-persimmon", "stepprs-doctor-tierlist", "revela-rosacea-elevator", "creatine-explainer", "bag-ugc",
    "stepprs-xmas-fam", "sunster-grey-to-golden", "facelove-everlove-mascara", "clay-cartoon", "nineone-ofw"],

  /* Featured films: shown large, one at a time, right after the hook wall */
  films: [
    { id: "dgraca-brut", why: "Real bottle, foil and label footage cut together with AI scenes into one candlelit world, so the product looks exactly as it does on the shelf." },
    { id: "facelove-photo-quiz", why: "A guessing game in the first second turns viewers into players, and the story of her skin 12 weeks ago keeps them watching to the end." },
    { id: "stepprs-xmas-fam", why: "One Christmas list speaks to three different customers at once, then lands on a five-pair Black Friday bundle." }
  ],

  skills: [
    { name: "AI Video Ads", tag: "Product & DTC",
      text: "A product ad that opens on a hook, shows the problem, reveals your product and ends on a clear call to action.",
      projects: ["dgraca-brut", "bag-ugc", "sunster-grey-to-golden", "dtc-supplement-vsl"] },
    { name: "Claude Video Automation", tag: "Claude Code pipelines",
      text: "I use Claude Code to automate the edit: one script builds all 4 hook variations, checks AI clips frame by frame for glitches and logo errors, adds captions and graphics, and exports platform-ready files. More versions to test, faster.",
      projects: ["stepprs-solebrace", "stepprs-321-reveal", "stepprs-everyx", "stepprs-neveragain"] },
    { name: "AI Avatars & UGC", tag: "Talking heads",
      text: "A realistic presenter who talks to your customer the way a creator would, in English, Danish or Taglish.",
      projects: ["klyr-man-interview", "facelove-photo-quiz", "centrum-advance", "ugc-skincare"] },
    { name: "AI Animation", tag: "Characters",
      text: "A mascot or character people remember, who explains your product, from clay-style to 3D cartoon.",
      projects: ["swarva-persimmon", "sunster-mascot", "creatine-explainer", "cozy-clouds"] },
    { name: "Scripts & Storyboards", tag: "Pre-production",
      text: "Already have a team? I write the hook, the script and a scene-by-scene storyboard, plus AI voiceovers matched to your audience.",
      projects: [], cta: "#storyboard" },
    { name: "Graphic Design", tag: "Brand visuals",
      text: "Posters and social graphics in your brand colors and type, to run next to your video ads.",
      projects: [] }
  ],

  /* Chapter 5: how working together goes, from the client's side */
  clientProcess: [
    { step: "You tell me about the product", text: "Your brand, your customer and your offer. Send your website, references, or just a few lines." },
    { step: "I find the hook", text: "The angle and the first 3 seconds, with hook options for you to choose from." },
    { step: "You approve the storyboard", text: "The script and a scene-by-scene plan, before anything is generated." },
    { step: "I produce the ad", text: "AI scenes with your product and characters kept consistent, plus voiceover, music and captions." },
    { step: "You get the final cut", text: "Vertical video ready for TikTok, Reels, Shorts and Facebook." }
  ],

  aboutStory: [
    "An AI video creator and graphic designer from Nueva Ecija, Philippines. I don't start with a prompt. I start with your customer: what makes them stop, what they doubt, and what makes them buy.",
    "Then I plan every second: the hook, the script, and a storyboard you can approve. I generate the scenes, keep your product and characters consistent from shot to shot, and finish with voiceover, music and captions. Most recently I made paid-social ads for an 8-figure e-commerce brand, with Claude Code automating the build so every brief shipped as 4 hook variations.",
    "Since 2021 I've also built user interfaces for enterprise brands at Accenture and Myridius. That's why the details in my ads hold up: clear hierarchy, consistent branding, and nothing left to chance."
  ],

  /* ---------- Sound (all optional, nothing plays until the visitor presses "Sound on") ----------
     music.src: an MP3 in the site folder, e.g. "soundtrack.mp3" (loops quietly).
     voiceLines: one short MP3 per line, played once when that chapter comes into view.
     Leave a src empty ("") to skip it. */
  music: { src: "soundtrack.mp3", volume: 0.3 },
  sound: {
    label: "Sound on",
    tick: "tick.mp3",
    voiceLines: [
      { at: "#hooks", src: "vo-hooks.mp3", text: "You've got three seconds. Starting… now." },
      { at: "#anatomy", src: "vo-anatomy.mp3", text: "Still scrolling? Good. That's the whole point." },
      { at: "#work", src: "vo-work.mp3", text: "These ads made people stop. Like you just did." },
      { at: "#storyboard", src: "vo-storyboard.mp3", text: "Try me before you hire me. It's free." },
      { at: "#contact", src: "vo-contact.mp3", text: "Okay, you made it to the end. Let's make your ad." }
    ]
  },

  /* ---------- Contact ---------- */
  contact: {
    "email": "serpajuanangelyn@gmail.com",
    "phone": "+63 908 820 0901",
    "messaging": [
      {
        "label": "WhatsApp",
        "url": "https://wa.me/639088200901"
      },
      {
        "label": "Telegram",
        "url": "https://t.me/+639088200901"
      }
    ],
    "links": [
      {
        "label": "All videos (Google Drive)",
        "url": "https://drive.google.com/drive/folders/1ljXCkA34nzPmHHNbV-sjaNnxFktHwgOc?usp=sharing"
      }
    ]
  },

  /* ---------- Showreel (hero) ----------
     A short muted montage that loops in the hero. */
  showreel: {
    src: "showreel.mp4",
    poster: "showreel.webp",
    label: "Showreel 2026"
  },

  /* ---------- Services (scrolling strip under the hero) ---------- */
  services: [
    "AI Video Ads",
    "Product Commercials",
    "UGC-Style Ads",
    "VSL Ads",
    "AI Animation",
    "AI Talking Heads",
    "AI Voiceovers",
    "Scripts & Storyboards",
    "Social Media Reels",
    "Explainer Videos",
    "Brand Graphics & Posters"
  ],

  /* ---------- Hook Wall ----------
     The big sideways-scrolling "You get 3 seconds" section under the hero.
     id = project to open when clicked, hook = the big line, sub = optional translation. */
  hookWall: [
    { id: "facelove-photo-quiz", hook: "One of these photos is me at 40. I'm 60 now." },
    { id: "klyr-man-interview", hook: "Four drinks sent to his table in 30 minutes." },
    { id: "swarva-persimmon", hook: "Why it's harder to stay clean after 60." },
    { id: "dtc-supplement-vsl", hook: "Your brain at 11:47 PM." },
    { id: "stepprs-doctor-tierlist", hook: "A doctor ranks every insole. S tier to D tier." },
    { id: "clay-cartoon", hook: "I thought he was just getting old." },
    { id: "sunster-mascot", hook: "Når selvbruneren gør dig orange", sub: "When the self-tanner turns you orange" },
    { id: "creatine-explainer", hook: "Your muscles have a secret battery." },
    { id: "bag-ugc", hook: "Your outfit isn't the problem." },
    { id: "shiesty-zip-hoodie", hook: "POV: the anti-social hoodie" }
  ],

  /* ---------- Photo ---------- */
  photo: { src: "angelyn.webp", alt: "Portrait of Angelyn Serpa Juan" },

  /* ---------- Video projects ----------
     HOW TO ADD OR CHANGE A VIDEO
     video.type: "drive" (a Google Drive FILE link set to "Anyone with the link"),
                 "file" (an MP4 in /videos), "youtube" or "vimeo".
     thumbnail:  the cover image. Use a still that shows the hook text, saved in
                 /thumbs (e.g. "thumbs/ugc-skincare.jpg"). If left empty, Google
                 Drive's automatic thumbnail is used, which may not be the hook frame.
     aspect:     "9:16", "16:9", "1:1" or "4:5".
     featured:   true = shown in the hero (keep it to 3).
     shortTitle: optional shorter name used on the cover card.
     cardHook:   short hook line shown on the gallery card.
     duration:   video length shown on the card, e.g. "0:30".
     audience / objective were inferred from each file name and format. Correct them
     if they're wrong. Any field left "" is hidden on the site.
  ------------------------------------------------------------------- */
  projects: [
    /* ---- Stepprs: paid-social work for an 8-figure e-commerce brand (Nov 2026) ----
       variants: extra hook versions shown as switchable tabs in the video dialog. */
    {
      "id": "stepprs-321-reveal",
      "brand": "Stepprs",
      "title": "Stepprs: 3, 2, 1 Reveal (4 Hook Variations)",
      "shortTitle": "Stepprs: 3, 2, 1 Reveal",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": true,
      "video": { "type": "file", "src": "stepprs-321-steeltoe.mp4" },
      "thumbnail": "stepprs-321-steeltoe.webp",
      "preview": "stepprs-321-steeltoe-p.mp4",
      "variants": [
        { "label": "Steel toe", "src": "stepprs-321-steeltoe.mp4", "thumbnail": "stepprs-321-steeltoe.webp", "hook": "My feet are killing me after work. Me: 3, 2, 1…" },
        { "label": "Everyday pain", "src": "stepprs-321-girlfriend.mp4", "thumbnail": "stepprs-321-girlfriend.webp", "hook": "My feet hurt every single day. Me: 3, 2, 1…" },
        { "label": "Heel pain", "src": "stepprs-321-heelpain.mp4", "thumbnail": "stepprs-321-heelpain.webp", "hook": "I hate waking up with heel pain. Me: 3, 2, 1…" },
        { "label": "Walker", "src": "stepprs-321-walker.mp4", "thumbnail": "stepprs-321-walker.webp", "hook": "How do you walk 10k steps every day? Me: 3, 2, 1…" }
      ],
      "summary": "Four 11-second shareable reveal ads for Stepprs massage insoles. A towel or hi-vis vest hides the shoes, a voice counts down 3, 2, 1, and the bright orange insoles are pulled out from under it, then pressed and walked on. Each version speaks to a different customer.",
      "audience": "Shift workers in steel-toe boots, people with everyday foot pain, people with morning heel pain, and daily walkers",
      "objective": "Get the ad shared: every version ends on a “send this to…” caption aimed at the viewer's friends or coworkers.",
      "concept": "A dropship-style countdown reveal. The orange glowing through a thin white towel teases the product before the pull.",
      "hook": "One relatable complaint on screen (“My feet are killing me after work”), then “Me:” and a spoken 3, 2, 1 countdown.",
      "production": "AI scenes from approved keyframes in Google Flow, with the real Stepprs heel logo and node layout checked frame by frame and corrected where the AI got it wrong. Orange step-glow rings on the walk-out.",
      "tools": ["Google Flow", "Nano Banana", "Gemini (voice)", "Claude Code", "FFmpeg"],
      "editing": "Cuts timed to the reference's beat, a caption swap from the complaint to the share line, countdown voiceover over the music bed, mixed to -14 LUFS.",
      "deliverables": "4 vertical (9:16) ads, about 11 seconds each, for TikTok, Reels, Meta and Snapchat.",
      "cardHook": "My feet are killing me after work. Me: 3, 2, 1…",
      "duration": "0:11"
    },
    {
      "id": "stepprs-everyx",
      "brand": "Stepprs",
      "title": "Stepprs: Everyone with Plantar Fasciitis Needs This (4 Hook Variations)",
      "shortTitle": "Stepprs: Needs to See This",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-everyx-v1.mp4" },
      "thumbnail": "stepprs-everyx-v1.webp",
      "preview": "stepprs-everyx-v1-p.mp4",
      "variants": [
        { "label": "Needs this", "src": "stepprs-everyx-v1.mp4", "thumbnail": "stepprs-everyx-v1.webp", "hook": "Everyone with PLANTAR FASCIITIS needs this" },
        { "label": "Nobody talks", "src": "stepprs-everyx-v2.mp4", "thumbnail": "stepprs-everyx-v2.webp", "hook": "Nobody talks about THIS part of PLANTAR FASCIITIS" },
        { "label": "Thank me later", "src": "stepprs-everyx-v3.mp4", "thumbnail": "stepprs-everyx-v3.webp", "hook": "PLANTAR FASCIITIS sufferers… THANK ME LATER" },
        { "label": "Every morning", "src": "stepprs-everyx-v4.mp4", "thumbnail": "stepprs-everyx-v4.webp", "hook": "If your heels hurt EVERY morning, watch this" }
      ],
      "summary": "Four 10-second before-and-after ads. A different person in each version sits on the bed gripping a sore heel, the insole slides into their sneaker, and they walk toward the camera smiling.",
      "audience": "Adults 35+ with first-step-in-the-morning heel pain",
      "objective": "Stop people who already know the problem and show relief in under 10 seconds.",
      "concept": "Copy a proven reference ad's format and timing (one before/after cut at 6 seconds) and swap in four different hooks and characters.",
      "hook": "A bold callout caption over the pain moment, e.g. “Everyone with PLANTAR FASCIITIS needs this”.",
      "production": "AI before/after scenes in Google Flow with real brand footage for the insole insert, so the product is always accurate. Characters, props and set checked for continuity across shots.",
      "tools": ["Google Flow", "Nano Banana", "Claude Code", "FFmpeg"],
      "editing": "Hard cut and short dissolves on the music beat, one caption for the whole ad, music only.",
      "deliverables": "4 vertical (9:16) ads, 10 seconds each.",
      "cardHook": "Everyone with PLANTAR FASCIITIS needs this",
      "duration": "0:10"
    },
    {
      "id": "stepprs-neveragain",
      "brand": "Stepprs",
      "title": "Stepprs: I'm NEVER… Again (4 Hook Variations)",
      "shortTitle": "Stepprs: Never Again",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-neveragain-v1.mp4" },
      "thumbnail": "stepprs-neveragain-v1.webp",
      "preview": "stepprs-neveragain-v1-p.mp4",
      "variants": [
        { "label": "Steel-toe boots", "src": "stepprs-neveragain-v1.mp4", "thumbnail": "stepprs-neveragain-v1.webp", "hook": "I'm NEVER wearing steel-toe boots again" },
        { "label": "Mornings", "src": "stepprs-neveragain-v2.mp4", "thumbnail": "stepprs-neveragain-v2.webp", "hook": "I'm NEVER getting out of bed again" },
        { "label": "Concrete floors", "src": "stepprs-neveragain-v3.mp4", "thumbnail": "stepprs-neveragain-v3.webp", "hook": "I'm DONE walking on concrete for 10 hours a day" },
        { "label": "Quit my job", "src": "stepprs-neveragain-v4.mp4", "thumbnail": "stepprs-neveragain-v4.webp", "hook": "My feet are BEGGING me to quit my job" }
      ],
      "summary": "Four 12-second comedy ads. A construction worker, a man getting out of bed, a warehouse worker and a store worker are fed up with their feet, then the insoles arrive and each one ends jumping for joy.",
      "audience": "Steel-toe boot wearers, 12-hour shift workers and people with morning foot pain",
      "objective": "Turn a dramatic, relatable complaint into a quick before-and-after that ends on the product.",
      "concept": "Two captions only: the dramatic “I'm NEVER…” complaint, then the payoff (“The insoles that changed my life”).",
      "hook": "“I'm NEVER wearing steel-toe boots again 😩” on a worker sitting on a pallet, rubbing his foot.",
      "production": "AI characters in Google Flow, with real Stepprs footage for unboxing and product shots so the logo and nodes are always correct. Props and set dressing kept consistent shot to shot.",
      "tools": ["Google Flow", "Claude Code", "FFmpeg", "Demucs (audio cleanup)"],
      "editing": "Cut times, caption style and audio copied from the brand's reference ad, unboxing sounds cleaned from the music track.",
      "deliverables": "4 vertical (9:16) ads, 12.3 seconds each.",
      "cardHook": "I'm NEVER wearing steel-toe boots again",
      "duration": "0:12"
    },
    {
      "id": "stepprs-solebrace",
      "brand": "Stepprs",
      "title": "Stepprs: Black Friday Gift for Him (4 Hook Variations)",
      "shortTitle": "Stepprs: BFCM Gift for Him",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-solebrace-v1.mp4" },
      "thumbnail": "stepprs-solebrace-v1.webp",
      "preview": "stepprs-solebrace-v1-p.mp4",
      "variants": [
        { "label": "On his feet", "src": "stepprs-solebrace-v1.mp4", "thumbnail": "stepprs-solebrace-v1.webp", "hook": "If your husband works on his feet all day…" },
        { "label": "Steel toe boots", "src": "stepprs-solebrace-v2.mp4", "thumbnail": "stepprs-solebrace-v2.webp", "hook": "If your husband wears steel toe boots…" },
        { "label": "Works hard", "src": "stepprs-solebrace-v3.mp4", "thumbnail": "stepprs-solebrace-v3.webp", "hook": "For the men who work hard for their families ❤️" },
        { "label": "Hard worker", "src": "stepprs-solebrace-v4.mp4", "thumbnail": "stepprs-solebrace-v4.webp", "hook": "If your husband is a hard worker" }
      ],
      "summary": "Four 50-second Black Friday ads aimed at wives buying for their husbands. A woman in her kitchen holds up the insoles and explains why her husband needs them, with b-roll of him at work, benefit chips and an “up to 75% off” offer card.",
      "audience": "Women shopping for a husband who works on his feet",
      "objective": "Sell Stepprs as the Black Friday gift for the hard worker in the family.",
      "concept": "A gift-giver talking head: one hook line per version, the same proven body, and the offer at the end.",
      "hook": "“If your husband works on his feet all day…” as the top banner over the insoles in hand.",
      "production": "Kitchen scenes generated in Google Flow from six real product reference photos, so the heel logo and nodes came out right. Frozen frames at the end of AI clips found and cut automatically.",
      "tools": ["Google Flow", "Gemini (voice)", "Claude Code", "FFmpeg"],
      "editing": "Word-by-word captions, a Black Friday banner, a b-roll picture-in-picture window, benefit chips and an offer card, all laid out above the Meta 4:5 safe line. Voiceover kept at natural speed, mixed to -14 LUFS.",
      "deliverables": "4 vertical (9:16) ads, about 50 seconds each.",
      "cardHook": "If your husband works on his feet all day…",
      "duration": "0:50"
    },
    {
      "id": "stepprs-doctor-tierlist",
      "brand": "Stepprs",
      "title": "Stepprs: Doctor Ranks Insoles (Tier List)",
      "shortTitle": "Stepprs: Insole Tier List",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-doctor-tierlist.mp4" },
      "thumbnail": "stepprs-doctor-tierlist.webp",
      "preview": "stepprs-doctor-tierlist-p.mp4",
      "summary": "A 74-second expert-style ad. A doctor on camera ranks popular insoles from S to D tier, from custom orthotics and drugstore brands down to cheap marketplace pairs, and explains why Stepprs earns the top spot.",
      "audience": "Problem-aware shoppers comparing insoles before they buy",
      "objective": "Win the comparison: answer “why not just buy the cheap ones?” before the viewer asks.",
      "concept": "The tier-list format people already binge: the ranking builds curiosity, and every placement is a reason to believe.",
      "hook": "An expert talking head with an empty S–D tier board below him.",
      "production": "AI doctor presenter with product logos dropped into the tier board as he talks.",
      "tools": ["AI avatar", "Claude Code", "FFmpeg"],
      "editing": "Word-by-word captions between the presenter and the animated tier board, product cut-ins when Stepprs lands.",
      "deliverables": "74-second vertical (9:16) ad.",
      "cardHook": "A doctor ranks every insole, S tier to D tier.",
      "duration": "1:14"
    },
    {
      "id": "stepprs-xmas-fam",
      "brand": "Stepprs",
      "title": "Stepprs: What I'm Getting My Whole Fam for Xmas",
      "shortTitle": "Stepprs: Xmas Fam List",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-xmas-fam.mp4" },
      "thumbnail": "stepprs-xmas-fam.webp",
      "preview": "stepprs-xmas-fam-p.mp4",
      "summary": "An 86-second holiday UGC ad. A creator at her kitchen table walks through her Christmas list, ticking off Dad, Mum, her brother and Grandma, and shows why everyone is getting a pair of Stepprs this Black Friday.",
      "audience": "Holiday shoppers buying for the whole family",
      "objective": "Make Stepprs the easy Black Friday gift for everyone on the list, and drive multi-pair orders.",
      "concept": "A “my Xmas list” checklist: each family member gets a quick scene showing why their feet hurt, then a five-pair reveal.",
      "hook": "“What I'm getting my whole fam for Xmas” over a cozy creator talking to camera.",
      "production": "AI family scenes in Google Flow (Dad in the warehouse, Mum in a corridor, Grandma at home) mixed with real Stepprs footage for every product moment. Heel logos tracked and fixed frame by frame where needed. Revised through a client feedback round.",
      "tools": ["Google Flow", "Whisper (transcript checks)", "Claude Code", "FFmpeg"],
      "editing": "Animated checklist with ticks, word-by-word captions, a five-pairs reveal, a 90-day guarantee badge and a warm grade on the creator footage.",
      "deliverables": "86-second vertical (9:16) ad, part of a 4-hook set.",
      "cardHook": "What I'm getting my whole fam for Xmas",
      "duration": "1:26"
    },
    {
      "id": "stepprs-bf-urgency",
      "brand": "Stepprs",
      "title": "Stepprs: Black Friday, Ends Midnight",
      "shortTitle": "Stepprs: BF Ends Midnight",
      "category": "8-Figure E-commerce",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "stepprs-bf-urgency.mp4" },
      "thumbnail": "stepprs-bf-urgency.webp",
      "preview": "stepprs-bf-urgency-p.mp4",
      "summary": "A 49-second Black Friday urgency ad: fast product shots, a pinned “Up to 75% off, ends midnight” badge, massage-point close-ups and a real bundle-pricing card so the viewer knows exactly what to buy.",
      "audience": "Warm shoppers who already know Stepprs and are waiting for a deal",
      "objective": "Turn Black Friday traffic into orders before the sale ends.",
      "concept": "Most-aware urgency: no long story, just the offer, the proof and the deadline.",
      "hook": "“UP TO 75% OFF! ENDS MIDNIGHT” from the first frame.",
      "production": "AI and real product footage of the massage nodes and cushioning, with the brand's real pricing tiers on screen.",
      "tools": ["Google Flow", "Claude Code", "FFmpeg"],
      "editing": "Persistent offer badge, word-by-word captions, feature callouts and a pricing card with an Add to Cart button.",
      "deliverables": "49-second vertical (9:16) ad.",
      "cardHook": "UP TO 75% OFF! ENDS MIDNIGHT",
      "duration": "0:49"
    },
    {
      "id": "klyr-man-interview",
      "brand": "Klyr",
      "shortTitle": "Klyr: Street Interview VSL",
      "title": "Klyr Skin Corrector Pro: The Bar Interview (Full VSL)",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "klyr-man-interview.mp4" },
      "thumbnail": "klyr-man-interview.webp",
      "preview": "klyr-man-interview-p.mp4",
      "summary": "A 3-minute street-interview VSL for Klyr's men's skin corrector. A host with a mic finds the man at the bar who's had drinks sent to his table all night, follows him home the next morning, and gets him to show his secret: a tinted corrector that hides dark spots and under-eye bags with no shine, no chalkiness and no makeup look.",
      "audience": "Men who want to look sharper without wearing makeup",
      "objective": "Sell Klyr Skin Corrector Pro by turning a curious interview into a live demo, then closing on the Christmas sale, shade matching and a 30-day guarantee.",
      "concept": "Man-on-the-street interview format: the viewer is the host's curiosity. The bar sets up the payoff, the morning-after visit gives the reveal, and the demo happens on camera.",
      "hook": "This man has had four different… send drinks to his table in thirty minutes. Let's go find out why.",
      "production": "The same two AI characters, host and interviewee, kept consistent across a night bar scene, an apartment hallway, a bathroom demo and extreme skin close-ups, with the real Klyr bottle and site pages cut in.",
      "tools": [],
      "editing": "Word-by-word captions with key words highlighted in yellow, close-up skin inserts for proof, product and offer screens for the close.",
      "deliverables": "1 vertical (9:16) VSL, 3:21.",
      "marquee": "Four drinks sent to his table",
      "cardHook": "This man had four drinks sent to his table in thirty minutes.",
      "duration": "3:21"
    },
    {
      "id": "swarva-persimmon",
      "brand": "Swarva",
      "shortTitle": "Swarva: Clean After 60",
      "title": "Swarva Persimmon: Why It's Harder to Stay Clean After 60",
      "category": "AI Animation & Characters",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "swarva-persimmon.mp4" },
      "thumbnail": "swarva-persimmon.webp",
      "preview": "swarva-persimmon-p.mp4",
      "summary": "A 36-second 3D-animated opener for Swarva Persimmon. It names a problem families notice but rarely say out loud, the 'old person smell', then explains the science behind it: after 60 the skin produces 2-nonenal, and everyday washing stops being enough.",
      "audience": "People over 60 and the adult children who care for them",
      "objective": "Make a sensitive problem easy to talk about and set up the product as the fix.",
      "concept": "Warm, Pixar-style 3D characters take the sting out of an awkward topic, then the camera dives into the skin to show the 2-nonenal molecule.",
      "hook": "Why it's harder to stay clean after 60.",
      "production": "Consistent 3D-animated characters across a home, a family visit and a nursing home, then a macro skin shot and a 3D molecule for the science beat.",
      "tools": [],
      "editing": "Word-by-word captions with key words in orange, a pinned headline card for the hook.",
      "deliverables": "1 vertical (9:16) ad, 0:36.",
      "marquee": "Harder to stay clean after 60",
      "cardHook": "Why it's harder to stay clean after 60.",
      "duration": "0:36"
    },
    {
      "id": "dgraca-brut",
      "brand": "D.Graça",
      "title": "D.Graça Espumante do Douro Brut: An Unexpected Origin",
      "shortTitle": "D.Graça Brut Sparkling Wine",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": { "type": "file", "src": "dgraca-brut.mp4" },
      "thumbnail": "dgraca-brut.webp",
      "preview": "dgraca-brut-p.mp4",
      "summary": "A 20-second premium paid-social ad for D.Graça Brut, a traditional-method sparkling wine from Portugal's Douro. A cork releases, bubbles rise, she sips, and the real bottle, foil and label close the story in warm candlelight.",
      "audience": "Wine lovers who would not expect great sparkling wine from the Douro",
      "objective": "Introduce a Douro sparkling wine with a premium, sensory feel and keep the real bottle exactly as it looks on the shelf.",
      "concept": "“An unexpected origin.” A candlelit evening in one warm world: cork, bubbles, a sip, a pour and a raised glass, then the hero bottle and the end card.",
      "hook": "A macro cork release, then bubbles and her lips on the wine at the rim: “An unexpected origin.”",
      "production": "Four AI scenes generated in Google Flow from approved keyframes and character references (bubbles, the sip, the pour, the raised glass). Every product shot is real client footage or the client's own bottle photo, with no generated bottle, label or foil.",
      "tools": ["Google Flow", "Nano Banana", "Claude Code", "FFmpeg"],
      "editing": "Captions in Poppins (the brief's typeface) kept inside the Reels safe area, one grade and grain across real and AI shots, a synced cork pop, pour and fizz, licensed music mixed to -17 LUFS, and a dark end card with the Wine Portugal logo. A textless version was also delivered for the German edit.",
      "deliverables": "20-second vertical (9:16) English ad, plus a textless version for localization.",
      "cardHook": "An unexpected origin.",
      "duration": "0:20"
    },
    {
      "id": "sunster-grey-to-golden",
      "brand": "Sunster",
      "title": "Sunster Self-Tanner: Grey to Golden (Danish)",
      "shortTitle": "Sunster: Grey to Golden",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": true,
      "video": {
        "type": "file",
        "src": "sunster-grey-to-golden.mp4"
      },
      "thumbnail": "sunster-grey-to-golden.webp",
      "summary": "A Danish-language DTC ad for Sunster self-tanner that follows one night from winter-pale to golden: the 22:00 routine, the glow developing overnight, the 07:00 reveal, and a friend asking if she's been on vacation.",
      "audience": "Danish women who feel pale during the long, sunless winter",
      "objective": "Show the full routine and believable results, then drive purchases of the self-tanning set.",
      "concept": "A time-stamped night-to-morning story (22:00 to 07:00 to Day 5) that makes the result feel real and the routine feel easy.",
      "hook": "“Vinterbleg?” (Winter pale?) “Ingen sol før april… og jeg ligner et spøgelse.” (No sun until April… and I look like a ghost.)",
      "production": "Live-action AI scenes with on-screen clock timestamps, a step-by-step routine (drops in day cream for the face, mousse and mitt for the body, 10 minutes), a skin close-up showing the glow developing over 6–8 hours, and a before-and-after mirror shot.",
      "tools": [],
      "editing": "Danish captions with highlighted keywords, step cards and a progress bar, a before/after split, and social proof on Day 5 (“Har du været på ferie?” – Have you been on vacation?). End card: “Danmarks bedste selvbruner”, Danish Beauty Award 2025 nominee, “Køb sættet nu” (Buy the set now), 45-day risk-free trial.",
      "deliverables": "30-second vertical (9:16) ad in Danish for TikTok, Reels and Shorts.",
      "cardHook": "Vinterbleg? (Winter pale?)",
      "duration": "0:30",
      "preview": "sunster-grey-to-golden-p.mp4"
    },
    {
      "id": "sunster-mascot",
      "brand": "Sunster",
      "title": "Sunster Self-Tanner: Mousse Mascot (Danish)",
      "shortTitle": "Sunster: Mousse Mascot",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "sunster-mascot.mp4"
      },
      "thumbnail": "sunster-mascot.webp",
      "summary": "A Danish-language DTC ad starring an animated mousse mascot who calls out common self-tanner problems, then introduces Sunster Mousse as the fix, backed by ratings and a risk-free trial.",
      "audience": "Danish women frustrated by streaky, orange self-tan results",
      "objective": "Turn common self-tanner frustrations into a reason to try Sunster, and drive trial sign-ups.",
      "concept": "Problem-solution DTC ad with a lovable product mascot as the narrator, so the pain points feel playful instead of preachy.",
      "hook": "“Når selvbruneren gør dig orange” (When the self-tanner turns you orange). The mascot gasps: “Åh nej… ikke igen.” (Oh no… not again.)",
      "production": "A 3D animated foam mascot combined with realistic product and skin shots: pain points (streaks, orange hands, the smell), the product reveal, application with a tanning mitt, and a before-and-after leg comparison.",
      "tools": [],
      "editing": "Danish captions and animated checklist cards (✗ streaks, ✗ orange hands, ✗ the smell, then ✓ natural glow, ✓ no streaks, ✓ no orange), sparkle effects, and a star-rating social proof scene (4.6 stars, 1,100+ reviews, loved by 50,000+ Danish women). CTA: “Prøv risikofrit i 45 dage” (Try it risk-free for 45 days), sunster.dk.",
      "deliverables": "32-second vertical (9:16) ad in Danish for TikTok, Reels and Shorts.",
      "cardHook": "Når selvbruneren gør dig orange (When the self-tanner turns you orange)",
      "duration": "0:32",
      "preview": "sunster-mascot-p.mp4"
    },
    {
      "id": "bag-ugc",
      "brand": "CARRIE",
      "title": "CARRIE Handbag Commercial",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": true,
      "video": {
        "type": "file",
        "src": "bag-ugc.mp4"
      },
      "thumbnail": "bag-ugc.webp",
      "summary": "A premium-looking AI commercial for a real fashion handbag, with consistent product appearance, deliberate pacing, captions and sound design.",
      "audience": "Fashion and e-commerce shoppers",
      "objective": "Turn a real fashion product into a premium commercial an e-commerce brand could run.",
      "concept": "",
      "hook": "Your outfit isn’t the problem… but something’s missing.",
      "production": "AI video generation, with Claude used to refine prompts and creative and editing direction.",
      "tools": [
        "AI video generation",
        "Claude",
        "CapCut",
        "Gemini (music)"
      ],
      "editing": "Final assembly, captions and sound design in CapCut. Background music generated with Gemini.",
      "deliverables": "",
      "shortTitle": "CARRIE Handbag",
      "marquee": "Your outfit isn’t the problem",
      "cardHook": "Your outfit isn’t the problem… but something’s missing.",
      "duration": "0:26",
      "preview": "bag-ugc-p.mp4"
    },
    {
      "id": "facelove-photo-quiz",
      "brand": "Facelove",
      "title": "Facelove: Photo Quiz (AI Avatar Ad)",
      "shortTitle": "Facelove: Photo Quiz",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "facelove-photo-quiz.mp4"
      },
      "thumbnail": "facelove-photo-quiz.webp",
      "preview": "facelove-photo-quiz-p.mp4",
      "summary": "A 30-second sample ad for Facelove led by a realistic AI avatar: a 60-year-old woman shows two photos of herself, one at 40 and one from last week, asks viewers to guess which is which, then tells the story of how her skin looked 12 weeks ago.",
      "audience": "Women 50 and over who are worried about wrinkles, fine lines and dark spots",
      "objective": "Stop the scroll with an interactive guessing game, drive comments, and keep viewers watching until the reveal.",
      "concept": "An engagement-bait photo quiz. A countdown over a side-by-side of two photos, then the presenter talks straight to camera: “I look BETTER right now than I did at 40. But 12 weeks ago, I didn’t.”",
      "hook": "“One of these photos is me at 40. The other was taken last week. I’m 60 now. Can you guess which is which?” over a 5-4-3-2-1 countdown",
      "production": "One consistent AI avatar across every scene: the photo comparison, a selfie-style talking head, a sit-down confession on the sofa, and moody flashback shots (the bathroom mirror, close-ups of forehead wrinkles, mouth lines and sun spots, and a low moment after her divorce).",
      "tools": [
        "Higgsfield",
        "Google Flow",
        "Claude"
      ],
      "editing": "Word-by-word captions with key words in caps (BEFORE, BETTER), a countdown number overlay, and a shift from warm, bright present-day scenes to a cold, desaturated grade for the “12 weeks ago” story.",
      "deliverables": "30-second vertical (9:16) sample ad for TikTok, Reels and Shorts.",
      "cardHook": "One of these photos is me at 40. I’m 60 now.",
      "duration": "0:29"
    },
    {
      "id": "revela-rosacea-elevator",
      "brand": "Revela",
      "title": "Revela: Overheard in the Elevator (Trial Ad)",
      "shortTitle": "Revela: The Elevator",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "revela-rosacea-elevator.mp4"
      },
      "thumbnail": "revela-rosacea-elevator.webp",
      "preview": "revela-rosacea-elevator-p.mp4",
      "summary": "A 35-second story-led trial ad for Revela. In a Seoul office elevator, two women whisper in Korean about a foreigner's red cheeks, not knowing she understands every word. She turns around, explains it's rosacea, and admits she has just bought another cream.",
      "audience": "Women living with facial redness and rosacea",
      "objective": "Hold attention with an awkward, relatable moment so the viewer feels the frustration before the product is introduced.",
      "concept": "Overheard gossip that turns into an honest conversation: the strangers' embarrassment flips to empathy once she speaks up.",
      "hook": "“Look at her face. Is she sunburnt?” whispered behind her back in a crowded elevator",
      "production": "Consistent AI characters across every shot of the elevator: the over-the-shoulder gossip, her close-ups and the reaction shots of the two women.",
      "tools": [],
      "editing": "Subtitled dialogue throughout, with cuts between her face and the women's reactions as the conversation turns.",
      "deliverables": "35-second vertical (9:16) trial ad.",
      "cardHook": "Look at her face. Is she sunburnt?",
      "duration": "0:35"
    },
    {
      "id": "facelove-everlove-mascara",
      "brand": "Facelove",
      "title": "Facelove: Everlove Lash Fusing Mascara (Holiday Story Ad)",
      "shortTitle": "Facelove: Everlove Mascara",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "facelove-everlove-mascara.mp4"
      },
      "thumbnail": "facelove-everlove-mascara.webp",
      "preview": "facelove-everlove-mascara-p.mp4",
      "summary": "A 45-second holiday mini-drama for Everlove lash fusing mascara: a husband can’t stop talking about the neighbor’s eyes, so his wife finally asks her secret, tries it on one eye, and wins the last word.",
      "audience": "Women 50 and over whose lashes have thinned with age",
      "objective": "Pull viewers into a relatable neighborhood story, then make the product the turning point with a visible before-and-after on screen.",
      "concept": "A short Christmas-season story told like a TV drama: a stunned husband, a jealous wife, a cookie-plate visit to the neighbor, and a one-eye mascara test that settles it.",
      "hook": "“Look at those eyes. The most beautiful eyes I’ve ever seen.” A husband stops dead on a snowy street while his wife watches, and the dog runs off with the leash.",
      "production": "Consistent AI characters (husband, wife and neighbor) across a snowy street, a dinner-table argument, a mirror scene, the neighbor’s porch and a living-room reveal, with macro close-ups of the mascara wand going on.",
      "tools": [
        "Higgsfield",
        "Google Flow",
        "Claude"
      ],
      "editing": "Dialogue-led cut with clean captions, a one-eye-done split moment for the before-and-after, and a branded end card: no sleeve, serum inside, comes off with warm water, up to 60% off and a 60-day guarantee.",
      "deliverables": "45-second vertical (9:16) ad for TikTok, Reels and Shorts.",
      "cardHook": "The most beautiful eyes I’ve ever seen.",
      "duration": "0:45"
    },
    {
      "id": "clay-cartoon",
      "brand": "",
      "title": "Clay-Style Pet Supplement VSL",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": true,
      "video": {
        "type": "file",
        "src": "clay-cartoon.mp4"
      },
      "thumbnail": "clay-cartoon.webp",
      "summary": "A clay-style, story-driven ad for a pet supplement, built on a full direct-response structure.",
      "audience": "Dog owners who care about their pet's well-being",
      "objective": "Show an end-to-end video ad workflow, from hook to CTA.",
      "concept": "Hook, problem, emotional story, product solution, benefits, call to action.",
      "hook": "“I thought he was just getting old.” An emotional pet-owner problem that makes viewers care before the product appears.",
      "production": "AI image and video generation with reference images for character consistency. ChatGPT for concept and scripting support.",
      "tools": [
        "AI image & video generation",
        "ChatGPT",
        "CapCut"
      ],
      "editing": "Voiceover, music, sound effects, captions and transitions in CapCut.",
      "deliverables": "Clay-style ad sample made with the employer's product and submitted.",
      "shortTitle": "Pet Supplement VSL",
      "caseStudy": {
        "videos": [
          "clay-cartoon"
        ],
        "brief": "Create a narrative-driven pet supplement ad in a clay style, using the employer's actual product.",
        "audience": "Dog owners who care about their pet's well-being.",
        "storyboard": "Open on an emotional pet-owner problem, then move through the story to the product as the solution, its benefits, and a clear call to action.",
        "visualDirection": "Clay-style characters and scenes made with AI image and video generation. ChatGPT supported the concept and script.",
        "consistency": "Reference images kept the characters consistent from scene to scene.",
        "finalDeliverable": "Edited in CapCut with voiceover, music, sound effects, captions and transitions, then submitted as a sample."
      },
      "marquee": "I thought he was just getting old",
      "cardHook": "I thought he was just getting old.",
      "duration": "0:59",
      "preview": "clay-cartoon-p.mp4"
    },
    {
      "id": "cozy-clouds",
      "brand": "",
      "title": "Cozy Cloud: A Little Cup of Comfort",
      "category": "AI Animation & Characters",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "cozy-clouds.mp4"
      },
      "thumbnail": "cozy-clouds.webp",
      "summary": "Pip, a grumpy little cloud, makes storms over everyday annoyances until a cup of hot chocolate calms him down.",
      "audience": "",
      "objective": "Show original concept development, character-led storytelling, scene continuity and emotional pacing.",
      "concept": "",
      "hook": "Bad mood. Bad weather.",
      "production": "Scenes generated in Google Flow with AI-generated music.",
      "tools": [
        "Google Flow",
        "AI music generation",
        "CapCut"
      ],
      "editing": "Story assembled and edited in CapCut.",
      "deliverables": "",
      "shortTitle": "Cozy Cloud",
      "marquee": "Bad mood. Bad weather.",
      "cardHook": "Bad mood. Bad weather.",
      "duration": "1:00",
      "preview": "cozy-clouds-p.mp4"
    },
    {
      "id": "uhp-sample",
      "brand": "UHP Wellness",
      "title": "UHP Wellness AI Video Sample",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "uhp-sample.mp4"
      },
      "thumbnail": "uhp-sample.webp",
      "summary": "A wellness commercial sample produced against a potential client's brief and submitted.",
      "audience": "Busy professionals and business owners",
      "objective": "Follow a client brief, develop a commercial visual direction, and deliver a sample.",
      "concept": "",
      "hook": "Your business has a system. What about your health?",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "Submitted video sample for a potential client.",
      "shortTitle": "UHP Wellness",
      "cardHook": "Your business has a system. What about your health?",
      "duration": "0:32",
      "preview": "uhp-sample-p.mp4"
    },
    {
      "id": "creatine-explainer",
      "brand": "",
      "title": "Creatine Animation: Your Muscles Have a Secret Battery",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "creatine-explainer.mp4"
      },
      "thumbnail": "creatine-explainer.webp",
      "summary": "An educational animation where expressive muscle characters, an exhausted ATP worker and creatine as the backup energy helper explain how creatine works.",
      "audience": "Fitness and supplement buyers",
      "objective": "Make a supplement topic entertaining and easy to follow with memorable characters.",
      "concept": "",
      "hook": "Your muscles have a secret battery.",
      "production": "AI-generated clips and reference images, with Claude used to refine prompts.",
      "tools": [
        "AI video generation",
        "Claude",
        "CapCut"
      ],
      "editing": "Captions, sound design and final edit in CapCut.",
      "deliverables": "",
      "shortTitle": "Creatine Animation",
      "marquee": "Your muscles have a secret battery",
      "cardHook": "Your muscles have a secret battery.",
      "duration": "0:42",
      "preview": "creatine-explainer-p.mp4"
    },
    {
      "id": "shiesty-zip-hoodie",
      "brand": "Shiesty Zip",
      "title": "Shiesty Zip: The Anti-Social Hoodie (UGC POV Ad)",
      "shortTitle": "Shiesty Zip Hoodie",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "shiesty-zip-hoodie.mp4"
      },
      "thumbnail": "shiesty-zip-hoodie.webp",
      "preview": "shiesty-zip-hoodie-p.mp4",
      "summary": "A 9-second TikTok-style POV sample ad for the Shiesty Zip hoodie, a full-zip hoodie that zips all the way up over the face.",
      "audience": "Young streetwear buyers on TikTok and Instagram",
      "objective": "Show the product’s one standout feature in a few seconds and push viewers to the link in bio.",
      "concept": "A native POV trend format: one model on a foggy, neon-lit city street at night zips the hoodie up over his face, then pulls the hood on.",
      "hook": "“POV: the anti-social hoodie”",
      "production": "A single realistic AI-generated shot with a moody night-street setting (wet pavement, street lights, red neon) and one clear product demo: the zip going all the way up.",
      "tools": [],
      "editing": "Native TikTok-style caption, a switch to “link in bio ❄️” for the call to action, and music timed to the zip-up.",
      "deliverables": "9-second vertical (9:16) sample ad for TikTok and Reels.",
      "cardHook": "POV: the anti-social hoodie",
      "duration": "0:09"
    },
    {
      "id": "nineone",
      "brand": "NineOne Car Rental Services",
      "title": "NineOne Car Rental: Christmas Homecoming",
      "category": "Client Work",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "nineone.mp4"
      },
      "thumbnail": "nineone.webp",
      "summary": "A Christmas campaign for NineOne Car Rental Services about making the trip home for the holidays.",
      "audience": "Families traveling home for the holidays",
      "objective": "Promote the fleet and rental availability.",
      "concept": "",
      "hook": "This Christmas, make your way home.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "caseStudy": {
        "videos": [
          "nineone",
          "nineone-ofw"
        ],
        "brief": "Keep a car rental business visible on social media with vehicle ads, rental offers, availability updates and seasonal promotions.",
        "audience": "Families heading home for Christmas, plus a Taglish version for Overseas Filipino Workers (OFWs) landing in the Philippines.",
        "storyboard": "",
        "visualDirection": "",
        "consistency": "",
        "finalDeliverable": ""
      },
      "shortTitle": "NineOne Christmas",
      "marquee": "This Christmas, make your way home",
      "cardHook": "This Christmas, make your way home.",
      "duration": "0:53",
      "preview": "nineone-p.mp4"
    },
    {
      "id": "nineone-ofw",
      "brand": "NineOne Car Rental Services",
      "shortTitle": "NineOne OFW",
      "title": "NineOne Car Rental: OFW Airport Pickup",
      "category": "Client Work",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "nineone-ofw.mp4"
      },
      "thumbnail": "nineone-ofw.webp",
      "summary": "A Taglish airport-homecoming ad for OFWs arriving in the Philippines who need a ride home.",
      "audience": "Overseas Filipino Workers (OFWs) and their families",
      "objective": "",
      "concept": "",
      "hook": "Ready na umuwi sa Pinas? May ride ka na ba? (Ready to come home? Got a ride yet?)",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Ready na umuwi sa Pinas?",
      "cardHook": "Ready na umuwi sa Pinas? May ride ka na ba?",
      "duration": "0:28",
      "preview": "nineone-ofw-p.mp4"
    },
    {
      "id": "dtc-supplement-vsl",
      "brand": "",
      "shortTitle": "Brain at 11:47 PM",
      "title": "Your Brain at 11:47 PM",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "dtc-supplement-vsl.mp4"
      },
      "thumbnail": "dtc-supplement-vsl.webp",
      "summary": "A VSL-inspired direct-to-consumer supplement ad that opens on a relatable late-night overthinking moment, told through a cartoon brain character.",
      "audience": "People who struggle to switch off at night",
      "objective": "Walk viewers from problem to product to purchase with a story-driven pitch.",
      "concept": "",
      "hook": "Your brain at 11:47 PM. Remember that embarrassing thing?",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Your brain at 11:47 PM",
      "cardHook": "Your brain at 11:47 PM. Remember that embarrassing thing?",
      "duration": "0:36",
      "preview": "dtc-supplement-vsl-p.mp4"
    },
    {
      "id": "dtc-ad",
      "brand": "",
      "title": "Christmas T-Shirt Ad",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "dtc-ad.mp4"
      },
      "thumbnail": "dtc-ad.webp",
      "summary": "A holiday apparel ad for a “Merry & Bright” Christmas T-shirt, set in a cozy tree-decorating scene.",
      "audience": "Holiday shoppers looking for festive apparel",
      "objective": "Drive seasonal T-shirt sales.",
      "concept": "",
      "hook": "Your Christmas outfit just got better.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "shortTitle": "Christmas Tee Ad",
      "cardHook": "Your Christmas outfit just got better.",
      "duration": "0:29",
      "preview": "dtc-ad-p.mp4"
    },
    {
      "id": "wedding-multilanguage",
      "brand": "",
      "shortTitle": "Destination Wedding",
      "title": "Destination Wedding Ad (Multilingual)",
      "category": "Product & DTC Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "wedding-multilanguage.mp4"
      },
      "thumbnail": "wedding-multilanguage.webp",
      "summary": "A Santorini destination wedding ad produced in multiple languages.",
      "audience": "Couples planning a destination wedding",
      "objective": "",
      "concept": "",
      "hook": "Some love stories deserve the world.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Some love stories deserve the world",
      "cardHook": "Some love stories deserve the world.",
      "duration": "0:29",
      "preview": "wedding-multilanguage-p.mp4"
    },
    {
      "id": "ugc-skincare",
      "brand": "",
      "title": "Skincare UGC Ad",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "ugc-skincare.mp4"
      },
      "thumbnail": "ugc-skincare.webp",
      "summary": "A creator-style skincare ad made with AI, in the casual first-person UGC format.",
      "audience": "Skincare shoppers on social media",
      "objective": "Feel like a real customer recommendation rather than a polished commercial.",
      "concept": "",
      "hook": "Okay, I finally understand the hype.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Okay, I finally understand the hype",
      "cardHook": "Okay, I finally understand the hype.",
      "duration": "0:40",
      "preview": "ugc-skincare-p.mp4"
    },
    {
      "id": "centrum-advance",
      "brand": "Centrum",
      "title": "Centrum Advance: Healthy Breakfast, Zero Complications",
      "shortTitle": "Centrum Advance",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "centrum-advance.mp4"
      },
      "thumbnail": "centrum-advance.webp",
      "summary": "A talking-head wellness ad that opens with an easy banana-berry smoothie recipe, then introduces Centrum Advance multivitamins as the way to cover the nutritional gaps one breakfast can't.",
      "audience": "Health-conscious adults looking for a simple daily routine",
      "objective": "Build trust with a useful tip first, then introduce the product as a natural next step.",
      "concept": "Value first, product second: a quick breakfast recipe earns attention before the multivitamin appears.",
      "hook": "Healthy breakfast. Zero complications. “Here's something interesting. A healthy breakfast doesn't have to be complicated.”",
      "production": "An AI talking-head presenter, a recipe demo with ingredient labels (banana, berries, plain yogurt, milk), blending and pouring shots, and product hero shots of Centrum Advance.",
      "tools": [],
      "editing": "Word-by-word captions with highlighted keywords, animated on-screen titles (“Vitamins + Protein + Calcium”, “Variety Matters”), and an end card: “Your daily routine, made simple.”",
      "deliverables": "66-second vertical (9:16) ad for TikTok, Reels and Shorts.",
      "cardHook": "Healthy breakfast. Zero complications.",
      "duration": "1:06",
      "preview": "centrum-advance-p.mp4"
    },
    {
      "id": "viva-blend",
      "brand": "Viva Blend",
      "title": "Viva Blend UGC Ad",
      "category": "UGC-Style Ads",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "viva-blend.mp4"
      },
      "thumbnail": "viva-blend.webp",
      "summary": "A day-in-the-life UGC ad for Viva Blend, built around a rushed morning that still ends with breakfast.",
      "audience": "Busy people who tend to skip breakfast",
      "objective": "",
      "concept": "",
      "hook": "Woke up late. Still made breakfast.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Woke up late. Still made breakfast.",
      "cardHook": "Woke up late. Still made breakfast.",
      "duration": "0:30",
      "preview": "viva-blend-p.mp4"
    },
    {
      "id": "real-estate",
      "brand": "",
      "title": "Real Estate Ad",
      "category": "Real Estate",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "real-estate.mp4"
      },
      "thumbnail": "real-estate.webp",
      "summary": "A luxury home ad that walks a couple up to the front door and inside.",
      "audience": "Property buyers and investors",
      "objective": "Generate property inquiries.",
      "concept": "",
      "hook": "Come inside.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "Come inside",
      "cardHook": "Come inside.",
      "duration": "0:20",
      "preview": "real-estate-p.mp4"
    },
    {
      "id": "talking-babies",
      "brand": "",
      "title": "Talking Babies",
      "category": "AI Animation & Characters",
      "aspect": "9:16",
      "featured": false,
      "video": {
        "type": "file",
        "src": "talking-babies.mp4"
      },
      "thumbnail": "talking-babies.webp",
      "summary": "Two babies hold a “board meeting” in their crib in this comedic AI character skit.",
      "audience": "",
      "objective": "",
      "concept": "",
      "hook": "POV: The board meeting has been called to order.",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "marquee": "The board meeting has been called to order",
      "cardHook": "POV: The board meeting has been called to order.",
      "duration": "0:45",
      "preview": "talking-babies-p.mp4"
    },
    {
      "id": "oopsie-ep2",
      "brand": "",
      "shortTitle": "Oopsie Ep. 2",
      "title": "Oopsie, Episode 2: Nursery Rhymes",
      "category": "AI Animation & Characters",
      "aspect": "16:9",
      "featured": false,
      "video": {
        "type": "file",
        "src": "oopsie-ep2.mp4"
      },
      "thumbnail": "oopsie-ep2.webp",
      "summary": "Episode two of an AI-animated nursery rhyme series.",
      "audience": "Young children and their parents",
      "objective": "",
      "concept": "",
      "hook": "Oh no! Catch that bubble!",
      "production": "",
      "tools": [],
      "editing": "",
      "deliverables": "",
      "cardHook": "Oh no! Catch that bubble!",
      "duration": "0:50",
      "preview": "oopsie-ep2-p.mp4"
    }
  ],

  /* ---------- Career timeline (from resume, oldest first) ---------- */
  career: [
    {
      dates: "2020",
      title: "B.S. Industrial Engineering",
      org: "Bulacan State University",
      kind: "Education",
      points: [],
      skills: []
    },
    {
      dates: "Aug 2021 – Jul 2024",
      title: "Associate Software Engineer",
      org: "Accenture Inc.",
      kind: "Frontend",
      points: [
        "Developed and maintained reusable website components for enterprise brands.",
        "Implemented UI designs with designers and stakeholders using Figma and Storybook.",
        "Worked with QA and developers to keep implementation quality and consistency high."
      ],
      skills: ["Figma", "Storybook", "HTML", "CSS", "JavaScript"]
    },
    {
      dates: "Jul 2024 – Dec 2024",
      title: "AEM Enhancement Program",
      org: "Myridius (formerly RCG Global Services)",
      kind: "Frontend",
      points: [
        "Developed reusable UI components and configurable authoring experiences across four enterprise websites.",
        "Standardized component configuration to improve consistency and maintainability."
      ],
      skills: ["Reusable components", "Authoring UX"]
    },
    {
      dates: "Dec 2024 – Feb 2026",
      title: "Sustainment – Talent Management Platform",
      org: "Myridius",
      kind: "Frontend",
      points: [
        "Troubleshot application issues and shipped fixes through root cause analysis and systematic testing.",
        "Helped maintain application reliability, quality and consistency."
      ],
      skills: ["Root cause analysis", "Testing"]
    },
    {
      dates: "Feb 2026 – Present",
      title: "Senior Developer",
      org: "Myridius",
      kind: "Frontend",
      points: [
        "Develop and maintain user-facing applications with Angular, TypeScript, JavaScript, HTML and CSS.",
        "Build reusable interface components with a focus on consistency and usability.",
        "Use AI-assisted tools for research, problem-solving, documentation and productivity."
      ],
      skills: ["Angular", "TypeScript", "AI-assisted development"]
    },
    {
      dates: "Feb 2026 – Present",
      title: "Independent AI Video Creator & Graphic Designer",
      org: "Freelance & personal business projects",
      kind: "Creative",
      points: [
        "Develop AI-assisted video ads and promotional content built around strong hooks, product presentation and clear calls to action.",
        "Write concepts, scripts and storyboards, then turn them into AI-generated scenes with detailed prompts and visual references.",
        "Produce short-form videos in Google Flow and CapCut with scene sequencing, music, dialogue or voiceover, and captions.",
        "Generate AI voiceovers and match delivery style to each campaign's tone and audience.",
        "Design social graphics and promotional posters in Canva with consistent branding and typography.",
        "Create promotional content for NineOne Car Rental Services."
      ],
      skills: ["Google Flow", "CapCut", "Canva", "ChatGPT", "AI voiceovers", "Storyboarding"]
    },
    {
      dates: "Nov 2026",
      title: "AI Video Ad Creative (Paid Social)",
      org: "Stepprs · 8-figure e-commerce brand",
      kind: "Creative",
      points: [
        "Produced AI video ads for TikTok, Instagram, Meta and Snapchat for an 8-figure DTC brand, delivering every brief as 4 hook variations for testing.",
        "Turned creative briefs and proven reference ads into storyboards, Google Flow prompts and approved keyframes, then built the final cuts.",
        "Built a Claude Code video pipeline (Python + FFmpeg) that assembles each variation from one edit list, adds captions and graphics, and mixes audio to -14 LUFS.",
        "Checked every AI frame for product accuracy (logo, massage-node layout, hands) and fixed errors frame by frame, or covered them with real brand footage.",
        "Followed strict brand and ad-compliance rules (comfort and relief claims only) and revised from client feedback rounds."
      ],
      skills: ["Claude Code", "Google Flow", "FFmpeg", "Python", "Hook testing", "Ad compliance"]
    }
  ],

  certifications: ["AI Fundamentals (2025)", "Artificial Intelligence Fundamentals (2026)"],

  /* ---------- About ---------- */
  about: [
    "I'm Angelyn, an AI video creator and graphic designer based in the Philippines. I turn scripts, visual references and brand guidelines into short-form video ads and social creatives, from the first concept and storyboard through prompting, AI voiceover and the final edit.",
    "Since 2021 I've also built user interfaces for enterprise brands at Accenture and Myridius. That background shows in my creative work: clear visual hierarchy, consistent branding, and close attention to detail."
  ],

  /* ---------- Tools (only tools listed on the resume) ----------
     To add a tool you actually use (e.g. Kling, Higgsfield, Runway), add it here. */
  tools: [
    { name: "Google Flow", use: "AI video generation" },
    { name: "CapCut", use: "Editing, captions, sound" },
    { name: "Canva", use: "Graphics, posters, brand visuals" },
    { name: "Canva AI", use: "AI-assisted design" },
    { name: "ChatGPT", use: "Concepts, scripts, prompts" },
    { name: "Gemini", use: "Music" },
    { name: "Claude", use: "Motion graphics, writing, planning" },
    { name: "Claude Code", use: "Video automation" },
    { name: "AI Studio", use: "Voiceover" },
    { name: "Vibe", use: "Image to video" }
  ],

  /* ---------- Toolkit pipeline (Chapter 05) ----------
     Each stage: the tools used, what goes in, what happens, what comes out.
     Tool names must match the names in "tools" above. */
  pipeline: [
    { stage: "Plan the hook", tools: ["ChatGPT", "Claude"], input: "Your product, audience and offer",
      does: "I find the angle, write hook options and the script, then break the ad into scenes with a detailed prompt for each one.",
      output: ["3 hook options", "Script", "Scene-by-scene prompts"] },
    { stage: "Generate the scenes", tools: ["Google Flow", "Vibe"], input: "Scene prompts and reference images",
      does: "Google Flow generates the video scenes, and Vibe brings still images to life. I refine every shot until the characters and the product stay consistent.",
      output: ["AI video scenes", "Consistent characters", "Consistent product"] },
    { stage: "Give it a voice", tools: ["AI Studio", "Gemini"], input: "The final script and the mood",
      does: "AI Studio voices the script in a tone matched to your customer, and Gemini creates the music underneath.",
      output: ["Voiceover", "Original music"] },
    { stage: "Add motion graphics", tools: ["Claude"], input: "Prices, maps, offers and features",
      does: "Claude helps me build animated overlays, like news tickers, route maps, rate cards and kinetic text, so the details land on screen.",
      output: ["Animated overlays", "Kinetic text"] },
    { stage: "Automate the build", tools: ["Claude Code"], input: "Approved clips, script and brand rules",
      does: "Claude Code writes and runs my build scripts: it cuts every hook variation from one edit list, checks AI clips frame by frame for glitches and wrong logos, lays in captions and graphics, and mixes the audio to -14 LUFS.",
      output: ["4 hook variations", "Frame-checked clips", "Platform-ready exports"] },
    { stage: "Edit and finish", tools: ["CapCut"], input: "Scenes, voice, music and graphics",
      does: "Everything comes together in CapCut: pacing, cuts, captions, sound effects and the final mix.",
      output: ["Final cut", "Captions", "Sound design"] },
    { stage: "Brand visuals", tools: ["Canva", "Canva AI"], input: "Your brand colors and fonts",
      does: "Posters and social graphics that match the ad, designed in Canva with help from Canva AI.",
      output: ["Posters", "Social graphics"] }
  ],

  /* ---------- Storyboard request form ----------
     Submissions are emailed to you through FormSubmit (free, no account).
     The FIRST time someone submits, FormSubmit emails you an activation link.
     Click it once, and every request after that arrives in your inbox. */
  storyboard: {
    endpoint: "https://formsubmit.co/ajax/angelynserpajuan.va@gmail.com"
  },

  workflow: [
    { step: "Concept", text: "Hook, angle and message for the audience and platform." },
    { step: "Storyboard", text: "Script and scene-by-scene plan with visual references." },
    { step: "AI Generation", text: "Detailed prompts, then refining outputs for consistency." },
    { step: "Editing & Sound", text: "Sequencing, music, voiceover and captions in CapCut." },
    { step: "Final Creative", text: "Exported and adapted for each marketing platform." }
  ]
};
