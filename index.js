const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1920
canvas.height = 1088
c.fillStyle = 'white'
c.fillRect(0, 0, canvas.width, canvas.height)

var path = []
let aim_line = null
let arrows = []


let death_message = ''


const keys = {
    isLeft: false,
    isRight: false,
    isSpace: false,
    isR: false,
    isEsc: false,
}

const delta_time = {
    delta_time: 0,
    last_time: 0,
}

const mouse_position = {
    mouse_x: null,
    mouse_y: null,
}


//create objects
let first_level = new Level()
let game = new Game()
const assets_loader = new AssetsLoader()
let player = new Player()
let enemy = new Enemy()

function startup() {
    assets_loader.load_all_assets()
    .then(() => {
        return game.load_level()
        
    .then(() => {
        game.current_map = [...game.current_level.map]
        window.requestAnimationFrame(animate)
    })
    })
    .catch((error) => {
        console.log(`error while starting the game: ${error}`)
    })
    
}

// start the game
startup()


// ++++++++++++++++++++++++++++Every Frame+++++++++++++++++++++++++++++++++++++++

function animate(current_time) {
    if (!delta_time.last_time) delta_time.last_time = current_time
    delta_time.delta_time = Math.min((current_time - delta_time.last_time) / 1000, 0.033) 
    delta_time.last_time = current_time
    c.textAlign = 'left'
    if(game.state == 'playing') {
        playing()
    }else if(game.state == 'dead') {
        dead(death_message)
        
    }else if(game.state == 'won') {
        won()
    }else if(game.state == 'paused') {
        game_paused()
    }else if(game.state == 'startMenu') {
        game_started()
    }else if(game.state == 'loading') {
        loading()
    }
    window.requestAnimationFrame(animate)
}

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Movement
canvas.addEventListener('click', handle_shot)
document.addEventListener('pointerlockchange', (event) => {
    if(document.pointerLockElement){
        keys.isEsc = false
        game.isMouseLocked = true
        game.state = 'playing'
    }else{
        keys.isEsc = true
        game.isMouseLocked = false
        game.state = 'paused'
    }
})
canvas.addEventListener('mousemove', get_mouse_movement)

function get_mouse_movement(event) {   
    player.aim_y += event.movementY * 0.6
    player.aim_y = Math.max(-600, Math.min(player.aim_y, 600))    
}


function handle_shot() {
    try {
        canvas.requestPointerLock()
        
    } catch (error) {
      console.error("pointer lock error", error)
    }
    if(game.isMouseLocked) {
        if(player.shoot_timer.calculate_time(500)) {
            player.arrows_remaining --
            arrows.push(new Arrow(player.hitbox.position.x + (player.hitbox.width / 2), player.position.y + (player.height / 2), game.arrow_type))
            current_arrow = arrows[arrows.length -1]
            let vector = calculate_flight_vector(current_arrow)
            current_arrow.shot.x_steps = vector.x_steps
            current_arrow.shot.y_steps = vector.y_steps
        }
    }
    

    
}

document.addEventListener('keydown', (event) => {
    keys_pressed(event)
})
document.addEventListener('keyup', (event) => {
    keys_pressed(event)
})



function keys_pressed(event) {
    let timer = new Timer()
    if (event.code == 'Space') {
        keys.isSpace = event.type == 'keydown'
    }

    if(event.code == 'KeyA' || event.code == 'ArrowLeft') {
        keys.isLeft = event.type == 'keydown'
    }

    if(event.code == 'KeyD' || event.code == 'ArrowRight') {
        keys.isRight = event.type == 'keydown'
    }

    if(event.code == 'KeyR') {
        keys.isR = event.type == 'keydown'
    }

    if(event.code == 'Escape' && event.type == 'keydown') {
        keys.isEsc = !keys.isEsc
        if(keys.isEsc) {
            game.state = 'paused'
        }
        
    }

    if(event.code == 'KeyX' && event.type == 'keydown') {
        if(game.arrow_type == 'normal') {
            game.arrow_type = 'explosive'
        }else{
            game.arrow_type = 'normal'
        }
    }
    
    
}

function calculate_flight_vector(object) {    
    object.shot.x_difference = player.facing_direction * player.aim_sensitivity
    object.shot.y_difference = object.position.y - (player.position.y + player.height / 2) + player.aim_y
    let vector_length = Math.sqrt(object.shot.x_difference ** 2 + object.shot.y_difference ** 2)
    if(!(vector_length > 0)) {
        return {x_steps: 1, y_steps: 0} 
    }else{
        return {x_steps: object.shot.x_difference / vector_length, y_steps: object.shot.y_difference / vector_length}
    }
}

function normalize_vector(x, y) {
    let vector_length = Math.sqrt(x ** 2 + y ** 2)
    return {unit_vector_x: x / vector_length, unit_vector_y: y / vector_length}
}

function calculate_flight_angle(y, x) {
    let raw_angle = Math.atan2(y, x)
    return raw_angle

}



