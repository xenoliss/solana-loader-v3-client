import { Command } from "commander";

import { handleGenerateClient } from "./generate-client.handler";

export const generateClientCommand = new Command("generate-client")
  .description("Generate TypeScript client from MCM IDL")
  .action(async () => {
    try {
      await handleGenerateClient();
    } catch (error) {
      console.error("Client generation failed:", error);
      process.exit(1);
    }
  });
