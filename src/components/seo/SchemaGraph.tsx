import React from 'react';

interface SchemaGraphProps {
  nodes: Array<Record<string, unknown>>;
}

export default function SchemaGraph({ nodes }: SchemaGraphProps) {
  if (!nodes.length) return null;
  const payload = {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
