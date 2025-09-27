#!/usr/bin/env bun
import { Command } from "commander";
import { generateClientCommand } from "./generate-client.command";

const program = new Command();

program.name("CLI").description("CLI").version("1.0.0");
program.addCommand(generateClientCommand);
program.parse();
