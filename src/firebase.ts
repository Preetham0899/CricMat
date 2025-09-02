
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const app = initializeApp({}); // Firebase picks config from native file

const auth = getAuth(app);

export { auth };
