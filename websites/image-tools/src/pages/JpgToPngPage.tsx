import React from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { FormatConverterTool } from '../components/FormatConverterTool';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';

export const JpgToPngPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <ToolPageLayout
    seo={{
      title: `JPG to PNG Converter Online Free | ${SITE_CONFIG.siteName}`,
      description: 'Convert JPG/JPEG photos to lossless PNG images instantly in your browser.',
      siteUrl: SITE_CONFIG.siteUrl,
      path: '/jpg-to-png',
      siteName: SITE_CONFIG.siteName,
      gscVerification: SITE_CONFIG.gscVerification,
      toolCategory: 'MultimediaApplication'
    }}
    heading="JPG to PNG Converter"
    intro="Turn JPEG photos into lossless PNG files ready for editing, graphics, and crisp overlays."
    breadcrumbs={[
      { name: 'Home', path: '/' },
      { name: 'JPG to PNG', path: '/jpg-to-png' }
    ]}
    howToUse={[
      'Select or drop any .jpg or .jpeg image.',
      'Your browser immediately renders a lossless PNG copy.',
      'Preview the output and click Download .PNG.'
    ]}
    examples={[
      { title: 'Photo for Design Software', input: 'banner.jpg (450 KB)', output: 'banner.png (lossless)' }
    ]}
    faqs={[
      {
        question: 'Why is the PNG file larger than the JPG?',
        answer: 'PNG uses lossless compression so no pixel detail is discarded, which produces larger files than lossy JPG.'
      }
    ]}
    relatedTools={IMAGE_TOOLS.filter((t) =>
      ['png-to-jpg', 'webp-converter', 'compress-image'].includes(t.slug)
    )}
    onNavigate={onNavigate}
  >
    <FormatConverterTool accept="image/jpeg,.jpg,.jpeg" targetMime="image/png" targetExt="png" />
  </ToolPageLayout>
);
