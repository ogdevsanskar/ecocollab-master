import { NextRequest, NextResponse } from 'next/server'
import { OceanHealthIndexAPI } from '@/lib/api-clients'

const ohiAPI = new OceanHealthIndexAPI()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const country = searchParams.get('country')
    const region = searchParams.get('region')
    const year = searchParams.get('year')

    const params = {
      country: country || undefined,
      region: region || undefined,
      year: year ? parseInt(year) : undefined
    }

    const data = await ohiAPI.getOceanHealthScores(params)

    return NextResponse.json({
      success: true,
      ...data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching ocean health data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch ocean health data',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
