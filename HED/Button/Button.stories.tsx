import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Button } from './Button';

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {},
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = args => <Button {...args}>Click the button</Button>;

export const Default = Template.bind({});
Default.args = {
  variant: 'primary',
  size: 'medium',
  disabled: false,
};

export const WithIcon = Template.bind({});
WithIcon.args = {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  iconType: 'information',
  iconPosition: 'right',
  iconOnly: false,
};
