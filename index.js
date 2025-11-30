const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

exports.getData = functions.https.onRequest((req, res) => {
  res.status(200).send({ message: 'Hello from Firebase Cloud Functions!' });
});
