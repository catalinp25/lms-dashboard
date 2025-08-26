import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { ShowMore } from './ShowMore';

export default {
  title: 'Components/ShowMore',
  component: ShowMore,
  argTypes: {},
} as ComponentMeta<typeof ShowMore>;

const Template: ComponentStory<typeof ShowMore> = args => {
  return (
    <>
      <div>
        <p>
          <strong>
            <em>Organizational Behavior</em>
          </strong>{' '}
          helps you understand and apply organizational behavior concepts. This is done by examining the most recent
          research and business events within the field. The textbook provides you with key research and explains
          concepts in understandable language. Current and relevant research comes alive in the text.
        </p>
        <p>
          The <strong>18th Edition</strong> reflects the most recent changes while maintaining its hallmark features.
          Material is presented in a clear writing style with cutting-edge content and intuitive pedagogy. Robbinss
          textbooks have educated millions and have been translated into 20 languages. The text provides engaging,
          cutting-edge material that helps you understand and connect with organizational behavior.
        </p>
        <div className="product-overview">
          <p />
        </div>
        <p>Published by Pearson (September 18th 2020) - Copyright © 2021</p>
      </div>
      <ShowMore
        hiddenContent={
          <>
            <p>ISBN-13: 9780136879619</p>
            <p>ISBN-13: 9780136879619</p>
            <p>ISBN-13: 9780136879619</p>
          </>
        }
        {...args}
      />
    </>
  );
};

export const Default = Template.bind({});
Default.args = {};
