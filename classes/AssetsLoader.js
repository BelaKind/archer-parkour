class AssetsLoader {
    constructor() {
        this.textures = [
            {name: 'regular_sandstone'},
            {name: 'cracked_sandstone'},
            {name: 'target'},
            {name: 'player_walking'},
            {name: 'player_idle'},
            {name: 'bow'},
            {name: 'arrow'},
            {name: 'explosion'},
            {name: 'menu'},
            {name: 'wall'},
            {name: 'stair'},
            {name: 'stair_left'},
            {name: 'building_sandstone'},
            {name: 'portal'},
            {name: 'enemy'},
            {name: 'player_damage'}
        ]

        this.fonts = [
            {name: 'PressStart2P-Regular', path: 'assets/fonts/PressStart2P-Regular.ttf'},
        ]

        this.sounds = [
            {name: 'explosion_audio'},
            {name: 'damage_audio'},
            {name: 'grass_footstep_audio'},
            {name: 'mud_footstep_audio'},
            {name: 'player_damage_audio'},
            {name: 'death_audio'},
            {name: 'destruction_audio'},
            {name: 'jump_audio'},
            {name: 'success_audio'},
        ]

        this.assets = {}
    }

    load_all_assets() {
        let promises = []
        for(let texture of this.textures) {
            this.assets[texture.name] = new Image()
            this.assets[texture.name].src = `assets/textures/${texture.name}.png`
            promises.push(this.assets[texture.name].decode())
        }

            for(let sound of this.sounds) {
                let sound_promise = null
                this.assets[sound.name] = new Audio(`assets/sounds/${sound.name}.wav`)
                this.assets[sound.name].preservePitch = false
                sound_promise = new Promise((resolve, reject) => {
                    this.assets[sound.name].addEventListener('canplaythrough', () => {  //fires when the sound is ready to play without any pauses
                        resolve("sound data loaded")
                    })
                    this.assets[sound.name].addEventListener('error', () => {  
                        reject(`sound file ${sound.name}.wav was not loaded`)
                    })
                
                })
                promises.push(sound_promise)
            }

        for(let current_font of this.fonts) {
            this.assets[current_font.name] = new FontFace(current_font.name, `url(${current_font.path})`)
            let loaded_font = this.assets[current_font.name].load()
            .then((font) => {
                document.fonts.add(font)
            })
            .catch((error) => {
                console.log(`font loading error: ${error}`)
            })
            promises.push(loaded_font)
        }
        return Promise.all(promises)
    }

    load_level_template(number) {
        this.assets['level_template'] = new Image()
        this.assets['level_template'].src = `assets/levels/level_${number}.png`
        return this.assets['level_template'].decode()
    }
}