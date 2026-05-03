module.exports = {
    parser: "@typescript-eslint/parser",
    parserOptions: {
      ecmaVersion: 2020, // Allows for the parsing of modern ECMAScript features
      sourceType: "module"
    },
    plugins: [
        "@stylistic",
        "prettier",
        "@typescript-eslint/eslint-plugin"
    ],
    extends: [
        "plugin:prettier/recommended"
    ],
    ignorePatterns: ["node_modules", ".aws-sam", "dist"],
    rules: {
        // Place to specify ESLint rules. Can be used to overwrite rules specified from the extended configs
        '@stylistic/no-extra-semi': 'error',
        eqeqeq: ['error', 'always'],
        '@typescript-eslint/explicit-module-boundary-types': 'error',
        'prettier/prettier': [
            'error',
            {
                semi: true,
                trailingComma: 'all',
                singleQuote: true,
                printWidth: 120,
                tabWidth: 4,
            },
        ],
    },
  };