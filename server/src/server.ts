import app from "./app.js";
import { config } from "./config.js";

app.listen(config.port, () => {
  console.log(`Foodi API listening on http://localhost:${config.port}`);
  console.log(`Allowing credentialed requests from ${config.clientOrigin}`);
});
