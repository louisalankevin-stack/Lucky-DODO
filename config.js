// Firebase web app settings.
// Firebase shows them under Project settings > Your apps > Web app.
// They are safe to be public: firestore.rules is what protects the data.
export default {
  apiKey: "AIzaSyDbCcyOKYrjcx2qBOJ5NcadRUgqOrXRS7g",
  authDomain: "lucky-dodo.firebaseapp.com",
  projectId: "lucky-dodo",
  appId: "1:957362147434:web:6339fb2bc6968632ab3a13",
  measurementId: "G-XD328FJ8G5",

  // The account that can open the Manage players page (also set in firestore.rules).
  admin: "luckydodo.help@gmail.com",

  // An email address players can write to. It is shown on the privacy page.
  contact: "luckydodo.help@gmail.com"
};
