import React from 'react';

// Inline formatting for text from content.js. URLs and file paths stay untouched.
export function FormattedText({ children }) {
  if (typeof children !== 'string') return children;
  const markers = [['**', 'strong'], ['__', 'u'], ['*', 'em']];
  const parts = [];
  let plain = '';
  for (let i = 0; i < children.length;) {
    if (children[i] === '\n') {
      if (plain) parts.push(plain);
      plain = '';
      parts.push(<br key={i} />);
      i++;
      continue;
    }
    const match = markers.find(([marker]) => children.startsWith(marker, i));
    if (match) {
      const [marker, Tag] = match;
      const end = children.indexOf(marker, i + marker.length);
      if (end > i + marker.length) {
        if (plain) parts.push(plain);
        plain = '';
        parts.push(<Tag key={i}><FormattedText>{children.slice(i + marker.length, end)}</FormattedText></Tag>);
        i = end + marker.length;
        continue;
      }
    }
    plain += children[i++];
  }
  if (plain) parts.push(plain);
  return <>{parts}</>;
}
