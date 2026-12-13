# ARCHER PARKOUR

**A cool browser game where you play a roman archer and have to pass a level by shooting at every target in the map**

## Screenshots & gameplay


| gameplay |  level design |
| :---: | :---: | 
| ![gameplay](Screenshots/gameplay.gif) | ![level design](Screenshots/level_design.png) |
| **start screen** | **idle animation** |
| ![start screen](Screenshots/start_screen.png) | ![idle animation](Screenshots/idle_animation.gif) |


## Usage

Starting this game is just as easy as opening [Archer Parkour](https://belakind.github.io/archer-parkour/) in your browser. **Have fun playing**!

## Controls

- Use A/D to move left and right (or arrow keys)
- Space to jump
- move your mouse up/down to aim
- left-click to shoot
- esc to pause the game and unlock your cursor
- press R to respawn after you die or win

## Built with

This game is completely built with vanilla browser technologies, mostly with javascript. No external frameworks or libraries were used.

- **HTML5** Just for the basic structure (creating a canvas element and loading every needed .js file)
- **CSS3** Used for styling. In this case to give the canvas a size and aspect ratio
- **JavaScript (ES6+)** Powers the complete game (mechanics, rendering, world, logic)

## New features & changes

- **Enemies:** scorpions that patrol the level and turn around at walls and edges. They spawn on spawn points that I can simply draw into the level template.
- **Enemy animations:** scorpion sprite sheet with a walking animation and a red flash when it gets hit.
- **Enemy health:** enemies have lives shown above them and take damage from arrows.
- **Player health:** enemies deal random damage on contact, and each enemy has a random amount of lives.
- **Loading screen** between levels, so the game waits until the next level template has loaded.
- **Bugfix:** the player no longer dies while the next level is loading.
- **Code cleanup:** game states and death messages are now set exactly when something happens.
- **Explosion animation** as a first step towards explosive arrows (coming next week).
## Coming soon

- more and better animations for all objects
- more levels
- explosive arrows 
- more types of enemies
- a way to regenerate health

## Known bugs

- the angles of the bow are slightly different from the real aiming angle (because the bow spritesheet only has 5 angles)


## Side note

I'm building this game for terra by Hack Club. This was my work so far, updates will come in the next weeks of the terra event.

## Credits

- **Font:** 'Press Start 2P' designed by [CodeMan38](https://zone38.net) (Licensed under [SIL Open Font License 1.1](http://sil.org))
### Sounds

- **Explosion:** Explosion_03.wav by LittleRobotSoundFactory -- https://freesound.org/s/270311/ -- License: Attribution 4.0 (shortened)
- **Damage:** Hit_00.wav by LittleRobotSoundFactory -- https://freesound.org/s/270327/ -- License: Attribution 4.0
- **Other sound effects** from [200 Free SFX](https://kronbits.itch.io/freesfx) by Kronbits
 and [Arcade Sound Effects Pack](https://ci.itch.io/arcade-sound-effects-pack) by Chequered Ink both [CC0](https://creativecommons.org/publicdomain/zero/1.0/)