import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // 在这里添加您的自定义规则
      'vue/multi-word-component-names': '0'  // 关闭多单词组件名检查
    }
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
])
