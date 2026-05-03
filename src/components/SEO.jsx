
import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "NSVM Industries | Premium Fabrication & Steel Work Coimbatore",
  description = "NSVM Industries offers high-quality steel gates, shed fabrication, staircase work, and custom metal solutions in Coimbatore. Durable, modern, and reliable engineering.",
  keywords = "fabrication Coimbatore, steel gates, shed work, metal fabrication Coimbatore, sliding gates, industrial sheds, NSVM Industries",
  image = "/og-image.jpg",
  url = "https://nsvmindustries.com",
  type = "website"
}) => {
  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Security & Utilities */}
      <meta name="theme-color" content="#0f0f0f" />
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
};

export default SEO;
