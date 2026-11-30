import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";
import { AI_FEATURE_DESCRIPTIONS } from "~/lib/constants";
import { agentEntrySchema } from "~/lib/state/copilot";
const OUT = process.env.REFERENCE_OUT ?? "";
const schema = z.toJSONSchema(agentEntrySchema, {
    reused: "inline",
    target: "draft-7",
});
if (OUT !== "") {
    mkdirSync(resolve(OUT), { recursive: true });
    writeFileSync(resolve(OUT, "agents-reference.json"), `${JSON.stringify({ schema, features: AI_FEATURE_DESCRIPTIONS }, null, 2)}\n`);
}
