# ARCHER PARKOUR

**A cool browser game where you play a roman archer and have to pass a level by shooting at every target in the map**

## Screenshots & gameplay


| gameplay |  player design |
| :---: | :---: | 
| ![gameplay](Screenshots/new_gameplay.gif) | ![portal design](Screenshots/portal_design.png) |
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
- press R to respawn when you died or won

## Built with

This game is completly built with vanilla browser technologies, mostly with javascript. No external frameworks or libraries were used.

- **HTML5** Just for the basic structure (creating a canvas element and loading every needed .js file)
- **CSS3** Used for styling. In this case to give the canvas a size and aspect ratio
- **JavaScript (ES6+)** Powers the complete game (mechanics, rendering, world, logic)

## New features & changes

- player has friction and glides a bit
- the arrow hitbox matches it's real arrowhead
- added coyote time to let the player jump for a few frames after he left an edge
- player has an idle and a walking animation
- the bow has 5 angles that changes depending on the aiming angle

## Coming soon

- more and better animations for all objects
- enemies
- more levels

## Known bugs
- the angles of the bow are slightly then the real aiming angle (because the arrow spritesheet only has 5 angles)

## Side note

I'm building this game for terra by Hack Club. This was my work of the first five weeks, updates will come in the next weeks of the terra event.

## Credits

- **Font:** 'Press Start 2P' designed by [CodeMan38](https://zone38.net) (Licensed under [SIL Open Font License 1.1](http://sil.org))