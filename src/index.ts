import react from "@eslint-react/eslint-plugin";
import eslint from "@eslint/js";
import * as nextPlugin from "@next/eslint-plugin-next";
import tanstackQuery from "@tanstack/eslint-plugin-query";
import * as deMorganBooleanLogic from "eslint-plugin-de-morgan";
import * as importX from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
import reactCompilerPlugin from "eslint-plugin-react-compiler";
import reactRefreshPlugin from "eslint-plugin-react-refresh";
import unicorn from "eslint-plugin-unicorn";
import { defineConfig } from "eslint/config";
import * as typescript from "typescript-eslint";
import { parser } from "typescript-eslint";

export default defineConfig([
	eslint.configs.recommended,
	importX.flatConfigs.recommended,
	importX.flatConfigs.typescript,
	...tanstackQuery.configs["flat/recommended-strict"],
	typescript.configs.strictTypeChecked,
	typescript.configs.stylisticTypeChecked,
	unicorn.configs.recommended,
	reactCompilerPlugin.configs.recommended,
	reactRefreshPlugin.configs.recommended,
	deMorganBooleanLogic.configs.recommended,
	react.configs["strict-type-checked"],
	prettier,
	{
		plugins: {
			"@next/next": nextPlugin,
		},
		settings: {
			react: {
				// [upstream] https://github.com/vercel/next.js/issues/89764
				version: "19",
				// version: "detect",
			},
		},
		linterOptions: {
			reportUnusedDisableDirectives: "warn",
		},
		languageOptions: {
			parser,
			parserOptions: {
				projectService: {
					allowDefaultProject: [
						"eslint.config.ts",
						"prisma.ts",
						"tailwind.config.ts",
						"../postcss.config.mjs",
					],
				},
			},
		},
		rules: {
			...nextPlugin.configs["core-web-vitals"].rules,
			...nextPlugin.configs.recommended.rules,
			curly: "error",
			// opinion: use undefined whenever possible, null is the exception (use @eslint-ignore)
			"unicorn/no-null": "error",
			"@typescript-eslint/explicit-function-return-type": "warn",
			"@typescript-eslint/explicit-module-boundary-types": "warn",
			"@typescript-eslint/consistent-type-imports": "warn",
			"@typescript-eslint/strict-boolean-expressions": "error",
			"@typescript-eslint/consistent-return": "error",
			"@typescript-eslint/default-param-last": "error",
			"@typescript-eslint/no-import-type-side-effects": "error",
			"@typescript-eslint/no-loop-func": "error",
			"@typescript-eslint/no-shadow": "error",
			"@typescript-eslint/no-unsafe-type-assertion": "error",
			"@typescript-eslint/prefer-destructuring": "error",
			"@typescript-eslint/prefer-ts-expect-error": "error",
			"@typescript-eslint/prefer-optional-chain": "error",
			"@typescript-eslint/strict-void-return": "error",
			"@typescript-eslint/switch-exhaustiveness-check": "warn",
			"@typescript-eslint/restrict-template-expressions": "off",
			"@typescript-eslint/no-confusing-void-expression": "off",
			"@typescript-eslint/method-signature-style": "error",
			"@typescript-eslint/prefer-readonly": "warn",
			"@typescript-eslint/consistent-type-assertions": [
				"error",
				{
					assertionStyle: "never",
				},
			],

			"no-restricted-syntax": [
				"warn",
				{
					selector:
						":matches(Identifier.params, TSPropertySignature, PropertyDefinition)[optional=false] > TSTypeAnnotation > TSUnionType:has(TSUndefinedKeyword)",
					message:
						"Use TypeScript optional syntax (`foo?: T`) instead of `T | undefined` when optional syntax is possible.",
				},
				{
					selector:
						"AssignmentExpression[left.type='MemberExpression'][right.type='FunctionExpression'], AssignmentExpression[left.type='MemberExpression'][right.type='ArrowFunctionExpression']",
					message: "Do not reassign methods/functions on object properties.",
				},
				{
					selector: "TSFunctionType > TSTypeAnnotation > TSArrayType",
					message: "Return readonly T[] instead of T[]",
				},
			],

			"max-lines": "warn",
			"max-len": [
				"error",
				{
					code: 150,
					tabWidth: 2,
					ignoreComments: false,
					ignoreUrls: true,
					ignoreStrings: true,
					ignoreTemplateLiterals: true,
				},
			],
			// we need to disable eslint built-in `no-restricted-imports` in order to use the typescript version of it
			"no-restricted-imports": "off",
		},
	},
	{
		// react components and custom hooks
		files: ["src/**/*.tsx", "src/**/use-*.ts"],
		rules: {
			"unicorn/prevent-abbreviations": [
				"warn",
				{
					allowList: {
						Props: true,
						Ref: true,
					},
				},
			],
		},
	},
	{
		// react components
		files: ["src/**/*.tsx"],
		rules: {
			"unicorn/filename-case": [
				"error",
				{
					case: "pascalCase",
				},
			],
			// typing react component return types doesn't add value imo
			"@typescript-eslint/explicit-function-return-type": "off",
			"@typescript-eslint/explicit-module-boundary-types": "off",
		},
	},
	{
		// next.js dynamic paths and _app
		files: [String.raw`src/**/\[*\].tsx`, "src/pages/_app.tsx"],
		rules: {
			"unicorn/filename-case": "off",
		},
	},
	{
		files: ["next-env.d.ts"],
		rules: {
			"unicorn/prevent-abbreviations": "off",
		},
	},
]);
