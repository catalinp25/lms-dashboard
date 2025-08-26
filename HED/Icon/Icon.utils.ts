import {
  navigation,
  controls,
  helpSupport,
  Type,
  alerts,
  userAccount,
  eCommerce,
  social,
  creditCards,
  flags,
  Navigation,
  Controls,
  HelpSupport,
  Alerts,
  UserAccount,
  ECommerce,
  Social,
  CreditCards,
  Flags,
} from './Icon.types';

export const getFileName = (type: Type): string => {
  if (navigation.includes(type as Navigation)) {
    return 'navigation';
  }

  if (controls.includes(type as Controls)) {
    return 'controls';
  }

  if (helpSupport.includes(type as HelpSupport)) {
    return 'support';
  }

  if (alerts.includes(type as Alerts)) {
    return 'alerts';
  }

  if (userAccount.includes(type as UserAccount)) {
    return 'user-account';
  }

  if (eCommerce.includes(type as ECommerce)) {
    return 'e-commerce';
  }

  if (social.includes(type as Social)) {
    return 'social';
  }

  if (creditCards.includes(type as CreditCards)) {
    return 'credit-cards';
  }
  if (flags.includes(type as Flags)) {
    return 'flags';
  }
};
