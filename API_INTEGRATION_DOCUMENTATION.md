# Environmental Data API Integration

## Overview

This document outlines the comprehensive API integration system for connecting with global environmental databases including UNEP, Global Forest Watch, Ocean Health Index, and NASA Climate Data.

## Integrated Data Sources

### 1. Global Forest Watch (GFW)
- **Purpose**: Real-time forest monitoring and deforestation alerts
- **Data Type**: Forest loss/gain, deforestation alerts, intact forest landscapes
- **API Endpoint**: `/api/environmental-data/forest`
- **Official Source**: https://data.globalforestwatch.org/

#### Available Data:
- Forest loss and gain statistics
- Deforestation alerts (GLAD, VIIRS)
- Intact forest landscape percentages
- Geographic coordinates and regions
- Historical data by year

#### Example API Call:
```typescript
// Get forest data for specific country
const response = await fetch('/api/environmental-data/forest?country=BRA&year=2023&limit=10')
const data = await response.json()

// Get deforestation alerts for coordinates
const alertsResponse = await fetch('/api/environmental-data/forest', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    coordinates: { lat: -3.4653, lng: -62.2159 },
    radius: 10
  })
})
```

### 2. Ocean Health Index (OHI)
- **Purpose**: Marine ecosystem health and conservation metrics
- **Data Type**: Ocean health scores, biodiversity assessments, marine protection
- **API Endpoint**: `/api/environmental-data/ocean`
- **Official Source**: http://ohi-science.org/

#### Available Data:
- Overall ocean health scores
- Biodiversity conservation scores
- Fishing pressure indicators
- Marine protected area coverage
- Coastal protection metrics
- Clean waters assessments

#### Example API Call:
```typescript
// Get ocean health data
const response = await fetch('/api/environmental-data/ocean?country=AUS&region=Great%20Barrier%20Reef')
const data = await response.json()
```

### 3. UNEP Environmental Data
- **Purpose**: Global environmental indicators and assessments
- **Data Type**: Air quality, water quality, biodiversity, climate indicators
- **API Endpoint**: `/api/environmental-data/unep`
- **Official Source**: https://wesr.unep.org/

#### Available Data:
- Air quality measurements (PM2.5, AQI)
- Water quality indices
- Biodiversity intactness indicators
- Climate change metrics
- Waste management statistics

#### Example API Call:
```typescript
// Get environmental indicators
const response = await fetch('/api/environmental-data/unep?category=air_quality&country=CHN&year=2023')
const data = await response.json()
```

### 4. NASA Climate Data
- **Purpose**: Satellite-based climate and atmospheric monitoring
- **Data Type**: Temperature, humidity, precipitation, CO2 levels
- **API Endpoint**: `/api/environmental-data/climate`
- **Official Source**: https://climate.nasa.gov/

#### Available Data:
- Temperature measurements
- Humidity levels
- Precipitation data
- CO2 concentration levels
- Air quality indices
- Real-time climate monitoring

#### Example API Call:
```typescript
// Get climate data
const response = await fetch('/api/environmental-data/climate?location=Arctic%20Region&startDate=2024-01-01')
const data = await response.json()
```

## Unified Data Service

### Comprehensive Data Aggregation
The `EnvironmentalDataService` class provides unified access to all data sources:

```typescript
import { environmentalDataService } from '@/lib/api-clients'

// Get comprehensive data for a region
const comprehensiveData = await environmentalDataService.getComprehensiveData(
  { lat: 0, lng: 0 },
  50 // radius in km
)

// Get regional analysis for a country
const regionalAnalysis = await environmentalDataService.getRegionalAnalysis('BRA')
```

### API Response Format
All API endpoints return data in a standardized format:

```typescript
interface ApiResponse<T> {
  data: T
  status: 'success' | 'error'
  message?: string
  source: string
  timestamp: string
}
```

## Data Types

### Forest Data
```typescript
interface ForestData {
  id: string
  country: string
  region: string
  forestLoss: number        // hectares
  forestGain: number        // hectares
  year: number
  latitude: number
  longitude: number
  alertsCount: number
  intactForestLandscapes: number  // percentage
}
```

