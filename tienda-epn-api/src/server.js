import 'dotenv/config';
import app from './app.js';
import { conectarDB } from './config/database.js';
 
await conectarDB();
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, '127.0.0.1', () => {
  console.log('Servidor disponible en http://localhost:' + PORT);
});
