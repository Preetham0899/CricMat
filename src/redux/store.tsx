import { configureStore } from '@reduxjs/toolkit';

const createSagaMiddleware = require('redux-saga').default;

import matchReducer from './matchSlice';
import rootSaga from './rootSaga';
import playerReducer from './playerSlice'; 
const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    matches: matchReducer,
    player: playerReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
