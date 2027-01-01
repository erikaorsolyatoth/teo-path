import { resolvePage } from './router';
import { bindMenu } from './menu';
import { bindContactShortcut } from './contact';

const { redirect } = resolvePage(new URL(location.href));
if (redirect && new URL(redirect).pathname !== location.pathname) {
  location.replace(redirect);
} else {
  if (redirect) {
    history.replaceState(null, '', redirect);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  bindMenu();
  bindContactShortcut();
}
