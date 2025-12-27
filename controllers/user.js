const { User } = require("../models/user");

async function handleGetAllUsers(req, res) {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ msg: "user does not exist " });
  }
  res.json(user);
}

async function handlePost(req, res) {
  const body = req.body;
  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.gender ||
    !body.job_title
  ) {
    return res.status(400).json({ msg: "all feilds are required" });
  }
  const result = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    gender: body.gender,
    job_title: body.job_title,
  });
  console.log("result", result);
  return res.status(201).json({ msg: "user created" , id : result.id});
}

async function handleUpdateById(req, res) {
  const user = await User.findByIdAndUpdate(req.params.id, {
    last_name: "chnaged",
  });
  res.json({ status: "success" });
}

async function handleDeleteById(req, res) {
  //todo delete the user with id
  await User.findByIdAndDelete(req.params.id);
  res.json({ status: "success" });
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handlePost,
  handleUpdateById,
  handleDeleteById
};
