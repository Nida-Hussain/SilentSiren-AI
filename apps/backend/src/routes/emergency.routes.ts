import { Router, Request, Response } from 'express';
import { communityValidator } from '../services/validator.service';
import { geminiService } from '../services/gemini.service';
import multer from 'multer';
import logger from '../config/logger';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/process', upload.single('audio'), async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.body;
    
    if (!req.file) return res.status(400).json({ error: 'No audio' });

    // 1. AI Analysis
    const analysis = await geminiService.analyzeAudio(req.file.buffer, req.file.mimetype);

    // 2. Community Cross-Verification
    let consensus = { clusterSize: 1, isAutoConfirmed: false };
    if (lat && lng) {
      consensus = await communityValidator.validateIncident(
        parseFloat(lat), 
        parseFloat(lng), 
        analysis.confidence
      );
    }

    res.json({
      ...analysis,
      communityValidated: consensus.isAutoConfirmed,
      clusterSize: consensus.clusterSize
    });
  } catch (error) {
    logger.error('Processing Error:', error);
    res.status(500).json({ error: 'Internal Error' });
  }
});

export default router;
