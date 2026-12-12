import { createNavigation } from 'next-intl/navigation';
import { localeConfig } from './config';

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(localeConfig);

export default Link;
