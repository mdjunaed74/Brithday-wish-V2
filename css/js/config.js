window.PORTAL_CONFIG = Object.freeze({
  birthdayDate: "2027-04-06",
  birthdayDisplayEn: "06 April 2027",
  birthdayDisplayBn: "০৬ এপ্রিল ২০২৭",
  defaultLang: "bn",
  firebase: {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  },
  backendBaseUrl: "YOUR_CLOUD_FUNCTIONS_BASE_URL",
  endpoints: {
    verifyBirthday: "/verifyBirthdayPassword",
    verifyAdmin: "/verifyAdminPassword",
    updateBirthdayPassword: "/updateBirthdayPassword",
    getContent: "/getPortalContent",
    saveContent: "/savePortalContent",
    deleteContent: "/deletePortalContent"
  },
  storageKeys: { birthdaySession: "bp_bday_session_v1", adminSession: "bp_admin_session_v1", lang: "bp_lang_v1" }
});
