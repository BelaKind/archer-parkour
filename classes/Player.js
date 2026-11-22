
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
        // how many pixels the drawn player is actually wide (in the image)
        this.realWidth = 20

        this.height = 64
        this.weight = 2000  

        // movement variables
        this.friction = 1800
        this.velocity = 0
        this.x_velocity = 0
        this.speed = 400

        // jumping
        this.jump_height = 600
        this.jump_timer = new Timer()
        this.coyote_time = 10
        this.isOnGround = false
        
        // shooting
        this.shoot_timer = new Timer()
        this.aim_sensitivity = 100
        this.aim_y = 0
        this.arrows_remaining = 20
        
    }
    get sides() {
        return {
            bottom: this.position.y + this.height
        }
    }

    
    draw_player(texture) {
        if(this.facing_direction == -1) {
            c.save()
            // set set orgin so the body of the player in the image is aligned as before 
            c.translate(this.hitbox.position.x + this.hitbox.width + this.hitbox.position.x - this.position.x, this.position.y);
            c.scale(-1, 1)
            c.globalAlpha = 1
            c.drawImage(texture, 0, 0, 64, 64)
            c.restore()
        }else{
            c.globalAlpha = 1
            c.drawImage(texture, this.position.x, this.position.y, 64, 64)
        }
        
    }

    update_player(deltaTime) {
        this.velocity += this.weight * deltaTime;
        this.position.y += this.velocity * deltaTime;
        this.update_hitbox()
        this.isOnGround = false
        this.jump(deltaTime)
        this.move(deltaTime)
        this.check_collsion()
        
        
        

    }

    update_hitbox() {
        this.hitbox.position.x = this.position.x + 4
        this.hitbox.position.y = this.position.y
        this.hitbox.width = this.realWidth
        this.hitbox.height = this.height
        c.fillStyle = 'red'
    }

    check_collsion() {
        let colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].player_solid)
        if(this.x_velocity > 0) {
            colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].player_solid)
            let hitbox_x_offset = this.hitbox.position.x - this.position.x
            if(colliding_tile && (tile_list[game.current_map[colliding_tile.index]].texture == 'stair' || tile_list[game.current_map[colliding_tile.index]].texture == 'stair_left')) {
                this.position.y = colliding_tile.tile_y - this.height
                this.update_hitbox()
            }else if(colliding_tile){
                this.x_velocity = 0
                this.position.x = (colliding_tile.tile_x - game.current_level.width) + hitbox_x_offset
                this.update_hitbox()
            }
            if(this.hitbox.position.x + this.hitbox.width > canvas.width) {
                this.x_velocity = 0
                this.position.x = (canvas.width - this.hitbox.width) - hitbox_x_offset
                this.update_hitbox()
            }
        }else if(this.x_velocity < 0) {
            colliding_tile = cycle_tiles(this.hitbox, 'rectangle').find((tile) => tile_list[tile.identifier].player_solid)
            let hitbox_x_offset = this.hitbox.position.x - this.position.x
            if(colliding_tile && (tile_list[game.current_map[colliding_tile.index]].texture == 'stair' || tile_list[game.current_map[colliding_tile.index]].texture == 'stair_left')) {
                this.position.y = colliding_tile.tile_y - this.height
                this.update_hitbox()
            }else if(colliding_tile){
                this.x_velocity = 0
                this.position.x = (colliding_tile.tile_x + game.current_level.width) - hitbox_x_offset
                this.update_hitbox()
            }
            if(this.hitbox.position.x < 0) {
                this.x_velocity = 0
                this.position.x = -hitbox_x_offset
                this.update_hitbox()
            }
        }
    }

    move(deltaTime) {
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
        this.position.x += this.x_velocity * deltaTime
        this.update_hitbox()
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
                this.velocity = 0
                this.position.y = colliding_tile.tile_y + game.current_level.height
                this.update_hitbox()
            }
            
        }
        if(keys.isSpace && (this.coyote_time > 0)) {
            this.velocity = 0;
            this.isOnGround = false
            this.velocity -= this.jump_height
            this.coyote_time = 0
        }
    }
}


