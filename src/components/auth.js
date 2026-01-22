export const signup = (user) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find((u) => u.email === user.email);
  if (exists) {
    return false;
  }

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  return true;
};

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) return false;

  localStorage.setItem("currentUser", JSON.stringify(user));
  return true;
};


export const getUser = () => JSON.parse(localStorage.getItem("currentUser"));


export const logout = () => localStorage.removeItem("currentUser");


export const isAdmin = () => {
  const user = getUser();
  return user?.email === "admin@irctc.com";
};

