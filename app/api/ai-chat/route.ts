import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      )
    }

    // Mock AI response for development
    // In production, this would integrate with OpenAI, Anthropic, or other AI services
    const aiResponse = generateMockAIResponse(message)

    return NextResponse.json({
      success: true,
      data: {
        response: aiResponse,
        conversationId: conversationId || generateConversationId(),
        timestamp: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('AI Chat API error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process AI chat request',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

function generateMockAIResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('climate') || lowerMessage.includes('environment')) {
    return "I can help you with climate and environmental data! Our platform provides real-time monitoring of deforestation, ocean health, air quality, and more. What specific environmental information are you looking for?"
  }
  
  if (lowerMessage.includes('forest') || lowerMessage.includes('deforestation')) {
    return "Our Global Forest Watch integration provides real-time deforestation alerts and forest monitoring data. You can view forest loss/gain data, deforestation alerts, and intact forest landscape percentages for different regions."
  }
  
  if (lowerMessage.includes('ocean') || lowerMessage.includes('marine')) {
    return "I can provide ocean health data including biodiversity scores, fishing pressure, marine protected areas, and clean water metrics from the Ocean Health Index. Which region are you interested in?"
  }
  
  if (lowerMessage.includes('data') || lowerMessage.includes('api')) {
    return "Our platform integrates data from multiple sources including UNEP, Global Forest Watch, Ocean Health Index, and NASA Climate Data. You can access this data through our API endpoints or the data integration dashboard."
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
    return "I'm here to help you navigate our climate action platform! You can ask me about environmental data, funding opportunities, project collaboration, or how to use any of our features."
  }
  
  return "Thank you for your message! I'm an AI assistant focused on climate action and environmental data. How can I help you with environmental monitoring, project funding, or collaboration on our platform?"
}

function generateConversationId(): string {
  return `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}