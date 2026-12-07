import { connectDatabase } from './database.js';
import app from './app.js';

await connectDatabase();
const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`PawConnect listening on port ${port}`));
