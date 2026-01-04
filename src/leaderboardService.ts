import redis from './redisClient';

const LEADERBOARD_KEY = 'global_rank';

// 1. Update Score (Jika user belum ada, otomatis dibuat. Jika sudah ada, update skornya)
export const updateScore = async (username: string, score: number) => {
  // ZADD: Menambahkan member ke sorted set.
  // Jika username sama masuk lagi, skor akan ditimpa/diupdate.
  await redis.zadd(LEADERBOARD_KEY, score, username);
  return { username, newScore: score };
};

// 2. Get Top Players (Misal: Top 100)
export const getTopPlayers = async (limit: number = 10) => {
  // ZREVRANGE: Mengambil range data dari skor TERTINGGI ke TERENDAH
  // WITHSCORES: Agar yang dikembalikan bukan cuma nama, tapi juga skornya
  const result = await redis.zrevrange(LEADERBOARD_KEY, 0, limit - 1, 'WITHSCORES');
  
  // Format hasil dari array flat [name, score, name, score] jadi object cantik
  const formatted = [];
  for (let i = 0; i < result.length; i += 2) {
    formatted.push({
      rank: (i / 2) + 1,
      username: result[i],
      score: parseInt(result[i + 1]),
    });
  }
  return formatted;
};

// 3. Get Specific User Rank
export const getUserRank = async (username: string) => {
  // ZREVRANK: Mencari urutan ranking (0-based) dari atas
  const rank = await redis.zrevrank(LEADERBOARD_KEY, username);
  const score = await redis.zscore(LEADERBOARD_KEY, username);

  if (rank === null || score === null) return null;

  return {
    username,
    rank: rank + 1, // Tambah 1 karena index mulai dari 0
    score: parseInt(score)
  };
};