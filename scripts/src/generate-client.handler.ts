import { $ } from "bun";
import { join } from "path";
import { mkdirSync } from "fs";
import * as c from "codama";
import { rootNodeFromAnchor } from "@codama/nodes-from-anchor";
import { renderVisitor as renderJavaScriptVisitor } from "@codama/renderers-js";

export async function handleGenerateClient() {
  try {
    console.log("--- Generate client script ---");

    const projectRoot = await findGitRoot();
    console.log(`Project root: ${projectRoot}`);

    const idlPath = join(projectRoot, `idl.json`);
    const clientOutputPath = join(projectRoot, `clients/ts/src/generated`);

    console.log(`IDL Path: ${idlPath}`);
    console.log(`Client Output Path: ${clientOutputPath}`);

    console.log("Instantiating Codama...");
    const idl = rootNodeFromAnchor(require(idlPath));
    const codama = c.createFromRoot(idl);

    console.log("Rendering TypeScript client...");
    codama.accept(renderJavaScriptVisitor(clientOutputPath));

    const programClientDir = join(projectRoot, "clients/ts/src");
    mkdirSync(programClientDir, { recursive: true });
    const indexPath = join(programClientDir, "index.ts");
    await Bun.write(indexPath, 'export * from "./generated";\n');

    console.log("Client generation completed!");
  } catch (error) {
    console.error("Client generation failed:", error);
    throw error;
  }
}

export async function findGitRoot(): Promise<string> {
  try {
    const gitRoot = await $`git rev-parse --show-toplevel`.text();
    return gitRoot.trim();
  } catch (error) {
    throw new Error("Not in a git repository or git not found");
  }
}
