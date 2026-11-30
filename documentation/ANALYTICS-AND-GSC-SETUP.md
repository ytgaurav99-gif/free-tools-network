# Analytics & Google Search Console Setup Guide

## Principle: No Fake Data

The Master Control Panel **never** displays simulated or fabricated traffic/search numbers when integrations are disconnected. Unconnected sites clearly show `Not Connected`.

## 1. Google Analytics 4 (Public Websites)

1. Create a free GA4 property per website (or data stream).
2. Set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in the website's Cloudflare Pages environment variables.
3. No secret keys are needed for GA4 measurement IDs on public sites.

## 2. Google Search Console (GSC)

1. Add each website's URL prefix or domain property in Google Search Console.
2. Copy the HTML meta verification token and set `VITE_GSC_VERIFICATION=<token>` in the website's environment variables.
3. Submit `https://<your-site>/sitemap.xml` in GSC.

## 3. Master Control Panel API Connection

To display live Search Impressions, Clicks, Average Position, and Daily Visitors inside the Master Control Panel:
1. Create a Google Cloud Project (free tier) and enable **Google Search Console API** and **Google Analytics Data API**.
2. Configure OAuth 2.0 credentials (Client ID & Client Secret) or a Service Account JSON key.
3. Store credentials in environment variables (never commit `.env` files to Git).
