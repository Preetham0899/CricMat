import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchPlayerStats } from '../api/playerApi';
import {
  fetchPlayerStatsRequest,
  fetchPlayerStatsSuccess,
  fetchPlayerStatsFailure,
} from './playerSlice';
function* handleFetchPlayerStats(action) {
  const playerId = action.payload;
  try {
    console.log('[SAGA] fetchPlayerStats start', playerId);               
    const data = yield call(fetchPlayerStats, playerId);
    console.log('[SAGA] fetchPlayerStats success', !!data);               
    yield put(fetchPlayerStatsSuccess({ playerId, data }));
  } catch (e) {
    console.log('[SAGA] fetchPlayerStats error', e?.message);             
    yield put(fetchPlayerStatsFailure(e?.message || 'Error'));
  }
}

export function* watchPlayerSagas() {
  yield takeLatest(fetchPlayerStatsRequest.type, handleFetchPlayerStats);
}
