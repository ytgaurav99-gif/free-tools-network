import React from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { FormatConverterTool } from '../components/FormatConverterTool';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';

export const PngToJpgPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <ToolPageLayout
    seo={{
      title: `PNG to JPG Converter Online Free | ${SITE_CONFIG.siteName}`,
      description: 'Convert PNG images to smaller JPG files with custom background color and quality control.',
      siteUrl: SITE_CONFIG.siteUrl,
      path: '/png-to-jpg',
      siteName: SITE_CONFIG.siteName,
      gscVerification: SITE_CONFIG.gscVerification,
      toolCategory: 'MultimediaApplication'
    }}
    heading="PNG to JPG Converter"
    intro="Convert heavy PNG screenshots and graphics into lightweight JPGs with selectable background fill for transparent areas."
    breadcrumbs={[
      { name: 'Home', path: '/' },
      { name: 'PNG to JPG', path: '/png-to-jpg' }
    ]}
    howToUse={[
      'Upload a PNG file from your device.',
      'Pick a transparency fill color (white by default) and quality level.',
      'Click Download .JPG to save your converted image.'
    ]}
    examples={[
      { title: 'UI Screenshot', input: 'dashboard.png (1.8 MB)', output: 'dashboard.jpg (~240 KB)' }
    ]}
    faqs={[
      {
        question: 'What happens to transparent PNG backgrounds?',
        answer: 'JPG does not support transparency, so transparent pixels are filled with your chosen background color.'
      }
    ]}
    relatedTools={IMAGE_TOOLS.filter((t) =>
      ['jpg-to-png', 'webp-converter', 'compress-image'].includes(t.slug)
    )}
    onNavigate={onNavigate}
  >
    <FormatConverterTool
      accept="image/png,.png"
      targetMime="image/jpeg"
      targetExt="jpg"
      allowQuality={true}
      allowBgColor={true}
    />
  </ToolPageLayout>
);
