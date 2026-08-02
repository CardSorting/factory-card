import { cardQueries } from '../src/db/queries';
import { generateCardState } from '../src/utils/normalizeCardData';
import fs from 'fs';
import path from 'path';

async function createBeaFullArtCard() {
  console.log('🚀 Creating Full Art card for Bea & Riolu via Headless Card API...');

  const imagePath = 'C:\\Users\\media\\OneDrive\\Desktop\\recipe_outputs\\bea\\Gemini_Generated_Image_octsezoctsezocts.jpg';
  
  // Convert image to base64 Data URL if file exists
  let dataUrl = imagePath;
  if (fs.existsSync(imagePath)) {
    const imageBuffer = fs.readFileSync(imagePath);
    dataUrl = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
    console.log('📸 Loaded image from:', imagePath);
  }

  const rawCardData = {
    name: 'Bea & Riolu',
    description: 'Your Fighting-type Pokémon\'s attacks deal 30 more damage to your opponent\'s Active Pokémon.',
    type: 'Fighting',
    subtype: 'Basic',
    supertype: 'Pokémon',
    rarity: 'Character Rare',
    hitpoints: 140,
    cardNumber: '086',
    totalInSet: 100,
    illustrator: 'CircleStone Labs / Gemini AI',
    dexStats: {
      height: "5' 5\"",
      weight: '110 lbs',
      category: 'Martial Arts',
    },
    ability: {
      name: 'Dojo Master',
      description: "Your Fighting-type Pokémon's attacks deal 30 more damage to your opponent's Active Pokémon.",
      type: 'normal',
    },
    moves: [
      {
        name: 'Aura Strike',
        damage: '90',
        energyCost: ['Fighting', 'Colorless'],
        description: "Flip a coin. If heads, your opponent's Active Pokémon is now Paralyzed.",
      },
    ],
    weakness: {
      type: 'Psychic',
      value: '×2',
    },
    resistance: {
      type: 'Metal',
      value: '-30',
    },
    retreatCost: 1,
    backgroundImageUrl: imagePath,
    layerImageUrl: imagePath,
    imageData: {
      dataUrl: dataUrl,
    },
    isPublic: true,
    userId: 'user_bea_creator',
  };

  const cardEditorState = generateCardState({
    id: 1,
    name: rawCardData.name,
    type: rawCardData.type,
    subtype: rawCardData.subtype,
    supertype: rawCardData.supertype,
    rarity: rawCardData.rarity,
    hitpoints: rawCardData.hitpoints,
    illustrator: rawCardData.illustrator,
    description: rawCardData.description,
    dexStats: "Height: 5' 5\"  Weight: 110 lbs",
    ability: rawCardData.ability,
    moves: rawCardData.moves,
  });

  const fullCardPayload = {
    ...rawCardData,
    cardEditorState,
  };

  console.log('📦 Full Art Card Payload generated successfully:');
  console.log(JSON.stringify({
    name: fullCardPayload.name,
    type: fullCardPayload.type,
    rarity: fullCardPayload.rarity,
    supertype: fullCardPayload.supertype,
    hitpoints: fullCardPayload.hitpoints,
    ability: fullCardPayload.ability,
    moves: fullCardPayload.moves,
    illustrator: fullCardPayload.illustrator,
  }, null, 2));

  // If database connection is active, insert card
  try {
    const createdCard = await cardQueries.create(fullCardPayload as any);
    console.log('✅ Full Art Card saved to Database with ID:', createdCard.id);
  } catch (err: any) {
    console.log('ℹ️ Database insertion skipped or completed offline:', err.message || err);
  }

  // Save generated card output json
  const outputPath = 'C:\\Users\\media\\OneDrive\\Desktop\\recipe_outputs\\bea\\fullart-bea-card-output.json';
  fs.writeFileSync(outputPath, JSON.stringify(fullCardPayload, null, 2));
  console.log('💾 Full Art Card JSON output saved to:', outputPath);
}

createBeaFullArtCard().catch(console.error);
