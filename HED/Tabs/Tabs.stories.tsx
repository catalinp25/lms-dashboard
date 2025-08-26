import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { skipStyledComponentsProps } from '.storybook/utils';
import { Tabs } from '@pmc-react-shared/components/HED/Tabs/index';
import styled from 'styled-components';

export default {
  title: 'Components/Tabs',
  component: Tabs,
  argTypes: {
    ...skipStyledComponentsProps,
  },
} as ComponentMeta<typeof Tabs>;

const Tab = styled.div`
  padding: var(--spacing-5) var(--spacing-15);
`;

const tabsDataMock = [
  {
    id: 'someid',
    value: <Tab>Tab 1</Tab>,
    textValue: 'Tab 1',
    content: <>123</>,
  },
  {
    id: 'someid1',
    value: <Tab>Tab 2</Tab>,
    textValue: 'Tab 2',
    content: <>234</>,
  },
  {
    id: 'someid2',
    value: <Tab>Tab 3</Tab>,
    textValue: 'Tab 3',
    content: <>567</>,
  },
  {
    id: 'someid3',
    value: <Tab>Tab 4</Tab>,
    textValue: 'Tab 4',
    content: <>789</>,
  },
  {
    id: 'someid4',
    value: <Tab>Tab 5</Tab>,
    textValue: 'Tab 5',
    content: <>3445</>,
  },
];

const Template: ComponentStory<typeof Tabs> = args => <Tabs data={tabsDataMock} {...args} />;

export const Horizontal = Template.bind({});
Horizontal.args = {
  variant: 'horizontal',
};

export const Vertical = Template.bind({});
Vertical.args = {
  variant: 'vertical',
};
