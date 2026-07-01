import { createApp } from './createApp';
import { initializeDatabase } from './adapters/DatabaseConnection';

const PORT = 3090;

async function main() {
  try {
    await initializeDatabase();
    console.log('Database tables ready');
  } catch (err) {
    console.error('Database init warning (may not be available):', err);
  }

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

main();
