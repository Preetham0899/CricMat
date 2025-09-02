import React, { useEffect, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlayerStatsRequest } from '../redux/playerSlice';
import BarChart from '../charts/BarChart';
import LineChart from '../charts/LineChar';

// For quick testing; pass via route params from MatchDetail later
const DEFAULT_PLAYER_ID = '119';

export default function PlayerChartsScreen({ route }) {
  const playerId = route?.params?.playerId || DEFAULT_PLAYER_ID;
  const dispatch = useDispatch();
  const { byId, loading, error } = useSelector(s => s.player);
  const raw = byId[playerId];

useEffect(() => {
  console.log('[UI] dispatch fetchPlayerStatsRequest', playerId);         
  if (playerId && !raw && !loading) {
    dispatch(fetchPlayerStatsRequest(playerId));
  }
}, [dispatch, playerId, raw, loading]);

  // ---- Map to charts (adjust once you see real JSON) ----
  const runsPerFormat = useMemo(() => {
    const f = raw?.stats || raw?.batting || raw || {};
    const testRuns = Number(f?.test?.runs ?? f?.Test?.runs ?? f?.TEST?.runs ?? 0);
    const odiRuns  = Number(f?.odi?.runs  ?? f?.ODI?.runs  ?? 0);
    const t20Runs  = Number(f?.t20i?.runs ?? f?.T20I?.runs ?? f?.T20?.runs ?? 0);

    // If API returns arrays, reshape here.
    return [
      { label: 'Test', value: testRuns },
      { label: 'ODI',  value: odiRuns },
      { label: 'T20I', value: t20Runs },
    ];
  }, [raw]);

  const avgByYear = useMemo(() => {
    const yearly = raw?.batting?.yearly || raw?.yearly || null;
    if (Array.isArray(yearly)) {
      return yearly
        .map(y => ({ x: Number(y.year), y: Number(y.avg ?? y.average ?? y.batting_avg ?? 0) }))
        .filter(p => !Number.isNaN(p.x) && !Number.isNaN(p.y))
        .sort((a, b) => a.x - b.x);
    }
    // fallback demo until mapping is confirmed
    return [
      { x: 2019, y: 45 }, { x: 2020, y: 41 }, { x: 2021, y: 49 },
      { x: 2022, y: 55 }, { x: 2023, y: 52 }, { x: 2024, y: 58 },
    ];
  }, [raw]);
  // -------------------------------------------------------

  if (loading && !raw) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.muted}>Loading player stats…</Text>
      </View>
    );
  }
  if (error && !raw) {
    return (
      <View style={styles.center}>
        <Text style={styles.err}>Error: {error}</Text>
        <Text style={styles.muted}>Check your RapidAPI key & response shape.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.h1}>Player Charts</Text>

      <Section title="Runs per Format">
        <BarChart data={runsPerFormat} />
      </Section>

      <Section title="Batting Average by Year">
        <LineChart data={avgByYear} />
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.h2}>{title}</Text>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  h1: { fontSize: 22, fontWeight: '700' },
  h2: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  card: { borderRadius: 16, padding: 8, backgroundColor: '#fff', elevation: 2 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  muted: { color: '#666', marginTop: 8 },
  err: { color: '#b00020', fontWeight: '600' },
});
