import { defineConfig } from "vitest/config";
import { loadEnvFile } from "node:process";

loadEnvFile(new URL("./.env.test", import.meta.url));

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          environment: "node",
          include: ["test/unit/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "integration",
          environment: "node",
          include: ["test/integration/**/*.test.ts"],

          globalSetup: ["./test/global-setup.ts"],
          setupFiles: ["./test/setup.ts"],

          fileParallelism: false,
          isolate: true,
          hookTimeout: 30000,
        },
      },
    ],
  },
});
