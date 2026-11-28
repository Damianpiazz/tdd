import "@testing-library/jest-dom/vitest";
import { loadEnvConfig } from "@next/env";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

const nodeEnvDescriptor = Object.getOwnPropertyDescriptor(process.env, "NODE_ENV");
Object.defineProperty(process.env, "NODE_ENV", {
  configurable: true,
  enumerable: true,
  value: "development",
  writable: true,
});
try {
  loadEnvConfig(process.cwd());
} finally {
  if (nodeEnvDescriptor) {
    Object.defineProperty(process.env, "NODE_ENV", nodeEnvDescriptor);
  } else {
    Reflect.deleteProperty(process.env, "NODE_ENV");
  }
}

afterEach(() => {
  cleanup();
});
