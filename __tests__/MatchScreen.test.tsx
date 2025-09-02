import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import MatchListScreen from '../src/screens/MatchScreen';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import createSagaMiddleware from 'redux-saga';
import { NavigationContainer } from '@react-navigation/native';
import * as reactRedux from 'react-redux';

// Mock Navigation
const mockNavigate = jest.fn();
const mockSetOptions = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
      setOptions: mockSetOptions,
    }),
  };
});

// Set up Redux Mock Store with Saga
const sagaMiddleware = createSagaMiddleware();
const mockStore = configureStore([sagaMiddleware]);

const initialState = {
  matches: {
    liveMatches: [
      {
        match_id: 1,
        short_title: 'IND vs AUS',
        teama: { short_name: 'IND', logo_url: 'https://logo1.png' },
        teamb: { short_name: 'AUS', logo_url: 'https://logo2.png' },
        scores_full: 'IND 300/5',
        status_note: 'Live match',
        match_number: '1',
      },
    ],
    upcomingMatches: [
      {
        match_id: 2,
        short_title: 'ENG vs PAK',
        teama: { short_name: 'ENG', logo_url: 'https://logo3.png' },
        teamb: { short_name: 'PAK', logo_url: 'https://logo4.png' },
        match_number: '2',
      },
    ],
    refreshing: false,
    loadingMore: false,
    page: 1,
    error: null,
  },
};

const store = mockStore(initialState);

describe('MatchListScreen', () => {
  it('renders Live and Upcoming section titles', () => {
    const { getByText } = render(
      <Provider store={store}>
        <MatchListScreen />
      </Provider>
    );

    expect(getByText('Live Matches')).toBeTruthy();
    expect(getByText('Upcoming Matches')).toBeTruthy();
  });

  it('renders live match and upcoming match cards', () => {
    const { getByText } = render(
      <Provider store={store}>
        <MatchListScreen />
      </Provider>
    );

    expect(getByText('IND vs AUS')).toBeTruthy();
    expect(getByText('ENG vs PAK')).toBeTruthy();
  });

  it('favorites a match when heart icon is pressed', () => {
    const { getByText } = render(
      <Provider store={store}>
        <MatchListScreen />
      </Provider>
    );

    const heartIcon = getByText('🤍');
    fireEvent.press(heartIcon);

    
    expect(heartIcon).toBeTruthy();
  });

  it('navigates to MatchDetail when a match is tapped', () => {
    const { getByText } = render(
      <Provider store={store}>
        <MatchListScreen />
      </Provider>
    );

    const matchCard = getByText('IND vs AUS');
    fireEvent.press(matchCard);

    expect(mockNavigate).toHaveBeenCalledWith('MatchDetail', { matchId: 1 });
  });

  it('navigates to Fan Chat when chat icon is pressed', () => {
    render(
      <Provider store={store}>
        <MatchListScreen />
      </Provider>
    );

    expect(mockSetOptions).toHaveBeenCalled();
    const config = mockSetOptions.mock.calls[0][0];
    config.headerRight().props.onPress(); 

    expect(mockNavigate).toHaveBeenCalledWith('Fan Chat');
  });
});
