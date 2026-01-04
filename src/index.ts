import express from 'express';
import cors from 'cors';
import { updateScore, getTopPlayers, getUserRank } from './leaderboardService';

const app = express();
app.use(express.json());
app.use(cors());

// API 1: Submit Score (Upsert)
app.post('/api/score', async (req, res) => {
    const { username, score } = req.body;
    if (!username || score === undefined) {
         res.status(400).json({ error: 'Username dan Score wajib diisi' });
         return;
    }
    await updateScore(username, score);
    res.json({ success: true, message: 'Score updated!' });
});

// API 2: Get Leaderboard
app.get('/api/leaderboard', async (req, res) => {
    const top = await getTopPlayers(10); // Ambil Top 10
    res.json(top);
});

// API 3: Get My Rank
app.get('/api/rank/:username', async (req, res) => {
    const data = await getUserRank(req.params.username);
    if (!data) {
        res.status(404).json({ error: 'User not found' });
        return;
    }
    res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Leaderboard Service running on port ${PORT}`);
});