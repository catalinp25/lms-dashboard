import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Link } from './Link';

export default {
  title: 'Components/Link',
  component: Link,
  argTypes: {},
} as ComponentMeta<typeof Link>;

const Template: ComponentStory<typeof Link> = args => <Link {...args}>Download file</Link>;

export const Default = Template.bind({});
Default.args = {
  variant: 'default',
};

export const WithIcon = Template.bind({});
WithIcon.args = {
  variant: 'default',
  iconType: 'download',
};
