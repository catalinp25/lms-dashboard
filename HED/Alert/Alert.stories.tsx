import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Alert } from './Alert';

export default {
  title: 'Components/Alert',
  component: Alert,
  argTypes: {},
} as ComponentMeta<typeof Alert>;

const Template: ComponentStory<typeof Alert> = args => <Alert {...args}>Alert message with text link</Alert>;

export const Default = Template.bind({});
Default.args = {
  variant: 'warning',
  inverse: false,
};
