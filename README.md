# Dice Game

**Play it: [40582229.github.io/dice-game-threejs](https://40582229.github.io/dice-game-threejs/)**

My first Three.js and physics project. Pick a total, throw two dice into a stone well, and win if they land on it. It runs entirely in the browser: no server, no backend.

![Two dice in a stone well on a rocky 3D ground, with the bet buttons below](docs/screenshot.jpg)

## What I was exploring

- **Real physics.** The dice are [cannon-es](https://github.com/pmndrs/cannon-es) rigid bodies with mass, damping, friction and bounce. Dice hitting dice and dice hitting the wall use different contact materials, so they bounce differently. The well's wall is a ring of box colliders. Every throw gets a random direction, speed, upward push and spin.
- **Reading the result from the physics.** Nothing is decided in advance. When both dice have stopped, the code rotates each face's direction by the die's rotation (its quaternion) and picks the face pointing most nearly straight up.
- **PBR materials.** The ground and the well use full texture sets: colour, normal, roughness and ambient occlusion. The ground also has a displacement map on a finely divided plane, so the rocks have real height and are not just painted on. Each texture tiles, and the ground's is rotated at random so the repeat is harder to spot.
- **Dice faces drawn in code.** Each face's dots are drawn onto a canvas at start-up and used as a texture, so there are no dice image files.
- **Light and shadow.** Soft shadow maps from a directional light, plus a warm point light over the well. The shadow bias is tuned so surfaces don't shadow themselves.
- **Fair odds.** Each payout comes from the real chance of rolling that total with two dice (out of 36 combinations), set to return about 96% of stakes on average, like a real-money game. The odds shown on the buttons are worked out from the same table, so they can't disagree with what's paid.

## Making it load fast

The first version downloaded 66 MB of textures before anything appeared: 16-bit PNGs at 2048×2048. Resizing them to 1024px JPGs and dropping a map that wasn't used brought that down to under 4 MB, with almost no visible difference because the textures tile. A loading screen now shows progress while they arrive.

## Run it locally

```sh
npm install
npm run dev      # local server
npm run build    # production build in dist/
npm run deploy   # publish dist/ to GitHub Pages
```

## Built with

Three.js, cannon-es and Vite. The project started from the starter template of Bruno Simon's [Three.js Journey](https://threejs-journey.com/) course.
