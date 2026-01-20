const fs = require("fs").promises;
const path = require("path");
//when we use git init command it creates an hidden folder in that it stores the changes
//to create an folder we use fileSystem denoted as fs 

async function initRepo(){
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    //It fetches the current working directory path
    const commitsPath = path.join(repoPath, "commits");
    //The commit folder uses the repoPath means where the git is initialised
    try {
        await fs.mkdir(repoPath, {recursive:true});
        await fs.mkdir(commitsPath, {recursive:true});
        await fs.writeFile(
            path.join(repoPath, "config.json"),
            JSON.stringify({bucket:process.env.S3_BUCKET})
        );
        console.log("Repository initialised");
    } catch (error) {
        console.error("Error occured during initializing Repo!")
    }
}

module.exports = {initRepo};