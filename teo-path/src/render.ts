import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';
import { Language, makeI18n } from './i18n';

export function render(locale: Language) {
  const app = createSSRApp(App);
  return renderToString(app.use(makeI18n(locale)));
}
