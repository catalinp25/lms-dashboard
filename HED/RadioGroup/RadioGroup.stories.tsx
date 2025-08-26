import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { RadioGroup, Radio } from './index';

export default {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  argTypes: {},
} as ComponentMeta<typeof RadioGroup>;

const Template: ComponentStory<typeof RadioGroup> = args => (
  <RadioGroup {...args}>
    <Radio group="example-group" checked {...args}>
      Option 1
    </Radio>
    <Radio group="example-group" {...args}>
      Option 2
    </Radio>
    <Radio group="example-group" disabled {...args}>
      Option 3
    </Radio>
  </RadioGroup>
);

export const Default = Template.bind({});
Default.args = { variant: 'horizontal' };
