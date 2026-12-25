import type { HeroStory, LocalizedText, LocationId } from '../types/game';

export interface ContentValidationIssue {
  path: string;
  message: string;
}

const FORBIDDEN_POLITICAL_TERMS = [
  'orbán',
  'orban',
  'gyurcsány',
  'gyurcsany',
  'fidesz',
  'tisza párt',
  'parlament választás',
];

const CUTE_FORBIDDEN_WORDS = ['bazdmeg', 'b*sz', 'fasz', 'kurva', 'shit', 'fuck', 'damn', 'hell'];

function containsWholeWord(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'iu');
  return re.test(text);
}

export function validateLocalizedText(
  text: LocalizedText,
  path: string,
  issues: ContentValidationIssue[],
): void {
  const langs = ['hu', 'en'] as const;
  const spices = ['cute', 'sarcastic', 'savage'] as const;

  for (const lang of langs) {
    for (const spice of spices) {
      const value = text[lang]?.[spice];
      if (typeof value !== 'string' || value.trim().length === 0) {
        issues.push({ path: `${path}.${lang}.${spice}`, message: 'Missing or empty text variant' });
        continue;
      }

      for (const term of FORBIDDEN_POLITICAL_TERMS) {
        if (containsWholeWord(value, term)) {
          issues.push({
            path: `${path}.${lang}.${spice}`,
            message: `Violates content boundary (real politics): "${term}"`,
          });
        }
      }

      if (spice === 'cute') {
        for (const bad of CUTE_FORBIDDEN_WORDS) {
          if (containsWholeWord(value, bad)) {
            issues.push({
              path: `${path}.${lang}.${spice}`,
              message: `Cute spice level must not include profanity: "${bad}"`,
            });
          }
        }
      }
    }
  }
}

export function validateHeroStory(
  story: HeroStory,
  validLocationIds: Set<LocationId>,
): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];

  validateLocalizedText(story.introNarrator, `${story.heroId}.introNarrator`, issues);

  for (const item of Object.values(story.items)) {
    validateLocalizedText(item.description, `${story.heroId}.items.${item.id}.description`, issues);
    validateLocalizedText(item.lookText, `${story.heroId}.items.${item.id}.lookText`, issues);
  }

  for (const rule of story.combineRules) {
    if (!story.items[rule.itemA]) {
      issues.push({ path: `${story.heroId}.combine.${rule.itemA}`, message: 'Unknown itemA' });
    }
    if (!story.items[rule.itemB]) {
      issues.push({ path: `${story.heroId}.combine.${rule.itemB}`, message: 'Unknown itemB' });
    }
    if (!story.items[rule.resultItemId]) {
      issues.push({
        path: `${story.heroId}.combine.${rule.resultItemId}`,
        message: 'Unknown resultItemId',
      });
    }
    validateLocalizedText(rule.message, `${story.heroId}.combine.${rule.resultItemId}.message`, issues);
  }

  for (const hs of story.hotspots) {
    if (!validLocationIds.has(hs.locationId)) {
      issues.push({
        path: `${story.heroId}.hotspots.${hs.id}`,
        message: `Unknown locationId "${hs.locationId}"`,
      });
    }
    validateLocalizedText(hs.lookText, `${story.heroId}.hotspots.${hs.id}.lookText`, issues);
    if (hs.absurdLookText) {
      validateLocalizedText(
        hs.absurdLookText,
        `${story.heroId}.hotspots.${hs.id}.absurdLookText`,
        issues,
      );
    }
    if (hs.interactText) {
      validateLocalizedText(
        hs.interactText,
        `${story.heroId}.hotspots.${hs.id}.interactText`,
        issues,
      );
    }
    if (hs.talkDialogueId && !story.dialogues[hs.talkDialogueId]) {
      issues.push({
        path: `${story.heroId}.hotspots.${hs.id}`,
        message: `Missing dialogue "${hs.talkDialogueId}"`,
      });
    }
    for (const use of hs.itemUses ?? []) {
      if (!story.items[use.itemId]) {
        issues.push({
          path: `${story.heroId}.hotspots.${hs.id}.itemUses.${use.itemId}`,
          message: `Unknown item "${use.itemId}"`,
        });
      }
      validateLocalizedText(
        use.message,
        `${story.heroId}.hotspots.${hs.id}.itemUses.${use.itemId}.message`,
        issues,
      );
    }
  }

  for (const dlg of Object.values(story.dialogues)) {
    if (!dlg.nodes[dlg.entryNodeId]) {
      issues.push({
        path: `${story.heroId}.dialogues.${dlg.id}`,
        message: `Missing entry node "${dlg.entryNodeId}"`,
      });
    }
    for (const node of Object.values(dlg.nodes)) {
      validateLocalizedText(node.text, `${story.heroId}.dialogues.${dlg.id}.${node.id}.text`, issues);
      for (const ch of node.choices) {
        validateLocalizedText(
          ch.text,
          `${story.heroId}.dialogues.${dlg.id}.${node.id}.${ch.id}.text`,
          issues,
        );
        validateLocalizedText(
          ch.response,
          `${story.heroId}.dialogues.${dlg.id}.${node.id}.${ch.id}.response`,
          issues,
        );
        if (ch.nextNodeId && !dlg.nodes[ch.nextNodeId]) {
          issues.push({
            path: `${story.heroId}.dialogues.${dlg.id}.${node.id}.${ch.id}`,
            message: `Broken nextNodeId "${ch.nextNodeId}"`,
          });
        }
      }
    }
  }

  const endingCount = Object.keys(story.endings).length;
  if (endingCount < 3) {
    issues.push({
      path: `${story.heroId}.endings`,
      message: `Expected at least 3 endings, found ${endingCount}`,
    });
  }

  for (const end of Object.values(story.endings)) {
    validateLocalizedText(end.summary, `${story.heroId}.endings.${end.id}.summary`, issues);
    validateLocalizedText(
      end.karmaFlavor.grinch,
      `${story.heroId}.endings.${end.id}.karmaFlavor.grinch`,
      issues,
    );
    validateLocalizedText(
      end.karmaFlavor.balanced,
      `${story.heroId}.endings.${end.id}.karmaFlavor.balanced`,
      issues,
    );
    validateLocalizedText(
      end.karmaFlavor.saint,
      `${story.heroId}.endings.${end.id}.karmaFlavor.saint`,
      issues,
    );
    validateLocalizedText(
      end.nextHeroHint,
      `${story.heroId}.endings.${end.id}.nextHeroHint`,
      issues,
    );
  }

  return issues;
}
