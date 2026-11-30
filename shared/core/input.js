mouseX = 0
mouseY = 0
lastMouseX = 0
lastMouseY = 0

keys = {}

addEventListener('mousemove', e => {
    let k = canvas.width/innerWidth
    mouseX = e.clientX*k-canvas.width/2
    mouseY = e.clientY*k-canvas.height/2
})
addEventListener('mousedown', e => {
    keys[`mouse${e.button}`] = true
})
addEventListener('mouseup', e => {
    keys[`mouse${e.button}`] = false
})
addEventListener('contextmenu', e => e.preventDefault())

let scrollTimeout
addEventListener('wheel', (e) => {
    if (e.target.closest('[data-scrollable]')) return
    e.preventDefault()

    if (e.deltaY < 0) keys['scrollup'] = true
    if (e.deltaY > 0) keys['scrolldown'] = true

    clearTimeout(scrollTimeout)
    scrollTimeout = setTimeout(() => {
        keys['scrollup'] = false
        keys['scrolldown'] = false
    }, 33.33)
})

addEventListener('keydown', e => {
    if (e.target.matches?.('input, textarea, select') || e.target.isContentEditable) return
    let key = e.key.toLowerCase()
    inputMethod = 'keyboard'
    keys[key] = true
    if(['Tab'].includes(e.key)) {
        e.preventDefault()
    }
})
addEventListener('keyup', e => {
    let key = e.key.toLowerCase()
    keys[key] = false
})

function clearInputState() {
    keys = {}
}
addEventListener('blur', () => clearInputState())
document.addEventListener('visibilitychange', () => {if (document.hidden) clearInputState()})

function isKeyPressed(key) { // may rename to isPressed() or isKeyDown() or smth?
    return keys[key.toLowerCase()] == true
}

function isBindPressed(keybind) {
    return keybind.some(k => keys[k])
}

function formatBinds(binds) {
    if (!Array.isArray(binds) || !binds.length) return '[missing]'
    return binds.map(b => {
        switch (b) {
            case 'mouse0': return 'left mouse'
            case 'mouse1': return 'middle mouse'
            case 'mouse2': return 'right mouse'
            case 'scrollup': return 'scroll up'
            case 'scrolldown': return 'scroll down'
            case ' ': return 'space'
            case 'control': return 'ctrl'
            case 'arrowup': return 'up'
            case 'arrowdown': return 'down'
            case 'arrowleft': return 'left'
            case 'arrowright': return 'right'
            default: return b.length == 1 ? b.toUpperCase() : b.toLowerCase()
        }
    }).join('/')
}