import './ui/styles.css';
import { PARODY_ADS } from './data/ads';
import { DEFAULT_UNLOCKED_HERO_IDS, HERO_MAP } from './data/heroes';
import { HERO_01_STORY } from './data/stories/hero01_christmas_manager';
import { SoundEngine } from './audio/soundEngine';
import { GameEngine } from './engine/gameEngine';
import { createInitialSave, LocalStorageSaveAdapter } from './engine/saveSystem';
import { createPhaserGame } from './phaser/createGame';
import { GameUI } from './ui/GameUI';

async function bootstrap(): Promise<void> {
  const storage = new LocalStorageSaveAdapter();
  const loaded = await storage.load();
  const initialSave = loaded ?? createInitialSave(DEFAULT_UNLOCKED_HERO_IDS);

  const engine = new GameEngine(initialSave, {
    heroes: HERO_MAP,
    stories: {
      [HERO_01_STORY.heroId]: HERO_01_STORY,
    },
    ads: PARODY_ADS,
  });

  const phaserRoot = document.getElementById('phaser-root');
  if (!phaserRoot) {
    throw new Error('Missing #phaser-root mount element');
  }

  const { scene } = createPhaserGame(phaserRoot);
  const sound = new SoundEngine();

  new GameUI(engine, scene, sound, () => {
    void storage.save(engine.getSave());
  });
}

void bootstrap();
