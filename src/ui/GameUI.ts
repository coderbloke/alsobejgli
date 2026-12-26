import type {
  ControlScheme,
  CustomDifficultySettings,
  DifficultyPreset,
  GameLogEntry,
  HotspotDef,
  Language,
  LocationId,
  MusicStyle,
  NamingStyle,
  ParodyAdDef,
  SpiceLevel,
  TextSize,
  TextSpeed,
  Verb,
} from '../types/game';
import { ACHIEVEMENTS } from '../data/achievements';
import { HERO_MAP, HERO_ROSTER } from '../data/heroes';
import { NEIGHBORHOOD_SECRETS } from '../data/secrets';
import { UI_STRINGS } from '../data/uiStrings';
import { WORLD_LOCATIONS } from '../data/world';
import { SoundEngine } from '../audio/soundEngine';
import { DIFFICULTY_PRESETS, resolveDifficultySettings } from '../engine/difficulty';
import { GameEngine } from '../engine/gameEngine';
import {
  formatHolidayDate,
  formatTimeSlot,
  getKarmaBand,
  resolveCharacterName,
  t,
  tb,
} from '../engine/i18n';
import { createInitialSave, exportSaveCode, importSaveCode } from '../engine/saveSystem';
import type { AdventureScene } from '../phaser/AdventureScene';
import { shareOrDownloadResultCard } from '../share/resultCard';
import { DEFAULT_UNLOCKED_HERO_IDS } from '../data/heroes';

type ModalView =
  | null
  | 'title'
  | 'map'
  | 'corkboard'
  | 'goals'
  | 'settings'
  | 'save'
  | 'ending'
  | 'ad';

export class GameUI {
  private readonly engine: GameEngine;
  private readonly scene: AdventureScene;
  private readonly sound: SoundEngine;
  private readonly onPersist: () => void;

  private readonly hudTop = document.getElementById('hud-top')!;
  private readonly stageWrapper = document.getElementById('stage-wrapper')!;
  private readonly sceneOverlay = document.getElementById('scene-overlay')!;
  private readonly verbCoinEl = document.getElementById('verb-coin')!;
  private readonly verbBarEl = document.getElementById('verb-bar')!;
  private readonly inventoryBarEl = document.getElementById('inventory-bar')!;
  private readonly dialogueLayer = document.getElementById('dialogue-layer')!;
  private readonly modalLayer = document.getElementById('modal-layer')!;
  private readonly toastLayer = document.getElementById('toast-layer')!;

  private modal: ModalView = 'title';
  private activeVerb: Verb = 'interact';
  private selectedItemId: string | null = null;
  private activeDialogue: { dialogueId: string; nodeId: string } | null = null;
  private recentBanners: GameLogEntry[] = [];
  private currentAd: ParodyAdDef | null = null;
  private typewriterTimer: number | null = null;

  constructor(
    engine: GameEngine,
    scene: AdventureScene,
    sound: SoundEngine,
    onPersist: () => void,
  ) {
    this.engine = engine;
    this.scene = scene;
    this.sound = sound;
    this.onPersist = onPersist;

    this.scene.setCallbacks({
      onHotspotTap: (hs, sx, sy) => this.handleHotspotTap(hs, sx, sy),
      onHotspotLongPress: (hs) => this.handleHotspotLongPress(hs),
    });

    this.setupStageDropTarget();
    this.engine.subscribe(() => {
      this.onPersist();
      this.renderAll();
    });

    document.addEventListener('pointerdown', (e) => {
      this.sound.unlock();
      if (!this.verbCoinEl.contains(e.target as Node)) {
        this.verbCoinEl.classList.add('hidden');
      }
    });

    this.renderAll();
  }

  private ui(key: keyof typeof UI_STRINGS): string {
    return tb(UI_STRINGS[key], this.engine.getSettings().language);
  }

  private setupStageDropTarget(): void {
    this.stageWrapper.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    this.stageWrapper.addEventListener('drop', (e) => {
      e.preventDefault();
      const itemId = e.dataTransfer?.getData('text/plain');
      if (!itemId) return;
      const rect = this.stageWrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      const hs = this.scene.findHotspotAtNormalized(nx, ny);
      if (hs) {
        this.executeInteraction(hs.id, 'use', itemId);
      }
    });
  }

  private handleHotspotTap(hs: HotspotDef, screenX: number, screenY: number): void {
    const settings = this.engine.getSettings();
    this.sound.playSfx('click');

    if (this.selectedItemId) {
      const itemId = this.selectedItemId;
      this.selectedItemId = null;
      this.executeInteraction(hs.id, 'use', itemId);
      return;
    }

    if (settings.controls === 'verb_coin') {
      this.showVerbCoin(hs, screenX, screenY);
      return;
    }

    if (settings.controls === 'verb_bar') {
      this.executeInteraction(hs.id, this.activeVerb);
      return;
    }

    // Smart Tap: use hotspot's natural default verb
    const verb: Verb = hs.defaultVerb ?? (hs.talkDialogueId ? 'talk' : 'interact');
    this.executeInteraction(hs.id, verb);
  }

  private handleHotspotLongPress(hs: HotspotDef): void {
    this.sound.playSfx('click');
    this.executeInteraction(hs.id, 'look');
  }

