const { FlatCompat } = require('@eslint/eslintrc');

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
	{ ignores: ['**/dist/**'] },
	...compat.extends(
		'airbnb-base',
		'plugin:@typescript-eslint/recommended',
		'prettier',
	),
	{
		files: ['**/*.ts'],
		rules: {
			'import/prefer-default-export': 'off',
			'no-void': 'off',
		},
	},
];
