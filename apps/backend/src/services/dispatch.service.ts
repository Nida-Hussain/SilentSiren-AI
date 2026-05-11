import twilio from 'twilio';
import { env } from '../config/env';
import logger from '../config/logger';

const client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);

export class DispatchService {
  private trustedContacts = [
    // Placeholder numbers - in production these come from the database
    '+1234567890',
  ];

  async dispatchAlert(details: {
    threatLevel: string;
    reasoning: string;
    location?: { lat: number; lng: number };
  }) {
    const locationStr = details.location 
      ? `https://www.google.com/maps?q=${details.location.lat},${details.location.lng}`
      : 'Location not available';

    const message = `
🚨 SILENTSIREN EMERGENCY ALERT 🚨
Threat: ${details.threatLevel}
Detail: ${details.reasoning}
Location: ${locationStr}
Time: ${new Date().toLocaleTimeString()}
    `.trim();

    const dispatchPromises = this.trustedContacts.map(phone => {
      logger.info(`Sending alert to ${phone}`);
      // In trial mode, this will only work for verified numbers
      return client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER || '+1234567890',
        to: phone
      });
    });

    try {
      const results = await Promise.allSettled(dispatchPromises);
      logger.info('Dispatch complete', { results });
      return results;
    } catch (error) {
      logger.error('Dispatch Service Error:', error);
      throw error;
    }
  }
}

export const dispatchService = new DispatchService();
