const users = require('../data/users');

exports.getUsers = (req, res) => {
  res.json(users);
};

exports.addUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and Email required' });
  }
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
};

exports.deleteUser = (req, res) => {
  const { id } = req.params; // URL se id lete hain
  const index = users.findIndex(user => user.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users.splice(index, 1); // index ke hisaab se delete
  res.status(200).json({ message: "User deleted successfully" });
};

exports.updateUser = (req, res) => {
  const { id } = req.params; // URL se ID
  const { name, email } = req.body; // Body se updated data

  const index = users.findIndex(user => user.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  // Existing user ko update karna
  if (name) users[index].name = name;
  if (email) users[index].email = email;

  res.status(200).json({
    message: "User updated successfully",
    user: users[index]
  });
};
