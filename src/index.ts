import express from "express"
import Redis from "ioredis"

const app = express()
app.use(express.json())

const redis = new Redis('redis://localhost:6379')

const channel = "leaderboard"

// add user to contest
app.post('/participate', async (req, res) => {
    const { name } = req.body;

    const exist = await redis.zscore(channel, name)

    if (exist != null) {
        res.status(400).json({
            message: `${name} already registered in contest`
        })
    }

    await redis.zadd(channel, 0, name)

    res.json({
        message: `${name} added to contest`
    })
})


// increase a user score by 10
app.post('/leaderboard/score', async (req, res) => {
    const { name } = req.body;

    await redis.zincrby(channel, 10, name)

    res.json({
        message: "Score increased",
    })
})

// get rank of top 10 users with score
app.get('/leaderboard', async (req, res) => {
    const board = await redis.zrevrange(channel, 0, 9, "WITHSCORES");

    res.json({
        data: board
    })
})

app.get("/leaderboard/reset", async (req, res) => {
    await redis.zremrangebyrank(channel, 0, -1)
    res.json({
        message: "Leaderboard back to reset!"
    })
})

// get a specific user rank
app.get("/leaderboard/:name", async (req, res) => {
    const name = req.params.name;

    const resp = await redis.zrevrank(channel, name)

    res.status(200).json({
        data: resp! + 1
    })
})

app.listen(3000, () => {
    console.log(`App running on port 3000`)
})