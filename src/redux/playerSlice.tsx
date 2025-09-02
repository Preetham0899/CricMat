import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  byId: {},      
  loading: false,
  error: null,
  lastPlayerId: null,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    fetchPlayerStatsRequest(state, action) {
      state.loading = true;
      state.error = null;
      state.lastPlayerId = action.payload; // playerId
    },
    fetchPlayerStatsSuccess(state, action) {
      const { playerId, data } = action.payload;
      state.loading = false;
      state.byId[playerId] = data;
    },
    fetchPlayerStatsFailure(state, action) {
      state.loading = false;
      state.error = action.payload || 'Failed to fetch player stats';
    },
    // optional: clear cache
    clearPlayerStats(state) {
      state.byId = {};
      state.error = null;
      state.loading = false;
      state.lastPlayerId = null;
    },
  },
});

export const {
  fetchPlayerStatsRequest,
  fetchPlayerStatsSuccess,
  fetchPlayerStatsFailure,
  clearPlayerStats,
} = playerSlice.actions;

export default playerSlice.reducer;
