import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  Alert,
  FlatList,
  Image,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const ProfileScreen = () => {
  const user = auth().currentUser;
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = firestore()
      .collection('users')
      .doc(user.uid)
      .collection('favorites')
      .onSnapshot(snapshot => {
        const favs = snapshot.docs.map(doc => doc.data());
        setFavorites(favs);
      });

    return () => unsubscribe();
  }, [user]);

  const handleLogout = () => {
    auth()
      .signOut()
      .then(() => {
        Alert.alert('Logged Out', 'You have been logged out.');
      })
      .catch(error => {
        Alert.alert('Logout Error', error.message);
      });
  };

  const handleRemoveFavorite = async (matchId) => {
    try {
      await firestore()
        .collection('users')
        .doc(user.uid)
        .collection('favorites')
        .doc(matchId.toString())
        .delete();

      Alert.alert('Removed', 'Match removed from favorites.');
    } catch (error) {
      Alert.alert('Error', 'Failed to remove match: ' + error.message);
    }
  };

  const renderFavoriteItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: item.logoA }} style={styles.logo} />
        <Text style={styles.vs}>vs</Text>
        <Image source={{ uri: item.logoB }} style={styles.logo} />
      </View>
      <Text style={styles.matchTitle}>{item.short_title}</Text>
      <Text style={styles.statusNote}>{item.status_note}</Text>

      <View style={{ marginTop: 10 }}>
        <Button
          title="Remove from Favorites"
          onPress={() => handleRemoveFavorite(item.matchId)}
          color="#e53935"
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {user ? (
        <>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>

          <Text style={styles.subTitle}>Favorite Matches</Text>

          {favorites.length === 0 ? (
            <Text style={styles.empty}>No favorites added yet.</Text>
          ) : (
            <FlatList
              data={favorites}
              keyExtractor={(item) => item.matchId.toString()}
              renderItem={renderFavoriteItem}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}
        </>
      ) : (
        <Text style={styles.message}>User not logged in</Text>
      )}

      <View style={{ marginTop: 30 }}>
        <Button title="Logout" onPress={handleLogout} color="#d9534f" />
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f0f4fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 16,
    color: '#222',
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  value: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
    marginTop: 6,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
    color: 'gray',
  },
  empty: {
    fontSize: 15,
    color: 'gray',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  vs: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
  },
  matchTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
  },
  statusNote: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    color: '#777',
  },
});
