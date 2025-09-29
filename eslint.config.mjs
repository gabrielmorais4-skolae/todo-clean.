import js from "@eslint/js";
import prettier from "eslint-plugin-prettier";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: {
      prettier,
    },
    rules: {
      ...prettier.configs.recommended.rules,
      "prettier/prettier": "error",
    },
    languageOptions: {
      globals: globals.browser,
    },
  },
];
