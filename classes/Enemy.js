class Enemy {
    constructor(x, y) {
        this.position = {
            x: x,
            y: y,
        }

        this.start_point = 338
        this.end_point = 612
        this.facing_direction = 1

        this.speed = 170 // less then the player

        this.width = 32
        this.height= 32

        this.lives = 3

        this.state = 'alive'
    }

    draw_enemy() {
        c.fillStyle = 'red'
        c.globalAlpha = 1
        c.fillRect(this.position.x, this.position.y, this.width, this.height)

        // health indicator
        c.font = '12px "PressStart2P-Regular"'
        c.fillStyle = 'red'
        c.globalAlpha = 1
        c.fillText(`${this.lives}♥`, this.position.x + (this.width/2-10), this.position.y-5)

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
            if(this.position.x >= this.end_point) {
                this.facing_direction = -1
            }
        }
        if(this.facing_direction == -1) {
            this.position.x -= this.speed * deltaTime
            if(this.position.x <= this.start_point) {
                this.facing_direction = 1
            }
        }
    }

    update_game_state() {
      if(check_rectangle_collision(player, this)) {
            game.state = 'dead'
            death_message = 'you were slain by enemy'
        }
    }
}