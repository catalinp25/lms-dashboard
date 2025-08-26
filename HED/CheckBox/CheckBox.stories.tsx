import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { CheckBox } from './CheckBox';

export default {
  title: 'Components/CheckBox',
  component: CheckBox,
  argTypes: {},
} as ComponentMeta<typeof CheckBox>;
const TEST_LABEL = 'Test label';
const Template: ComponentStory<typeof CheckBox> = args => <CheckBox {...args}>{TEST_LABEL}</CheckBox>;

export const Default = Template.bind({});
Default.args = {
  checked: false,
};
