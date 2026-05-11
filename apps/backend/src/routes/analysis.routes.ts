import { Router, Request, Response } from 'express';
import multer from 'multer';
import { geminiService } from '../services/gemini.service';
import logger from '../config/logger';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/analyze', upload.single('audio'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    logger.info('Received audio for analysis', { 
      size: req.file.size, 
      mimetype: req.file.mimetype 
    });

    const analysis = await geminiService.analyzeAudio(
      req.file.buffer,
      req.file.mimetype
    );

    res.json(analysis);
  } catch (error) {
    logger.error('API Analysis Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
