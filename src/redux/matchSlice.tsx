import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  liveMatches: [],
  upcomingMatches: [],
  matchInfo: null,
  scorecard: [],
  commentary: [],
  loading: false,
  error: null,
  refreshing: false,
  loadingMore: false,
  page: 1,
};

const matchSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    
    fetchLiveMatchesRequest: () => {},
    fetchLiveMatchesSuccess: (state, action) => {
      state.liveMatches = action.payload;
    },
    fetchLiveMatchesFailure: (state, action) => {
      state.error = action.payload;
    },

   
    fetchUpcomingMatchesRequest: () => {},
    fetchUpcomingMatchesSuccess: (state, action) => {
      state.upcomingMatches = action.payload;
    },
    fetchUpcomingMatchesFailure: (state, action) => {
      state.error = action.payload;
    },

    
    fetchMatchInfoRequest: () => {},
    fetchMatchInfoSuccess: (state, action) => {
      state.matchInfo = action.payload;
    },
    fetchMatchInfoFailure: (state, action) => {
      state.error = action.payload;
    },

    
    fetchScorecardRequest: () => {},
    fetchScorecardSuccess: (state, action) => {
      state.scorecard = action.payload;
    },
    fetchScorecardFailure: (state, action) => {
      state.error = action.payload;
    },

    
    fetchCommentaryRequest: () => {},
    fetchCommentarySuccess: (state, action) => {
      state.commentary = action.payload;
    },
    fetchCommentaryFailure: (state, action) => {
      state.error = action.payload;
    },

    
    setRefreshing: (state, action) => {
      state.refreshing = action.payload;
    },
    setLoadingMore: (state, action) => {
      state.loadingMore = action.payload;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
});

export const {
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
  setRefreshing,
  setLoadingMore,
  setPage,
} = matchSlice.actions;

export default matchSlice.reducer;
