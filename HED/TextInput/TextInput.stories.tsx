import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { TextInput } from './TextInput';

export default {
  title: 'Components/TextInput',
  component: TextInput,
  argTypes: {},
} as ComponentMeta<typeof TextInput>;

const Template: ComponentStory<typeof TextInput> = args => <TextInput {...args} />;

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
