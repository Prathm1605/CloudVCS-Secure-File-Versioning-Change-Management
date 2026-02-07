const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");

async function createRepository(req, res) {
  const { name, description, content, visibility, owner } = req.body;

  try {
    if (!name) {
      return res.status(400).json({ message: "Repository name required" });
    }

    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ message: "Invalid owner id" });
    }

    // check owner exists
    const user = await User.findById(owner);
    if (!user) {
      return res.status(404).json({ message: "Owner not found" });
    }

    const newRepo = await Repository.create({
      name,
      description,
      content,
      visibility,
      owner,
      issues: []
    });

    // push repo into user's repositories
    user.repositories.push(newRepo._id);
    await user.save();

    res.status(201).json({
      message: "Repository created successfully",
      repositoryId: newRepo._id
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function getAllRepository(req, res) {

  try {
    const repos = await Repository.find({}).populate("owner").populate("issues");
    res.json(repos);
  } catch (err) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function fetchRepositoriesById(req, res) {
  const repoId = req.params.id;

  try {
    const repository = await Repository.findById(repoId).populate("owner")//.populate("issues");
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }
    res.json(repository);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function fetchRepositoriesByName(req, res) {
  const repoName = req.params.name;

  try {
    const repository = await Repository.find({ name: repoName }).populate("owner")//.populate("issues");
    res.json(repository);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function fetchRepositoryByCurrentUser(req, res) {
  const userId = req.params.userId;
  // const userId = req.user;
  try {
    // if (!userId) {
    //   return res.status(401).json({ message: "User not authenticated" });
    // }

    const repositories = await Repository.find({ owner: userId });
    // .populate("owner");
    //.populate("issues");

    if (!repositories || repositories.length == 0) {
      return res.status(404).json({ message: "Repositories does not exist for user" });
    }

    res.json({ message: "Repositories found", repositories });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" })
  }
}

async function updateRepositoryByID(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id).populate("owner")//.populate("issues");
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }
    repository.content.push(content);
    repository.description = description;

    const updatedRepo = await repository.save();
    res.json({
      message: "Repository updated",
      updatedRepo
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function toggleVisibilityById (req, res) {
  const {id} = req.params;

  try {
    const repository = await Repository.findById(id).populate("owner")//.populate("issues");
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }

    repository.visibility = !repository.visibility;

    const updatedRepo = await repository.save();
    res.json({
      message: "Repository updated",
      updatedRepo
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function deleteRepositoryByID(req, res) {
  const repoId = req.params.id;
  try {
    const repo = await Repository.findByIdAndDelete(repoId);

    if (!repo) {
      return res.status(404).json({ message: "Repository does not exist" });
    }

    res.json({ message: "Repo deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  createRepository,
  getAllRepository,
  fetchRepositoriesById,
  fetchRepositoriesByName,
  fetchRepositoryByCurrentUser,
  toggleVisibilityById,
  updateRepositoryByID,
  deleteRepositoryByID,
}