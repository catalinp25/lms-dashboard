import React, { Component, useRef } from 'react';
import isFunction from 'lodash/isFunction';
import IesSignIn from '@pearson-ies/ies-signin-react';
import { useUserSession } from '@pmc-react-shared/providers/UserSessionProvider';
import { IESSignInDto } from '@pmc-react-shared/dto/ies-sign-in';
import { Button } from '@pmc-react-shared/components/HED/Button';
import { ModalTab, Props } from './SignIn.types';
import { StyledSignInButton } from './SignIn.parts';
import pRetry from 'p-retry';

export const SignIn: React.FC<Props> = ({ onSuccessSignIn, onSuccessSignUp }) => {
  const modalRefSignIn: React.RefObject<Component> = useRef();
  const modalRefSignUp: React.RefObject<Component> = useRef();
  const serverRoot = 'https://tst-piapi-internal.dev-openclass.com';
  const APIGatewayURL = 'https://api-c-pgi.pearson.com/us/headless/ecommerce/v2';
  const userSession = useUserSession();
  const singIn = () => {
    if (modalRefSignIn) {
      modalRefSignIn.current?.setState({ openModal: true });
    }
  };

  const signUp = () => {
    if (modalRefSignUp) {
      modalRefSignUp.current?.setState({ openModal: true });
    }
  };

  const closeWindow = () => {
    if (modalRefSignUp) {
      modalRefSignUp.current?.setState({ openModal: false });
    }
    if (modalRefSignIn) {
      modalRefSignIn.current?.setState({ openModal: false });
    }
  };

  const fetchUserData = async (response: IESSignInDto) => {
    //todo think about transferring to service
    const userID = response.piid;
    const token = localStorage[`${response.client_id}.PiAccessToken`];
    const res = await fetch(`${APIGatewayURL}/users/${userID}`, {
      headers: {
        X_SITE_ID: 'learner',
        PLATFORM_KEY: 'AvJPCs7dRLerMCjJpJAZmPs407FXhGT7',
        X_ACCESS_TOKEN: token,
        X_REQUEST_ID: 'test',
      },
    });

    return await res.json();
  };

  const handleSuccessSignIn = async (response: IESSignInDto) => {
    // TODO
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user = await res.json();

    if (isFunction(onSuccessSignIn)) {
      onSuccessSignIn(user);
    }
    if (!response?.error) {
      closeWindow();
    }

    userSession.setUser(response);

    const { email, firstName, lastName, role } = await pRetry(() => fetchUserData(response), { retries: 1 });

    userSession.updateMainUserInfo(email, firstName, lastName, role);
  };

  const handleSuccessSignUp = async () => {
    // TODO
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user = await response.json();
    if (isFunction(onSuccessSignUp)) {
      onSuccessSignUp(user);
    }
    // closeWindow();
  };

  return userSession.session ? (
    <>
      {IesSignIn && userSession.session && !userSession.user?.piid && (
        <>
          <IesSignIn
            server_root={serverRoot}
            client_id={userSession.clientId}
            initial_modal_tab_focus={ModalTab.SignIn}
            onSuccessSignIn={handleSuccessSignIn}
            onSuccessCreateAcc={handleSuccessSignUp}
            ref={modalRefSignIn}
          />
          <StyledSignInButton>
            <Button variant="primary-inverse" size="medium" onClick={singIn} id="__ies-signin-react__sign-in__">
              Sign In
            </Button>
          </StyledSignInButton>
        </>
      )}

      <div style={{ display: 'none' }}>
        <button onClick={singIn} id="__ies-signin-react__sign-in__">
          Sign-in
        </button>

        <button onClick={signUp} id="__ies-signin-react__sign-up__">
          Sign-up
        </button>

        <button onClick={userSession.logoutUser} id="__ies-signin-react__sign-out__">
          Logout
        </button>
      </div>
    </>
  ) : null;
};
