import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import ScorecardTab from '../src/screens/ScorecardTab';
import { fetchScorecardRequest } from '../src/redux/matchSlice';


const mockStore = configureStore([]);

const renderWithStore = (store, matchInfo) => {
  return render(
    <Provider store={store}>
      <ScorecardTab matchInfo={matchInfo} />
    </Provider>
  );
};

describe('ScorecardTab', () => {
  const matchInfo = {
    match_id: 'match_1',
    latest_inning_number: 1,
  };

  it('dispatches fetchScorecardRequest on mount', () => {
    const store = mockStore({
      matches: { scorecard: [], loading: false, error: null },
    });

    renderWithStore(store, matchInfo);

    const actions = store.getActions();
    expect(actions).toContainEqual(
      fetchScorecardRequest({ matchId: 'match_1', inningNumber: 1 })
    );
  });

  it('shows loading indicator when loading is true', () => {
    const store = mockStore({
      matches: { scorecard: [], loading: true, error: null },
    });

    const { getByTestId } = renderWithStore(store, matchInfo);
    expect(getByTestId('ActivityIndicator')).toBeTruthy();
  });

  it('displays error message when error exists', () => {
    const store = mockStore({
      matches: { scorecard: [], loading: false, error: 'Some error' },
    });

    const { getByText } = renderWithStore(store, matchInfo);
    expect(getByText('Some error')).toBeTruthy();
  });

  it('renders scorecard when data exists', async () => {
    const store = mockStore({
      matches: {
        scorecard: [
          {
            batsman_id: '1',
            name: 'Virat Kohli',
            role_str: 'Batsman',
            runs: 80,
            balls_faced: 55,
            strike_rate: 145.45,
            how_out: 'Bowled',
          },
        ],
        loading: false,
        error: null,
      },
    });

    const { getByText } = renderWithStore(store, matchInfo);

    await waitFor(() => {
      expect(getByText('Virat Kohli - Batsman')).toBeTruthy();
      expect(getByText('Runs: 80 | Balls: 55 | SR: 145.45')).toBeTruthy();
      expect(getByText('Bowled')).toBeTruthy();
    });
  });
});
