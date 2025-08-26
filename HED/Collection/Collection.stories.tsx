import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Collection } from './Collection';
import { ContentTile } from '@pmc-react-shared/components/HED/ContentTile';

export default {
  title: 'Components/Collection',
  component: Collection,
  argTypes: {},
} as ComponentMeta<typeof Collection>;

const simpleCard = () => {
  return (
    <ContentTile
      text={'Some test text'}
      title={'Title'}
      image={
        'https://aem-publ-a-dev-gold-aem-ew1.pmc.pearsondev.tech/content/dam/help/vanillaCake/placeholder-images/vc-promotion-placeholder-as-background.png'
      }
      linkText={'Text link'}
      linkHref={'#'}
    >
      content
    </ContentTile>
  );
};

const Template: ComponentStory<typeof Collection> = args => (
  <Collection
    maxCardWidth={330}
    minCardWidth={200}
    itemPageCountMax={3}
    itemPageCountMin={1}
    items={[
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
      simpleCard(),
    ]}
    {...args}
  />
);

export const Default = Template.bind({});
Default.args = {};
