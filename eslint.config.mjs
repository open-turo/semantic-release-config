import openTuroTypescriptConfig from "@open-turo/eslint-config-typescript";

// eslint-disable-next-line import/no-default-export
export default [
  ...openTuroTypescriptConfig({
    allowModules: ["lodash", "vitest"],
    ignores: ["lib", "reports", "vitest.config.ts"],
    testFramework: "vitest",
  }),
  // Formatting moves to oxfmt (RFC-502).
  { rules: { "prettier/prettier": "off" } },
];
