
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import LoginScreen from '../src/screens/LoginScreen';
import { NavigationContainer } from '@react-navigation/native';

//  Mock Firebase Auth
const mockSignIn = jest.fn(() => Promise.resolve({ user: { email: 'test@example.com' } }));

jest.mock('@react-native-firebase/auth', () => () => ({
  signInWithEmailAndPassword: mockSignIn,
}));

//  Mock Alert
jest.spyOn(Alert, 'alert');

//  Wrap with NavigationContainer since screen uses useNavigation
const renderWithNavigation = (ui: React.ReactElement) => {
  return render(<NavigationContainer>{ui}</NavigationContainer>);
};

describe('LoginScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks(); // Reset between tests
  });

  it('renders all inputs and buttons', () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(<LoginScreen />);
    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByText('Login')).toBeTruthy();
    expect(getByText('Sign in with Google')).toBeTruthy();
    expect(getByText('Register')).toBeTruthy();
  });

  it('shows error when login button is pressed with empty fields', async () => {
    const { getByText } = renderWithNavigation(<LoginScreen />);

    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Validation Error', 'Please enter both email and password.');
    });
  });

  it('successfully calls Firebase login with valid inputs', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(<LoginScreen />);

    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });
});
