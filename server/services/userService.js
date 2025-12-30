let users = [];

export function getUsers() {
  return users;
}

export function addUser(name, email) {
    //validation
  if (!name || !email) {
    const err = new Error('Name and email are required.');
    err.statusCode = 400;
    throw err;
  }
  //prevent duplicate records in db
  if (users.some(u => u.email === email)) {
    const err = new Error('Email already exists.');
    err.statusCode = 409;
    throw err;
  }
  //create a user with name and email
  const user = { id: users.length + 1, name, email };
  users.push(user);
  return user;
}
