import Phaser from 'phaser';
import { AdventureScene } from './AdventureScene';

export function createPhaserGame(parent: HTMLElement): {
  game: Phaser.Game;
  scene: AdventureScene;
} {
  const scene = new AdventureScene();
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: '#13241d',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    scene: [scene],
  });

  return { game, scene };
}
