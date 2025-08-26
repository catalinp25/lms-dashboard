import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { H3 } from '@pmc-react-shared/components/HED/typography/standard-scale';
import { Props } from './ContentTile.types';

const BORDER_COLORS = {
  'variant-1': 'var(--color--accent-05-medium)',
  'variant-2': 'var(--color--accent-03-primary)',
  'variant-3': 'var(--color--accent-01-primary)',
};

export const Picture = styled.picture`
  display: block;
  width: 100%;
  overflow: hidden;
`;

export const Image = styled.img`
  width: 100%;
  object-fit: cover;
  object-position: top center;
  transform: translateZ(0) scale(1);
  transition: all 0.3s ease-in-out;
`;

export const StyledContentTile = styled.div<Pick<Props, 'border' | 'borderColor' | 'borderPosition'>>`
  ${({ border, borderColor, borderPosition }): FlattenSimpleInterpolation => css`
    display: flex;
    border-radius: var(--corners-semiround-md);
    box-shadow: var(--shadow);
    overflow: hidden;
    transition: all 0.3s ease-in-out;
    height: 100%;
    border-top: ${border && borderPosition === 'top' ? `10px solid ${BORDER_COLORS[borderColor]}` : 0};
    border-bottom: ${border && borderPosition === 'bottom' ? `10px solid ${BORDER_COLORS[borderColor]}` : 0};

    &:hover {
      box-shadow: var(--shadow-blur);

      ${Image} {
        transform: scale(1.1);
      }
    }
  `}
`;

export const Container = styled.figure`
  display: flex;
  flex: 1;
  flex-direction: column;
  height: 100%;
`;

export const Description = styled.figcaption`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-30);
`;

export const Title = styled(H3)`
  font-weight: var(--typeweight--bold);
  margin-bottom: var(--spacing-20);
  color: var(--color--text-primary);
`;

export const Text = styled.div`
  flex: 1;
`;

export const LinkWrapper = styled.div`
  margin-top: var(--spacing-20);
  padding-top: var(--spacing-20);
  border-top: 1px solid var(--color--border-01);
`;
