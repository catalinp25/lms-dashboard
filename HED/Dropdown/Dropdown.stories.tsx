import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Dropdown } from './Dropdown';

export default {
  title: 'Components/Dropdown',
  component: Dropdown,
  argTypes: {},
} as ComponentMeta<typeof Dropdown>;

const values = [
  { value: 'Option 1', id: 'someId1' },
  { value: 'Option 2', id: 'someId2' },
  { value: 'Option 3', id: 'someId3' },
];

const Template: ComponentStory<typeof Dropdown> = args => <Dropdown values={values} {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: 'Label',
  isLabelVisible: true,
};

export const Help = Template.bind({});
Help.args = {
  label: 'Help label',
  isLabelVisible: true,
  helpVisible: true,
};

export const HelpWithIcon = Template.bind({});
HelpWithIcon.args = {
  label: 'Help with icon label',
  isLabelVisible: true,
  helpMessage: 'Help message',
  helpVisible: true,
  helpIcon: true,
};

export const Error = Template.bind({});
Error.args = {
  label: 'Error label',
  errorMessage: 'Error message',
  helpVisible: false,
  errorVisible: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Disable label',
  isLabelVisible: true,
  isDisabled: true,
};

export const SelectMultiple = Template.bind({});
SelectMultiple.args = {
  label: 'Select multiple label',
  isLabelVisible: true,
  isMultiple: true,
};

export const SelectInverted = Template.bind({});
SelectInverted.args = {
  label: 'Select inverted label',
  isLabelVisible: true,
  isInverted: true,
  helpMessage: 'Help message',
  helpVisible: true,
  helpIcon: true,
  errorMessage: 'Error message',
  errorVisible: true,
};
SelectInverted.parameters = {
  backgrounds: { default: 'dark' },
};
