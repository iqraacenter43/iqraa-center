/* Iqraa Center settings. Edit only this file. */
window.IQRAA_CONFIG = {
  brand: "Iqraa Center",
  whatsapp: "https://wa.me/201551856659",
  email: "iqraacenter4@gmail.com",
  // PayPal.Me username only (the part after paypal.me/). Example: "IqraaCenter".
  // Leave empty until you create it: the Pay buttons then open WhatsApp instead.
  paypalMeUser: "hishamshukrallah",
  // Web address of the booking system (Google Apps Script, ends with /exec).
  // While empty, the booking page sends people to WhatsApp instead.
  bookingApi: "https://script.google.com/macros/s/AKfycbyfeW0hdyQDCnmGyDD2i5BorchNRb3kAACPFwRag90xvcJ1Oc9OnKzSl5WG01ET_EVv/exec",
  socials: {
    telegram: "https://t.me/iqraacenter22",
    instagram: "https://www.instagram.com/iqraacenterr/",
    facebook: "https://www.facebook.com/IQraacenter34",
    tiktok: "https://www.tiktok.com/@iqraacenterr",
    youtube: "https://www.youtube.com/@IqraaCenter454"
  },
  // How many times the form frame loads before we treat it as submitted.
  // 2 = single-page form (form loads once, then once more after Submit).
  formLoads: { registration: 2, test: 2 },
  // Video IDs from the YouTube channel (the 11 characters after v= or shorts/).
  // letters: one Short per letter, in alphabet order. views: shown as a badge on the most watched.
  letters: [
    ["ا","Alif","U0fNAgacWdg"],["ب","Baa","cibPiKRXl_o"],["ت","Taa","RuO8mangeHM"],["ث","Thaa","U9vcv8wg3cU"],
    ["ج","Jeem","wW_JPTM-s4Q"],["ح","Ḥaa","G294qhi_DxE"],["خ","Khaa","26ojgMQcCJY"],["د","Daal","Xc3xOleBWLA"],
    ["ذ","Thaal","V2PD6caHb7s"],["ر","Raa","B8eOd-5fJ04"],["ز","Zay","9helHVZXidw"],["س","Seen","QjDDX3BfLaU"],
    ["ش","Sheen","rJcew3qdFGc"],["ص","Ṣaad","0d5WxmN8q-A","7K"],["ض","Ḍaad","HQqb9n1Oiv0","5.4K"],["ط","Ṭaa","TMXCYfOkyOI"],
    ["ظ","Ẓaa","Kh8AY0Muaec"],["ع","ʿAyn","o2nKJPOBXtc","28K"],["غ","Ghayn","8goQaU3pCgw","13K"],["ف","Faa","snM2mjQ8Tf0"],
    ["ق","Qaaf","YyvHmZpOk7g","4.6K"],["ك","Kaaf","OyFwBQ8S86k"],["ل","Laam","xebw-SEyhGw"],["م","Meem","CHK9o31d2LQ"],
    ["ن","Noon","rWyxqddU3v4"],["ه","Haa","nqoe4S4oBb0"],["و","Waw","D82HprW11Yo"],["ي","Yaa","TIguAxJw8y0"]
  ],
  introVideo: "EoCfUFgzap0",
  // Video library tabs. long = normal videos, shorts = one-minute Shorts.
  library: [
    {key:"tabPron", playlist:"PLHutLoQjA1llqLBHnEfeJCU-kwFvgGlLJ", long:[
      ["-gBZs4HZQd8","Pronunciation · Lesson 1"],["so5JHgmtfGg","Pronunciation · Lesson 2"],
      ["jqiZjQvyWZ8","Pronunciation · Lesson 3"],["WsrGGSLwll4","Pronunciation · Lesson 4"],
      ["naNIvgxQalY","Pronunciation · Lesson 5"],["iDfs1my3_as","Pronunciation · Lesson 6"],
      ["WRCa0AjwpPM","Pronunciation · Lesson 7"],["QFOkPapjEAE","Pronunciation · Lesson 8"]]},
    {key:"tabAlpha", playlist:"PLHutLoQjA1llzsxGaD0sXVrSPlQqKHrZt", long:[
      ["uANVnbw1jJk","Alphabet 1 · أ ب ت ث"],["6WmB0MFO9gY","Alphabet 2 · ج ح خ"],["DBMUzQgrF-Y","Alphabet 3 · د ذ ر ز"]]},
    {key:"tabWords", playlist:"PLHutLoQjA1llZE9DRuvsHokIvMxv4M1YN", long:[
      ["yoiKpgUqCQc","Introducing yourself in Arabic"],["fo6hIAKcKP8","Family members in Arabic"],
      ["nU6SjOCjJtQ","How to make tea, in Arabic"],["tZzsk1OPJRQ","All means of transportation"],
      ["6v5Y10Pf1qI","Talking about your home"],["R0xzIw2r9AY","The most famous words of Ramadan"]],
     shorts:[["byyfyJxvOxw","Coffee · قَهْوَة"],["HCf7dBv8zKs","How are you? · كيف حالك"],["s-cFWo9b4Yw","Thank you · شكرًا"],
      ["8c_FcEdvHeQ","Introduce yourself"],["z8F9SEme3fM","The kitchen"],["aRTHNOF_NP8","The living room"],
      ["5By1kWwTbzI","The bathroom"],["U9Gns3x3r54","The bedroom"],["SQ2WA9oj2zQ","Colours"],["-Cr_Md69Tj0","At the airport"]]},
    {key:"tabVerbs", playlist:"PLHutLoQjA1lmcGtVhm7Cz5X-qPnS8P2cN", long:[
      ["741ld_7Jobs","Morning routine verbs"],["29PBtDwstXw","Travel and movement verbs"],["KrdREJtAXbc","Study and learning verbs"]],
     shorts:[["biAz4_k3CG8","Verbs · 4"],["zBCKVKzXNUY","Verbs"],["FOUCH2mK4wU","Verbs"],["KWO9QORqwjs","Verbs"],["HDZA5EZ6gr4","Verbs"],["WsplzJH-l2g","Verbs"]]},
    {key:"tabVocab", playlist:"PLHutLoQjA1lmHhx7ODIjLss1Hh7XsxCDU", long:[
      ["pk3raGxkIGc","Top 1000 words · At school 1"],["rke2xlpz52M","Top 1000 words · At school 2"]],
     shorts:[["fj59Fm1b8N0","Top 1000 words · 1"],["jHDdnA4sHpA","Top 1000 words · 2"],["W35Oif3iIO4","Top 1000 words · 3"],["6oO2zhn0OjM","Top 1000 words · 6"]]},
    {key:"tabGrammar", long:[["WGL2KUZvuNw","Why learn Arabic?"]],
     shorts:[["0GtGpBpb1cQ","Singular, dual and plural"],["KR6r21vNDoQ","Arabic pronouns"]]}
  ]
};
