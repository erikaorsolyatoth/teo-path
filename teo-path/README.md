# teo-path

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

### Local SEO preview

Run `npm run build` then `npm run preview` and open http://127.0.0.1:8133/.
The development server serves the Vue app. Use the preview server to test the generated HTML, robots.txt, sitemap.xml, social images and pages without JavaScript.

The build renders English at /, Hungarian at /hu/ and Romanian at /ro/ from the same Vue components. Edit localized metadata in src/locales/*.json. The render.cjs bundle is only used during generation. The deployable output is dist/. Absolute SEO URLs point to https://teopath.com even in the preview.
