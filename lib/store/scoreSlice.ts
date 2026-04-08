import { createSlice } from '@reduxjs/toolkit';

interface ScoreState {
  teamA: number;
  teamB: number;
}

const initialState: ScoreState = {
  teamA: 0,
  teamB: 0,
};

// dispatch(incrementA()) => {type: 'score/incrementA'}
// => score.Slice.reducer(state, action) => incrementA => state.teamA += 1
const scoreSlice = createSlice({
  name: 'score',
  initialState,
  reducers: {
    incrementA: (state) => {
      state.teamA += 1;
    },
    decrementA: (state) => {
      if (state.teamA > 0) {
        state.teamA -= 1;
      }
    },
    resetA: (state) => {
      state.teamA = 0;
    },
    incrementB: (state) => {
      state.teamB += 1;
    },
    decrementB: (state) => {
      if (state.teamB > 0) {
        state.teamB -= 1;
      }
    },
    resetB: (state) => {
      state.teamB = 0;
    },
    resetAll: (state) => {
      state.teamA = 0;
      state.teamB = 0;
    }
  },
});

export const {
  incrementA,
  decrementA,
  resetA,
  incrementB,
  decrementB,
  resetB,
  resetAll,
} = scoreSlice.actions;

export default scoreSlice.reducer;
