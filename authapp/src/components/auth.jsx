export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const setEmail = (email) => {
  localStorage.setItem("email", email);
};

export const getEmail = () => {
  return localStorage.getItem("email");
};
export const removeEmail = () => {
  return localStorage.removeItem("email");
};

export const logout = (navigate) => {
  //const navigate = useNavigate();
  localStorage.removeItem("token");
  localStorage.removeItem("email");
 navigate("/login");
  window.history.pushState(null, "", "/login");
  window.onpopstate = function () {
    window.history.go(1);
  };
};
