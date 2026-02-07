const mongoose = require("mongoose");
const {Schema} = mongoose;

const userSchema = new Schema({
    username: {
      type: String,
      required: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    repositories:[
        {
            default:[],
            type:Schema.Types.ObjectId,
            ref:"Repositories",
        }
    ],
    followedUsers:[
        {
            default:[],
            type:Schema.Types.ObjectId,
            ref:"User",
        }
    ],
    startRepos:[
        {
            default:[],
            type:Schema.Types.ObjectId,
            ref:"Repositories",
        }
    ]
})

const User = mongoose.model("User", userSchema);

module.exports = User;