  private showVerbCoin(hs: HotspotDef, x: number, y: number): void {
    const rect = this.stageWrapper.getBoundingClientRect();
    const clampedX = Math.max(90, Math.min(rect.width - 90, x));
    const clampedY = Math.max(60, Math.min(rect.height - 60, y));
    this.verbCoinEl.style.left = `${clampedX}px`;
    this.verbCoinEl.style.top = `${clampedY}px`;
    this.verbCoinEl.innerHTML = '';

    const verbs: Array<{ v: Verb; icon: string; label: string }> = [
      { v: 'look', icon: '👁️', label: this.ui('verbLook') },
      { v: 'interact', icon: '✋', label: this.ui('verbInteract') },
      { v: 'talk', icon: '💬', label: this.ui('verbTalk') },
      { v: 'use', icon: '🎒', label: this.ui('verbUse') },
    ];

    for (const entry of verbs) {
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.textContent = `${entry.icon} ${entry.label}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.verbCoinEl.classList.add('hidden');
        if (entry.v === 'use' && !this.selectedItemId) {
          this.showToast(this.ui('inventoryHint'));
          return;
        }
        this.executeInteraction(hs.id, entry.v, this.selectedItemId ?? undefined);
      });
      this.verbCoinEl.appendChild(btn);
    }

    this.verbCoinEl.classList.remove('hidden');
  }

  private executeInteraction(hotspotId: string, verb: Verb, itemId?: string): void {
    const res = this.engine.performVerb(hotspotId, verb, itemId);
    this.processResultEntries(res.entries);

    if (res.openedDialogueId) {
      const node = this.engine.getDialogueNode(res.openedDialogueId);
      if (node) {
        this.activeDialogue = { dialogueId: res.openedDialogueId, nodeId: node.id };
        this.renderDialogue();
      }
    }
    if (res.triggeredAd) {
      this.currentAd = res.triggeredAd;
      this.modal = 'ad';
      this.renderModal();
    }
    if (res.triggeredEndingId) {
      this.sound.playSfx('jingle');
      this.modal = 'ending';
      this.renderModal();
    }
  }

  private processResultEntries(entries: GameLogEntry[]): void {
    if (entries.length === 0) return;
    this.recentBanners = entries.slice(-2);
    for (const entry of entries) {
      if (entry.kind === 'clue') {
        this.sound.playSfx('clue');
        this.showToast(`📌 ${entry.text}`);
      } else if (entry.kind === 'achievement') {
        this.sound.playSfx('jingle');
        this.showToast(`🏆 ${entry.text}`);
      } else if (entry.kind === 'disaster') {
        this.sound.playSfx('disaster');
      } else if (entry.kind === 'narration' || entry.kind === 'beigli') {
        this.sound.speak(entry.text);
      }
    }
    this.renderSceneOverlay();
  }

  private showToast(message: string): void {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = message;
    this.toastLayer.appendChild(div);
    window.setTimeout(() => div.remove(), 3400);
  }

  private applyBodyAccessibilityClasses(): void {
    const s = this.engine.getSettings();
    document.body.classList.remove('text-small', 'text-medium', 'text-large');
    document.body.classList.add(`text-${s.textSize}`);
    document.body.classList.toggle('reduced-motion', s.reducedMotion);
    document.documentElement.lang = s.language;
    this.sound.updateSettings(s);
  }

  renderAll(): void {
    this.applyBodyAccessibilityClasses();
    const run = this.engine.getActiveRun();

    if (!run) {
      this.hudTop.classList.add('hidden');
      this.verbBarEl.classList.add('hidden');
      this.inventoryBarEl.classList.add('hidden');
      if (this.modal === null) this.modal = 'title';
      this.renderModal();
      return;
    }

    this.hudTop.classList.remove('hidden');
    this.inventoryBarEl.classList.remove('hidden');
    this.verbBarEl.classList.toggle('hidden', this.engine.getSettings().controls !== 'verb_bar');

    this.renderHud();
    this.renderVerbBar();
    this.renderInventory();
    this.renderSceneOverlay();
    this.syncPhaserScene();

    if (this.activeDialogue) {
      this.renderDialogue();
    } else {
      this.dialogueLayer.classList.add('hidden');
    }

    this.renderModal();
  }

  private syncPhaserScene(): void {
    const run = this.engine.getActiveRun();
    if (!run) return;
    const loc = WORLD_LOCATIONS[run.locationId];
    const s = this.engine.getSettings();
    this.sound.setAmbience(loc.ambient);
    this.scene.syncState({
      heroId: run.heroId,
      location: loc,
      hotspots: this.engine.getVisibleHotspots(),
      language: s.language,
      highlightHotspots: s.hotspotHighlighter,
      reducedMotion: s.reducedMotion,
      treePlaced: run.flags.includes('flag_tree_placed'),
      beigliPlated: run.flags.includes('flag_beigli_loved'),
    });
  }

  private renderHud(): void {
    const run = this.engine.getActiveRun();
    if (!run) return;
    const s = this.engine.getSettings();
    const loc = WORLD_LOCATIONS[run.locationId];
    const diff = resolveDifficultySettings(s.difficultyPreset, s.customDifficulty);
    const dateStr = formatHolidayDate(run.calendar.day, s.language);
    const slotStr =
      diff.timePressure === 0
        ? s.language === 'hu'
          ? 'Nyugis'
          : 'Relaxed'
        : formatTimeSlot(run.calendar.slot, s.language);

    const clueCount = this.engine.getSave().meta.discoveredClues.length;

    this.hudTop.innerHTML = `
      <div class="hud-row">
        <div class="hud-location">
          <span>📍 ${tb(loc.name, s.language)}</span>
          <span class="hud-date-pill">🗓️ ${dateStr} · ${slotStr}</span>
        </div>
        <div class="hud-actions">
          <button class="btn" data-act="map">🗺️ ${this.ui('map')}</button>
          <button class="btn" data-act="corkboard">📌 ${this.ui('corkboard')} (${clueCount})</button>
          <button class="btn" data-act="goals">✅ ${this.ui('goals')}</button>
          <button class="btn" data-act="settings">⚙️ ${this.ui('settings')}</button>
          <button class="btn" data-act="save">💾 ${this.ui('saveLoad')}</button>
          <button class="btn" data-act="title">🎄 ${this.ui('heroesMenu')}</button>
        </div>
      </div>
      <div class="meters-grid">
        ${this.meterHtml('budget', '💰', this.ui('metersBudget'), run.meters.budget)}
        ${this.meterHtml('stress', '🔥', this.ui('metersStress'), run.meters.stress)}
        ${this.meterHtml('harmony', '🤝', this.ui('metersHarmony'), run.meters.harmony)}
        ${this.meterHtml('spirit', '✨', this.ui('metersSpirit'), run.meters.spirit)}
      </div>
    `;

    this.hudTop.querySelectorAll<HTMLButtonElement>('button[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playSfx('click');
        this.modal = btn.dataset.act as ModalView;
        this.renderModal();
      });
    });
  }

  private meterHtml(key: string, icon: string, label: string, value: number): string {
    return `
      <div class="meter-box">
        <div class="meter-head">
          <span>${icon} ${label}</span>
          <strong>${value}%</strong>
        </div>
        <div class="meter-bar">
          <div class="meter-fill meter-${key}" style="width:${value}%"></div>
        </div>
      </div>
    `;
  }

  private renderVerbBar(): void {
    const verbs: Array<{ id: Verb; icon: string; label: string }> = [
      { id: 'look', icon: '👁️', label: this.ui('verbLook') },
      { id: 'interact', icon: '✋', label: this.ui('verbInteract') },
      { id: 'talk', icon: '💬', label: this.ui('verbTalk') },
    ];
    this.verbBarEl.innerHTML = '';
    for (const v of verbs) {
      const btn = document.createElement('button');
      btn.className = `btn ${this.activeVerb === v.id ? 'active' : ''}`;
      btn.textContent = `${v.icon} ${v.label}`;
      btn.addEventListener('click', () => {
        this.activeVerb = v.id;
        this.selectedItemId = null;
        this.renderVerbBar();
        this.renderInventory();
      });
      this.verbBarEl.appendChild(btn);
    }
  }

  private renderInventory(): void {
    const run = this.engine.getActiveRun();
    const story = this.engine.getActiveStory();
    if (!run || !story) return;
    const s = this.engine.getSettings();

    this.inventoryBarEl.innerHTML = '';
    const strip = document.createElement('div');
    strip.className = 'inventory-strip';

    if (run.inventory.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'inv-hint';
      empty.textContent = this.ui('inventoryEmpty');
      strip.appendChild(empty);
    } else {
      for (const itemId of run.inventory) {
        const def = story.items[itemId];
        if (!def) continue;
        const btn = document.createElement('button');
        btn.className = `inv-item ${this.selectedItemId === itemId ? 'selected' : ''}`;
        btn.draggable = true;
        btn.title = t(def.lookText, s.language, s.spice);
        btn.innerHTML = `<span>${def.icon}</span><span>${tb(def.name, s.language)}</span>`;

        btn.addEventListener('click', () => {
          this.sound.playSfx('click');
          if (this.selectedItemId && this.selectedItemId !== itemId) {
            const first = this.selectedItemId;
            this.selectedItemId = null;
            const res = this.engine.combineItems(first, itemId);
            this.processResultEntries(res.entries);
            if (res.handled) this.sound.playSfx('pickup');
            this.renderInventory();
            return;
          }
          if (this.selectedItemId === itemId) {
            // Second tap on same item inspects it
            this.selectedItemId = null;
            this.processResultEntries([
              {
                id: 'item_look',
                kind: 'narration',
                title: tb(def.name, s.language),
                text: t(def.lookText, s.language, s.spice),
              },
            ]);
          } else {
            this.selectedItemId = itemId;
          }
          this.renderInventory();
        });

        btn.addEventListener('dragstart', (e) => {
          e.dataTransfer?.setData('text/plain', itemId);
        });
        btn.addEventListener('dragover', (e) => e.preventDefault());
        btn.addEventListener('drop', (e) => {
          e.preventDefault();
          const draggedId = e.dataTransfer?.getData('text/plain');
          if (draggedId && draggedId !== itemId) {
            this.selectedItemId = null;
            const res = this.engine.combineItems(draggedId, itemId);
            this.processResultEntries(res.entries);
            this.sound.playSfx('pickup');
            this.renderInventory();
          }
        });

        strip.appendChild(btn);
      }
    }

    const hint = document.createElement('div');
    hint.className = 'inv-hint';
    hint.textContent =
      s.controls === 'smart_tap'
        ? `${this.ui('controlsHintSmart')} · ${this.ui('inventoryHint')}`
        : this.ui('inventoryHint');

    this.inventoryBarEl.appendChild(strip);
    this.inventoryBarEl.appendChild(hint);
  }

  private renderSceneOverlay(): void {
    this.sceneOverlay.innerHTML = '';
    for (const entry of this.recentBanners) {
      const card = document.createElement('div');
      card.className = `narration-banner ${entry.kind}`;
      card.innerHTML = `
        ${entry.title ? `<div class="banner-title">${entry.title}</div>` : ''}
        <div>${entry.text}</div>
      `;
      card.addEventListener('click', () => {
        this.recentBanners = [];
        this.renderSceneOverlay();
      });
      this.sceneOverlay.appendChild(card);
    }
  }

  private renderDialogue(): void {
    if (!this.activeDialogue) {
      this.dialogueLayer.classList.add('hidden');
      return;
    }
    const node = this.engine.getDialogueNode(
      this.activeDialogue.dialogueId,
      this.activeDialogue.nodeId,
    );
    if (!node) {
      this.activeDialogue = null;
      this.dialogueLayer.classList.add('hidden');
      return;
    }

    const s = this.engine.getSettings();
    const fullText = t(node.text, s.language, s.spice);
    const choices = this.engine.getAvailableDialogueChoices(node);

    this.dialogueLayer.classList.remove('hidden');
    this.dialogueLayer.innerHTML = `
      <div class="dialogue-card">
        <div class="dialogue-head">
          <div class="dialogue-speaker">
            <span class="speaker-avatar">${node.portrait}</span>
            <span>${node.speakerId.toUpperCase()}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn" data-dlg="skip">${this.ui('skip')}</button>
            <button class="btn" data-dlg="close">${this.ui('close')}</button>
          </div>
        </div>
        <div class="dialogue-body" id="dlg-text-target"></div>
        <div class="dialogue-choices" id="dlg-choices-target"></div>
      </div>
    `;

    const textTarget = this.dialogueLayer.querySelector<HTMLElement>('#dlg-text-target')!;
    const choicesTarget = this.dialogueLayer.querySelector<HTMLElement>('#dlg-choices-target')!;

    if (this.typewriterTimer !== null) {
      window.clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }

    const finishText = (): void => {
      if (this.typewriterTimer !== null) {
        window.clearInterval(this.typewriterTimer);
        this.typewriterTimer = null;
      }
      textTarget.textContent = fullText;
    };

    const delayMs =
      s.skipDialogue || s.textSpeed === 'instant' || s.reducedMotion
        ? 0
        : s.textSpeed === 'fast'
          ? 10
          : s.textSpeed === 'slow'
            ? 36
            : 20;

    if (delayMs === 0) {
      finishText();
    } else {
      let i = 0;
      this.typewriterTimer = window.setInterval(() => {
        i += 2;
        textTarget.textContent = fullText.slice(0, i);
        if (i >= fullText.length) {
          finishText();
        }
      }, delayMs);
    }

    this.sound.speak(fullText);

    this.dialogueLayer.querySelector('[data-dlg="skip"]')?.addEventListener('click', finishText);
    this.dialogueLayer.querySelector('[data-dlg="close"]')?.addEventListener('click', () => {
      finishText();
      this.activeDialogue = null;
      this.dialogueLayer.classList.add('hidden');
    });

    for (const ch of choices) {
      const btn = document.createElement('button');
      btn.className = 'btn choice-btn';
      const clueTag = ch.unlockedByClueId
        ? `<span class="clue-badge">📌 ${this.ui('clueUnlockedBadge')}</span>`
        : '';
      btn.innerHTML = `<span>${t(ch.text, s.language, s.spice)}</span>${clueTag}`;
      btn.addEventListener('click', () => {
        finishText();
        this.sound.playSfx('click');
        const res = this.engine.selectDialogueChoice(
          this.activeDialogue!.dialogueId,
          node.id,
          ch.id,
        );
        this.processResultEntries(res.entries);

        const run = this.engine.getActiveRun();
        if (run?.flags.includes('flag_finale_triggered') && !run.completedEndingId) {
          this.activeDialogue = null;
          this.dialogueLayer.classList.add('hidden');
          const endRes = this.engine.triggerHeroFinale();
          this.processResultEntries(endRes.entries);
          if (endRes.triggeredEndingId) {
            this.sound.playSfx('jingle');
            this.modal = 'ending';
            this.renderModal();
          }
          return;
        }

        if (res.nextNodeId) {
          this.activeDialogue = {
            dialogueId: this.activeDialogue!.dialogueId,
            nodeId: res.nextNodeId,
          };
          this.renderDialogue();
        } else {
          this.activeDialogue = null;
          this.dialogueLayer.classList.add('hidden');
        }
      });
      choicesTarget.appendChild(btn);
    }
  }

  private renderModal(): void {
    if (!this.modal) {
      this.modalLayer.classList.add('hidden');
      return;
    }

    this.modalLayer.classList.remove('hidden');
    switch (this.modal) {
      case 'title':
        this.renderTitleModal();
        break;
      case 'map':
        this.renderMapModal();
        break;
      case 'corkboard':
        this.renderCorkboardModal();
        break;
      case 'goals':
        this.renderGoalsModal();
        break;
      case 'settings':
        this.renderSettingsModal();
        break;
      case 'save':
        this.renderSaveModal();
        break;
      case 'ending':
        this.renderEndingModal();
        break;
      case 'ad':
        this.renderAdModal();
        break;
    }
  }

  private renderTitleModal(): void {
    const save = this.engine.getSave();
    const s = save.settings;
    const run = save.activeRun;

    const heroCards = HERO_ROSTER.map((hero) => {
      const unlocked = save.meta.unlockedHeroIds.includes(hero.id);
      const endingsCount = save.meta.completedEndings[hero.id]?.length ?? 0;
      const name = resolveCharacterName(hero.names, s.namingStyle, s.language);
      const tagline = t(hero.tagline, s.language, s.spice);

      let actionBtn = '';
      if (!unlocked) {
        actionBtn = `<button class="btn" disabled>🔒 ${this.ui('locked')}</button>`;
      } else if (!hero.playableInCurrentBuild) {
        actionBtn = `<button class="btn" disabled>⏳ ${this.ui('comingSoonPhase')}</button>`;
      } else {
        actionBtn = `<button class="btn primary" data-start-hero="${hero.id}">▶ ${this.ui('playHero')}</button>`;
      }

      return `
        <div class="hero-card ${hero.playableInCurrentBuild && unlocked ? 'playable' : ''} ${!unlocked ? 'locked' : ''}">
          <div class="hero-top">
            <span class="hero-emoji">${hero.portrait}</span>
            <div>
              <div class="hero-name">#${hero.number} ${name}</div>
              <div class="pill-row">
                ${hero.playableInCurrentBuild ? `<span class="status-pill ready">${this.ui('playableNow')}</span>` : ''}
                ${endingsCount > 0 ? `<span class="status-pill">🏁 ${endingsCount}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="hero-tag">${tagline}</div>
          <div class="inv-hint">${tb(hero.unlockHint, s.language)}</div>
          <div>${actionBtn}</div>
        </div>
      `;
    }).join('');

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="title-banner">
          <h1>🎄 ${this.ui('appTitle')}</h1>
          <p>${this.ui('appSubtitle')}</p>
          <div class="quick-toggles">
            <button class="btn ${s.language === 'hu' ? 'active' : ''}" data-lang="hu">🇭🇺 Magyar</button>
            <button class="btn ${s.language === 'en' ? 'active' : ''}" data-lang="en">🇬🇧 English</button>
            <button class="btn ${s.spice === 'cute' ? 'active' : ''}" data-spice="cute">🍬 Cute</button>
            <button class="btn ${s.spice === 'sarcastic' ? 'active' : ''}" data-spice="sarcastic">😏 Sarcastic</button>
            <button class="btn ${s.spice === 'savage' ? 'active' : ''}" data-spice="savage">🌶️ Savage</button>
            <button class="btn" data-open="settings">⚙️ ${this.ui('settings')}</button>
            <button class="btn" data-open="save">💾 ${this.ui('saveLoad')}</button>
            ${run ? `<button class="btn gold" data-resume="1">▶ ${this.ui('continueRun')}</button>` : ''}
          </div>
        </div>

        <div class="hero-grid">${heroCards}</div>

        <div class="setting-group">
          <strong>⚡ ${this.ui('trueEndingTitle')}</strong>
          <span class="inv-hint">${this.ui('trueEndingHint')} (${HERO_ROSTER.filter((h) => (save.meta.completedEndings[h.id]?.length ?? 0) > 0).length}/14)</span>
          ${
            save.meta.trueEndingUnlocked
              ? `<div><button class="btn gold" data-start-hero="true_ending_nye_blackout">🎆 ${this.ui('playHero')}</button></div>`
              : ''
          }
        </div>
      </div>
    `;

    this.modalLayer.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        this.engine.updateSettings({ language: b.dataset.lang as Language });
      });
    });
    this.modalLayer.querySelectorAll<HTMLButtonElement>('[data-spice]').forEach((b) => {
      b.addEventListener('click', () => {
        this.engine.updateSettings({ spice: b.dataset.spice as SpiceLevel });
      });
    });
    this.modalLayer.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) => {
      b.addEventListener('click', () => {
        this.modal = b.dataset.open as ModalView;
        this.renderModal();
      });
    });
    this.modalLayer.querySelector('[data-resume]')?.addEventListener('click', () => {
      this.modal = null;
      this.renderAll();
    });
    this.modalLayer.querySelectorAll<HTMLButtonElement>('[data-start-hero]').forEach((b) => {
      b.addEventListener('click', () => {
        this.sound.unlock();
        const res = this.engine.startHero(b.dataset.startHero!);
        if (res.ok) {
          this.modal = null;
          this.selectedItemId = null;
          this.activeDialogue = null;
          if (res.introEntry) {
            this.processResultEntries([res.introEntry]);
          }
          this.renderAll();
        }
      });
    });
  }

  private renderMapModal(): void {
    const run = this.engine.getActiveRun();
    if (!run) return;
    const s = this.engine.getSettings();
    const regions: Array<{ id: 'alsobejgli' | 'felsobejgli' | 'countryside'; label: string }> = [
      { id: 'alsobejgli', label: this.ui('regionAlsobejgli') },
      { id: 'felsobejgli', label: this.ui('regionFelsobejgli') },
      { id: 'countryside', label: this.ui('regionCountryside') },
    ];

    const panels = regions
      .map((reg) => {
        const locs = Object.values(WORLD_LOCATIONS).filter((l) => l.region === reg.id);
        const buttons = locs
          .map((loc) => {
            const isHere = run.locationId === loc.id;
            const hotspotCount = this.engine.getVisibleHotspots(loc.id).length;
            return `
              <button class="btn loc-btn ${isHere ? 'active' : ''}" data-travel="${loc.id}">
                <span>${tb(loc.name, s.language)}${hotspotCount > 0 ? ` (${hotspotCount})` : ''}</span>
                <span>${isHere ? this.ui('currentLocation') : '→'}</span>
              </button>
            `;
          })
          .join('');
        return `<div class="region-panel"><h3>${reg.label}</h3>${buttons}</div>`;
      })
      .join('');

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>🗺️ ${this.ui('map')} — Alsóbejgli ↔ Felsőbejgli</h2>
          <button class="btn" data-close="1">${this.ui('close')}</button>
        </div>
        <div class="map-regions">${panels}</div>
      </div>
    `;

    this.modalLayer.querySelector('[data-close]')?.addEventListener('click', () => {
      this.modal = null;
      this.renderModal();
    });
    this.modalLayer.querySelectorAll<HTMLButtonElement>('[data-travel]').forEach((b) => {
      b.addEventListener('click', () => {
        const dest = b.dataset.travel as LocationId;
        this.sound.playSfx('click');
        const res = this.engine.travelTo(dest);
        this.modal = null;
        this.processResultEntries(res.entries);
        if (res.triggeredAd) {
          this.currentAd = res.triggeredAd;
          this.modal = 'ad';
        }
        this.renderAll();
      });
    });
  }

