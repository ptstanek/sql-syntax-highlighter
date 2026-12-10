import vuetify from 'eslint-config-vuetify';

export default vuetify(
  { ts: true },
  {
    rules: {
      'semi': 'off',
      '@stylistic/semi': ['error', 'always'],
    },
  },
);
