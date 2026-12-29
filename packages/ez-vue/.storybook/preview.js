import 'eazychart-css/css/style.css';
import '../../ez-dev/storybook/docs-root.css';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}
