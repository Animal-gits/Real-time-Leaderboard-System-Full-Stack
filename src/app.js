const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())



//import routes
const leaderboardRouter = require("./leaderboard/leader.routes")

//routes use

app.use("/api/v1/leaderboard" , leaderboardRouter)

app.use((req , res) => {
    res.status(404).json({
        success: false,
        error: `${req.method} ${req.path} Not Found!`
    })
})

app.use((error , req , res ,next) => {
    console.log(error)
    res.status(500).status({
        success: false,
        message:"Internal Server Error"
    })
})
module.exports = app