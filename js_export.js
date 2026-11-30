const users = [];

function addUser(name) {
  users.push({ name });
}

function getUserNames() {
  return users.map(user => user.name);
}

addUser("Darek");
addUser("Beru");

export { users, addUser };