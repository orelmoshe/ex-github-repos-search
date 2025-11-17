import React, { useState } from "react";

import { getRepos } from "../services/github";
import Input from "./Input";
import List from "./List";

const Container = () => {
  const [reposList, setRepos] = useState([]);
  const handleSubmit = async (user) => {
    try {
      const reposListFromServer = await getRepos(user);
      setRepos(reposListFromServer);
    } catch (error) {
      console.error("Error fetching repos:", error);
      setRepos([]);
    }
  };
  return (
    <div>
      <h2>Github username search form</h2>
      <Input handleSubmit={handleSubmit} />
      <List repos={reposList} />
    </div>
  );
};

export default Container;
