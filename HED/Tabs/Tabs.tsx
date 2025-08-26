import React, { useRef, useState } from 'react';
import { TabsContainer, Tab, TabList, TabListMobile, TabContent } from './Tabs.parts';
import { Props } from '@pmc-react-shared/components/HED/Tabs/Tabs.types';
import isEmpty from 'lodash/isEmpty';
import isArray from 'lodash/isArray';
import { Dropdown } from '@pmc-react-shared/components/HED/Dropdown';

export const Tabs: React.FC<Props> = ({ variant, data }) => {
  const [activeTabId, setActiveTabId] = useState(isArray(data) ? data[0]?.id : 0);
  const buttonRefs = useRef([]);
  const ARROW_LEFT = 'ArrowLeft';
  const ARROW_RIGHT = 'ArrowRight';
  const ARROW_UP = 'ArrowUp';
  const ARROW_DOWN = 'ArrowDown';
  const DIRECTION = {
    FORWARD: 1,
    BACKWARD: -1,
  };
  const activeTabIndex = isArray(data) ? data.findIndex((el, i) => el?.id === activeTabId) : 0;
  const defaultVariant = variant ?? 'horizontal';

  const switchTab = (e: React.KeyboardEvent, direction: number): void => {
    const newIndex = activeTabIndex + direction;
    const newId = data[newIndex].id;
    e.preventDefault();
    setActiveTabId(newId);
    buttonRefs.current[newIndex].focus();
  };

  const arrowA11yControls = (e: React.KeyboardEvent): void => {
    if ((e.key === ARROW_LEFT || e.key === ARROW_UP) && activeTabIndex > 0) {
      switchTab(e, DIRECTION.BACKWARD);
    } else if ((e.key === ARROW_RIGHT || e.key === ARROW_DOWN) && data[data.length - 1].id !== activeTabId) {
      switchTab(e, DIRECTION.FORWARD);
    }
  };

  if (!isArray(data) || isEmpty(data)) return <div>Whoops! Seems you&apos;re passed wrong props</div>;

  return (
    <TabsContainer type={defaultVariant}>
      <TabList role="tablist" type={defaultVariant}>
        {data.map(({ id, value }, i) => (
          <Tab
            variant={defaultVariant}
            key={id}
            id={id}
            isActive={id === activeTabId}
            onClick={(): void => setActiveTabId(id)}
            aria-controls={`${id}-tab`}
            tabIndex={id === activeTabId ? 0 : -1}
            onKeyDown={arrowA11yControls}
            ref={el => (buttonRefs.current[i] = el)}
            role="tab"
          >
            {value}
          </Tab>
        ))}
      </TabList>

      <TabListMobile role="tablist" type={defaultVariant}>
        <Dropdown
          id="resources-tabs-list"
          values={data.map(({ textValue, id }) => ({ value: textValue, id }))}
          onChange={(id): void => setActiveTabId(id)}
        />
      </TabListMobile>

      {data.map(({ id, content }) => {
        return (
          <TabContent
            role="tabpanel"
            aria-labelledby={id}
            tabIndex={id === activeTabId ? 0 : -1}
            variant={defaultVariant}
            key={id}
            id={`${id}-tab`}
            isActive={id === activeTabId}
          >
            {content}
          </TabContent>
        );
      })}
    </TabsContainer>
  );
};
