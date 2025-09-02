import { call, put, takeLatest } from 'redux-saga/effects';
import {
  fetchLiveMatchesRequest,
  fetchLiveMatchesSuccess,
  fetchLiveMatchesFailure,
  fetchUpcomingMatchesRequest,
  fetchUpcomingMatchesSuccess,
  fetchUpcomingMatchesFailure,
  fetchMatchInfoRequest,
  fetchMatchInfoSuccess,
  fetchMatchInfoFailure,
  fetchScorecardRequest,
  fetchScorecardSuccess,
  fetchScorecardFailure,
  fetchCommentaryRequest,
  fetchCommentarySuccess,
  fetchCommentaryFailure,
} from './matchSlice';

import {
  fetchLiveMatches,
  fetchUpcomingMatches,
  fetchMatchInfoById,
  fetchInningDetails,
  fetchMatchCommentary,
} from '../api/cricketApi';

function* handleFetchLiveMatches() {
  try {
    const data = yield call(fetchLiveMatches);
    yield put(fetchLiveMatchesSuccess(data));
  } catch (error) {
    yield put(fetchLiveMatchesFailure(error.message));
  }
}

function* handleFetchUpcomingMatches() {
  try {
    const data = yield call(fetchUpcomingMatches);
    yield put(fetchUpcomingMatchesSuccess(data));
  } catch (error) {
    yield put(fetchUpcomingMatchesFailure(error.message));
  }
}

function* handleFetchMatchInfo(action) {
  try {
    const data = yield call(fetchMatchInfoById, action.payload);
    yield put(fetchMatchInfoSuccess(data));
  } catch (error) {
    yield put(fetchMatchInfoFailure(error.message));
  }
}

function* handleFetchScorecard(action) {
  try {
    const { matchId, inningNumber } = action.payload;
    const data = yield call(fetchInningDetails, matchId, inningNumber);
    yield put(fetchScorecardSuccess(data));
  } catch (error) {
    yield put(fetchScorecardFailure(error.message));
  }
}

function* handleFetchCommentary(action) {
  try {
    const { matchId, inningNumber } = action.payload;
    const data = yield call(fetchMatchCommentary, matchId, inningNumber);
    yield put(fetchCommentarySuccess(data.commentaries || []));
  } catch (error) {
    yield put(fetchCommentaryFailure(error.message));
  }
}
export function* watchMatchSagas() {
  yield takeLatest(fetchLiveMatchesRequest.type, handleFetchLiveMatches);
  yield takeLatest(fetchUpcomingMatchesRequest.type, handleFetchUpcomingMatches);
  yield takeLatest(fetchMatchInfoRequest.type, handleFetchMatchInfo);
  yield takeLatest(fetchScorecardRequest.type, handleFetchScorecard);
  yield takeLatest(fetchCommentaryRequest.type, handleFetchCommentary);
}
