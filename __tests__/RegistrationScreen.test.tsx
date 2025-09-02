import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import RegisterScreen from '../src/screens/RegistrationScreen';
import { Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

// Mock Firebase
const mockRegister = jest.fn(() => Promise.resolve());

jest.mock('@react-native-firebase/auth', () => {
  return () => ({
    createUserWithEmailAndPassword: mockRegister,
  });
});

// Mock Alert
jest.spyOn(Alert, 'alert');

// Utility to wrap screen with NavigationContainer
const renderWithNavigation = (component: React.ReactElement) => {
  return render(<NavigationContainer>{component}</NavigationContainer>);
};

describe('RegisterScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all inputs and buttons', () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(<RegisterScreen />);

    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByPlaceholderText('Confirm Password')).toBeTruthy();
    expect(getByText('Register')).toBeTruthy();
  });

  it('shows error when any field is empty', async () => {
    const { getByText } = renderWithNavigation(<RegisterScreen />);
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Validation Error',
        'Please fill in all fields.'
      );
    });
  });

  it('shows error when passwords do not match', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(<RegisterScreen />);

    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.changeText(getByPlaceholderText('Confirm Password'), 'password321');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith(
        'Password Mismatch',
        'Passwords do not match.'
      );
    });
  });

  it('registers user with valid inputs', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(<RegisterScreen />);

    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.changeText(getByPlaceholderText('Confirm Password'), 'password123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });
});
