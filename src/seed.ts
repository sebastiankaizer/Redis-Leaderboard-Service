import redis from './redisClient';
import { updateScore } from './leaderboardService';

const seedData = async () => {
    console.log('🌱 Generating 1,000 players...');
    
    const pipeline = redis.pipeline(); // Pipeline biar super cepat (batching)

    for (let i = 1; i <= 1000; i++) {
        const user = `Player_${i}`;
        const score = Math.floor(Math.random() * 5000); // Skor acak 0-5000
        pipeline.zadd('global_rank', score, user);
    }

    await pipeline.exec();
    console.log('✅ Seeding complete! 1,000 players added.');
    process.exit();
};

seedData();