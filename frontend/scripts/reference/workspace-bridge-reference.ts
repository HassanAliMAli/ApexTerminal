import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { BRIDGE_COMMAND_NAMES, BRIDGE_ERROR_CODES, BRIDGE_LIMITS, } from "~/components/AI/workspaceBridgeProtocol";
const OUT = process.env.REFERENCE_OUT ?? "";
const render = () => `${JSON.stringify({
    limits: BRIDGE_LIMITS,
    commands: BRIDGE_COMMAND_NAMES,
    errorCodes: BRIDGE_ERROR_CODES,
}, null, 2)}\n`;
if (OUT !== "") {
    mkdirSync(resolve(OUT), { recursive: true });
    writeFileSync(resolve(OUT, "workspace-bridge-reference.json"), render());
}
