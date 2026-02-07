const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

async function createIssue(req, res) {
    const { title, description } = req.body;
    const { id } = req.params;

    try {
        const issue = new Issue({
            title,
            description,
            repository: id,
        })
        await issue.save();
        res.status(201).json(issue);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function updateIssueById(req, res) {
    const { id } = req.params;

    try {
        const issue = await Issue.findById(id);

        if (!issue) {
            return res.status(404).json({ message: "issue not found" });
        }

        issue.title = title;
        issue.description = description;
        issue.status = status;

        await issue.save();
        res.json(issue);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function deleteIssueById(req, res) {
    const { id } = req.params;

    try {
        const issue = Issue.findByIdAndDelete(id);

        if (!issue) {
            return res.status(404).json({ message: "issue not found" });
        }
        res.json({ message: "Issue deleted" });
    } catch (error) {

    }
}

async function getAllIssues(req, res) {
    const { id } = req.params;

    try {
        const issue = Issue.find({ repository: id });
        if (!issue) {
            return res.status(404).json({ message: "issue not found" });
        }
        res.status(200).json(issue)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function getIssueById (req, res) {
     const { id } = req.params;

    try {
        const issue = await Issue.findById(id);

        if (!issue) {
            return res.status(404).json({ message: "issue not found" });
        }
        res.json(issue);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {
    createIssue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById,
}