/* ==========================================================================
   ANTHOLOGY DATA. Edit this file only; no HTML or CSS changes needed.
   Poem order inside a collection follows the order of the `poems` array.
   `stanzas`: array of stanzas, each an array of lines. Leading spaces in a
   line are kept as indentation. Dates use ISO format (YYYY-MM-DD).
   ========================================================================== */
window.ANTHOLOGY = {

  siteConfig: {
    title: "Tantric",
    subtitle: "An anthology of desire in verse",
    statement: "Poems about yearning.",
    advisory: "Adult themes. For readers 18 and over.",
    footerLinks: [
      { label: "Submissions", href: "#/about" },
      { label: "Privacy", href: "#/about" }
    ],
    // Paste a Formspree / Buttondown / Basin endpoint here. Empty = form shows a "not connected" notice.
    newsletterAction: "",
    featuredCollectionId: "samo-kate",
    chapbook: {
      title: "Tantric: The First Edition",
      details: "A chapbook of poems about desire, longing, and yearning.",
      url: "#"                      // link to PDF in this repo (e.g. "assets/slow-tide-1.pdf") or a shop
    },
    audio: {                        // homepage spoken-word module
      title: "Spoken-word reading (add yours)",
      url: "",                      // e.g. "assets/lamplight.mp3" (keep files small on GitHub Pages)
      transcript: ""
    }
  },

  collections: [
    { id: "samo-kate", title: "Samo Kate", subtitle: "Chapter I",
      dateRange: "2026",
      description: "Poems of yearning and desire, written for Samo Kate.",
      coverAccent: "#2323c4" }
  ],

  poems: [
    { id: "samo-kate", title: "Samo Kate", collectionId: "samo-kate", date: "2026-12-02", tags: ["acrostic","praise"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["Stunning", "Admirable", "Memorable", "Outstanding"],
        ["Keep me guessing", "Allure me", "Tease me", "Enchant me"]
      ] },
    { id: "on-pleasure", title: "On Pleasure", collectionId: "samo-kate", date: "2026-12-02", tags: ["desire"], contentNote: "Explicit.",
      audioUrl: "", transcript: "",
      stanzas: [
        ["It gives me pleasure to give you pleasure"],
        ["Hearing you moan is a symphony that still rings in my mind as I recall sucking your clit. Ata sitaki kula because that's all I have apetite for."]
      ] },
    { id: "freak-in-the-sheets", title: "A freak in the sheets", collectionId: "samo-kate", date: "2026-12-02", tags: ["wordplay"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["A freak in the sheets, even the ones on excel", "You pull me in like a black hole I can't escape your attraction", "Your thoughts stretch to infinity", "If I would give you a number that would be the one cause you do a number on me", "Yet you defy logic making me irrational", "But the only rational thought is you"]
      ] },
    { id: "braille", title: "Body Language", collectionId: "samo-kate", date: "2026-12-02", tags: ["touch"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["Well, if your body had a language, I would blindfold myself and feel your skin like I would be reading braille"]
      ] },
    { id: "curves", title: "Curvacious", collectionId: "samo-kate", date: "2026-12-02", tags: ["praise"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["Your curves are gentle yet unmistakable", "Your body is weaved together each part complementing the next", "Your smile lights up your cheeks", "Your moans are a symphony fit to make the birds listen"],
        ["Your arms on my skin, your fingers wandering", "Your embrace feels like the comfort of rain in a parched land", "Your kiss quenches my thirst", "I want to be held close by you"],
        ["Your nyash ! Ah, let me even stop there because your nyash deserves its own stage. I can already see them bubbly in your dera."]
      ] },
    { id: "waves", title: "Irresistible", collectionId: "samo-kate", date: "2026-12-02", tags: ["longing"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["I find it irresistible. I'm discombobulated."],
        ["It's hard to show restraint when thoughts of you hit me like waves on the beach. I try to look to the horizon but still the waves hit my feet reminding me of yours."]
      ] },
    { id: "losing-myself", title: "Lost", collectionId: "samo-kate", date: "2026-12-02", tags: ["longing"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["What's scary for me is losing myself in my desire for you."],
        ["I want to drown in your thighs, suffocated", "To be blindfolded yet I still want to see."],
        ["But I still want to lose myself, I want to do ridiculous things. I want to yearn and be yearned for. I want to want and to be wanted."],
        ["I want you so bad I wish I could travel through time and pause it for just when I am with you"]
      ] },
    { id: "moon-and-honey", title: "Moonshining", collectionId: "samo-kate", date: "2026-12-02", tags: ["desire"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["We may run out of moon but not honey,", "That doesn't mean we can't moan,", "Under the moonlight our bodies will collide yet again."]
      ] },
    { id: "work-of-art", title: "The Muse", collectionId: "samo-kate", date: "2026-12-02", tags: ["praise"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["Your body is a work of art,"],
        ["Not in the sense that a painting is although you'd be the perfect muse, your curves have a geometry that's etched in my mind,"],
        ["Not in the sense that music is although I'm sure the birds chirp melodically as you pass by and the wind whistles because it has been blown away by your beauty"],
        ["Not in the sense of a sculpture although even Michaelangelo would be honoured to create a sculpture in your honour."],
        ["Not in the sense of colour although your melanin skin shimmers in the sunlight and your smile brightens your face."],
        ["Yours is a fullness I long to appreciate in whatever way you allow me to."]
      ] },
    { id: "need", title: "Need !", collectionId: "samo-kate", date: "2026-12-02", tags: ["desire","rhyme"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["My desire for you is so insatiable that it's a necessity", "The thought of you gives my blood a purpose to chase ecstasy", "I'm obsessed to the point of insanity", "I'm so attracted I finally understand the concept of polarity"],
        ["So I seek an opportunity", "to show you that your body is tea", "yet your skin is coffee with all it's intensity", "I want to kiss you gently that's my destiny"]
      ] },
    { id: "figure-of-speech", title: "Your figure is poetry", collectionId: "samo-kate", date: "2026-12-02", tags: ["wordplay","praise"], contentNote: "",
      audioUrl: "", transcript: "",
      stanzas: [
        ["your figure is poetry, that's not just a figure of speech", "you make me drool with your dark chocolate skin", "your beauty spots are like raisin adding fruitiness to it all", "speaking of fruits, your lips are sweeter than mango", "you make me want to tell my senses, \"man, go\""]
      ] },
    { id: "majestic", title: "Breathtaking", collectionId: "samo-kate", date: "2026-12-02", tags: ["praise"], contentNote: "Sensual.",
      audioUrl: "", transcript: "",
      stanzas: [
        ["It's breathtaking and so so majestic."],
        ["Everything ceases to be when I see your boobs."],
        ["My attention is grabbed better than I can hold them"]
      ] }
  ],

  dispatches: [
    { id: "d1", title: "On writing the body without a spectacle", date: "2026-11-28", category: "Essay",
      excerpt: "Restraint is a technique, not a timidity.",
      body: "Full text goes here. Plain paragraphs separated by a blank line." },
    { id: "d2", title: "Tantric: The First Edition is live", date: "2026-12-01", category: "Announcement",
      excerpt: "The first chapter opens with twelve poems.",
      body: "Details about the release, reading dates, and how to submit." },
  ]
};
