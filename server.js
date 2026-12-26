require("dotenv").config()

const app = require("./src/app")
const redisClient = require("./src/redisClient")


const port = Number.parseInt(process.env.PORT ,10) || 3000




const startServer = async () => {
    await redisClient.connect()

    app.listen(port , () => {
        console.log(`Server is running on http://localhost:${port}`)
        console.log("Health : GET /health")
        console.log("Leaderboard : GET /api/leaderboard")
    })
}


startServer().catch((error) => {
    console.error(`Server Error: ${error.message}`)
    process.exit(1)
})