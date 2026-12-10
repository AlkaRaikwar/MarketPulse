import { Router } from 'express';
import { getDatabaseState } from '../config/database.js';

const router = Router();

router.get('/live', (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'alive' }
  });
});

router.get('/ready', (_req, res) => {
  const database = getDatabaseState();
  const ready = database === 'connected';

  res.status(ready ? 200 : 503).json({
    success: ready,
    data: {
      status: ready ? 'ready' : 'not_ready',
      database
    }
  });
});

export default router;
