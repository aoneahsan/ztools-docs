/**
 * The navbar's language list, drawn as the globe. It stays in the bar at every width, so the phone's side menu, which
 * repeats the navbar's items, leaves it out.
 */
import React, {type ReactNode} from 'react';
import type {Props} from '@theme/NavbarItem/LocaleDropdownNavbarItem';
import LanguageSwitch from '@site/src/components/LanguageSwitch';

export default function LocaleDropdownNavbarItem({mobile}: Props): ReactNode {
  return mobile ? null : <LanguageSwitch look="globe" />;
}
