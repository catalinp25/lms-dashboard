export type Props = {
  onSuccessSignUp?: (args: unknown) => void;
  onSuccessSignIn?: (args: unknown) => void;
};

export enum ModalTab {
  SignIn = '0',
  SignUp = '1',
}

declare global {
  interface Window {
    piSession: {
      initialize(clientId: string, params: unknown): void;
      getToken(cb: () => void, n: number): string;
      hasValidSession(n: number): string;
      userId(): string;
      login(link: string, n: number, cb: () => void): void;
      logout(): void;
      on: (event: string, callback: (r: unknown) => void) => void;
      ErrorEvent: 'error';
      LoginEvent: 'login';
      LogoutEvent: 'logout';
      NoSession: 'nosession';
      NoToken: 'notoken';
      RefreshEvent: 'refresh';
      RefreshFailedEvent: 'refreshFailed';
      RequiredLifetimeTooLong: 'requiredLifetimeTooLong';
      SessionRejuvenatedEvent: 'sessionRejuvenated';
      SessionStateKnownEvent: 'sessionstateknown';
      SessionTimedOutEvent: 'sessionTimedOut';
      SessionTimingOutEvent: 'sessionTimingOut';
      SessionTypeForgeRock: 'fr';
      Success: 'success';
      TimedOut: 'timedout';
      Unknown: 'unknown';
    };
    sheerId: { loadInlineIframe: (to: Element, source: string) => void };
  }
}
