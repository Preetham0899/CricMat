// __tests__/CommentaryTab.test.tsx

import React from 'react';
import { render } from '@testing-library/react-native';
import CommentaryTab from '../src/screens/CommentaryTab';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

const mockStore = configureStore([]);

const mockMatchInfo = {
  match_id: '12345',
  latest_inning_number: 1,
};

describe('CommentaryTab', () => {
  it('shows loading indicator when loading is true', () => {
    const store = mockStore({
      matches: {
        commentary: [],
        loading: true,
        error: null,
      },
    });

    const { getByTestId } = render(
      <Provider store={store}>
        <CommentaryTab matchInfo={mockMatchInfo} />
      </Provider>
    );

    expect(getByTestId('ActivityIndicator')).toBeTruthy();
  });

  it('shows error message when error exists', () => {
    const store = mockStore({
      matches: {
        commentary: [],
        loading: false,
        error: 'Failed to load commentary',
      },
    });

    const { getByText } = render(
      <Provider store={store}>
        <CommentaryTab matchInfo={mockMatchInfo} />
      </Provider>
    );

    expect(getByText('Failed to load commentary')).toBeTruthy();
  });

  it('shows fallback message when commentary is empty', () => {
    const store = mockStore({
      matches: {
        commentary: [],
        loading: false,
        error: null,
      },
    });

    const { getByText } = render(
      <Provider store={store}>
        <CommentaryTab matchInfo={mockMatchInfo} />
      </Provider>
    );

    expect(getByText('No commentary available')).toBeTruthy();
  });

  it('renders commentary list when data exists', () => {
    const store = mockStore({
      matches: {
        commentary: [
          { text: 'Ball 1: Great delivery!' },
          { text: 'Ball 2: Hit for a six!' },
        ],
        loading: false,
        error: null,
      },
    });

    const { getByText } = render(
      <Provider store={store}>
        <CommentaryTab matchInfo={mockMatchInfo} />
      </Provider>
    );

    expect(getByText('Ball 1: Great delivery!')).toBeTruthy();
    expect(getByText('Ball 2: Hit for a six!')).toBeTruthy();
  });
});
