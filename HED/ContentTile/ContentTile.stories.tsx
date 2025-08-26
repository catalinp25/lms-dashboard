import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { ContentTile } from './ContentTile';
import { Grid } from '@pmc-react-shared/components/HED/Grid';
import styled from 'styled-components';

export default {
  title: 'Components/ContentTile',
  component: ContentTile,
  argTypes: {},
} as ComponentMeta<typeof ContentTile>;

const DemoColumn = styled.div`
  grid-column: span 3;
`;

const DemoCustomContent = styled.div`
  flex: 1;
  text-align: center;
  margin-top: var(--spacing-10);
  padding: var(--spacing-20);
`;

const Template: ComponentStory<typeof ContentTile> = args => (
  <Grid>
    <DemoColumn>
      <ContentTile {...args}>{args.children}</ContentTile>
    </DemoColumn>
  </Grid>
);

export const PrimaryNavigation = Template.bind({});
PrimaryNavigation.args = {
  image:
    'https://aem-publ-a-dev-gold-aem-ew1.pmc.pearsondev.tech/content/dam/help/vanillaCake/placeholder-images/vc-promotion-placeholder-as-background.png',
  title: 'H3 headline',
  text: 'Text description',
  linkText: 'Text link',
  linkHref: '#',
};

export const CustomContent = Template.bind({});
CustomContent.args = {
  customContent: true,
  border: true,
  borderPosition: 'bottom',
  children: <DemoCustomContent>Place your custom content here</DemoCustomContent>,
};
