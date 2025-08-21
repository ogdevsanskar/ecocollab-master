// Frontend API Services - connects to backend APIs
const API_BASE_URL =
  (typeof window !== 'undefined' ? (window as any).NEXT_PUBLIC_API_URL : process?.env?.NEXT_PUBLIC_API_URL) || "http://localhost:10000";

// Base API request function with error handling
async function makeRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
}

// OpenWeather API Service
export class OpenWeatherService {
  static async getCurrentWeather(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=weather&lat=${lat}&lng=${lng}`
      );
      return (
        response.weatherData || {
          main: { temp: 298, humidity: 65, pressure: 1013 },
          weather: [{ main: "Clear", description: "clear sky" }],
          wind: { speed: 3.5 },
        }
      );
    } catch (error) {
      console.error("Weather API error:", error);
      return {
        main: { temp: 298, humidity: 65, pressure: 1013 },
        weather: [{ main: "Clear", description: "clear sky" }],
        wind: { speed: 3.5 },
      };
    }
  }

  static async getAirQuality(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=air-quality&lat=${lat}&lng=${lng}`
      );
      return (
        response.airQuality || {
          list: [
            {
              main: { aqi: 2 },
              components: { pm2_5: 10, pm10: 15, no2: 20, o3: 80, co: 200 },
            },
          ],
        }
      );
    } catch (error) {
      console.error("Air quality API error:", error);
      return {
        list: [
          {
            main: { aqi: 2 },
            components: { pm2_5: 10, pm10: 15, no2: 20, o3: 80, co: 200 },
          },
        ],
      };
    }
  }

  static async getForecast(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=forecast&lat=${lat}&lng=${lng}`
      );
      return (
        response.forecastData || {
          list: [
            {
              dt: Date.now() / 1000,
              main: { temp: 298, humidity: 65 },
              weather: [{ main: "Clear", description: "clear sky" }],
            },
          ],
        }
      );
    } catch (error) {
      console.error("Forecast API error:", error);
      return {
        list: [
          {
            dt: Date.now() / 1000,
            main: { temp: 298, humidity: 65 },
            weather: [{ main: "Clear", description: "clear sky" }],
          },
        ],
      };
    }
  }
}

// NASA Earth Data Service
export class NASAEarthDataService {
  static async getClimateData(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=nasa&lat=${lat}&lng=${lng}`
      );
      return (
        response.nasa || {
          temperature: 15.2 + Math.random() * 5,
          co2_level: 420 + Math.random() * 10,
          timestamp: new Date().toISOString(),
          location: { lat, lng },
        }
      );
    } catch (error) {
      console.error("NASA API error:", error);
      return {
        temperature: 15.2 + Math.random() * 5,
        co2_level: 420 + Math.random() * 10,
        timestamp: new Date().toISOString(),
        location: { lat, lng },
      };
    }
  }

  static async getOzoneData(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=ozone&lat=${lat}&lng=${lng}`
      );
      return (
        response.ozone || {
          ozone_level: 280 + Math.random() * 40,
          uv_index: Math.floor(Math.random() * 11),
          timestamp: new Date().toISOString(),
          location: { lat, lng },
        }
      );
    } catch (error) {
      console.error("Ozone API error:", error);
      return {
        ozone_level: 280 + Math.random() * 40,
        uv_index: Math.floor(Math.random() * 11),
        timestamp: new Date().toISOString(),
        location: { lat, lng },
      };
    }
  }
}

// Global Forest Watch Service
export class GlobalForestWatchService {
  static async getDeforestationAlerts(lat: number, lng: number, radius: number) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=deforestation&lat=${lat}&lng=${lng}&radius=${radius}`
      );
      return (
        response.deforestation || {
          alerts: [
            {
              id: Math.random().toString(36).substr(2, 9),
              latitude: lat + (Math.random() - 0.5) * 0.1,
              longitude: lng + (Math.random() - 0.5) * 0.1,
              confidence: Math.floor(Math.random() * 100),
              date: new Date().toISOString(),
              area_hectares: Math.random() * 50,
            }
          ],
          total_alerts: Math.floor(Math.random() * 10),
          area_affected: Math.random() * 500,
        }
      );
    } catch (error) {
      console.error("Deforestation alerts API error:", error);
      return {
        alerts: [],
        total_alerts: 0,
        area_affected: 0,
      };
    }
  }

  static async getForestCoverChange(country: string) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=forest&country=${country}`
      );
      return (
        response.forest || {
          forest_loss: Math.random() * 1000,
          forest_gain: Math.random() * 500,
          country,
          year: new Date().getFullYear(),
        }
      );
    } catch (error) {
      console.error("Forest API error:", error);
      return {
        forest_loss: Math.random() * 1000,
        forest_gain: Math.random() * 500,
        country,
        year: new Date().getFullYear(),
      };
    }
  }

  static async getBiodiversityData(region: string) {
    try {
      const response = await makeRequest(
        `/api/environmental-data?type=biodiversity&region=${region}`
      );
      return (
        response.biodiversity || {
          species_count: Math.floor(Math.random() * 10000),
          threatened_species: Math.floor(Math.random() * 100),
          protected_areas: Math.floor(Math.random() * 50),
          region,
        }
      );
    } catch (error) {
      console.error("Biodiversity API error:", error);
      return {
        species_count: Math.floor(Math.random() * 10000),
        threatened_species: Math.floor(Math.random() * 100),
        protected_areas: Math.floor(Math.random() * 50),
        region,
      };
    }
  }
}

// AI Chat Service
export class AIChatService {
  static async sendMessage(message: string, history: any[] = []) {
    try {
      const response = await makeRequest("/api/ai-chat", {
        method: "POST",
        body: JSON.stringify({ message, history }),
      });
      return response;
    } catch (error) {
      console.error("AI Chat API error:", error);
      return {
        response: "I'm currently offline. Please try again later.",
        timestamp: new Date().toISOString(),
      };
    }
  }

  static async getEnvironmentalAdvice(data: any) {
    try {
      const response = await makeRequest("/api/ai-advice", {
        method: "POST",
        body: JSON.stringify({ data }),
      });
      return response;
    } catch (error) {
      console.error("AI Advice API error:", error);
      return {
        advice: "Unable to generate advice at the moment.",
        timestamp: new Date().toISOString(),
      };
    }
  }

  static async analyzeEnvironmentalImpact(data: any) {
    try {
      const response = await makeRequest("/api/ai-impact-analysis", {
        method: "POST",
        body: JSON.stringify({ data }),
      });
      return response;
    } catch (error) {
      console.error("AI Impact Analysis API error:", error);
      return {
        impact_score: Math.random() * 100,
        recommendations: ["Unable to analyze at the moment."],
        timestamp: new Date().toISOString(),
      };
    }
  }

  static async generateReport(data: any) {
    try {
      const response = await makeRequest("/api/ai-report", {
        method: "POST",
        body: JSON.stringify({ data }),
      });
      return response;
    } catch (error) {
      console.error("AI Report API error:", error);
      return {
        report: "Report generation temporarily unavailable.",
        timestamp: new Date().toISOString(),
      };
    }
  }

  static async voiceCommand(audioData: any) {
    try {
      const response = await makeRequest("/api/ai-voice", {
        method: "POST",
        body: JSON.stringify({ audioData }),
      });
      return response;
    } catch (error) {
      console.error("AI Voice API error:", error);
      return {
        command: "voice_not_recognized",
        response: "Voice command not recognized.",
        timestamp: new Date().toISOString(),
      };
    }
  }
}

// Environmental Data Service
export class EnvironmentalDataService {
  static async getAllData(filters: any = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await makeRequest(
        `/api/environmental-data?${queryParams}`
      );
      return response;
    } catch (error) {
      console.error("Environmental Data API error:", error);
      throw error;
    }
  }

  static async submitData(data: any) {
    try {
      const response = await makeRequest("/api/environmental-data", {
        method: "POST",
        body: JSON.stringify(data),
      });
      return response;
    } catch (error) {
      console.error("Submit Environmental Data API error:", error);
      throw error;
    }
  }
}

// Alert Service
export class AlertService {
  static async sendEnvironmentalAlert(
    title: string,
    message: string,
    severity: string,
    location?: any
  ) {
    try {
      const response = await makeRequest("/api/alerts/environmental", {
        method: "POST",
        body: JSON.stringify({ title, message, severity, location }),
      });
      return response;
    } catch (error) {
      console.error("Environmental alert API error:", error);
      throw error;
    }
  }

  static async sendFundingAlert(
    title: string,
    message: string,
    severity: string,
    projectId?: string
  ) {
    try {
      const response = await makeRequest("/api/alerts/funding", {
        method: "POST",
        body: JSON.stringify({ title, message, severity, projectId }),
      });
      return response;
    } catch (error) {
      console.error("Funding alert API error:", error);
      throw error;
    }
  }

  static async sendProjectAlert(
    title: string,
    message: string,
    severity: string,
    projectId?: string,
    location?: any
  ) {
    try {
      const response = await makeRequest("/api/alerts/project", {
        method: "POST",
        body: JSON.stringify({ title, message, severity, projectId, location }),
      });
      return response;
    } catch (error) {
      console.error("Project alert API error:", error);
      throw error;
    }
  }

  static async sendSecurityAlert(
    title: string,
    message: string,
    severity: string,
    userId?: string
  ) {
    try {
      const response = await makeRequest("/api/alerts/security", {
        method: "POST",
        body: JSON.stringify({ title, message, severity, userId }),
      });
      return response;
    } catch (error) {
      console.error("Security alert API error:", error);
      throw error;
    }
  }

  static async testAlert(message: string) {
    try {
      const response = await makeRequest("/api/alerts/test", {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      return response;
    } catch (error) {
      console.error("Test alert API error:", error);
      throw error;
    }
  }

  static async getAlerts(filters: any = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await makeRequest(`/api/alerts?${queryParams}`);
      return response;
    } catch (error) {
      console.error("Get alerts API error:", error);
      throw error;
    }
  }

  static async markAlertAsRead(alertId: string) {
    try {
      const response = await makeRequest(`/api/alerts/${alertId}/read`, {
        method: "PATCH",
      });
      return response;
    } catch (error) {
      console.error("Mark alert as read API error:", error);
      throw error;
    }
  }

  static async deleteAlert(alertId: string) {
    try {
      const response = await makeRequest(`/api/alerts/${alertId}`, {
        method: "DELETE",
      });
      return response;
    } catch (error) {
      console.error("Delete alert API error:", error);
      throw error;
    }
  }
}

// Project Service
export class ProjectService {
  static async getAllProjects(filters: any = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await makeRequest(`/api/projects?${queryParams}`);
      return response;
    } catch (error) {
      console.error("Get projects API error:", error);
      throw error;
    }
  }

  static async getProject(projectId: string) {
    try {
      const response = await makeRequest(`/api/projects/${projectId}`);
      return response;
    } catch (error) {
      console.error("Get project API error:", error);
      throw error;
    }
  }

  static async createProject(projectData: any) {
    try {
      const response = await makeRequest("/api/projects", {
        method: "POST",
        body: JSON.stringify(projectData),
      });
      return response;
    } catch (error) {
      console.error("Create project API error:", error);
      throw error;
    }
  }

  static async updateProject(projectId: string, projectData: any) {
    try {
      const response = await makeRequest(`/api/projects/${projectId}`, {
        method: "PUT",
        body: JSON.stringify(projectData),
      });
      return response;
    } catch (error) {
      console.error("Update project API error:", error);
      throw error;
    }
  }

  static async deleteProject(projectId: string) {
    try {
      const response = await makeRequest(`/api/projects/${projectId}`, {
        method: "DELETE",
      });
      return response;
    } catch (error) {
      console.error("Delete project API error:", error);
      throw error;
    }
  }
}

// Blockchain Service
export class BlockchainService {
  static async getWalletBalance(walletAddress: string) {
    try {
      const response = await makeRequest(
        `/api/blockchain/balance/${walletAddress}`
      );
      return response;
    } catch (error) {
      console.error("Blockchain balance API error:", error);
      throw error;
    }
  }

  static async getTransactionHistory(walletAddress: string) {
    try {
      const response = await makeRequest(
        `/api/blockchain/transactions/${walletAddress}`
      );
      return response;
    } catch (error) {
      console.error("Blockchain transactions API error:", error);
      throw error;
    }
  }

  static async submitTransaction(transactionData: any) {
    try {
      const response = await makeRequest("/api/blockchain/transaction", {
        method: "POST",
        body: JSON.stringify(transactionData),
      });
      return response;
    } catch (error) {
      console.error("Submit transaction API error:", error);
      throw error;
    }
  }
}

// Health Check Service
export class HealthCheckService {
  static async checkHealth() {
    try {
      const response = await makeRequest("/health");
      return response;
    } catch (error) {
      console.error("Health check API error:", error);
      return {
        status: "error",
        message: "Backend not available",
        timestamp: new Date().toISOString(),
      };
    }
  }
}

// Mapbox Service
export class MapboxService {
  static async geocodeLocation(coordinates: string) {
    try {
      const response = await makeRequest(
        `/api/mapbox/geocode?coordinates=${encodeURIComponent(coordinates)}`
      );
      return response;
    } catch (error) {
      console.error("Mapbox geocoding API error:", error);
      return {
        features: [
          {
            place_name: "Location not found",
            center: [0, 0],
          },
        ],
      };
    }
  }

  static async reverseGeocode(lat: number, lng: number) {
    try {
      const response = await makeRequest(
        `/api/mapbox/reverse-geocode?lat=${lat}&lng=${lng}`
      );
      return response;
    } catch (error) {
      console.error("Mapbox reverse geocoding API error:", error);
      return {
        features: [
          {
            place_name: `${lat}, ${lng}`,
            center: [lng, lat],
          },
        ],
      };
    }
  }
}
