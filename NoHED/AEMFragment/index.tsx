import React from 'react';
import ReactHtmlParser, { convertNodeToElement, Transform } from 'react-html-parser';

export const transform: Transform = (node, index) => {
  const isDev = process?.env?.NODE_ENV === 'development';
  const AEM_FRAGMENTS_URL = isDev ? '/aem' : process.env.NEXT_PUBLIC_AEM_FRAGMENTS_URL;

  if (node.name === 'link') {
    const isStylesheetNode = Boolean(node.attribs.rel && node.attribs.rel === 'stylesheet');
    const href = node.attribs.href;

    if (isStylesheetNode && href && href.startsWith('/')) {
      node.attribs.href = `${AEM_FRAGMENTS_URL}${href}`;
      return convertNodeToElement(node, index, transform);
    }
  }

  if (node.name === 'script') {
    const src = node.attribs.src;

    if (src && src.startsWith('/')) {
      node.attribs.src = `${AEM_FRAGMENTS_URL}${src}`;
      return convertNodeToElement(node, index, transform);
    }
  }

  if (node.name === 'img') {
    const src = node.attribs.src;

    if (src && src.startsWith('/')) {
      node.attribs.src = `${AEM_FRAGMENTS_URL}${src}`;
    }
  }
};

const AEMFragment: React.FC<{ data: string }> = ({ data }) => {
  return <>{ReactHtmlParser(data, { transform })}</>;
};

export default AEMFragment;
