
class Player {
    constructor() {
        this.position = {    
            x: 0,
            y: 738,
        }
        this.hitbox = {
            position: {
                x: this.position.x,
                y: this.position.y,
            },
            
            width: 0,
            height: 0,
        }
        this.width = 64
        this.height = 64
        // how many pixels the drawn player is actually wide (in the image)
        this.realWidth = 20

        this.weight = 2000  
        this.health = 100

        // movement variables
        this.friction = 1800
        this.velocity = 0
        this.x_velocity = 0
        this.speed = 400
        this.facing_direction = 1

        // jumping
        this.jump_height = 600
        this.jump_timer = new Timer()
        this.coyote_time = 10
        this.isOnGround = false
        
        // shooting
        this.shoot_timer = new Timer()
        this.aim_sensitivity = 100
        this.aim_y = 0
        this.arrows_remaining = 100

        // animation
        this.last_animation_frame = 0
        this.animation_index = 0
        this.current_animation = ''
        this.pixel_shift = {0: 0, 1: 1, 2: 2, 3: 1, 4: 0} // (frame: pixels to shift)
        this.bow_angles = {'-63': 0, '-33': 1, 0: 2, 50: 3, 68: 4}
        this.damage_timer = new Timer()
        this.damage_shown_time = 300

        // sound
        this.footstep_timer = new Timer()
        this.footstep_sounds = ['mud_footstep_audio', 'grass_footstep_audio']
        
    }
    get sides() {
        return {
            bottom: this.position.y + this.height
        }
    }

    
    draw_player(assets, delta_time) {
        let aim_line_angle = 0
        let bow_animation_index = 0
        this.last_animation_frame += delta_time
        if(this.last_animation_frame >= 0.1) {// tenth of a second (for 10 fps)
            this.last_animation_frame = 0
            this.animation_index = (this.animation_index + 1) % (assets[this.current_animation].width/this.width)
        } 
        let image = this.current_animation
        if(this.damage_timer.get_elapsed_time()<this.damage_shown_time) {
            image = 'player_damage'
            this.animation_index = 0
        }
           

        aim_line_angle = aim_line.angle
        aim_line_angle = aim_line_angle * 180/ Math.PI
         
        c.save()
        if(this.facing_direction == -1) {
            // set set orgin so the body of the player in the image is aligned as before 
            c.translate(this.hitbox.position.x + this.hitbox.width + this.hitbox.position.x - this.position.x, this.position.y);
            c.scale(-1, 1)
            
            if (aim_line_angle >= 0) {                 // mirror the angle horizontally
                aim_line_angle = 180 - aim_line_angle
            } else {
                aim_line_angle = -180 - aim_line_angle
            }
        }else{
            c.translate(this.position.x, this.position.y)
            
        }
        
        let current_range = Infinity
        for(const key of Object.keys(this.bow_angles)) {
            if(Math.abs(aim_line_angle - key) < current_range){
                current_range = Math.abs(aim_line_angle - key)
                bow_animation_index = this.bow_angles[key]
            }
        }
        c.globalAlpha = 1
        c.drawImage(assets[image], this.animation_index*this.width, 0, this.width, this.height, 0, 0, this.width, this.width)
        if(this.current_animation === 'player_idle') {
            c.drawImage(assets['bow'], bow_animation_index*this.width, 0, this.width, this.height, 0, 0+this.pixel_shift[this.animation_index], this.width, this.width)
        }else{
            c.drawImage(assets['bow'], bow_animation_index*this.width, 0, this.width, this.height, 0, 0, this.width, this.width)
        }
        c.restore()
        
    }

    update_player(deltaTime, level_width, level_height) {   
        this.update_hitbox()
        this.velocity += this.weight * deltaTime;
        this.position.y += this.velocity * deltaTime;
        this.update_hitbox()
        this.isOnGround = false
        this.jump(deltaTime)
        this.move(deltaTime)
        this.position.x += this.x_velocity * deltaTime
        this.update_hitbox()
        this.check_collsion(level_width)
        this.update_game_state(level_height)

        
        game.camera.scroll_y = -player.position.y
        game.camera.scroll_x = -player.position.x 
    }

    update_hitbox() {
        
        this.hitbox.position.x = this.position.x + 4
        this.hitbox.position.y = this.position.y
        this.hitbox.width = this.realWidth
        this.hitbox.height = this.height
    }

