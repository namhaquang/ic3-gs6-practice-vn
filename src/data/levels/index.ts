import { LevelCatalog, LevelId, LevelProgress } from '../../types/ic3';
import { LEVEL_1_CATALOG } from './level1';
import { LEVEL_2_CATALOG } from './level2';
import { LEVEL_3_CATALOG } from './level3';

export const LEVEL_IDS: LevelId[] = [1, 2, 3];

export const LEVEL_CATALOGS: Record<LevelId, LevelCatalog> = {
  1: LEVEL_1_CATALOG,
  2: LEVEL_2_CATALOG,
  3: LEVEL_3_CATALOG,
};

export const LEVEL_LIST: LevelCatalog[] = LEVEL_IDS.map((id) => LEVEL_CATALOGS[id]);

export function getLevelCatalog(levelId: LevelId): LevelCatalog {
  return LEVEL_CATALOGS[levelId] ?? LEVEL_1_CATALOG;
}

export function createEmptyLevelsProgress(): Record<LevelId, LevelProgress> {
  return {
    1: { completedUnits: [], examHistory: [] },
    2: { completedUnits: [], examHistory: [] },
    3: { completedUnits: [], examHistory: [] },
  };
}
