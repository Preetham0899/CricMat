import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CalendarScreen from '../src/screens/CalanderScreen';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import moment from 'moment';

const mockStore = configureStore([]);

// Mock matches for different dates
const mockMatches = [
  {
    match_id: 1,
    short_title: 'India vs Australia',
    teama: { short_name: 'IND' },
    teamb: { short_name: 'AUS' },
    status_note: 'Match starts at 7 PM',
    date_start: moment().format(), // Today
  },
  {
    match_id: 2,
    short_title: 'England vs Pakistan',
    teama: { short_name: 'ENG' },
    teamb: { short_name: 'PAK' },
    status_note: 'Match postponed',
    date_start: moment().add(1, 'day').format(), // Tomorrow
  },
];

// Helper to render with Redux provider
const renderWithStore = (initialState) => {
  const store = mockStore(initialState);
  return render(
    <Provider store={store}>
      <CalendarScreen />
    </Provider>
  );
};

describe('CalendarScreen', () => {
  it('renders calendar and no matches if upcomingMatches is empty', () => {
    const { getByText } = renderWithStore({
      matches: { upcomingMatches: [] },
    });

    expect(getByText('Matches on')).toBeTruthy();
    expect(getByText('No matches on this day.')).toBeTruthy();
  });

  it('renders match for today', () => {
    const { getByText } = renderWithStore({
      matches: { upcomingMatches: mockMatches },
    });

    expect(getByText('India vs Australia')).toBeTruthy();
    expect(getByText('IND vs AUS')).toBeTruthy();
    expect(getByText('Match starts at 7 PM')).toBeTruthy();
  });

  it('shows matches for selected date', async () => {
    const { getByText, queryByText } = renderWithStore({
      matches: { upcomingMatches: mockMatches },
    });

    const tomorrow = moment().add(1, 'day');
    const dayToPress = tomorrow.date().toString(); // Only day part like '8'

    // Simulate pressing a day cell on the calendar
    fireEvent.press(getByText(dayToPress));

    await waitFor(() => {
      expect(getByText('England vs Pakistan')).toBeTruthy();
      expect(getByText('ENG vs PAK')).toBeTruthy();
      expect(getByText('Match postponed')).toBeTruthy();

      // Should not show today's match anymore
      expect(queryByText('India vs Australia')).toBeNull();
    });
  });

  it('renders multiple matches if they exist for the same day', () => {
    const sameDay = moment().format(); // Today
    const matches = [
      {
        match_id: 1,
        short_title: 'Match 1',
        teama: { short_name: 'A' },
        teamb: { short_name: 'B' },
        status_note: 'Live now',
        date_start: sameDay,
      },
      {
        match_id: 2,
        short_title: 'Match 2',
        teama: { short_name: 'C' },
        teamb: { short_name: 'D' },
        status_note: 'Coming soon',
        date_start: sameDay,
      },
    ];

    const { getByText } = renderWithStore({
      matches: { upcomingMatches: matches },
    });

    expect(getByText('Match 1')).toBeTruthy();
    expect(getByText('A vs B')).toBeTruthy();
    expect(getByText('Match 2')).toBeTruthy();
    expect(getByText('C vs D')).toBeTruthy();
  });
});
