import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// Flat config for ESLint 9+. Next.js 16 removed `next lint`, so `npm run lint`
// now calls ESLint directly with the Next.js Core Web Vitals rules.
const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "archive/**", "next-env.d.ts"]),
]);

export default eslintConfig;
