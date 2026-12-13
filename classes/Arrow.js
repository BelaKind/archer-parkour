class Arrow {
    constructor(player_x, player_y, arrow_type) {
        this.width = 20
        this.height = 5

        this.position = {
            x: player_x,
            y: player_y - this.height / 2,
        }

        this.shot = {
            x_difference: 0,
            y_difference: 0,
            x_steps: 0,
            y_steps: 0,
            x_mouse_position: 0,
            y_mouse_position: 0,
            speed_multiplier: 900,
        }

        
        this.weight = 0.8
        this.state = 'flying'
        this.angle = 0


        this.timer = new Timer()
        this.isAimline = false

        this.arrowhead = {
            radius: 5,
            x: player_x - this.width / 2,
            y: player_y - this.height / 2,
        }

        //animation
        this.last_animation_frame = 0
        this.animation_index = 0
        this.explosion = {
            frame_height: 32,
            frame_width: 32,
            draw_height: 64,
            draw_width: 64,
        }

        // for explosive arrows
        if(arrow_type == 'explosive') {
            this.isExplosive = true 
        }else{
            this.isExplosive = false
        }
        this.explosion_radius = this.explosion.draw_height / 2

    }
    draw_arrow(angle, texture) {
        c.fillStyle = 'blue'; 
        c.save();
        c.translate(this.position.x, this.position.y)
        if(this.state == 'stuck') {
            c.rotate(this.angle)
        }else{
            c.rotate(angle)
        }
        c.globalAlpha = 1
        c.drawImage(texture, -(this.width / 2), -(this.height / 2))
        c.restore(); 

    }
    update_arrow(deltaTime, current_arrow, assets) {
        
        
        
        if(this.state == 'flying') {
            this.shot.y_steps += this.weight * deltaTime
            this.angle = calculate_flight_angle(this.shot.y_steps, this.shot.x_steps)
            this.position.x += (this.shot.x_steps * this.shot.speed_multiplier) * deltaTime
            this.position.y += (this.shot.y_steps * this.shot.speed_multiplier) * deltaTime
            let unit_vector = normalize_vector(this.shot.x_steps, this.shot.y_steps)
            this.arrowhead.x = (this.position.x) + (unit_vector.unit_vector_x * (this.width + this.arrowhead.radius))
            this.arrowhead.y = (this.position.y) + (unit_vector.unit_vector_y * (this.width + this.arrowhead.radius)) 

            let colliding_tile = cycle_tiles(this, 'circle').find((tile) => tile_list[tile.identifier].texture == 'target')

            if(!colliding_tile) {
                colliding_tile = cycle_tiles(this, 'circle').find((tile) => tile_list[tile.identifier].arrow_solid)
            }

            // check collision with an enemy
            for(let i=0; i<game.current_level.enemies.length; i++) {
                let current_enemy = game.current_level.enemies[i]
                if(check_circle_collision(this.arrowhead.x, this.arrowhead.y, this.arrowhead.radius, current_enemy.position.x, current_enemy.position.y, current_enemy.width, current_enemy.height) && !this.isAimline) {
                    arrows.splice(current_arrow, 1)
                    current_enemy.lives --
                    play_sound('damage_audio', true)
                    current_enemy.damage_timer.restart()
                    return false
                }
            }
            
            if(colliding_tile) {
                if(tile_list[colliding_tile.identifier].texture == 'target' && !this.isAimline) {
                    arrows.splice(current_arrow, 1)
                    game.current_map[colliding_tile.index] = 0
                    play_sound('destruction_audio', true)
                    return false
                }else if(colliding_tile) {
                    this.state = 'stuck'
                    if(this.isExplosive && !this.isAimline) {
                        play_sound('explosion_audio', true)
                        this.state = 'exploding'
                        this.explode_tiles()
                        
                    }
                    this.shot.x_steps = 0
                    this.shot.y_steps = 0
                }
            }
            
            
            return true
        }else{
            if(this.isExplosive && !this.isAimline) {
                this.last_animation_frame += deltaTime
                if(this.last_animation_frame >= 0.06) {// tenth of a second (for 16.7 fps)
                    if(this.animation_index == assets['explosion'].width/this.explosion.frame_width-1) {
                        arrows.splice(current_arrow, 1)
                        return false
                    }
                    this.last_animation_frame = 0
                    this.animation_index = (this.animation_index + 1) % (assets['explosion'].width/this.explosion.frame_width)
                } 
                c.globalAlpha = 1
                let explosion_x = this.arrowhead.x - this.explosion.draw_width / 2
                let explosion_y = this.arrowhead.y - this.explosion.draw_height / 2
                c.drawImage(assets['explosion'], this.animation_index*this.explosion.frame_width, 0, this.explosion.frame_width, this.explosion.frame_height, explosion_x, explosion_y, this.explosion.draw_width, this.explosion.draw_height)
                
                
            }
            return true
        }
        
    }

    explode_tiles() {
        let explosion_area = {
            position: {x: this.arrowhead.x - this.explosion_radius, y: this.arrowhead.y - this.explosion_radius},
            height: this.explosion_radius*2,
            width: this.explosion_radius*2,
        }
        let tiles_in_range = cycle_tiles(explosion_area, 'rectangle')
        if(tiles_in_range) {
            for (const tile of tiles_in_range) {
                if(tile_list[tile.identifier].explosive) {
                    game.current_map[tile.index] = 0
                }
            }
        }
    }
}
