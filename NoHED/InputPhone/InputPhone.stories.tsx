import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { InputPhone } from './InputPhone';

export default {
  title: 'Components/InputPhone',
  component: InputPhone,
  argTypes: {},
} as ComponentMeta<typeof InputPhone>;

const Template: ComponentStory<typeof InputPhone> = args => <InputPhone {...args} />;

export const Default = Template.bind({});
Default.args = {
  initialValue: '484-510-1528',
};
