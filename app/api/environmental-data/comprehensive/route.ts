import { NextRequest, NextResponse } from 'next/server'
import { environmentalDataService } from '@/lib/api-clients'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius')

    const coordinates = {
      lat: lat ? parseFloat(lat) : 0,
      lng: lng ? parseFloat(lng) : 0
    }

    const radiusValue = radius ? parseInt(radius) : 50

    const data = await environmentalDataService.getComprehensiveData(coordinates, radiusValue)

    return NextResponse.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching comprehensive environmental data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch environmental data',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { country, region, indicators } = body

    // For POST requests, we might want to save user preferences or trigger data updates
    // This is a placeholder for future functionality
    
    return NextResponse.json({
      success: true,
      message: 'Data request processed',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error processing environmental data request:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process request',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
