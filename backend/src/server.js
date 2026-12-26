import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, (error) => {
  if (error) {
    console.error(`Server nije pokrenut: ${error.message}`);
    process.exit(1);
  }
  console.log(`Etapa API radi na http://localhost:${env.port}`);
});
