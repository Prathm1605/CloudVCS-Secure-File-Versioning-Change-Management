const AWS = require('aws-sdk');
// console.log(process.env.AWS_ACCESS_KEY_ID,"--fgvkjndklfv");

AWS.config.update({
    region: "ap-south-1",
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});
//Select the region where the most user of your website exist 

const s3 = new AWS.S3();

const S3_BUCKET = "apnagitprojectbucket";

module.exports = {s3, S3_BUCKET};
