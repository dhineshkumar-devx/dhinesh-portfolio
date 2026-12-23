import "dotenv/config";
import { createApp } from "./app";

const port = Number(process.env.PORT || 5000);
const app = createApp();

app.listen(port, () => {
  console.log(`Portfolio API server running on http://localhost:${port}`);
});
