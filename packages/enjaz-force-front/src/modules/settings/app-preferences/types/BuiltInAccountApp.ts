import { type BuiltInAccountAppPermission } from '@/settings/app-preferences/types/BuiltInAccountAppPermission';
import { type MessageDescriptor } from '@lingui/core';
import { type ConnectedAccountProvider } from 'enjaz-force-shared/types';
import { type IconComponent } from 'enjaz-force-ui/icon';

export type BuiltInAccountApp = {
  id: 'google' | 'outlook' | 'imap';
  name: MessageDescriptor;
  description: MessageDescriptor;
  connectTitle: MessageDescriptor;
  logo: string;
  coverImage: string;
  Icon: IconComponent;
  provider: ConnectedAccountProvider;
  hasEmails: boolean;
  hasCalendar: boolean;
  permissions: BuiltInAccountAppPermission[];
};
