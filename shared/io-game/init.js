const canvas = document.getElementById('game')
const ctx = canvas.getContext('2d')

addEventListener('resize', resize)
function resize() {
    canvas.width = Math.round(innerWidth*devicePixelRatio*settings.resolutionScale)
    canvas.height = Math.round(innerHeight*devicePixelRatio*settings.resolutionScale)

    scale = Math.max(canvas.width/(fov*16/9), canvas.height/fov)
    uiScale = Math.max(innerWidth, innerHeight*16/9)/1920*settings.uiScale

    document.documentElement.style.setProperty('--ui', uiScale)
    ctx.setTransform(scale, 0, 0, scale, canvas.width/2, canvas.height/2)
}

function loadDefaults() {
    fov = 360
    scale = 1
    uiScale = 1
    
    server = null
    servers = {}
    invalidServers = {}
    prev = null
    curr = null
    lobby = {
        id: null,
        config: {},
        tick: -1,
        running: false,
        closing: false,
        state: 0,
        tps: 0,
        player: [],
    }
    settings = {
        uiScale: 1,
        volume: 1,
        animationTime: 1,
        spinTime: 1,
        showLeaderboard: true,
        showMinimap: true,
        resolutionScale: 0.75,
        imageScaling: 'auto',
        smoothing: 'predict',
        showPerformanceActivation: 'toggle',
        showDebugActivation: 'toggle',
        renderDebugActivation: 'toggle',
    }
    keybinds = {
        showPerformance: ['f'],
        showDebug: ['i'],
        renderDebug: ['o'],
        toggleSettings: ['escape'],
        toggleChangelog: ['tab'],
        toggleLeaderboard: ['p'],
        toggleMinimap: ['m'],
        spectate: ['h'],
        spectateUp: ['w'],
        spectateLeft: ['a'],
        spectateDown: ['s'],
        spectateRight: ['d'],
    }
    playerSlot = -1
    playerColor = 'red'
    unlockedColors = []
    remainingColors = []
    coins = 0
    colorPrice = Infinity
    settingsPage = 0
    changelogOpen = false
    performanceOpen = false
    debugOpen = false
    renderDebugOpen = false
    menuBgX = 0
    menuBgY = 0
    cameraX = 0
    cameraY = 0
    cameraTargetX = 0
    cameraTargetY = 0
    cameraSpeed = 0
    deathScreenOpacity = 0
    inputTimer = 0
    scene = 0
    ws = null
    fpsAvg = 0
    frameMs = 0
    frameMsAvg = 0
    frameMsSum = 0
    jsMs = 0
    jsMsAvg = 0
    jsMsSum = 0
    sampleCount = 0
    sampleWindow = performance.now()
}