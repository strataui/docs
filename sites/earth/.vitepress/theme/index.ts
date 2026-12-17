import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import '../../../../.vitepress/theme/style.css';
import './accent.css';

const theme: Theme = { extends: DefaultTheme };
export default theme;
