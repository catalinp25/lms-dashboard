import * as React from 'react';
import { useRef, useState } from 'react';
import {
  CollectionContainer,
  CollectionWrapper,
  ColWrapper,
  ControlDots,
  Dot,
  DotButton,
  DotIcon,
  DotText,
  ProductList,
  ProductListMobile,
  ProductSlide,
  ProductTrack,
  ProductTrackMobile,
  SlideWrapper,
  StyledCollection,
} from './Collection.parts';
import { Props } from './Collection.types';
import { useResizeObserver } from '@pmc-react-shared/components/HED/Collection/Collection.utils';
import { breakpoints } from '@pmc-react-shared/features/GlobalStyle/theme/tokens/breakpoints';

export const Collection: React.FC<Props> = ({
  items,
  itemPageCountMax = 3,
  itemPageCountMin = 3,
  maxCardWidth = 370,
  minCardWidth = 200,
  sidePadding = 15,
  maxCardCount = 9,
}) => {
  const cards = items.slice(0, maxCardCount);
  const maxCardWidthWithPads = maxCardWidth + sidePadding * 2;
  const minCardWidthWithPads = minCardWidth + sidePadding * 2;

  const [currentPage, setPage] = useState<number>(1);
  const [screenWidth, setScreenWidth] = useState<number>(itemPageCountMax * maxCardWidthWithPads);
  const [startPoint, setStartPoint] = useState<number>(0);
  const [dragShift, setDragShift] = useState<number>(screenWidth);
  const containerRef = useRef(null);
  const dragElementRef = useRef(null);

  const viewType = screenWidth <= breakpoints.tablet ? 'mobile' : 'desktop';
  const itemPageCount =
    itemPageCountMax === itemPageCountMin
      ? itemPageCountMax
      : Math.trunc(screenWidth / maxCardWidthWithPads) >= itemPageCountMax
      ? itemPageCountMax
      : Math.trunc(screenWidth / minCardWidthWithPads) <= itemPageCountMin
      ? itemPageCountMin
      : calculateItemsCount();
  const dotCount = Math.ceil(cards.length / itemPageCount);

  const possibleCardWidth = screenWidth / itemPageCount;
  const cardWidthWithPad =
    possibleCardWidth >= maxCardWidthWithPads
      ? maxCardWidthWithPads
      : possibleCardWidth <= minCardWidthWithPads
      ? minCardWidthWithPads
      : possibleCardWidth;

  const cardShift = cardWidthWithPad * itemPageCount;
  const currentShift = currentPage * cardShift;

  function calculateItemsCount() {
    for (let i = itemPageCountMax; i > itemPageCountMin; ) {
      const possibleCardWidth = screenWidth / i;
      if (possibleCardWidth >= minCardWidthWithPads && possibleCardWidth <= maxCardWidthWithPads) {
        return i;
      }
      i = i - 1;
    }
  }

  useResizeObserver(containerRef, () => {
    const newWidth = (containerRef.current && containerRef.current.getBoundingClientRect().width) || 0;
    if (screenWidth !== newWidth) {
      setScreenWidth(newWidth);
      setDragShift(newWidth);
    }
  });

  const mainContent = () => {
    return cards.map((item, index) => {
      return (
        <ProductSlide
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          role="group"
          aria-label={`Element ${index}`}
          aria-hidden={true}
          sidePadding={sidePadding}
        >
          <SlideWrapper>
            <ColWrapper
              minCardWidth={minCardWidth}
              maxCardWidth={maxCardWidth}
              cardWidth={cardWidthWithPad - sidePadding * 2}
              sidePadding={sidePadding}
            >
              {item}
            </ColWrapper>
          </SlideWrapper>
        </ProductSlide>
      );
    });
  };

  const DesktopCollection = () => {
    const Dots = new Array(dotCount).fill(null).map((item, index) => {
      const current: boolean = currentPage === index + 1;

      return (
        // eslint-disable-next-line react/no-array-index-key
        <Dot key={index} current={current}>
          <DotButton onClick={() => setPage(index + 1)} current={current} aria-current={current}>
            <DotIcon aria-hidden={true} />
            <DotText>{`Go to slide ${index + 1}`}</DotText>
          </DotButton>
        </Dot>
      );
    });

    const onDragStart = (e: React.MouseEvent) => {
      setStartPoint(e.clientX);
    };

    const onDrag = (e: React.MouseEvent) => {
      if (startPoint === 0) return;
      setDragShift(currentShift + (startPoint - e.clientX));
    };

    const onDragEnd = () => {
      if (startPoint === 0) return;
      const page = calculateNearestPage();
      setStartPoint(0);
      setDragShift(page * cardShift);
      setPage(page);
    };

    const calculateNearestPage = () => {
      const pageShifts: number[] = [];
      for (let i = 0; i <= dotCount + 1; ++i) {
        pageShifts.push(i * cardShift);
      }
      const shiftArr = pageShifts.slice();

      const nearestShift = pageShifts.sort((a, b) => {
        return Math.abs(dragShift - a) - Math.abs(dragShift - b);
      });
      const nearestPage = shiftArr.indexOf(nearestShift[0]);

      if (nearestPage === 0) {
        return dotCount;
      }
      if (nearestPage > dotCount) {
        return 1;
      }
      return nearestPage;
    };

    const ShadowFrontPart = () => {
      return cards.slice(-itemPageCount).map((item, index) => {
        return (
          <ProductSlide
            // eslint-disable-next-line react/no-array-index-key
            key={cards.length + index + 'backwardCopy'}
            aria-hidden={true}
            tabIndex={-1}
            sidePadding={sidePadding}
          >
            <SlideWrapper>
              <ColWrapper
                minCardWidth={minCardWidth}
                maxCardWidth={maxCardWidth}
                cardWidth={cardWidthWithPad - sidePadding * 2}
                sidePadding={sidePadding}
              >
                {item}
              </ColWrapper>
            </SlideWrapper>
          </ProductSlide>
        );
      });
    };

    const ShadowBackPart = () => {
      return cards.slice(0, itemPageCount).map((item, index) => {
        return (
          <ProductSlide
            // eslint-disable-next-line react/no-array-index-key
            key={cards.length + index + 'upwardCopy'}
            aria-hidden={true}
            tabIndex={-1}
            sidePadding={sidePadding}
          >
            <SlideWrapper>
              <ColWrapper
                minCardWidth={minCardWidth}
                maxCardWidth={maxCardWidth}
                cardWidth={cardWidthWithPad - sidePadding * 2}
                sidePadding={sidePadding}
              >
                {item}
              </ColWrapper>
            </SlideWrapper>
          </ProductSlide>
        );
      });
    };

    return (
      <>
        <ProductList
          ref={dragElementRef}
          onMouseDown={onDragStart}
          onMouseMove={onDrag}
          onMouseUp={onDragEnd}
          onMouseLeave={onDragEnd}
        >
          <ProductTrack
            screenWidth={screenWidth}
            dragging={startPoint !== 0}
            currentShift={startPoint === 0 ? currentShift : dragShift}
          >
            {cards.length > 3 && ShadowFrontPart()}
            {mainContent()}
            {cards.length > 3 && ShadowBackPart()}
          </ProductTrack>
        </ProductList>
        {cards.length > 3 && <ControlDots>{Dots}</ControlDots>}
      </>
    );
  };

  const MobileCollection = () => {
    return (
      <ProductListMobile>
        <ProductTrackMobile>{mainContent()}</ProductTrackMobile>
      </ProductListMobile>
    );
  };

  return (
    <StyledCollection ref={containerRef}>
      <CollectionWrapper>
        <CollectionContainer
          collectionWidthMax={itemPageCountMax * maxCardWidthWithPads}
          collectionWidthMin={itemPageCountMin * minCardWidthWithPads}
          screenWidth={screenWidth}
          role="region"
          aria-label="View all collections/options"
        >
          {viewType === 'desktop' ? DesktopCollection() : MobileCollection()}
        </CollectionContainer>
      </CollectionWrapper>
    </StyledCollection>
  );
};
