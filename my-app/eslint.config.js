import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default tseslint.config(
    { ignores: ["dist", "coverage"] },
    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            js.configs.recommended,
            ...tseslint.configs.strictTypeChecked,
            ...tseslint.configs.stylisticTypeChecked,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
            jsxA11y.flatConfigs.recommended,
        ],
        languageOptions: {
            ecmaVersion: 2022,
            globals: globals.browser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            // Allow numbers and other primitives in template strings (e.g. SVG paths).
            "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
            // Allow one-line handlers such as `() => setOpen(false)`.
            "@typescript-eslint/no-confusing-void-expression": [
                "error",
                { ignoreArrowShorthand: true },
            ],
        },
    },
    {
        // Tests and config files may export anything.
        files: ["src/**/*.test.tsx", "vite.config.ts"],
        rules: { "react-refresh/only-export-components": "off" },
    },
    // Must stay last: turns off rules that conflict with Prettier's formatting.
    prettier
);