function load_tilemap() {
    for(let each_row=0; each_row<game.current_level.grid_rows; each_row++) {
        for(let each_col=0; each_col<game.current_level.grid_cols; each_col++) {
            let tile_index = each_row * game.current_level.grid_cols + each_col

            let current_texture = tile_list[game.current_map[tile_index]].texture

            if(current_texture in assets_loader.assets) {
                c.drawImage(assets_loader.assets[current_texture], game.current_level.width*each_col, game.current_level.height*each_row)
            }else if(current_texture){
                c.fillStyle = tile_list[game.current_map[tile_index]].color
                c.fillRect(game.current_level.width*each_col, game.current_level.height*each_row, game.current_level.width, game.current_level.width)
            }
            
        }
    }
}


function cycle_tiles(object, type) {
    let collisions = []
    let isColliding
    for(let each_row=0; each_row<game.current_level.grid_rows; each_row++) {
        for(let each_col=0; each_col<game.current_level.grid_cols; each_col++) {
            let tile_index = each_row * game.current_level.grid_cols + each_col
            game.current_level.position.x = game.current_level.width*each_col
            game.current_level.position.y = game.current_level.height*each_row
            if(type == 'rectangle') {
                isColliding = check_rectangle_collision(object, game.current_level)
            }else if(type == 'circle') {
                isColliding = check_circle_collision(object.arrowhead.x, object.arrowhead.y, object.arrowhead.radius, game.current_level.position.x, game.current_level.position.y, game.current_level.width, game.current_level.height)
            }
            if(isColliding) {
                collisions.push({index: tile_index, identifier: game.current_map[tile_index], tile_y: game.current_level.position.y, tile_x: game.current_level.position.x})
            }
        }
    }
    return collisions
}

function check_rectangle_collision(objectA, objectB) {
    isColliding = objectA.position.x < objectB.position.x + objectB.width &&  
            objectA.position.x + objectA.width > objectB.position.x && 
            objectA.position.y < objectB.position.y + objectB.height && 
            objectA.position.y + objectA.height > objectB.position.y
    return isColliding
}

function check_circle_collision(circle_x, circle_y, radius, rect_x, rect_y, rect_w, rect_h) {
    let closest_X = Math.max(rect_x, Math.min(circle_x, rect_x + rect_w))
    let closest_Y = Math.max(rect_y, Math.min(circle_y, rect_y + rect_h))

    // Compare it's distance to the radius
    let delta_x = circle_x - closest_X
    let delta_y = circle_y - closest_Y
    return delta_x * delta_x + delta_y * delta_y <= radius * radius
}


function draw_aim_line() {
    path = []
    aim_line = new Arrow(player.hitbox.position.x + (player.hitbox.width / 2), player.position.y + (player.height / 2))
    aim_line.isAimline = true
    let vector = calculate_flight_vector(aim_line)
    aim_line.shot.x_steps = vector.x_steps
    aim_line.shot.y_steps = vector.y_steps
    for(let i=1; i<15; i++) {
        path.push({x: aim_line.position.x + aim_line.width / 2, y: aim_line.position.y + aim_line.height / 2})
        aim_line.update_arrow(0.01)
    }
    if (path.length > 0) {
        c.beginPath()
        c.moveTo(path[0].x, path[0].y)
        for (let i = 1; i < path.length; i++) {
            c.lineTo(path[i].x, path[i].y)
        }
        c.setLineDash([6, 2])
        c.strokeStyle = 'black'
        c.lineWidth = 4
        c.stroke()
    }
}

function draw_arrows(level_height) {
    for(let i=arrows.length-1; i>=0; i--) {
        let current_arrow = i 
        let isAlive = arrows[i].update_arrow(delta_time.delta_time, current_arrow, assets_loader.assets)
        if (isAlive) {
            if(arrows[current_arrow].state == 'exploding') {
                continue
            }
            arrows[current_arrow].draw_arrow(calculate_flight_angle(arrows[i].shot.y_steps, arrows[i].shot.x_steps), assets_loader.assets['arrow'])
            if(arrows[i].position.y > level_height) {
                arrows.splice(i, 1)
            }
        }
        
    }
}

function draw_enemies() {
    for(let i=game.current_level.enemies.length-1; i>=0; i--) {
        let current_enemy = game.current_level.enemies[i]
        current_enemy.update_enemy(delta_time.delta_time)
        if(current_enemy.state == 'alive') {
            current_enemy.draw_enemy(assets_loader.assets, delta_time.delta_time)
        }else{
            game.current_level.enemies.splice(i,1)
        }
        
    }
}

function count_targets() {
    let targets_remaining = 0
    for(let i=0; i<game.current_map.length; i++) {
        if(tile_list[game.current_map[i]].texture == 'target') {
            targets_remaining ++
        }
    }
    return targets_remaining 
}

function play_sound(name, play_from_start, pitch=1) {
    if(play_from_start) {
        assets_loader.assets[name].currentTime = 0
    }
    assets_loader.assets[name].playbackRate = pitch
    assets_loader.assets[name].play()
}
 
function adjust_volume(name, volume) {
    assets_loader.assets[name].volume = volume
}

