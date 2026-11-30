import React from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { FormatConverterTool } from '../components/FormatConverterTool';
import { SITE_CONFIG } from '../config/site';
import { IMAGE_TOOLS } from '../data/tools';

export const WebpConverterPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate
}) => (
  <ToolPageLayout
    seo={{
      title: `WebP Converter (to/from JPG & PNG) | ${SITE_CONFIG.siteName}`,
      description: 'Convert JPG and PNG images to fast WebP format, or convert WebP back to PNG or JPG in your browser.',
      siteUrl: SITE_CONFIG.siteUrl,
      path: '/webp-converter',
      siteName: SITE_CONFIG.siteName,
      gscVerification: SITE_CONFIG.gscVerification,
      toolCategory: 'MultimediaApplication'
    }}
    heading="WebP Converter"
    intro="Convert images to modern WebP for faster Core Web Vitals, or decode WebP files back into universal PNG or JPG."
    breadcrumbs={[
      { name: 'Home', path: '/' },
      { name: 'WebP Converter', path: '/webp-converter' }
    ]}
    howToUse={[
      'Upload a JPG, PNG, or WebP image.',
      'Select your target output format (WebP, PNG, or JPG).',
      'Adjust quality if needed and download instantly.'
    ]}
    examples={[
      { title: 'Website Product Image', input: 'shoes.png (920 KB)', output: 'shoes.webp (~180 KB)' }
    ]}
    faqs={[
      {
        question: 'Is WebP supported by modern browsers?',
        answer: 'Yes. Chrome, Edge, Firefox, Safari, and mobile browsers all support WebP natively.'
      }
    ]}
    relatedTools={IMAGE_TOOLS.filter((t) =>
      ['compress-image', 'jpg-to-png', 'png-to-jpg'].includes(t.slug)
    )}
    onNavigate={onNavigate}
  >
    <FormatConverterTool
      accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
      targetMime="image/webp"
      targetExt="webp"
      allowQuality={true}
      allowTargetSwitch={true}
    />
  </ToolPageLayout>
);
