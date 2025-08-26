export const navigation = ['add', 'previous', 'next', 'back', 'close', 'linkout'] as const;
export type Navigation = typeof navigation[number];

export const controls = [
  'menu',
  'home',
  'settings',
  'search',
  'notifications',
  'print',
  'delete',
  'edit',
  'date',
  'time',
  'zoom-in',
  'zoom-out',
  'refresh',
  'more-menu',
  'view-grid',
  'view-list',
  'drawer-left',
  'drawer-right',
  'maximize',
  'minimize',
  'drag',
  'filter',
  'sort-ascending',
  'sort-descending',
  'expand',
  'collapse',
  'scale',
  'drop-down',
  'drop-up',
  'sortable',
  'show',
  'hide',
  'unlock',
  'locked',
  'add-item',
  'remove-item',
  'flip-card',
  'play',
  'pause',
  'fast-forward',
  'rewind',
  'forward-10',
  'backward-10',
  'full-screen-on',
  'video',
  'full-screen-off',
  'enlarge',
  'mic-on',
  'mic-off',
  'volume-up',
  'volume-down',
  'mute',
  'active-section',
  'view-picture',
  'listen',
  'virtual-reality',
  'share',
  'copy',
  'file',
  'download',
] as const;
export type Controls = typeof controls[number];

export const helpSupport = ['warning', 'chat', 'information', 'help', 'email'] as const;
export type HelpSupport = typeof helpSupport[number];

export const alerts = [
  'inline-error',
  'inline-warning',
  'inline-success',
  'inline-info',
  'alert-banner',
  'warning-banner',
  'success-banner',
  'information-banner',
] as const;
export type Alerts = typeof alerts[number];

export const userAccount = ['profile', 'group', 'language'] as const;
export type UserAccount = typeof userAccount[number];

export const eCommerce = ['cart', 'payment', 'location', 'order', 'preorder'] as const;
export type ECommerce = typeof eCommerce[number];

export const social = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'] as const;
export type Social = typeof social[number];

export const creditCards = [
  'mastercard',
  'visa',
  'discover',
  'amex',
  'paypal',
  'apple-pay',
  'amazon-pay',
  'google-pay',
] as const;
export type CreditCards = typeof creditCards[number];
export const flags = ['flag-ca', 'flag-gb', 'flag-us'] as const;
export type Flags = typeof flags[number];

const types = [
  ...navigation,
  ...controls,
  ...helpSupport,
  ...alerts,
  ...userAccount,
  ...eCommerce,
  ...social,
  ...creditCards,
  ...flags,
] as const;

export type Type = typeof types[number];
export type IconType = Type;

export type Size = 'small' | 'medium' | 'large';

export type Color = string;

export type Props = {
  type: Type;
  color?: Color;
  className?: string;
};
