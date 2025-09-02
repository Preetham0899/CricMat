import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCommentaryRequest } from '../redux/matchSlice';

const CommentaryTab = ({ matchInfo }) => {
  const dispatch = useDispatch();
  const matchId = matchInfo?.match_id;
  const inningNumber = matchInfo?.latest_inning_number || 1;

  const { commentary, loading, error } = useSelector((state) => state.matches);

  useEffect(() => {
    if (matchId && inningNumber) {
      dispatch(fetchCommentaryRequest({ matchId, inningNumber }));
    }
  }, [dispatch, matchId, inningNumber]);

  //if (loading) return <ActivityIndicator style={{ marginTop: 100 }} size="large" />;
  if (loading) return <ActivityIndicator testID="ActivityIndicator" style={{ marginTop: 80 }} size="large" />;
  if (error) return <Text style={styles.error}>{error}</Text>;
  if (!commentary || commentary.length === 0)
    return (
      <View style={styles.container}>
        <Text style={styles.warning}> No commentary available</Text>
      </View>
    );

  return (
    <FlatList
      data={commentary}
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.text}>{item.text || 'No text'}</Text>
        </View>
      )}
    />
  );
};

export default CommentaryTab;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  warning: { fontSize: 16, color: 'red', marginTop: 20 },
  error: { fontSize: 16, color: 'red', textAlign: 'center', marginTop: 20 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  text: { fontSize: 14, color: '#333' },
});
