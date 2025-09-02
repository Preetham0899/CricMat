import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import ProfileScreen from '../src/screens/ProfileScreen';

jest.mock('@react-native-firebase/auth', () => ({
  __esModule: true,
  default: () => ({
    currentUser: {
      uid: 'testUserId',
      email: 'test@example.com',
    },
  }),
}));

jest.mock('@react-native-firebase/firestore', () => {
  const onSnapshot = jest.fn((callback) => {
    const mockSnapshot = {
      docs: [
        {
          data: () => ({
            matchId: 'match_1',
            short_title: 'IND vs AUS',
            logoA: 'https://example.com/ind.png',
            logoB: 'https://example.com/aus.png',
            status_note: 'Match Ended',
          }),
        },
        {
          data: () => ({
            matchId: 'match_2',
            short_title: 'ENG vs PAK',
            logoA: 'https://example.com/eng.png',
            logoB: 'https://example.com/pak.png',
            status_note: 'Upcoming Match',
          }),
        },
      ],
    };

    setTimeout(() => callback(mockSnapshot), 0);

    return jest.fn(); // mock unsubscribe
  });

  const collection = jest.fn(() => ({
    doc: jest.fn(() => ({
      collection: jest.fn(() => ({
        onSnapshot,
      })),
    })),
  }));

  return () => ({ collection });
});

describe('ProfileScreen', () => {
  it('renders favorite matches', async () => {
    const { getByText } = render(<ProfileScreen />);

    await waitFor(() => {
      expect(getByText('IND vs AUS')).toBeTruthy();
      expect(getByText('ENG vs PAK')).toBeTruthy();
      expect(getByText('Match Ended')).toBeTruthy();
      expect(getByText('Upcoming Match')).toBeTruthy();
    });
  });
});
