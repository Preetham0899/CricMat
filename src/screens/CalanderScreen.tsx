import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';

const CalendarScreen = () => {
  const { upcomingMatches } = useSelector((state) => state.matches);
  const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));

  // Mark all upcoming match dates on calendar
  const markedDates = useMemo(() => {
    const marks = {};
    upcomingMatches.forEach((match) => {
      const dateKey = moment
        .utc(match.date_start || match.date || match.start_date || match.start_time)
        .local()
        .format('YYYY-MM-DD');

      marks[dateKey] = {
        marked: true,
        dotColor: 'red',
      };
    });

    // Highlight the currently selected date
    marks[selectedDate] = {
      ...(marks[selectedDate] || {}),
      selected: true,
      selectedColor: '#2e86de',
    };

    return marks;
  }, [upcomingMatches, selectedDate]);

  // Get matches for the selected date
  const matchesForSelectedDate = useMemo(() => {
    return upcomingMatches.filter((match) => {
      const matchDate = moment
        .utc(match.date_start || match.date || match.start_date || match.start_time)
        .local()
        .format('YYYY-MM-DD');

      return matchDate === selectedDate;
    });
  }, [upcomingMatches, selectedDate]);

  const renderMatch = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.short_title}</Text>
      <Text style={styles.teams}>
        {item.teama?.short_name} vs {item.teamb?.short_name}
      </Text>
      <Text style={styles.status}>{item.status_note}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Calendar
        markedDates={markedDates}
        onDayPress={(day) => setSelectedDate(day.dateString)}
        style={styles.calendar}
      />

      <Text style={styles.heading}>Matches on {selectedDate}</Text>

      {matchesForSelectedDate.length === 0 ? (
        <Text style={styles.noMatch}>No matches on this day.</Text>
      ) : (
        <FlatList
          data={matchesForSelectedDate}
          keyExtractor={(item) => item.match_id.toString()}
          renderItem={renderMatch}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

export default CalendarScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef2f5',
  },
  calendar: {
    borderRadius: 10,
    marginBottom: 16,
    backgroundColor: '#fff',
    elevation: 3,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 8,
    color: '#333',
  },
  noMatch: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  teams: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  status: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
