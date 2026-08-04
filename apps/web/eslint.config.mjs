import shared from '@himatika/config/eslint';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default [
  ...nextVitals,
  ...nextTs,
  ...shared,
  // eslint-plugin-react 7 gagal mendeteksi versi React di ESLint 10, jadi ditulis manual.
  { settings: { react: { version: '19' } } },
];
