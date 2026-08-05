/** @type {import('next').NextConfig} */
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const repositoryName = 'MalayStudyApp';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isGitHubActions ? `/${repositoryName}` : '',
  assetPrefix: isGitHubActions ? `/${repositoryName}/` : '',
};

export default nextConfig;
