import postcssGlobalData from '@csstools/postcss-global-data'
import postcssFunctions from 'postcss-functions'
import postcssPresetEnv from 'postcss-preset-env'
import { functions } from './shared/styles/scripts/postcss-functions.mjs'

/**
 * PostCSS preset-env config
 * @see Docs {@link https://github.com/csstools/postcss-plugins/blob/main/plugin-packs/postcss-preset-env/README.md#options}
 * @see Features Flags {@link https://github.com/csstools/postcss-plugins/blob/main/plugin-packs/postcss-preset-env/FEATURES.md}
 * @type {import('postcss-preset-env').pluginOptions}
 */
const presetEnvConfig = {
  autoprefixer: {
    flexbox: 'no-2009',
  },
  stage: 3,
  features: {
    'custom-properties': false,
    'custom-media-queries': true,
    'nesting-rules': true,
  },
}

/**
 * PostCSS global data config
 * Makes sure the css module files have access to these context files
 * @see {@link https://github.com/csstools/postcss-global-data?tab=readme-ov-file#options}
 * @type {import('@csstools/postcss-global-data').pluginOptions}
 */
const globalDataConfig = {
  files: ['./shared/styles/css/root.css'],
}

const postcssConfig = {
  // NOTE: Order is important
  plugins: [
    '@tailwindcss/postcss',
    postcssGlobalData(globalDataConfig),
    postcssFunctions({ functions }),
    // NOTE: This has to be last config
    postcssPresetEnv(presetEnvConfig),
  ],
}

export default postcssConfig
