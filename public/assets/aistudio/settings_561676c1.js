// Edit the text between the quotes "..." and save. Keep the quotes and commas.
// Leave something as "" and the website shows its own default text.
// To use a quote mark inside your text, type it as \"

window.LTL_SETTINGS = {

  // PERSONAL INTRODUCTIONS (Our team page): English, Azerbaijani, Russian
  introductions: {
    banu:     { en: "", az: "", ru: "" },
    ayan:     { en: "", az: "", ru: "" },
    emilia:   { en: "", az: "", ru: "" },
    ali:      { en: "", az: "", ru: "" },
    rashadat: { en: "", az: "", ru: "" },
    naila:    { en: "", az: "", ru: "" },
    sevinc:   { en: "", az: "", ru: "" }
  },

  // ACCOMPLISHMENTS: video is a YouTube link, or a file such as "videos/isef.mp4"
  accomplishments: {
    isef:      { video: "", text: { en: "", az: "", ru: "" } },
    neo:       { video: "", text: { en: "", az: "", ru: "" } },
    sabahin:   { video: "", text: { en: "", az: "", ru: "" } },
    johnlocke: { video: "", text: { en: "", az: "", ru: "" } },
    economics: { video: "", text: { en: "", az: "", ru: "" } }
  },

  // LATER: the address of a real AI service. Leave empty to use the built-in helper.
  // It receives { language, messages } and must answer { "reply": "..." }.
  // Never put an AI key in this file, because visitors can read it.
  aiEndpoint: ""
};
