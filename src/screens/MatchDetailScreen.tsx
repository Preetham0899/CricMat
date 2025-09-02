import React, { useEffect, useLayoutEffect } from 'react';
import { ActivityIndicator, Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMatchInfoRequest } from '../redux/matchSlice';
import ScorecardTab from './ScorecardTab';
import CommentaryTab from './CommentaryTab';
import Icon from 'react-native-vector-icons/Feather'; // or the icon library you use

const Tab = createMaterialTopTabNavigator();

const MatchDetailScreen = ({ route, navigation }) => {
  const { matchId } = route.params || {};
  const dispatch = useDispatch();

  const matchInfo = useSelector((state) => state.matches.matchInfo);
  const loading = useSelector((state) => state.matches.loading);
  const error = useSelector((state) => state.matches.error);

  const numericMatchId = Number(matchId);

  useEffect(() => {
    if (numericMatchId) {
      dispatch(fetchMatchInfoRequest(numericMatchId));
    }
  }, [dispatch, numericMatchId]);

  // ✅ Add header button
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('PlayerCharts', { playerId: '119' })}
          style={{ paddingRight: 12 }}
        >
          <Icon name="bar-chart" size={20} color="#000" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  if (!numericMatchId) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>matchId is missing or invalid</Text>
      </View>
    );
  }

  if (loading) {
    return <ActivityIndicator testID="ActivityIndicator" style={styles.spinner} size="large" />;
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!matchInfo) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Match Info not found</Text>
      </View>
    );
  }

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
        tabBarIndicatorStyle: { backgroundColor: '#007bff' },
      }}
    >
      <Tab.Screen name="Scorecard">
        {() => <ScorecardTab matchInfo={matchInfo} />}
      </Tab.Screen>
      <Tab.Screen name="Commentary">
        {() => <CommentaryTab matchInfo={matchInfo} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default MatchDetailScreen;

const styles = StyleSheet.create({
  spinner: { marginTop: 100 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  error: { fontSize: 16, color: 'red', textAlign: 'center', paddingHorizontal: 20 },
});
