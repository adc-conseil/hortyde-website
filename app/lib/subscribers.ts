import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "newsletter_was.csv");

export async function appendSubscriberToCSV(email: string): Promise<boolean> {
  try {
    //create folder "data" if not exists
    await fs.mkdir(DATA_DIR, { recursive: true });

    // Verifier si le fichier "newsletter_was.csv" exists
    let fileExists = true;
    try {
      await fs.access(FILE_PATH);
    } catch {
      fileExists = false;
    }

    //si non creer  le fichier "newsletter_was.csv"
    if (!fileExists) {
      const header = "Email,Date\n";
      await fs.writeFile(FILE_PATH, header, "utf-8");
    }

    const content = await fs.readFile(FILE_PATH, "utf-8");
    const lines = content.split("\n");
    const existingEmails = lines
      .slice(1)
      .map((line) => line.split(",")[0].trim().toLocaleLowerCase())
      .filter((email) => email.includes("@"));

    if (existingEmails.includes(email.toLocaleLowerCase())) {
      console.log(`Email déjà présent dans le fichier CSV : ${email}`);
      return false; // Email déjà existant
    }

    const newRow = `${email}, ${new Date().toISOString()}\n`;
    await fs.appendFile(FILE_PATH, newRow, "utf-8");
    return true;
  } catch (error) {
    console.error("Erreur lors de l'écriture dans le fichier CSV :", error);
    return false;
  }
}
