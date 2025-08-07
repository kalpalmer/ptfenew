import fs from "fs";

const LOG_DIR = "./logs";
const PREFIX = "application";

export async function getLogList() {
  try {
    const files = await fs.promises.readdir(LOG_DIR);
    return files
      .filter((file) => file.includes(PREFIX) && file.includes(".log"))
      .map((file) => file.slice(0, -4))
      .reduce((acc, file) => [...acc, file], []);
  } catch (error) {
    throw Error("Unable to scan logs");
  }
}

export function getLogData(filename) {
  try {
    const data = fs.readFileSync(`${LOG_DIR}/${filename}.log`, "UTF-8");

    // const lines = data.split(/\r?\n/).map((line) => JSON.parse(line));
    const lines = data
      .split(/\r?\n/)
      .filter((line) => line)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return line;
        }
      });

    return lines;
  } catch (err) {
    console.error(err);
    return null;
  }
}
