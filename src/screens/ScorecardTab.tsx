import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchScorecardRequest } from '../redux/matchSlice';

const ScorecardTab = ({ matchInfo }) => {
  const dispatch = useDispatch();
  const { scorecard, loading, error } = useSelector((state) => state.matches);
  const matchId = matchInfo?.match_id;
  const inningNumber = matchInfo?.latest_inning_number || 1;

  useEffect(() => {
    if (matchId) {
      dispatch(fetchScorecardRequest({ matchId, inningNumber }));
    }
  }, [matchId]);

  //if (loading) return <ActivityIndicator style={{ marginTop: 80 }} size="large" />;
  if (loading) return <ActivityIndicator testID="ActivityIndicator" style={{ marginTop: 80 }} size="large" />;
  if (error) return <Text style={styles.error}> {error}</Text>;
 // if (!scorecard.length || scorecard.length === 0) {return <Text style={styles.error}> No scorecard found</Text>;}
 if (!Array.isArray(scorecard) || scorecard.length === 0) {
  return <Text style={styles.error}> No scorecard found</Text>;
}

  return (
    <FlatList
      data={scorecard}
      keyExtractor={(item, index) => `${item.batsman_id}_${index}`}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name} - {item.role_str}</Text>
          <Text style={styles.stats}>Runs: {item.runs} | Balls: {item.balls_faced} | SR: {item.strike_rate}</Text>
          <Text style={styles.out}>{item.how_out || 'Not Out'}</Text>
        </View>
      )}
    />
  );
};

export default ScorecardTab;

const styles = StyleSheet.create({
  error: { textAlign: 'center', marginTop: 40, color: 'red' },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    margin: 10,
    borderRadius: 8,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  stats: { color: '#333' },
  out: { color: '#777', fontStyle: 'italic' },
});
