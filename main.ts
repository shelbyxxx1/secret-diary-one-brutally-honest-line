const fs = require("node:fs");
const path = require("node:path");

const sentence = "He tells me not to overthink it, then asks me to explain my reasoning in six paragraphs he will skim in four seconds.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "entry.txt"), sentence, "utf8");
