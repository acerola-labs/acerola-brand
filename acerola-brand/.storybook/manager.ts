import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
	theme: create({
		base: 'dark',
		brandTitle: 'Acerola Design System',
		brandUrl: 'https://brand.acerola.app',
		brandImage: './logos/acerola/default/svg/foreground.svg',
		brandTarget: '_blank'
	})
});

const style = document.createElement('style');
style.textContent = `
  .sidebar-header a img {
    max-height: 34px;
    width: auto;
  }
`;
document.head.appendChild(style);
