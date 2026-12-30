import { cpSync, rmSync } from "node:fs";

rmSync("SkyeWeb", { recursive: true, force: true });
cpSync("dist/client", "SkyeWeb", { recursive: true });