  private renderCorkboardModal(): void {
    const save = this.engine.getSave();
    const s = save.settings;
    const discovered = new Set(save.meta.discoveredClues);

    // Build SVG red-string links between connected clues
    const lines: string[] = [];
    const seenPairs = new Set<string>();
    for (const clue of NEIGHBORHOOD_SECRETS) {
      for (const targetId of clue.connectedClueIds) {
        const pairKey = [clue.id, targetId].sort().join('--');
        if (seenPairs.has(pairKey)) continue;
        seenPairs.add(pairKey);
        const target = NEIGHBORHOOD_SECRETS.find((c) => c.id === targetId);
        if (!target) continue;
        const bothFound = discovered.has(clue.id) && discovered.has(target.id);
        lines.push(
          `<line x1="${clue.boardPos.x}%" y1="${clue.boardPos.y}%" x2="${target.boardPos.x}%" y2="${target.boardPos.y}%" stroke="${bothFound ? '#e63946' : 'rgba(230,57,70,0.35)'}" stroke-width="${bothFound ? '3' : '1.5'}" stroke-dasharray="${bothFound ? '' : '6 5'}" />`,
        );
      }
    }

    const notes = NEIGHBORHOOD_SECRETS.map((clue) => {
      const found = discovered.has(clue.id);
      return `
        <div class="clue-note ${found ? '' : 'undiscovered'}" style="left:${clue.boardPos.x}%;top:${clue.boardPos.y}%;">
          <div class="clue-pin"></div>
          <strong>${found ? tb(clue.title, s.language) : '???'}</strong>
          <div>${found ? t(clue.summary, s.language, s.spice) : s.language === 'hu' ? 'Még felfedezésre vár...' : 'Waiting to be uncovered...'}</div>
        </div>
      `;
    }).join('');

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>📌 ${this.ui('corkboardTitle')}</h2>
          <button class="btn" data-close="1">${this.ui('close')}</button>
        </div>
        <div class="corkboard-canvas">
          <svg class="corkboard-svg">${lines.join('')}</svg>
          ${notes}
        </div>
        ${discovered.size === 0 ? `<div class="inv-hint">${this.ui('corkboardEmpty')}</div>` : ''}
      </div>
    `;

    this.modalLayer.querySelector('[data-close]')?.addEventListener('click', () => {
      this.modal = null;
      this.renderModal();
    });
  }

  private renderGoalsModal(): void {
    const goals = this.engine.getActiveGoalsStatus();
    const save = this.engine.getSave();
    const s = save.settings;
    const diff = resolveDifficultySettings(s.difficultyPreset, s.customDifficulty);

    const goalsHtml = goals
      .map(
        (g) => `
          <div class="setting-group">
            <strong>${g.done ? '✅' : '⬜'} ${g.title}</strong>
            ${diff.hints > 0 ? `<div class="inv-hint">💡 ${g.hint}</div>` : ''}
          </div>
        `,
      )
      .join('');

    const achHtml = ACHIEVEMENTS.map((a) => {
      const unlocked = save.meta.unlockedAchievements.includes(a.id);
      return `
        <div class="status-pill ${unlocked ? 'ready' : ''}">
          ${unlocked ? a.icon : '🔒'} ${unlocked || !a.hidden ? tb(a.title, s.language) : '???'}
        </div>
      `;
    }).join('');

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>✅ ${this.ui('goals')}</h2>
          <button class="btn" data-close="1">${this.ui('close')}</button>
        </div>
        ${goalsHtml}
        <div class="setting-group">
          <strong>🏆 ${s.language === 'hu' ? 'Trófeák' : 'Achievements'}</strong>
          <div class="pill-row">${achHtml}</div>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('[data-close]')?.addEventListener('click', () => {
      this.modal = null;
      this.renderModal();
    });
  }

  private renderSettingsModal(): void {
    const s = this.engine.getSettings();
    const effDiff = resolveDifficultySettings(s.difficultyPreset, s.customDifficulty);

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>⚙️ ${this.ui('settings')}</h2>
          <button class="btn" data-close="1">${this.ui('close')}</button>
        </div>

        <div class="settings-grid">
          <div class="setting-group">
            <strong>🌍 Language & Humor</strong>
            <label>Language
              <select data-set="language">
                <option value="hu" ${s.language === 'hu' ? 'selected' : ''}>Magyar</option>
                <option value="en" ${s.language === 'en' ? 'selected' : ''}>English</option>
              </select>
            </label>
            <label>Spice Slider
              <select data-set="spice">
                <option value="cute" ${s.spice === 'cute' ? 'selected' : ''}>Cute</option>
                <option value="sarcastic" ${s.spice === 'sarcastic' ? 'selected' : ''}>Sarcastic</option>
                <option value="savage" ${s.spice === 'savage' ? 'selected' : ''}>Savage</option>
              </select>
            </label>
            <label>Naming Style
              <select data-set="namingStyle">
                <option value="realistic_hu" ${s.namingStyle === 'realistic_hu' ? 'selected' : ''}>Realistic HU</option>
                <option value="pun" ${s.namingStyle === 'pun' ? 'selected' : ''}>Pun Names</option>
                <option value="roles_only" ${s.namingStyle === 'roles_only' ? 'selected' : ''}>Roles Only</option>
                <option value="en_adapted" ${s.namingStyle === 'en_adapted' ? 'selected' : ''}>English Adapted</option>
              </select>
            </label>
          </div>

          <div class="setting-group">
            <strong>🎮 Controls & Accessibility</strong>
            <label>Controls
              <select data-set="controls">
                <option value="smart_tap" ${s.controls === 'smart_tap' ? 'selected' : ''}>Smart Tap (+Long-Press Look)</option>
                <option value="verb_bar" ${s.controls === 'verb_bar' ? 'selected' : ''}>Verb Bar</option>
                <option value="verb_coin" ${s.controls === 'verb_coin' ? 'selected' : ''}>Verb Coin</option>
              </select>
            </label>
            <label>Text Size
              <select data-set="textSize">
                <option value="small" ${s.textSize === 'small' ? 'selected' : ''}>Small</option>
                <option value="medium" ${s.textSize === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="large" ${s.textSize === 'large' ? 'selected' : ''}>Large</option>
              </select>
            </label>
            <label>Text Speed
              <select data-set="textSpeed">
                <option value="slow" ${s.textSpeed === 'slow' ? 'selected' : ''}>Slow</option>
                <option value="normal" ${s.textSpeed === 'normal' ? 'selected' : ''}>Normal</option>
                <option value="fast" ${s.textSpeed === 'fast' ? 'selected' : ''}>Fast</option>
                <option value="instant" ${s.textSpeed === 'instant' ? 'selected' : ''}>Instant</option>
              </select>
            </label>
            <label><input type="checkbox" data-check="hotspotHighlighter" ${s.hotspotHighlighter ? 'checked' : ''} /> Hotspot Highlighter</label>
            <label><input type="checkbox" data-check="reducedMotion" ${s.reducedMotion ? 'checked' : ''} /> Reduced Motion</label>
            <label><input type="checkbox" data-check="skipDialogue" ${s.skipDialogue ? 'checked' : ''} /> Instant Dialogue Skip</label>
          </div>

          <div class="setting-group">
            <strong>🎵 Audio & Voice</strong>
            <label>Carol Music
              <select data-set="musicStyle">
                <option value="chiptune" ${s.musicStyle === 'chiptune' ? 'selected' : ''}>Chiptune</option>
                <option value="jazzy" ${s.musicStyle === 'jazzy' ? 'selected' : ''}>Jazzy</option>
                <option value="off" ${s.musicStyle === 'off' ? 'selected' : ''}>Off</option>
              </select>
            </label>
            <label><input type="checkbox" data-check="ambienceEnabled" ${s.ambienceEnabled ? 'checked' : ''} /> Location Ambience</label>
            <label><input type="checkbox" data-check="sfxEnabled" ${s.sfxEnabled ? 'checked' : ''} /> Sound Effects</label>
            <label><input type="checkbox" data-check="ttsEnabled" ${s.ttsEnabled ? 'checked' : ''} /> Robotic TTS "Voice Acting"</label>
          </div>

          <div class="setting-group">
            <strong>🔥 Difficulty (Presets + 6 Custom Axes)</strong>
            <label>Preset
              <select data-set="difficultyPreset">
                <option value="relaxed" ${s.difficultyPreset === 'relaxed' ? 'selected' : ''}>Relaxed</option>
                <option value="normal" ${s.difficultyPreset === 'normal' ? 'selected' : ''}>Normal</option>
                <option value="hard" ${s.difficultyPreset === 'hard' ? 'selected' : ''}>Hard</option>
                <option value="hungarian_family_christmas" ${s.difficultyPreset === 'hungarian_family_christmas' ? 'selected' : ''}>Hungarian Family Christmas</option>
                <option value="custom" ${s.difficultyPreset === 'custom' ? 'selected' : ''}>Custom</option>
              </select>
            </label>
            ${this.customAxisHtml('hints', 'Hints', effDiff.hints)}
            ${this.customAxisHtml('puzzleComplexity', 'Puzzle Complexity', effDiff.puzzleComplexity)}
            ${this.customAxisHtml('timePressure', 'Time Pressure', effDiff.timePressure)}
            ${this.customAxisHtml('meterDrain', 'Meter Drain', effDiff.meterDrain)}
            ${this.customAxisHtml('npcStrictness', 'Character Strictness', effDiff.npcStrictness)}
            ${this.customAxisHtml('disasterFrequency', 'Random Disasters', effDiff.disasterFrequency)}
          </div>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('[data-close]')?.addEventListener('click', () => {
      this.modal = this.engine.getActiveRun() ? null : 'title';
      this.renderModal();
    });

    this.modalLayer.querySelectorAll<HTMLSelectElement>('select[data-set]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const key = sel.dataset.set!;
        if (key === 'difficultyPreset') {
          const preset = sel.value as DifficultyPreset;
          this.engine.updateSettings({
            difficultyPreset: preset,
            ...(preset !== 'custom' ? { customDifficulty: { ...DIFFICULTY_PRESETS[preset] } } : {}),
          });
        } else {
          this.engine.updateSettings({
            [key]: sel.value as Language | SpiceLevel | NamingStyle | ControlScheme | TextSize | TextSpeed | MusicStyle,
          });
        }
      });
    });

    this.modalLayer.querySelectorAll<HTMLInputElement>('input[data-check]').forEach((chk) => {
      chk.addEventListener('change', () => {
        this.engine.updateSettings({ [chk.dataset.check!]: chk.checked });
      });
    });

    this.modalLayer.querySelectorAll<HTMLInputElement>('input[data-axis]').forEach((rng) => {
      rng.addEventListener('input', () => {
        const axis = rng.dataset.axis as keyof CustomDifficultySettings;
        const val = Number(rng.value) as 0 | 1 | 2;
        this.engine.updateSettings({
          difficultyPreset: 'custom',
          customDifficulty: {
            ...resolveDifficultySettings(s.difficultyPreset, s.customDifficulty),
            [axis]: val,
          },
        });
      });
    });
  }

  private customAxisHtml(axis: keyof CustomDifficultySettings, label: string, value: number): string {
    return `
      <label>${label} (${value}/2)
        <input type="range" min="0" max="2" step="1" value="${value}" data-axis="${axis}" />
      </label>
    `;
  }

  private renderSaveModal(): void {
    const code = exportSaveCode(this.engine.getSave());

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>💾 ${this.ui('saveLoad')}</h2>
          <button class="btn" data-close="1">${this.ui('close')}</button>
        </div>

        <div class="setting-group">
          <strong>📤 ${this.ui('exportCode')}</strong>
          <textarea class="save-code-box" readonly id="export-code-box">${code}</textarea>
          <button class="btn gold" id="btn-copy-code">📋 ${this.ui('exportCode')}</button>
        </div>

        <div class="setting-group">
          <strong>📥 ${this.ui('importCode')}</strong>
          <textarea class="save-code-box" id="import-code-box" placeholder="${this.ui('importPlaceholder')}"></textarea>
          <button class="btn primary" id="btn-import-code">🔄 ${this.ui('importCode')}</button>
        </div>

        <div class="setting-group">
          <button class="btn" id="btn-reset-save">🗑️ ${this.ui('resetSave')}</button>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('[data-close]')?.addEventListener('click', () => {
      this.modal = this.engine.getActiveRun() ? null : 'title';
      this.renderModal();
    });

    this.modalLayer.querySelector('#btn-copy-code')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code);
        this.showToast(this.ui('copied'));
      } catch {
        const box = this.modalLayer.querySelector<HTMLTextAreaElement>('#export-code-box');
        box?.select();
        this.showToast(this.ui('copied'));
      }
    });

    this.modalLayer.querySelector('#btn-import-code')?.addEventListener('click', () => {
      const input =
        this.modalLayer.querySelector<HTMLTextAreaElement>('#import-code-box')?.value ?? '';
      const parsed = importSaveCode(input);
      if (!parsed.ok) {
        this.showToast(this.ui('importError'));
        return;
      }
      this.engine.replaceSave(parsed.save);
      this.showToast(this.ui('importSuccess'));
      this.modal = this.engine.getActiveRun() ? null : 'title';
      this.renderAll();
    });

    this.modalLayer.querySelector('#btn-reset-save')?.addEventListener('click', () => {
      this.engine.replaceSave(createInitialSave(DEFAULT_UNLOCKED_HERO_IDS));
      this.modal = 'title';
      this.renderAll();
    });
  }

  private renderEndingModal(): void {
    const run = this.engine.getActiveRun();
    const story = this.engine.getActiveStory();
    if (!run || !story || !run.completedEndingId) return;
    const ending = story.endings[run.completedEndingId];
    if (!ending) return;

    const hero = HERO_MAP[run.heroId];
    const s = this.engine.getSettings();
    const karmaBand = getKarmaBand(run.karma);
    const heroName = resolveCharacterName(hero.names, s.namingStyle, s.language);

    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="title-banner">
          <div style="font-size:2.6em;">${hero.portrait} ${ending.badgeIcon}</div>
          <h1>${tb(ending.title, s.language)}</h1>
          <p>${heroName}</p>
        </div>

        <div class="setting-group">
          <div>${t(ending.summary, s.language, s.spice)}</div>
          <div style="color:var(--gold);font-style:italic;">“${t(ending.karmaFlavor[karmaBand], s.language, s.spice)}”</div>
          <div class="inv-hint">🔮 ${t(ending.nextHeroHint, s.language, s.spice)}</div>
        </div>

        <div class="quick-toggles">
          <button class="btn gold" id="btn-share-card">🖼️ ${this.ui('shareCard')}</button>
          <button class="btn primary" id="btn-replay-hero">🔁 ${this.ui('replayHero')}</button>
          <button class="btn" id="btn-back-heroes">🎄 ${this.ui('backToHeroes')}</button>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('#btn-share-card')?.addEventListener('click', async () => {
      const save = this.engine.getSave();
      const outcome = await shareOrDownloadResultCard({
        heroName,
        heroPortrait: hero.portrait,
        ending,
        meters: run.meters,
        karma: run.karma,
        language: s.language,
        spice: s.spice,
        cluesFound: save.meta.discoveredClues.length,
        achievementsCount: save.meta.unlockedAchievements.length,
      });
      if (outcome !== 'failed') {
        this.showToast(
          outcome === 'shared'
            ? s.language === 'hu'
              ? 'Megosztva!'
              : 'Shared!'
            : s.language === 'hu'
              ? 'Eredménykártya letöltve!'
              : 'Result card downloaded!',
        );
      }
    });

    this.modalLayer.querySelector('#btn-replay-hero')?.addEventListener('click', () => {
      const res = this.engine.startHero(run.heroId);
      this.modal = null;
      if (res.introEntry) this.processResultEntries([res.introEntry]);
      this.renderAll();
    });

    this.modalLayer.querySelector('#btn-back-heroes')?.addEventListener('click', () => {
      this.modal = 'title';
      this.renderModal();
    });
  }

  private renderAdModal(): void {
    const ad = this.currentAd;
    if (!ad) {
      this.modal = null;
      this.renderModal();
      return;
    }
    const s = this.engine.getSettings();
    this.modalLayer.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2>📻 ${this.ui('adBreak')} — ${tb(ad.station, s.language)}</h2>
        </div>
        <div class="setting-group">
          <strong style="color:var(--gold);font-size:1.15em;">${tb(ad.headline, s.language)}</strong>
          <div>${t(ad.copy, s.language, s.spice)}</div>
        </div>
        <button class="btn primary" id="btn-ad-continue">${this.ui('adContinue')} →</button>
      </div>
    `;

    this.modalLayer.querySelector('#btn-ad-continue')?.addEventListener('click', () => {
      this.currentAd = null;
      this.modal = null;
      this.renderModal();
    });
  }
}
