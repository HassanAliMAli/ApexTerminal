import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { createServer } from "vite";

const output = resolve(process.env.REFERENCE_OUT ?? "reference-data");
const sources = [
  "agents-reference.ts",
  "html-documents-reference.ts",
  "iframe-reference.ts",
  "plugin-reference.ts",
  "web-app-reference.ts",
  "widget-args-reference.ts",
  "widget-protocols-reference.ts",
  "widget-request-reference.ts",
  "workspace-bridge-reference.ts",
];

mkdirSync(output, { recursive: true });
process.env.REFERENCE_OUT = output;

const lodashInterop = {
  name: "reference-lodash-commonjs-interop",
  enforce: "pre",
  transform(code, id) {
    if (!id.includes("/src/")) return null;
    return code.replace(/import\s+\{([^}]+)\}\s+from\s+["']lodash["'];/g, (_match, imports) => {
      const values = imports.split(",").map((item) => item.trim());
      const types = values.filter((item) => item.startsWith("type ")).map((item) => item.slice(5));
      const runtime = values.filter((item) => !item.startsWith("type "));
      const declarations = [
        'import lodashCommonJs from "lodash";',
        ...(types.length > 0 ? [`import type { ${types.join(", ")} } from "lodash";`] : []),
        ...(runtime.length > 0 ? [`const { ${runtime.join(", ")} } = lodashCommonJs;`] : []),
      ];
      return declarations.join("\n");
    });
  },
};

const server = await createServer({
  configFile: "vite.config.ts",
  appType: "custom",
  logLevel: "error",
  plugins: [lodashInterop],
  server: { middlewareMode: true, hmr: false },
});

try {
  for (const source of sources) {
    await server.ssrLoadModule(`/scripts/reference/${source}`);
  }
} finally {
  await server.close();
}
