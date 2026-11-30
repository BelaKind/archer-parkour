class Game {
    constructor() {
        this.level_number = 1
        this.state = 'startMenu'
        this.isMouseLocked = false
        this.current_level = new Level()
        this.current_map = null

        this.camera = {
            scroll_x: -canvas.width/2,
            scroll_y: -canvas.height/2,
            scale: 1.5
        }

    }

    load_level() {
        return assets_loader.load_level_template(this.level_number)
        .then(() => {
          this.current_level.build_level_from_template(assets_loader.assets['level_template'], tile_types)
        })
        
    }

    update_game_state(level_height) {

        if(check_rectangle_collision(player, enemy) && game.level_number ==  1 && enemy.state == 'alive') {
            this.state = 'dead'
        }else if(player.hitbox.position.y > level_height || player.arrows_remaining < 0) {
            this.state = 'dead'
        }else if(count_targets() == 0 && cycle_tiles(player, 'rectangle').find((tile) => tile_list[tile.identifier].texture == 'portal')) {
            this.state = 'won'
        }else if(keys.isEsc){
            this.state = 'paused'
        }else if(this.isMouseLocked){
            this.state = 'playing'
        } 
        
    }
}
