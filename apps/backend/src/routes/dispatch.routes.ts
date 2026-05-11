import { Router, Request, Response } from 'express';
import { dispatchService } from '../services/dispatch.service';
import logger from '../config/logger';

const router = Router();

router.post('/alert', async (req: Request, res: Response) => {
  try {
    const { threatLevel, reasoning, location } = req.body;

    logger.info('Processing emergency dispatch request', { threatLevel });

    await dispatchService.dispatchAlert({
      threatLevel,
      reasoning,
      location
    });

    res.json({ success: true, message: 'Alerts dispatched successfully' });
  } catch (error) {
    logger.error('Dispatch API Error:', error);
    res.status(500).json({ error: 'Failed to dispatch alerts' });
  }
});

export default router;
