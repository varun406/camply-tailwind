/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    // Add SVGR loader for importing SVGs as React components
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            icon: true, // Optional: optimize for icons
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;
