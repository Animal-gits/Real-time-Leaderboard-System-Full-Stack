const Redis = require("ioredis")

const redisHost = process.env.REDIS_HOST || "127.0.0.1"
const redisPort = Number.parseInt(process.env.REDIS_PORT) || 6397


const redis = new Redis({
    host: redisHost,
    port: redisPort
})
