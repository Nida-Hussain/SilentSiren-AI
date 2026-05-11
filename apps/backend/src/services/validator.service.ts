import Redis from 'ioredis';
import logger from '../config/logger';

// Note: In production, REDIS_URL should be in env
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

export class CommunityValidator {
  private RADIUS_KM = 0.5; // 500 meters
  private TIME_WINDOW_SEC = 300; // 5 minutes

  async validateIncident(lat: number, lng: number, confidence: number) {
    const key = `incident_cluster`;
    const member = `${lat},${lng},${Date.now()}`;
    
    try {
      // Add current incident to geospatial set
      await redis.geoadd(key, lng, lat, member);
      
      // Find nearby incidents within 500m
      const nearby = await redis.georadius(key, lng, lat, this.RADIUS_KM, 'km', 'WITHDIST');
      
      const clusterSize = nearby.length;
      const isAutoConfirmed = clusterSize >= 3 || (clusterSize >= 2 && confidence > 0.8);

      logger.info('Community Validation Check', {
        clusterSize,
        isAutoConfirmed,
        lat,
        lng
      });

      return {
        clusterSize,
        isAutoConfirmed,
        consensusScore: Math.min(clusterSize / 5, 1)
      };
    } catch (error) {
      logger.error('Community Validator Error:', error);
      return { clusterSize: 1, isAutoConfirmed: false, consensusScore: 0 };
    }
  }
}

export const communityValidator = new CommunityValidator();
