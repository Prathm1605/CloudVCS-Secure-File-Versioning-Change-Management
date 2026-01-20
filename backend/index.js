const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { push } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revert } = require("./controllers/revert");

yargs(hideBin(process.argv))
    .command("init", "Initialise a new repository", {}, initRepo)
    .command("add <file>",
        "add a file to repository",
        (yargs) => {
            yargs.positional("file", {
                describe: "File to add in staging area",
                type: "string"
            });
        }, (argv) => {
            addRepo(argv.file);
        })
    .command("commit <message>",
        "commit the staged files",
        (yargs) => {
            yargs.positional("message", {
                describe: "Commit message",
                type: "string"
            })
        }, commitRepo)
    .command("push", "push comitts to S3", {}, push)
    .command("pull", "pull comitts to S3", {}, pullRepo)
    .command("revert <commitID>", "revert to a specific commit",
        (yargs) => {
            yargs.positional("commitID", {
                describe: "commit ID to revert to",
                type: "string"
            });
        }, revert)
    .demandCommand(1, "You need at least one command")
    .help().argv;