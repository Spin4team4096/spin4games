
function startFrame(now) {
    frameStart = performance.now()
    frameMs = now-lastFrame
    dt = Math.min(frameMs/1000*30, 1.5)
    lastFrame = now
}

function endFrame(now) {
    frameMsSum += frameMs
    jsMs = performance.now()-frameStart
    jsMsSum += jsMs
    sampleCount++
    if (now-sampleWindow >= 1000) {
        fpsAvg = sampleCount*1000/(now-sampleWindow)
        frameMsAvg = frameMsSum/sampleCount
        jsMsAvg = jsMsSum/sampleCount
        frameMsSum = jsMsSum = sampleCount = 0
        sampleWindow = now
    }
}