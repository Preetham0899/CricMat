import axios from 'axios';

const cricketApi = axios.create({
  baseURL: 'https://cricket-live-line-advance.p.rapidapi.com',
  headers: {
    'X-RapidAPI-Key': '6b64f432a6msh5a299131da1b01dp1d420bjsnc1d9d8a469fe',
    'X-RapidAPI-Host': 'cricket-live-line-advance.p.rapidapi.com',
  },
});

export const fetchLiveMatches = async () => {
  const response = await cricketApi.get('/matches', {
    params: {
      status: 3,
      per_paged: 50,
      paged: 1,
      highlight_live_matches: 1,
    },
  });
  return response.data.response.items;
};

export const fetchUpcomingMatches = async () => {
  const response = await cricketApi.get('/matches', {
    params: {
      status: 1,
      per_paged: 50,
      paged: 1,
    },
  });
  return response.data.response.items;
};

export const fetchMatchInfoById = async (matchId) => {
  const response = await cricketApi.get(`/matches/${matchId}/info`);
  return response.data.response;
};

export const fetchMatchCommentary = async (matchId, inningNumber) => {
  if (!matchId || !inningNumber) throw new Error('matchId or inningNumber missing');
  const response = await cricketApi.get(`/matches/${matchId}/innings/${inningNumber}/commentary`);
  return response.data?.response || {};
};

export const fetchInningDetails = async (matchId, inningNumber) => {
  const response = await cricketApi.get(`/matches/${matchId}/innings/${inningNumber}/commentary`);
  return response.data.response.inning?.batsmen || [];
};

export default cricketApi;
