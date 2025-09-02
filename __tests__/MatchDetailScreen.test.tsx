import React from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import MatchDetailScreen from '../src/screens/MatchDetailScreen';
import { NavigationContainer } from '@react-navigation/native';

const mockStore = configureStore([]);

describe('MatchDetailScreen', () => {
  let store: any;

  const mockMatchInfo = {
    teams: {
      a: { name: 'India' },
      b: { name: 'Australia' },
    },
    venue: 'Wankhede Stadium',
    score: '250/6',
  };

  beforeEach(() => {
    store = mockStore({
      matches: {
        matchInfo: mockMatchInfo,
        loading: false,
        error: null,
      },
    });
  });

  it('renders MatchDetailScreen with tabs when matchInfo exists', () => {
    const route = { params: { matchId: 123 } };

    const { getAllByText } = render(
      <Provider store={store}>
        <NavigationContainer>
          <MatchDetailScreen route={route} />
        </NavigationContainer>
      </Provider>
    );

    // Use getAllByText to avoid multiple element error
    expect(getAllByText('Scorecard').length).toBeGreaterThan(0);
    expect(getAllByText('Commentary').length).toBeGreaterThan(0);
  });

  it('shows error if matchId is missing', () => {
    const route = { params: {} };

    const { getByText } = render(
      <Provider store={store}>
        <NavigationContainer>
          <MatchDetailScreen route={route} />
        </NavigationContainer>
      </Provider>
    );

    expect(getByText('matchId is missing or invalid')).toBeTruthy();
  });

  it('shows loading spinner when loading is true', () => {
    store = mockStore({
      matches: {
        matchInfo: null,
        loading: true,
        error: null,
      },
    });

    const route = { params: { matchId: 123 } };

    const { getByTestId } = render(
      <Provider store={store}>
        <NavigationContainer>
          <MatchDetailScreen route={route} />
        </NavigationContainer>
      </Provider>
    );

    expect(getByTestId('ActivityIndicator')).toBeTruthy();
  });

  it('shows error message when error exists', () => {
    store = mockStore({
      matches: {
        matchInfo: null,
        loading: false,
        error: 'Something went wrong',
      },
    });

    const route = { params: { matchId: 123 } };

    const { getByText } = render(
      <Provider store={store}>
        <NavigationContainer>
          <MatchDetailScreen route={route} />
        </NavigationContainer>
      </Provider>
    );

    expect(getByText('Something went wrong')).toBeTruthy();
  });

  it('shows fallback message if matchInfo is null', () => {
    store = mockStore({
      matches: {
        matchInfo: null,
        loading: false,
        error: null,
      },
    });

    const route = { params: { matchId: 123 } };

    const { getByText } = render(
      <Provider store={store}>
        <NavigationContainer>
          <MatchDetailScreen route={route} />
        </NavigationContainer>
      </Provider>
    );

    expect(getByText('Match Info not found')).toBeTruthy();
  });
});