### Ocean Health Data
```typescript
interface OceanHealthData {
  id: string
  region: string
  country: string
  overallScore: number              // 0-100
  biodiversityScore: number         // 0-100
  fishingPressureScore: number      // 0-100
  marineProtectedAreaScore: number  // 0-100
  coastalProtectionScore: number    // 0-100
  cleanWatersScore: number          // 0-100
  year: number
  latitude: number
  longitude: number
}
```

### UNEP Environmental Data
```typescript
interface UNEPEnvironmentalData {
  id: string
  indicator: string
  value: number
  unit: string
  country: string
  region: string
  year: number
  category: 'air_quality' | 'water_quality' | 'biodiversity' | 'climate' | 'waste'
  source: string
  metadata: Record<string, any>
}
```

### Climate Data
```typescript
interface ClimateData {
  id: string
  location: string
  temperature: number          // Celsius
  humidity: number            // percentage
  precipitation: number       // mm
  co2Level: number           // ppm
  airQualityIndex: number    // 0-500
  timestamp: string
  coordinates: { lat: number; lng: number }
}
```

## Integration Features

### 1. Real-time Data Synchronization
- Automatic data updates from external APIs
- Background synchronization processes
- Data freshness indicators

### 2. Data Caching and Performance
- Intelligent caching strategies
- Rate limiting compliance
- Optimized data retrieval

### 3. Error Handling and Resilience
- Graceful degradation on API failures
- Retry mechanisms with exponential backoff
- Fallback to cached data when available

### 4. Data Validation and Quality
- Input validation for all API requests
- Data integrity checks
- Quality scoring for data sources

## Usage Examples

### Frontend Integration
```typescript
// In a React component
import { useState, useEffect } from 'react'
import { environmentalDataService } from '@/lib/api-clients'

function EnvironmentalDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const comprehensiveData = await environmentalDataService.getComprehensiveData(
          { lat: 40.7128, lng: -74.0060 },
          100
        )
        setData(comprehensiveData)
      } catch (error) {
        console.error('Failed to load environmental data:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [])

  // Render data...
}
```

### Direct API Usage
```typescript
// Direct API calls
const forestData = await fetch('/api/environmental-data/forest?country=USA&limit=5')
const oceanData = await fetch('/api/environmental-data/ocean?region=Pacific')
const unepData = await fetch('/api/environmental-data/unep?category=climate')
const climateData = await fetch('/api/environmental-data/climate?location=Amazon')
```

## Configuration

### Environment Variables
```bash
# Optional API keys for enhanced functionality
NEXT_PUBLIC_GFW_API_KEY=your_global_forest_watch_api_key
NEXT_PUBLIC_UNEP_API_KEY=your_unep_api_key
NEXT_PUBLIC_NASA_API_KEY=your_nasa_api_key
NEXT_PUBLIC_OHI_API_KEY=your_ocean_health_index_api_key
```

### Rate Limiting
- Implements respectful rate limiting for all external APIs
- Configurable request intervals
- Automatic backoff on rate limit errors

## Data Visualization

The integrated data is visualized through:
- Interactive dashboards
- Real-time charts and graphs
- Geographic mapping
- Trend analysis tools
- Export capabilities

## Future Enhancements

### Planned Integrations
1. **European Environment Agency (EEA)** - European environmental data
2. **World Bank Climate Data** - Economic and development indicators
3. **NOAA Climate Data** - Weather and oceanic data
4. **Copernicus Climate Change Service** - EU climate monitoring
5. **OpenWeatherMap** - Real-time weather data

### Advanced Features
- Machine learning predictions
- Automated anomaly detection
- Cross-dataset correlation analysis
- Custom data aggregation rules
- Real-time alerting system

## Support and Documentation

- **Data Integration Page**: `/data-integration` - Interactive data exploration
- **API Documentation**: Auto-generated OpenAPI specifications
- **Developer Portal**: Comprehensive integration guides
- **Support**: Environmental data integration support team

## Compliance and Standards

- **Data Privacy**: GDPR compliant data handling
- **API Standards**: RESTful API design principles
- **Data Formats**: GeoJSON, CSV, JSON exports
- **Quality Assurance**: ISO 14001 environmental management standards

This integration system provides a comprehensive foundation for environmental data analysis, monitoring, and decision-making across the EcoChain platform.
