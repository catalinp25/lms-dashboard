import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Modal } from './Modal';

export default {
  title: 'Components/Modal',
  component: Modal,
  argTypes: {
    header: { control: { disable: true } },
    onHide: { control: { disable: true } },
    modalContentCustom: { control: { disable: true } },
    fullCustomBody: { control: { disable: true } },
  },
} as ComponentMeta<typeof Modal>;

const Template: ComponentStory<typeof Modal> = args => <Modal onHide={(): void => undefined} {...args} />;

export const Default = Template.bind({});
Default.args = {
  isShown: true,
  size: 'col-4',
  modalContentCustom: <div>Sample Modal Content</div>,
};
