class Game {
    constructor() {
        this.level_number = 1
        this.state = 'startMenu'
        this.isMouseLocked = false
        this.current_level = new Level()
        this.current_map = null

        this.arrow_type = 'normal'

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


    reset() {
        player = new Player()
        enemy = new Enemy()
        arrows = []
        this.camera.scroll_x = 0
        this.camera.scroll_y = 0
        this.state = 'loading'
        this.load_level()
        .then(() => {
            this.state = 'playing'
            this.current_map = [...this.current_level.map]
        })
        .catch((error) => {
            console.log(`error while restarting the game: ${error}`)
        })

    }
}
