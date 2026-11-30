colors = {
    "fill": {
        "red": "#ff6666",
        "coral": "#ff9966",
        "orange": "#ffc266",
        "yellow": "#ffe766",
        "lime": "#87e65c",
        "green": "#71bf4d",
        "blue": "#6696ff",
        "purple": "#9966ff",
        "magenta": "#fc66ff",
        "tan": "#ffccb3",
        "navy": "#4d71bf",
        "brown": "#bf734d",
        "maroon": "#bf4d4d",
        "burgundy": "#bf4d76",
        "pink": "#ff66af",
        "cyan": "#5ce6e6",
        "mint": "#5ce693",
        "black": "#333333",
        "gray": "#bfbfbf",
        "white": "#f2f2f2"
    },
    "outline": {
        "red": "#bf4d4d",
        "coral": "#bf734d",
        "orange": "#bf914d",
        "yellow": "#bfad4d",
        "lime": "#62a642",
        "green": "#4b8033",
        "blue": "#4d71bf",
        "purple": "#734dbf",
        "magenta": "#bd4dbf",
        "tan": "#bf9986",
        "navy": "#334b80",
        "brown": "#804d33",
        "maroon": "#803333",
        "burgundy": "#80334f",
        "pink": "#bf4d84",
        "cyan": "#4dbfbf",
        "mint": "#4dbf7a",
        "black": "#262626",
        "gray": "#999999",
        "white": "#bfbfbf"
    }
}

playerColors = ['red', 'coral', 'orange', 'yellow', 'lime', 'green', 'mint', 'cyan', 'blue', 'navy', 'purple', 'pink', 'magenta', 'burgundy', 'maroon', 'brown', 'tan', 'white', 'gray', 'black']
for (let color of playerColors) {
    document.documentElement.style.setProperty(`--${color}`, colors.fill[color])
    document.documentElement.style.setProperty(`--${color}-outline`, colors.outline[color])
}

function toHex(num) {
    return Math.round(clamp(num, 0, 1)*255).toString(16).padStart(2, "0")
}

function interpolateColors(color1, color2, weight) {
    weight = Math.max(0, Math.min(1, weight))
    
    const r1 = parseInt(color1.slice(1,3),16)
    const g1 = parseInt(color1.slice(3,5),16)
    const b1 = parseInt(color1.slice(5,7),16)
    
    const r2 = parseInt(color2.slice(1,3),16)
    const g2 = parseInt(color2.slice(3,5),16)
    const b2 = parseInt(color2.slice(5,7),16)
    
    const r = Math.round(r1+(r2-r1)*weight)
    const g = Math.round(g1+(g2-g1)*weight)
    const b = Math.round(b1+(b2-b1)*weight)
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}