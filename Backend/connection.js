const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/blogdb")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("Database Connection Error: ", error);
  });

const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});

const BlogModel = mongoose.model("blog", schema);

module.exports = BlogModel;