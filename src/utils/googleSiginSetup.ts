import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId: '369117992482-6ihdu9366qbkkhogm280kupn9h72urif.apps.googleusercontent.com', 
  });
};
