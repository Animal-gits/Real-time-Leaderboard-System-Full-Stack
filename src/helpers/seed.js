const redisClient = require("../redisClient")

const LEADERBOARD_KEY = process.env.LEADERBOARD_KEY || "game:leaderboard"
const PLAYER_META_PREFIX = process.env.PLAYER_META_PREFIX || "player:meta:"
const PLAYER_META_TTL_SECONDS = 60 * 60 * 24 * 30

const PLAYERS = [
    { username: "DragonSlayer99", score: 982_450, country: "US", tier: "Legend", avatar: "dragon" },
    { username: "NightHawkX", score: 874_320, country: "UK", tier: "Legend", avatar: "hawk" },
    { username: "PixelWizard", score: 761_880, country: "DE", tier: "Diamond", avatar: "wizard" },
    { username: "ShadowByteZ", score: 698_540, country: "JP", tier: "Diamond", avatar: "shadow" },
    { username: "StormRider_77", score: 623_100, country: "BR", tier: "Diamond", avatar: "storm" },
    { username: "IronPhoenix", score: 574_390, country: "CA", tier: "Platinum", avatar: "phoenix" },
    { username: "GhostSniper", score: 512_760, country: "KR", tier: "Platinum", avatar: "ghost" },
    { username: "CyberNovaX", score: 448_210, country: "AU", tier: "Platinum", avatar: "nova" },
    { username: "TurboFalcon", score: 389_570, country: "FR", tier: "Gold", avatar: "falcon" },
    { username: "VoidWalker", score: 331_090, country: "IN", tier: "Gold", avatar: "void" },
    { username: "QuantumKnight", score: 278_640, country: "MX", tier: "Gold", avatar: "knight" },
    { username: "NeonViper", score: 224_380, country: "IT", tier: "Silver", avatar: "viper" },
    { username: "BlazeRunner", score: 178_950, country: "ES", tier: "Silver", avatar: "runner" },
    { username: "FrostByteX", score: 143_200, country: "SE", tier: "Silver", avatar: "frost" },
    { username: "LuckyStrike", score: 112_870, country: "NL", tier: "Silver", avatar: "lucky" },
    { username: "ArcaneHunter", score: 87_430, country: "PL", tier: "Bronze", avatar: "hunter" },
    { username: "TitanCrusher", score: 62_150, country: "RU", tier: "Bronze", avatar: "titan" },
    { username: "CrimsonBlade", score: 41_800, country: "TR", tier: "Bronze", avatar: "blade" },
    { username: "SilverArrow", score: 23_490, country: "AR", tier: "Iron", avatar: "arrow" },
    { username: "NovicePawn", score: 8_120, country: "EG", tier: "Iron", avatar: "pawn" },
];


function getMetaKey(username){
    return `${PLAYER_META_PREFIX}${username}`
}



