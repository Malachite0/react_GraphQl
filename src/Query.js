import { githubUsername } from "./config";

const escapeQuotes = (value = "") => value.replace(/"/g, '\\"');

const githubQuery = (
  pageCount,
  queryString,
  paginationKeyword,
  paginationString
) => {
  const searchQuery = `${escapeQuotes(queryString)} user:${githubUsername} sort:updated-desc`.trim();

  return {
    query: `
    {
      viewer {
        name
      }
      search(query: "${searchQuery}", type: REPOSITORY, ${paginationKeyword}: ${pageCount}, ${paginationString}) {
        repositoryCount
        edges {
          cursor
          node {
            ... on Repository {
              name
              description
              id
              url
              viewerSubscription
              licenseInfo {
                spdxId
              }
            }
          }
        }
        pageInfo {
          startCursor
          endCursor
          hasNextPage
          hasPreviousPage
        }
      }
    }
  `,
  };
};

export default githubQuery;
