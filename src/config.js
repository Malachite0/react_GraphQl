const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const DEFAULT_USERNAME = "octocat";

const githubToken = process.env.REACT_APP_GITHUB_TOKEN;
const githubUsername =
  process.env.REACT_APP_GITHUB_USERNAME || DEFAULT_USERNAME;

if (!githubToken) {
  // eslint-disable-next-line no-console
  console.warn(
    "Missing GitHub token. Set REACT_APP_GITHUB_TOKEN in your .env file."
  );
}

if (!process.env.REACT_APP_GITHUB_USERNAME) {
  // eslint-disable-next-line no-console
  console.warn(
    `Missing GitHub username. Set REACT_APP_GITHUB_USERNAME in your .env file, defaulting to "${DEFAULT_USERNAME}".`
  );
}

const githubClient = {
  baseURL: GITHUB_GRAPHQL_URL,
  headers: {
    "Content-Type": "application/json",
    ...(githubToken ? { Authorization: `bearer ${githubToken}` } : {}),
  },
};

export { githubUsername };
export default githubClient;

