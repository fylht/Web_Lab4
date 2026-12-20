import ghpages from "gh-pages";

const repo = process.env.PUBLIC_PAGES_REPO;
if (!repo) {
  throw new Error("Укажите URL отдельного репозитория в PUBLIC_PAGES_REPO.");
}

ghpages.publish("dist", { repo, branch: "main" }, (error) => {
  if (error) throw error;
});
