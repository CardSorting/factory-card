export interface CardAbility {
  name: string;
  description: string;
  type?: string;
}

export interface CardMove {
  name: string;
  description?: string;
  damage?: string | number;
  energyCost?: string[];
}

export interface CardData {
  id: number;
  name: string;
  cardName?: string;
  type: string;
  cardType?: string;
  subtype?: string;
  cardSubtype?: string;
  supertype: string;
  cardSupertype?: string;
  rarity?: string;
  cardRarity?: string;
  hitpoints?: number;
  isPublic?: boolean;
  cardEditorState?: any;
  imageData?: {
    dataUrl?: string;
    width?: number;
    height?: number;
    generated?: string[];
    thumbs?: string[];
  };
  illustrator?: string;
  description?: string;
  dexStats?: string;
  ability?: CardAbility;
  moves?: CardMove[] | { move1?: CardMove; move2?: CardMove };
  createdAt?: string;
  animationUrl?: string;
  animationKey?: string;
  animationPrompt?: string;
  animatedAt?: string;
}

export const getTypeIdFromName = (typeName: string): number => {
  const typeMap: Record<string, number> = {
    Grass: 1,
    Fire: 2,
    Water: 3,
    Lightning: 4,
    Psychic: 5,
    Fighting: 6,
    Dark: 7,
    Metal: 8,
    Dragon: 9,
    Fairy: 10,
    Colorless: 11,
  };
  return typeMap[typeName] || 11;
};

export const getSupertypeIdFromName = (supertypeName: string): number => {
  return supertypeName === 'Trainer' ? 2 : supertypeName === 'Energy' ? 3 : 1;
};

export const getSubtypeIdFromName = (subtypeName?: string): number => {
  if (!subtypeName) return 1;
  const subtypeMap: Record<string, number> = {
    Basic: 1,
    'Stage 1': 2,
    'Stage 2': 3,
    Baby: 4,
    Restored: 5,
    'Level-Up': 6,
    MEGA: 7,
    BREAK: 8,
    GX: 9,
    'TAG TEAM': 10,
    V: 11,
    VMAX: 12,
    VSTAR: 13,
  };
  return subtypeMap[subtypeName] || 1;
};

export const getRarityIdFromName = (rarityName?: string): number => {
  if (!rarityName) return 1;
  const rarityMap: Record<string, number> = {
    Promo: 1,
    'Full Art': 2,
    'Golden Full Art': 3,
    Rainbow: 4,
    'Supporter Full Art': 5,
    'Gold Star': 6,
    Gilded: 7,
    'Character Rare': 8,
    Common: 1,
    Uncommon: 1,
    Rare: 1,
    'Rare Holo': 2,
    'Rare Holo EX': 2,
    'Rare Holo GX': 2,
    'Rare Holo V': 2,
    'Rare Holo VMAX': 2,
    'Rare Secret': 3,
  };
  return rarityMap[rarityName] || 1;
};

export const generateCardState = (card: CardData) => {
  if (!card) {
    console.error('generateCardState: No card provided');
    return null;
  }

  const normalizedCard = {
    id: card.id,
    name: card.cardName || card.name || '',
    type: card.cardType || card.type || '',
    subtype: card.cardSubtype || card.subtype,
    supertype: card.cardSupertype || card.supertype || '',
    rarity: card.cardRarity || card.rarity,
    hitpoints: card.hitpoints,
    isPublic: card.isPublic,
    cardEditorState: card.cardEditorState,
    imageData: card.imageData,
    illustrator: card.illustrator,
    description: card.description,
    dexStats: card.dexStats,
    ability: card.ability,
    moves: card.moves,
    animationUrl: card.animationUrl,
    animationKey: card.animationKey,
    animationPrompt: card.animationPrompt,
    animatedAt: card.animatedAt,
  };

  if (normalizedCard.cardEditorState) {
    const isCharacterRare = normalizedCard.rarity === 'Character Rare';
    const hasWrongRarity =
      isCharacterRare && normalizedCard.cardEditorState.rarityId !== 8;
    const hasWrongType =
      normalizedCard.cardEditorState.typeId === 11 &&
      normalizedCard.type !== 'Colorless';

    if (hasWrongRarity || hasWrongType) {
      const correctedTypeId = getTypeIdFromName(normalizedCard.type);
      return {
        ...normalizedCard.cardEditorState,
        rarityId: isCharacterRare ? 8 : normalizedCard.cardEditorState.rarityId,
        typeId: correctedTypeId,
        typeImgId: correctedTypeId,
        rarityIconId: isCharacterRare
          ? 8
          : normalizedCard.cardEditorState.rarityIconId,
        subtypeId: 1,
      };
    } else {
      return normalizedCard.cardEditorState;
    }
  } else {
    return {
      name: normalizedCard.name || '',
      subname: '',
      description: normalizedCard.description || '',
      hitpoints: normalizedCard.hitpoints || 100,
      typeId: getTypeIdFromName(normalizedCard.type),
      typeImgId: getTypeIdFromName(normalizedCard.type),
      supertypeId: getSupertypeIdFromName(normalizedCard.supertype),
      subtypeId: getSubtypeIdFromName(normalizedCard.subtype),
      rarityId: getRarityIdFromName(normalizedCard.rarity),
      rarityIconId: getRarityIdFromName(normalizedCard.rarity),
      baseSetId: 1,
      totalInSet: '100',
      cardNumber: '1',
      illustrator: normalizedCard.illustrator || 'Unknown',
      dexStats: normalizedCard.dexStats || '',
      ability: normalizedCard.ability || undefined,
      moves: normalizedCard.moves || [],
      weakness: null,
      resistance: null,
      retreatCost: 1,
      evolvesFromId: null,
      rotationId: 1,
      setIconId: 1,
    };
  }
};

export const normalizeCardData = (
  rawCard: Record<string, any>,
): CardData => {
  return {
    id: (rawCard.cardId || rawCard.id) as number,
    name: (rawCard.cardName || rawCard.name || '') as string,
    type: (rawCard.cardType || rawCard.type || '') as string,
    subtype: (rawCard.cardSubtype || rawCard.subtype) as string | undefined,
    supertype: (rawCard.cardSupertype || rawCard.supertype || '') as string,
    rarity: (rawCard.cardRarity || rawCard.rarity) as string | undefined,
    hitpoints: rawCard.hitpoints as number | undefined,
    isPublic: rawCard.isPublic as boolean | undefined,
    cardEditorState: rawCard.cardEditorState as any | undefined,
    imageData: rawCard.imageData as
      | {
          dataUrl?: string;
          width?: number;
          height?: number;
          generated?: string[];
          thumbs?: string[];
        }
      | undefined,
    illustrator: rawCard.illustrator as string | undefined,
    description: rawCard.description as string | undefined,
    dexStats: rawCard.dexStats as string | undefined,
    ability: rawCard.ability as CardAbility | undefined,
    moves: rawCard.moves as
      | CardMove[]
      | { move1?: CardMove; move2?: CardMove }
      | undefined,
    createdAt: rawCard.createdAt as string | undefined,
    animationUrl: rawCard.animationUrl as string | undefined,
    animationKey: rawCard.animationKey as string | undefined,
    animationPrompt: rawCard.animationPrompt as string | undefined,
    animatedAt: rawCard.animatedAt as string | undefined,
  };
};
