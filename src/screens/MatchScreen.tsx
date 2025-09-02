import React, { useEffect, useState , useLayoutEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import {
  fetchLiveMatchesRequest,
  fetchUpcomingMatchesRequest,
  setRefreshing,
  setLoadingMore,
  setPage,
} from '../redux/matchSlice';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import Icon from 'react-native-vector-icons/Ionicons';


const { width } = Dimensions.get('window');

const MatchListScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const {
    liveMatches,
    upcomingMatches,
    refreshing,
    loadingMore,
    page,
  } = useSelector((state) => state.matches);

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  useLayoutEffect(() => {
  navigation.setOptions({
    headerStyle: {
      backgroundColor: '#0D47A1', 
    },
    headerTintColor: '#fff', 
    headerTitleStyle: {
      fontWeight: 'bold',
    },
    headerRight: () => (
      <Icon
        name="chatbubble-ellipses-outline"
        size={24}
        color="white"
        style={{ marginRight: 16 }}
        onPress={() => navigation.navigate('Fan Chat')}
      />
    ),
  });
}, [navigation]);


  useEffect(() => {
    loadMatches(true);

    const userId = auth().currentUser?.uid;
    if (!userId) return;

    const unsubscribe = firestore()
      .collection('users')
      .doc(userId)
      .collection('favorites')
      .onSnapshot(snapshot => {
        const ids = snapshot.docs.map(doc => doc.id);
        setFavoriteIds(ids);
      });

    return () => unsubscribe();
  }, []);

  const loadMatches = (isRefresh = false, newPage = 1) => {
    if (isRefresh) {
      dispatch(setRefreshing(true));
      dispatch(fetchLiveMatchesRequest());
      dispatch(fetchUpcomingMatchesRequest());
      dispatch(setPage(1));
    } else {
      dispatch(setLoadingMore(true));
      dispatch(fetchUpcomingMatchesRequest());
      dispatch(setPage(newPage));
    }

    dispatch(setRefreshing(false));
    dispatch(setLoadingMore(false));
  };

  const onRefresh = () => loadMatches(true);

  const onEndReached = () => {
    if (!loadingMore) {
      const nextPage = page + 1;
      loadMatches(false, nextPage);
    }
  };

 
  const toggleFavorite = async (match) => {
  const userId = auth().currentUser?.uid;
  if (!userId) return;

  const matchId = match.match_id.toString();
  const matchRef = firestore()
    .collection('users')
    .doc(userId)
    .collection('favorites')
    .doc(matchId);

  const doc = await matchRef.get();

  

  if (doc.exists()) {
    await matchRef.delete();
    
  } else {
    await matchRef.set({
      matchId: match.match_id,
      short_title: match.short_title,
      teamA: match.teama?.short_name,
      teamB: match.teamb?.short_name,
      logoA: match.teama?.logo_url,
      logoB: match.teamb?.logo_url,
      match_number: match.match_number || '',
      status_note: match.status_note || '',
      timestamp: firestore.FieldValue.serverTimestamp(),
      
    });
    
  }
};



  const LiveMatchCard = ({ match }) => (
    
    <TouchableOpacity
      onPress={() => navigation.navigate('MatchDetail', { matchId: match.match_id })}
    >
      <View style={styles.liveCard}>
        <View style={styles.headerRow}>
          <Text style={styles.matchTitle}>{match.short_title}</Text>
          <TouchableOpacity onPress={() => toggleFavorite(match)}>
            <Text style={styles.favoriteIcon}>
              {favoriteIds.includes(match.match_id.toString()) ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scoreBlock}>
          <Text style={styles.scoreLine}>{match.teama?.scores_full || 'N/A'}</Text>
          <Text style={styles.scoreLine}>{match.teamb?.scores_full || 'N/A'}</Text>
        </View>
        <View style={styles.teamRow}>
          <View style={styles.team}>
            <Image source={{ uri: match.teama?.logo_url }} style={styles.logo} />
            <Text style={styles.teamName}>{match.teama?.short_name}</Text>
          </View>
          <Text style={styles.vs}>vs</Text>
          <View style={styles.team}>
            <Image source={{ uri: match.teamb?.logo_url }} style={styles.logo} />
            <Text style={styles.teamName}>{match.teamb?.short_name}</Text>
          </View>
        </View>
        {match.match_number && (
          <Text style={styles.matchNumber}>Match {match.match_number}</Text>
        )}
        <Text style={styles.statusNote} numberOfLines={3}>{match.status_note}</Text>
      </View>
    </TouchableOpacity>
    
  );

  const UpcomingMatchCard = ({ match }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('MatchDetail', { matchId: match.match_id })}
    >
      <View style={styles.upcomingCard}>
        <View style={styles.headerRow}>
          <Text style={styles.matchTitle}>{match.short_title}</Text>
          <TouchableOpacity onPress={() => toggleFavorite(match)}>
            <Text style={styles.favoriteIcon}>
              {favoriteIds.includes(match.match_id.toString()) ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.teamRow}>
          <View style={styles.team}>
            <Image source={{ uri: match.teama?.logo_url }} style={styles.logo} />
            <Text style={styles.teamName}>{match.teama?.short_name}</Text>
          </View>
          <Text style={styles.vs}>vs</Text>
          <View style={styles.team}>
            <Image source={{ uri: match.teamb?.logo_url }} style={styles.logo} />
            <Text style={styles.teamName}>{match.teamb?.short_name}</Text>
          </View>
        </View>
        <Text style={styles.matchNumber}>Match {match.match_number}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    
    <View style={styles.container}>
      <Text style={styles.sectionTitle}> Live Matches</Text>
      <FlatList
        data={liveMatches}
        horizontal
        keyExtractor={(item) => item.match_id.toString()}
        renderItem={({ item }) => <LiveMatchCard match={item} />}
        showsHorizontalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.horizontalList}
      />

      <Text style={[styles.sectionTitle, { marginTop: 20 }]}> Upcoming Matches</Text>
      <FlatList
        data={upcomingMatches}
        keyExtractor={(item) => item.match_id.toString()}
        renderItem={({ item }) => <UpcomingMatchCard match={item} />}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loadingMore ? <ActivityIndicator style={{ margin: 20 }} /> : null}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.verticalList}
      />
    </View>
   
  );
};

export default MatchListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 10,
    color: '#222',
    paddingLeft: 6,
  },
  horizontalList: {
    paddingBottom: 16,
  },
  verticalList: {
    paddingBottom: 20,
  },
  liveCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginRight: 12,
    width: width * 0.88,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    minHeight: 220,
    justifyContent: 'space-between',
  },
  upcomingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 20,
    color: '#e53935',
  },
  matchTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 12,
  },
  team: {
    alignItems: 'center',
  },
  teamName: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 6,
    color: '#555',
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
  vs: {
    fontSize: 16,
    fontWeight: '700',
    color: '#999',
  },
  scoreBlock: {
    alignItems: 'center',
    marginBottom: 8,
  },
  scoreLine: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0a8431',
    textAlign: 'center',
  },
  statusNote: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 18,
    paddingHorizontal: 6,
  },
  matchNumber: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginTop: 6,
  },
}); 