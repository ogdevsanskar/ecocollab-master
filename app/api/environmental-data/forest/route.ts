import { NextRequest, NextResponse } from 'next/server'
import { GlobalForestWatchAPI } from '@/lib/api-clients'

const gfwAPI = new GlobalForestWatchAPI()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const country = searchParams.get('country')
    const region = searchParams.get('region')
    const year = searchParams.get('year')
    const limit = searchParams.get('limit')

    const params = {
      country: country || undefined,
      region: region || undefined,
      year: year ? parseInt(year) : undefined,
      limit: limit ? parseInt(limit) : undefined
    }

    const data = await gfwAPI.getForestLossData(params)

    return NextResponse.json({
      success: true,
      ...data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching forest data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch forest data',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { coordinates, radius } = body

    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Coordinates (lat, lng) are required',
          timestamp: new Date().toISOString()
        },
        { status: 400 }
      )
    }

    const alerts = await gfwAPI.getDeforestationAlerts(coordinates, radius || 10)

    return NextResponse.json({
      success: true,
      ...alerts,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching deforestation alerts:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch deforestation alerts',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
