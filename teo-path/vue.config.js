const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  productionSourceMap: false,
  chainWebpack(config) {
    if (process.env.NODE_ENV === 'production') {
      config.plugin('html').tap(args => {
        args[0].chunks = ['app']
        return args
      })
    }
  },
  configureWebpack(config) {
    if (process.env.NODE_ENV !== 'production') return
    // A standalone Node entry renders the same components using identical asset URLs.
    config.optimization.splitChunks = false
    config.output.enabledLibraryTypes = ['commonjs2']
    // Vue renders static HTML at build time. Ship only interactive controls.
    config.entry = () => ({ app: './src/static.ts', render: {
      import: './src/render.ts',
      filename: 'render.cjs',
      library: { type: 'commonjs2' }
    } })
  }
})
