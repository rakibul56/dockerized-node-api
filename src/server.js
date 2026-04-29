import express from 'express';
import os from 'os';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Node.js Express server is running',
  });
});

app.get('/health', (_req, res) => {
  const memory = process.memoryUsage();
  const cpu = process.cpuUsage();
  
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: {
      rss: memory.rss,
      heapTotal: memory.heapTotal,
      heapUsed: memory.heapUsed,
      external: memory.external,
      totalSystemMemory: os.totalmem(),
      freeSystemMemory: os.freemem(),
    },
    cpu: {
      user: cpu.user,
      system: cpu.system,
    },
    loadavg: os.loadavg(),
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.originalUrl,
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
