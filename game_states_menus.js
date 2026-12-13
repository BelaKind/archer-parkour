function playing() {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.fillStyle = '#a4e4fc'
    c.fillRect(0, 0, canvas.width, canvas.height)
    c.save()
    c.scale(game.camera.scale, game.camera.scale)
    // c.translate(Math.min(game.camera.scroll_x, -500) +500, game.camera.scroll_y + 300)
    let level_width = assets_loader.assets['level_template'].naturalWidth*game.current_level.width
    let level_height = assets_loader.assets['level_template'].naturalHeight*game.current_level.height
    let view_width = canvas.width/game.camera.scale
    let view_height = canvas.height/game.camera.scale
    let max_scroll_x = -view_width/2
    let min_scroll_x = -(level_width - view_width/2)
    let max_scroll_y = -view_height/2
    let min_scroll_y = -(level_height - view_height/2)
    c.translate(Math.min(Math.max(game.camera.scroll_x, min_scroll_x), max_scroll_x) + (view_width/2), 
    Math.min(Math.max(game.camera.scroll_y, min_scroll_y), max_scroll_y) + (view_height/2))
    load_tilemap()
    draw_aim_line()
    player.update_hitbox()
    player.update_player(delta_time.delta_time, level_width, level_height)
    player.update_hitbox()
    player.draw_player(assets_loader.assets, delta_time.delta_time)
    draw_enemies()
    draw_arrows(assets_loader.assets, level_height)
    c.restore()
    c.fillStyle = '#fce0a8'
    c.fillRect(0, 0, 470, 125)
    c.font = '20px "PressStart2P-Regular"'
    c.fillStyle = 'red'
    c.globalAlpha = 1
    c.fillText(`Targets remaining: ${count_targets()}`, 30, 20)
    c.fillText(`Arrows remaining: ${player.arrows_remaining}`, 30, 45)
    c.fillText(`Health: ${player.health}♥`, 30, 70)
    c.fillText(`Arrow type: ${game.arrow_type}`, 30, 95)
}

function game_started() {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.fillStyle = '#a4e4fc'
    c.globalAlpha = 0.3
    c.fillRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.drawImage(assets_loader.assets['menu'], (canvas.width/2)-500, (canvas.height/2)-500, 1000, 1000)
    c.font = '30px PressStart2P-Regular'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#881400'
    c.fillText('Archer Parkour', canvas.width/2, (canvas.height/2)-200)
    c.fillText('START', canvas.width/2, (canvas.height/2)-50)
    c.fillText('Use A/D to move', canvas.width/2, (canvas.height/2))
    c.fillText('space to jump', canvas.width/2, (canvas.height/2)+50)
    c.fillText('Left-click to shoot', canvas.width/2, (canvas.height/2)+100)
    c.fillText('mouse up/down to aim', canvas.width/2, (canvas.height/2)+150)
    c.fillText('X to switch arrows', canvas.width/2, (canvas.height/2)+200)
}

function game_paused() {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.drawImage(assets_loader.assets['menu'], (canvas.width/2)-500, (canvas.height/2)-500, 1000, 1000)
    c.font = '30px PressStart2P-Regular'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#881400'
    c.fillText('GAME PAUSED', canvas.width/2, (canvas.height/2)-120)
    c.fillText('Click to continue', canvas.width/2, (canvas.height/2)+50)
}

function dead(death_message) {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.fillStyle = '#a81000'
    c.globalAlpha = 0.3
    c.fillRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.drawImage(assets_loader.assets['menu'], (canvas.width/2)-500, (canvas.height/2)-500, 1000, 1000)
    c.font = '25px PressStart2P-Regular'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#881400'
    c.fillText(death_message, canvas.width/2, (canvas.height/2)-120)
    c.fillText('Press R to play again', canvas.width/2, (canvas.height/2)+50)
    if(keys.isR) {
        game.reset()
    }
}

function won() {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.fillStyle = '#f8d878'
    c.globalAlpha = 0.3
    c.fillRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.drawImage(assets_loader.assets['menu'], (canvas.width/2)-500, (canvas.height/2)-500, 1000, 1000)
    c.font = '30px PressStart2P-Regular'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#881400'
    if (game.level_number < 4){
        c.fillText('LEVEL PASSED', canvas.width/2, (canvas.height/2)-120)
        c.fillText('Press R to go to the', canvas.width/2, (canvas.height/2)+50)
        c.fillText('-NEXT LEVEL-', canvas.width/2, (canvas.height/2)+100)
        if(keys.isR) {
            game.level_number += 1
            game.reset()
        }
        
    }else{
        c.fillText('YOU WIN THE GAME', canvas.width/2, (canvas.height/2)-120)
        c.fillText('(more levels soon)', canvas.width/2, (canvas.height/2)+50)
        c.fillText('Press R to play again', canvas.width/2, (canvas.height/2)+100)
        if(keys.isR) {
            game.level_number = 1
            game.reset()
        }
    }
    
}

function loading() {
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.fillStyle = '#f8d878'
    c.globalAlpha = 0.3
    c.fillRect(0, 0, canvas.width, canvas.height)
    c.globalAlpha = 1
    c.drawImage(assets_loader.assets['menu'], (canvas.width/2)-500, (canvas.height/2)-500, 1000, 1000)

    c.font = '30px PressStart2P-Regular'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#881400'
    c.fillText('loading', canvas.width/2, (canvas.height/2))
}