const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;

const mongoConnect = async (callback) => {
  try {
    const client = await MongoClient.connect(
      "mongodb+srv://huy:14121412@cluster0.nrlg2l5.mongodb.net/?appName=Cluster0",
    );
    console.log("Connected!!");
    return callback(client);
  } catch (err) {
    console.log(err);
  }
};

module.exports = mongoConnect;
