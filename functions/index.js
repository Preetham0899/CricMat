const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');
const axios = require('axios');

admin.initializeApp();
const db = admin.firestore();

exports.sendHourlyNotifications = onSchedule('every 60 minutes', async (event) => { // every 60 minutes
  const usersSnapshot = await db.collection('users').get(); // Get all users

  for (const userDoc of usersSnapshot.docs) { // For each user
    const userId = userDoc.id; // Get user ID

    // Get user's FCM token
    const tokenDoc = await db
      .collection('users')
      .doc(userId)
      .collection('tokens')
      .doc('fcm')
      .get();

    if (!tokenDoc.exists) continue;

    const fcmToken = tokenDoc.data().token;

    // Get user's favorite matches
    const favoritesSnapshot = await db
      .collection('users')
      .doc(userId)
      .collection('favorites')
      .get();

    for (const favDoc of favoritesSnapshot.docs) {
      const fav = favDoc.data();
      const matchId = fav.matchId;
      let latestData;

      try {
        const response = await axios.get(
          `https://cricket-live-line-advance.p.rapidapi.com/matches/${matchId}/info`,
          {
            headers: {
              'x-rapidapi-host': 'cricket-live-line-advance.p.rapidapi.com',
              'x-rapidapi-key': '6a07ce5390mshba530be110f9e56p1caaeajsn8fa44f5bb622',
            }
          }
        );
        latestData = response.data;
      } catch (err) {
        console.error(' Error fetching match info:', matchId, err.message);
        continue;
      }

      // Send FCM Notification
      const message = {
        token: fcmToken,
        notification: {
          title: `${fav.short_title}`,
          body: `${fav.teamA} vs ${fav.teamB} - ${latestData?.result?.message || fav.status_note}`,
        },
      };

      try {
        await admin.messaging().send(message);
        console.log(` Sent to ${userId} for ${fav.short_title}`);
      } catch (error) {
        console.error(`Failed to send to ${userId}:`, error);
      }
    }
  }

  return null;
});