    check_collsion(level_width) {
        
        let colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].player_solid)
        let hitbox_x_offset = this.hitbox.position.x - this.position.x

        if(colliding_tile && (tile_list[game.current_map[colliding_tile.index]].texture == 'stair' || tile_list[game.current_map[colliding_tile.index]].texture == 'stair_left')) {
                if(colliding_tile.tile_y >= this.sides.bottom - game.current_level.height) {
                    this.position.y = colliding_tile.tile_y - this.height
                    this.update_hitbox()
                }else{
                    if(this.x_velocity > 0) {
                        this.position.x = (colliding_tile.tile_x - this.realWidth) - hitbox_x_offset
                    }else if(this.x_velocity < 0 ) {
                        this.position.x = (colliding_tile.tile_x + game.current_level.width) - hitbox_x_offset
                    }
                    this.x_velocity = 0
                    this.update_hitbox()
                }
            }else if(colliding_tile){
                
                if(this.x_velocity > 0) {
                    this.position.x = (colliding_tile.tile_x - this.realWidth) - hitbox_x_offset
                }else if(this.x_velocity < 0) {
                    this.position.x = (colliding_tile.tile_x + game.current_level.width) - hitbox_x_offset
                }
                this.x_velocity = 0
                this.update_hitbox()
            }

            if(this.x_velocity > 0) { // going right
                if(this.hitbox.position.x + this.hitbox.width > level_width) {
                    this.x_velocity = 0
                    this.position.x = (level_width - this.hitbox.width) - hitbox_x_offset
                    this.update_hitbox()
                }
            }else if(this.x_velocity < 0) { //going left
                if(this.hitbox.position.x < 0) {
                    this.x_velocity = 0
                    this.position.x = -hitbox_x_offset
                    this.update_hitbox()
                }
            }

        

    }

    move(deltaTime) {
        
        if(this.isOnGround && this.footstep_timer.calculate_time(300) && (keys.isLeft || keys.isRight)) {
            let random_footstep_sound = this.footstep_sounds[Math.floor(Math.random() *2)]
            adjust_volume(random_footstep_sound, 0.2)
            play_sound(random_footstep_sound, true, 1)
        }
        if (keys.isLeft) {
            
            this.facing_direction = -1
            // accelerate the player when he starts moving
            this.x_velocity = Math.max(this.x_velocity - this.weight * deltaTime, -this.speed) // if it is under the limit increase the speed
        }else if(keys.isRight) {
            this.facing_direction = 1
            // accelerate the player when he starts moving
            this.x_velocity = Math.min(this.x_velocity + this.weight * deltaTime, this.speed) // if it is under the limit increase the speed
        }else {
            if(this.x_velocity > 0){
                this.x_velocity = Math.max(this.x_velocity - this.friction * deltaTime, 0)
            }else if(this.x_velocity < 0){
                this.x_velocity = Math.min(this.x_velocity + this.friction * deltaTime, 0)
            }
            
        }
        

        if(this.x_velocity !== 0) {
            if(this.current_animation !== 'player_walking') {
                this.animation_index = 0
                this.last_animation_frame = 0
                this.current_animation = 'player_walking'
            }
        }else{
            if(this.current_animation !== 'player_idle') {
                this.animation_index = 0
                this.last_animation_frame = 0
                this.current_animation = 'player_idle'
            }
            
            
        }
        
    }

    jump(deltaTime) {
        this.coyote_time -= deltaTime
        let colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].player_solid)
        if(colliding_tile) {
            if(this.sides.bottom > colliding_tile.tile_y && this.velocity > 0) {
                this.velocity = 0;
                this.position.y = colliding_tile.tile_y - this.hitbox.height
                this.update_hitbox()
                this.coyote_time = 0.1
                this.isOnGround = true
            }else{
                
                this.velocity = -20
                this.position.y = colliding_tile.tile_y + game.current_level.height
                this.update_hitbox()
            }
            
        }
        if(keys.isSpace && (this.coyote_time > 0)) {
            this.velocity = 0;
            this.isOnGround = false
            adjust_volume('jump_audio', 0.2)
            play_sound('jump_audio', true)
            this.velocity -= this.jump_height
            this.coyote_time = 0
        }
    }

    update_game_state(level_height) {
        let colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].texture == 'portal')
        if(colliding_tile && count_targets() <= 0) {
            game.state = 'won'
            play_sound('success_audio', false)
        }else if(this.hitbox.position.y > level_height) {
            game.state = 'dead'
            play_sound('death_audio')
            death_message = 'you fell to your death'
        }else if(this.arrows_remaining < 0) {
            game.state = 'dead'
            play_sound('death_audio')
            death_message = 'you ran out of arrows'
        }else if(player.health <= 0) {
            game.state = 'dead'
            play_sound('death_audio')
            death_message = 'you were slain by enemy'
        }
    }
}


