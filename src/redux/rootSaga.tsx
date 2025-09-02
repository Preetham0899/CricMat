import { all } from 'redux-saga/effects';
import { watchMatchSagas } from './matchSaga';

export default function* rootSaga() {
  yield all([watchMatchSagas()]);
}
