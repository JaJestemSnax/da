import { Router } from 'express';
import { issueTokensInternal } from './auth.service.js';

const router = Router();

router.post('/login/biometric', async (req, res) => {
  const userId = req.body.userId;
  if (!userId) return res.status(400).json({ error: 'MISSING_USER_ID' });
  try {
    const { accessToken, refreshToken } = await issueTokensInternal(userId);
    res.json({ accessToken, refreshToken });
  } catch (e) {
    res.status(400).json({ error: 'FAILED' });
  }
});

export const authController = router;