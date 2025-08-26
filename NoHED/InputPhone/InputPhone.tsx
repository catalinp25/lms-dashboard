import React, { useEffect, useRef, useState } from 'react';
import intlTelInput from 'intl-tel-input';
import 'intl-tel-input/build/css/intlTelInput.min.css';
import { StyledErrorCode, StyledInputPhone, StyledInputPhoneContainer } from './InputPhone.parts';
import Inputmask from 'inputmask';
import { errorMessages, utilsScript } from './InputPhone.constants';

export const InputPhone: React.FC<{ initialValue?: string }> = ({ initialValue }) => {
  const [errorCode, setCode] = useState<string>(null);
  const inputRef = useRef<HTMLInputElement>();

  const applyMask = () => {
    const pl = inputRef.current.getAttribute('placeholder') + '';
    const res = pl.replace(/[0-9]/g, '9');
    if (typeof res !== 'undefined') {
      Inputmask(res, { placeholder: '_', clearMaskOnLostFocus: true, showMaskOnFocus: true }).mask(inputRef.current);
    }
  };

  useEffect(() => {
    const currentRef = inputRef.current;
    const plugin = intlTelInput(currentRef, {
      separateDialCode: true,
      nationalMode: true,
      initialCountry: 'us',
      autoPlaceholder: 'aggressive',
      preferredCountries: ['ca', 'us', 'gb'],
      customPlaceholder: function (selectedCountryPlaceholder, selectedCountryData) {
        return '' + selectedCountryPlaceholder;
      },
      utilsScript,
    });

    plugin.promise.finally(() => {
      applyMask();
    });

    /**
     * Handle onBlur changes like adding classes with error or success
     */
    const onBlurListener = () => {
      currentRef.classList.remove('success', 'error');
      setCode(null);
      const telephoneValue = currentRef.value.trim();

      if (telephoneValue) {
        if (plugin.isValidNumber()) {
          currentRef.classList.add('success');
          setCode(null);
        } else {
          currentRef.classList.add('error');
          const errorCode = plugin.getValidationError();
          setCode(errorMessages[errorCode]);
        }
      }
    };

    /**
     * Reset mask depending on country placeholder
     */
    const onCountryChangeListener = () => {
      applyMask();
    };

    currentRef.addEventListener('countrychange', onCountryChangeListener);
    currentRef.addEventListener('blur', onBlurListener);

    return () => {
      plugin.destroy();
      currentRef.removeEventListener('countrychange', onCountryChangeListener);
      currentRef.removeEventListener('blur', onCountryChangeListener);
    };
  }, []);

  return (
    <StyledInputPhoneContainer>
      <StyledInputPhone ref={inputRef} data-testid="phone-input" defaultValue={initialValue} />
      {errorCode && <StyledErrorCode data-testid="phone-input-error">{errorCode}</StyledErrorCode>}
    </StyledInputPhoneContainer>
  );
};
