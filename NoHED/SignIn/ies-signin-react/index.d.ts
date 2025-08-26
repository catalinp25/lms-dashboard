/* eslint @typescript-eslint/no-explicit-any: ["off"] */
declare module '@pearson-ies/ies-signin-react' {
  type Props = {
    server_root: string;
    client_id: string;
    login_success_url?: string;
    terms_of_use_url?: string;
    openModal?: boolean;
    initial_modal_tab_focus?: string;
    onClose?: string;
    onSuccessSignIn: (r: any) => void;
    onSuccessCreateAcc: (r: any) => void;
    ref: React.RefObject<any>;
  };

  const IesSignIn: React.ComponentType<Props>;
  export default IesSignIn;
}
