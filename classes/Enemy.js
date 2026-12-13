class Enemy {
    constructor(x, y) {
        this.position = {
            x: x,
            y: y,
        }

        this.facing_direction = 1

        this.speed = 120 // less then the player

        this.width = 32
        this.height= 32

        this.lives = Math.floor(Math.random() * (6) + 1)
        this.damage = Math.floor(Math.random() * (40-20) + 20)

        this.state = 'alive'
        this.deal_damage_timer = new Timer()

        this.raycast = {
            position: {
                x: 0,
                y: 0,
            },
            width: 5,
            height: 5,
        }

        

        // animation
        this.last_animation_frame = 0
        this.animation_index = 0
        this.current_animation = ''
        this.walking_frames = 5 // number of frames for the walking animation not counting the damage frame where the scorpion turns red
        this.damage_timer = new Timer()
        this.damage_shown_time = 200
    }

    draw_enemy(assets, delta_time) {
      
        this.last_animation_frame += delta_time
        if(this.last_animation_frame >= 0.08) {// tenth of a second (for 10 fps)
            this.last_animation_frame = 0
            this.animation_index = (this.animation_index + 1) % this.walking_frames
        }

        if(this.damage_timer.get_elapsed_time()<this.damage_shown_time) {
            this.animation_index = assets['enemy'].width/this.width-1
        }
         
        c.save()
        if(this.facing_direction == 1) {
            // set set orgin so the body of the enemy in the image is aligned as before 
            c.translate(this.position.x + this.width, this.position.y);
            c.scale(-1, 1)
        }else{
            c.translate(this.position.x, this.position.y)
            
        }
        c.globalAlpha = 1
        c.drawImage(assets['enemy'], this.animation_index*this.width, 0, this.width, this.height, 0, 0, this.width, this.width)
        c.restore()

        // health indicator
        c.font = '12px "PressStart2P-Regular"'
        c.fillStyle = 'red'
        c.globalAlpha = 1
        c.fillText(`${this.lives}♥`, this.position.x + (this.width/2-10), this.position.y+this.height/2)

    }

    update_enemy(deltaTime) {
        
        this.move(deltaTime)
        this.update_game_state()
        if(this.lives < 1) {
            this.state = 'dead'
        }
        
    }

    move(deltaTime) {
        if(this.facing_direction == 1) {
            this.position.x += this.speed * deltaTime
        }
        if(this.facing_direction == -1) {
            this.position.x -= this.speed * deltaTime
        }

        // update the raycast point on a position lower than the enemy to check if the next tile is solid or not
        this.raycast.position.x = (this.position.x + this.width/2) + (this.width/2 * this.facing_direction)
        this.raycast.position.y = (this.position.y+this.height) + game.current_level.height/2
        let col = Math.floor(this.raycast.position.x / game.current_level.width)
        let row = Math.floor(this.raycast.position.y / game.current_level.height)
        let index = row*game.current_level.grid_cols+col
        if(game.current_map[index] == 0) {
            this.facing_direction *= -1
        }

        this.raycast.position.x = (this.position.x + this.width/2) + (this.width/2 * this.facing_direction)
        this.raycast.position.y = (this.position.y+this.height/2)
        let colliding_tile = cycle_tiles(this.raycast, 'rectangle').find((tile) => tile_list[tile.identifier].enemy_solid)
        if(colliding_tile){
            this.facing_direction *= -1
        }


    
      
    }

    update_game_state() {
      if(check_rectangle_collision(player, this)) {
            if(this.deal_damage_timer.calculate_time(700)) {
                play_sound('player_damage_audio', true)
                player.health -= this.damage
                player.damage_timer.restart()
            }

        }
    }
}