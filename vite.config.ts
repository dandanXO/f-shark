import { loadEnv, ConfigEnv, UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgrPlugin from '@arco-plugins/vite-plugin-svgr'
import vitePluginForArco from '@arco-plugins/vite-react'
import setting from './src/settings.json'
import commonjs from '@rollup/plugin-commonjs'

// https://vitejs.dev/config/
export default ({ command, mode }: ConfigEnv): UserConfig => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }
  return {
    resolve: {
      alias: [{ find: '@', replacement: '/src' }],
    },
    optimizeDeps: {
      include: ['@fenix/sdk'], // 👈 告诉 vite 预编译并处理 @fenix/sdk
    },
    plugins: [
      react(),
      svgrPlugin({
        svgrOptions: {},
      }),
      vitePluginForArco({
        theme: '@arco-themes/react-arco-pro',
        modifyVars: {
          'arcoblue-6': setting.themeColor,
        },
      }),
      commonjs(),
    ],
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
        },
      },
    },
    build: {
      // production环境清空dist目录,其他环境不清空dist目录(为了解决测试，预发布环境部署时卡死的问题)
      emptyOutDir: process.env['VITE_APP_ENV'] === 'production' ? true : false,
    },
    base: '/',
    server: {
      port: Number(process.env['VITE_PORT']),
      // 用于调试sdk
      fs: {
        allow: ['..'],
      },
      // 代理设置
      proxy: {
        '/api': {
          target: 'https://client-api.fenix-test.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
}
