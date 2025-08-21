import { NextRequest, NextResponse } from 'next/server'
import { UNEPEnvironmentalAPI } from '@/lib/api-clients'

const unepAPI = new UNEPEnvironmentalAPI()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const indicator = searchParams.get('indicator')
    const country = searchParams.get('country')
    const year = searchParams.get('year')
    const category = searchParams.get('category')

    const params = {
      indicator: indicator || undefined,
      country: country || undefined,
      year: year ? parseInt(year) : undefined,
      category: category || undefined
    }

    const data = await unepAPI.getEnvironmentalIndicators(params)

    return NextResponse.json({
      success: true,
      ...data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching UNEP environmental data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch UNEP environmental data',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
