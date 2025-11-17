export const getRepos = async (user) => {
  const url = `https://api.github.com/users/${user}/repos`;
  const response = await fetch(url);
  const repos = await response.json();
  return repos;
};

export const getUsers = async (user) => {
  const url = `https://api.github.com/search/users?q=${user}`;
  const response = await fetch(url);
  const repos = await response.json();
  return repos;
};

export const getUsers2 = async (userName) => {
  const url = `http://api.github.com/users/${userName}`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer d7417eaf24396115d1705260c64cb4cfa4287fdb`,
    },
  });
  const repos = await response.json();
  return repos;
};
