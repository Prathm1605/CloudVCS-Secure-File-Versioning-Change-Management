require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const http = require("http");
const { Server } = require("socket.io");
const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const connectDB = require("./config/db"); // ✅ USE THIS
const mainRouter = require("./routes/main.router.js");

// CLI controllers
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { push } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull.js");
const { revert } = require("./controllers/revert");



yargs(hideBin(process.argv))
    .command("start", "start a new server", {}, startServer)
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
        }, (argv) => {
            revert(argv.commitID)
        })
    .demandCommand(1, "You need at least one command")
    .help().argv;

async function startServer() {
  const app = express();
  const port = process.env.PORT || 3000;

  // ✅ CONNECT DB ONCE
  await connectDB();

  app.use(cors({ origin: "*" }));
  app.use(bodyParser.json());
  app.use(express.json());

  app.use("/", mainRouter);

  const httpServer = http.createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("joinRoom", (userId) => {
      console.log("User joined room:", userId);
      socket.join(userId);
    });
  });

  httpServer.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}