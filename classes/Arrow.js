class Arrow {
    constructor(player_x, player_y) {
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
        this.isStuck = false
        this.angle = 0

        this.timer = new Timer()
        this.isAimline = false

        this.arrowhead = {
            radius: 5,
            x: player_x - this.width / 2,
            y: player_y - this.height / 2,
        }

    }
    draw_arrow(angle, texture) {
        c.fillStyle = 'blue'; 
        c.save();
        c.translate(this.position.x + this.width / 2,this.position.y + this.height / 2)
        if(this.isStuck) {
            c.rotate(this.angle)
        }else{
            c.rotate(angle)
        }
        c.globalAlpha = 1
        c.drawImage(texture, -(this.width / 2), -(this.height / 2))
        c.restore(); 


        c.beginPath();
        c.setLineDash([]);
        c.arc(this.arrowhead.x, this.arrowhead.y, this.arrowhead.radius, 0, Math.PI * 2, false);
        c.strokeStyle = 'red';
        c.stroke();
    }
    update_arrow(deltaTime, current_arrow) {
        let colliding_tile = cycle_tiles(this, 'circle').find((tile) => tile_list[tile.identifier].texture == 'target')

        if(this.isAimline) {
            // if(!colliding_tile) {
            //     colliding_tile = cycle_tiles(this, 'circle').find((tile) => tile_list[tile.identifier].player_solid)
            // }
        }else{
            if(!colliding_tile) {
                colliding_tile = cycle_tiles(this, 'circle').find((tile) => tile_list[tile.identifier].arrow_solid)
            }
        }
        
        
        if(!this.isStuck) {
            this.position.x += (this.shot.x_steps * this.shot.speed_multiplier) * deltaTime
            this.position.y += (this.shot.y_steps * this.shot.speed_multiplier) * deltaTime
            this.shot.y_steps += this.weight * deltaTime
            let unit_vector = normalize_vector(this.shot.x_steps, this.shot.y_steps)
            this.arrowhead.x = (this.position.x + this.width / 2) + (unit_vector.unit_vector_x * (this.width / 2 - this.arrowhead.radius)) + this.width
            this.arrowhead.y = (this.position.y + this.height / 2) + (unit_vector.unit_vector_y * (this.width / 2 - this.arrowhead.radius)) + this.height
            if(colliding_tile) {
                if(tile_list[colliding_tile.identifier].texture == 'target' && !this.isAimline) {
                    arrows.splice(current_arrow, 1)
                    game.current_map[colliding_tile.index] = 0
                    return false
                }else if(colliding_tile) {
                    this.isStuck = true
                    this.angle = calculate_flight_angle(this.shot.y_steps, this.shot.x_steps)
                    this.shot.x_steps = 0
                    this.shot.y_steps = 0
                }
            }
            
            
            return true
        }else{
            return true
        }
    }
}