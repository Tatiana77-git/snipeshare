

import dotenv from "dotenv";
import  {app} from "./app"

dotenv.config();

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`🚀 Serveur en marche sur le port ${PORT}`);
});