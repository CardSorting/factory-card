export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { generateSimpleCardData } from '../../../src/features/generation/card-service';
import { auth } from '../../../auth';
import { GeneratedCardsService } from '../../../src/services/generated-cards-service';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    const currentUser = session?.user;
    
    if (!currentUser) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { pokemonName } = await request.json();

    if (!pokemonName?.trim()) {
      return NextResponse.json(
        { error: 'Pokemon name is required' },
        { status: 400 }
      );
    }

    const generationStartTime = Date.now();
    const cardData = await generateSimpleCardData(pokemonName.trim());
    const generationEndTime = Date.now();
    const generationTimeMs = generationEndTime - generationStartTime;

    // Save the generated card data to the database
    const saveResult = await GeneratedCardsService.saveGeneratedCard({
      userId: currentUser.id!,
      pokemonName: pokemonName.trim(),
      generatedData: cardData,
      generationTimeMs,
      rawAiResponse: cardData
    });

    if (!saveResult.success) {
      console.warn('[generate-simple-card] Failed to save generated card:', saveResult.error);
    }

    return NextResponse.json(cardData);
  } catch (error) {
    console.error('AI generation error:', error);

    let errorMessage = 'Failed to generate card. Please try again.';
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        errorMessage = 'Google AI service not properly configured.';
      } else if (error.message.includes('parse')) {
        errorMessage = 'AI returned invalid data. Please try again.';
      } else if (error.message.includes('No response')) {
        errorMessage = 'AI service temporarily unavailable. Please try again.';
      }
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}