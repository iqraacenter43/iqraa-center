/* Iqraa Center settings. Edit only this file. */
window.IQRAA_CONFIG = {
  brand: "Iqraa Center",
  whatsapp: "https://wa.me/201551856659",
  email: "iqraacenter4@gmail.com",
  // PayPal.Me username only (the part after paypal.me/). Example: "IqraaCenter".
  // Leave empty until you create it: the Pay buttons then open WhatsApp instead.
  paypalMeUser: "hishamshukrallah",
  // Ways to pay shown on pay.html. Write false to hide one. Never write account numbers here: this file is public.
  payMethods: { paypal: true, instapay: true, vodafone: true, bank: true },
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
  // Real YouTube channel total on 29 Dec 2026. The booking system sends a newer one when it can.
  youtubeViews: 156119,
  introVideo: "EoCfUFgzap0"
};
