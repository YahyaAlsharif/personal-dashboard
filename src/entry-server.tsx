import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';

import App from './App';
import type { Language } from './context/language';
import { renderHead } from './data/meta';

export { siteUrl } from './data/meta';

export const render = (language: Language) => ({
  head: renderHead(language),
  page: renderToString(
    <StrictMode>
      <App language={language} />
    </StrictMode>,
  ),
});
