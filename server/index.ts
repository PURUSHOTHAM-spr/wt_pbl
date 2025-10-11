import express from 'express';
import cors from 'cors';

import users from './routes/users';
import departments from './routes/departments';
import doctors from './routes/doctors';
import appointments from './routes/appointments';
import services from './routes/services';
import posts from './routes/posts';
import testimonials from './routes/testimonials';
import faqs from './routes/faqs';
import contacts from './routes/contacts';
import { fail } from './utils/sanitize';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/users', users);
app.use('/api/departments', departments);
app.use('/api/doctors', doctors);
app.use('/api/appointments', appointments);
app.use('/api/services', services);
app.use('/api/posts', posts);
app.use('/api/testimonials', testimonials);
app.use('/api/faqs', faqs);
app.use('/api/contacts', contacts);

// 404 handler
app.use((_req, res) => {
  res.status(404).json(fail('Not Found'));
});

// Error handler
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json(fail('Internal Server Error'));
});

const portEnv = process.env.PORT;
const port = portEnv && !Number.isNaN(Number(portEnv)) ? Number(portEnv) : 3000;

if (process.env.NODE_ENV !== 'test') {
  try {
    const server = app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on http://localhost:${(server.address() && typeof server.address() !== 'string') ? server.address().port : port}`);
    });
    server.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE') {
        // eslint-disable-next-line no-console
        console.warn(`Port ${port} in use, retrying on a random port...`);
        const fallback = app.listen(0, () => {
          const addr = fallback.address();
          // eslint-disable-next-line no-console
          console.log(`Server fallback listening on http://localhost:${(addr && typeof addr !== 'string') ? addr.port : '0'}`);
        });
      } else {
        console.error('Server error:', err);
      }
    });
  } catch (e) {
    console.error('Failed to bind server:', e);
  }
}

export default app;
