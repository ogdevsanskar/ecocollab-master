import { NextRequest, NextResponse } from 'next/server'
import { NASAClimateAPI } from '@/lib/api-clients'

const nasaAPI = new NASAClimateAPI()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const location = searchParams.get('location')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const params = {
      location: location || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined
    }

    const data = await nasaAPI.getClimateData(params)

    return NextResponse.json({
      success: true,
      ...data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching NASA climate data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch NASA climate data',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
