// The gate reads /output/entry.txt as UTF-8 text of 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I washed your wedding dress, your breakup hoodie, and the shirt you swore you'd iron. I know things. I take them all down the drain.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
