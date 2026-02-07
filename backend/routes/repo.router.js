const express = require("express");
const repoController = require("../controllers/repoController.js");

const repoRouter = express.Router();

repoRouter.get("/repo/all", repoController.getAllRepository);
repoRouter.post("/repo/create", repoController.createRepository);
repoRouter.get("/repo/:id", repoController.fetchRepositoriesById);
repoRouter.get("/repo/name/:name", repoController.fetchRepositoriesByName);
repoRouter.get("/repo/currUser/:userID", repoController.fetchRepositoryByCurrentUser);
repoRouter.patch("/repo/toggle/:id", repoController.toggleVisibilityById);
repoRouter.delete("/repo/delete/:id", repoController.deleteRepositoryByID);

module.exports = repoRouter;