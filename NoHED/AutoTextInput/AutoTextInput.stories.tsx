import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { AutoTextInput } from './AutoTextInput';

export default {
  title: 'Components/TextInput',
  component: AutoTextInput,
  argTypes: {},
} as ComponentMeta<typeof AutoTextInput>;

const Template: ComponentStory<typeof AutoTextInput> = args => <AutoTextInput {...args} />;

export const Default = Template.bind({});
Default.args = {
  variant: 'primary',
  disabled: false,
  type: 'email',
  name: 'Email address',
  placeHolder: 'Email',
};

export const WithHelpString = Template.bind({});
WithHelpString.args = {
  variant: 'primary',
  disabled: false,
  type: 'email',
  name: 'Email address',
  placeHolder: 'Email',
  helpString: 'Invalid email',
};
