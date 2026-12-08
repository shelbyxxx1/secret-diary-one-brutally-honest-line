const fs = require("node:fs");
const path = require("node:path");

const sentence = "He tells me not to overthink it, then asks me to explain my reasoning in six paragraphs he will skim in four seconds.";

function resolveOutputDir() {
  const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  return configuredOutputDir && configuredOutputDir.length > 0 ? configuredOutputDir : "/output";
}

const outputDirectory = resolveOutputDir();

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "entry.txt"), sentence, "utf8");
