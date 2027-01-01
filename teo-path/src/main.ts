import { createApp } from 'vue';
import { bindMenu } from './menu';
import { bindContactShortcut } from './contact';
import App from './App.vue';
import { content, makeI18n } from './i18n';
import { resolvePage } from './router';

const { locale, redirect } = resolvePage(new URL(location.href));
if (redirect && new URL(redirect).pathname !== location.pathname) {
  location.replace(redirect);
} else {
  if (redirect) history.replaceState(null, '', redirect);
  document.documentElement.lang = locale;
  document.title = content[locale].seo.title;
  createApp(App).use(makeI18n(locale)).mount('#app');
  bindMenu();
  bindContactShortcut();

  if (location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}
