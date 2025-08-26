import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { skipStyledComponentsProps } from '.storybook/utils';

import { Grid } from './Grid';
import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export default {
  title: 'Components/Grid',
  component: Grid,
  argTypes: {
    ...skipStyledComponentsProps,
  },
} as ComponentMeta<typeof Grid>;

const Spacer = styled.div`
  height: 20px;
`;

const DemoColumn = styled.div`
  grid-column: span 12;
  background: var(--color--ui-01);
  padding: 30px;
  text-align: center;
`;

const DemoColumn8 = styled(DemoColumn)`
  grid-column: span 1;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn25 = styled(DemoColumn)`
  grid-column: span 3;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn50 = styled(DemoColumn)`
  grid-column: span 6;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn75 = styled(DemoColumn)`
  grid-column: span 9;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn33 = styled(DemoColumn)`
  grid-column: span 4;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn66 = styled(DemoColumn)`
  grid-column: span 8;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn17 = styled(DemoColumn)`
  grid-column: span 2;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const DemoColumn83 = styled(DemoColumn)`
  grid-column: span 10;

  @media screen and ${theme.breakpoints.tablet} {
    grid-column: span 12;
  }
`;

const Template: ComponentStory<typeof Grid> = args => (
  <>
    <Grid {...args}>
      <DemoColumn25>25%</DemoColumn25>
      <DemoColumn75>75%</DemoColumn75>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn50>50%</DemoColumn50>
      <DemoColumn50>50%</DemoColumn50>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn33>33%</DemoColumn33>
      <DemoColumn66>66%</DemoColumn66>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn17>17%</DemoColumn17>
      <DemoColumn83>83%</DemoColumn83>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn17>17%</DemoColumn17>
      <DemoColumn66>66%</DemoColumn66>
      <DemoColumn17>17%</DemoColumn17>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn33>33%</DemoColumn33>
      <DemoColumn33>33%</DemoColumn33>
      <DemoColumn33>33%</DemoColumn33>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn50>50%</DemoColumn50>
      <DemoColumn25>25%</DemoColumn25>
      <DemoColumn25>25%</DemoColumn25>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn25>25%</DemoColumn25>
      <DemoColumn25>25%</DemoColumn25>
      <DemoColumn25>25%</DemoColumn25>
      <DemoColumn25>25%</DemoColumn25>
    </Grid>

    <Spacer />

    <Grid {...args}>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
      <DemoColumn8>8.3%</DemoColumn8>
    </Grid>
  </>
);

export const Default = Template.bind({});
Default.args = {};
