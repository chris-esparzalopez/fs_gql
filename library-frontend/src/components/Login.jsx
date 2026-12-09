import LoginForm from "./LoginForm";

const Login = (props) => {
  if (!props.show) {
    return null;
  }

  return (
    <div>
      <h2>Login</h2>

      <LoginForm
        setToken={props.onSubmit}
        setError={props.setError}
        setPage={props.setPage}
      />
    </div>
  );
};

export default Login;
