const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    { ignores: ['node_modules/', 'coverage/'] },
    js.configs.recommended,
    {
        languageOptions: {
            sourceType: 'commonjs',
            globals: { ...globals.node, ...globals.browser, ...globals.mocha },
        },
        rules: {
            'no-unused-vars': ['error', { varsIgnorePattern: '^deleteFile$' }],
        },
    },
];
