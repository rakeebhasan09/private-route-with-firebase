import { use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const Login = () => {
	const { loginUser } = use(AuthContext);
	const location = useLocation();
	const navigate = useNavigate();
	console.log(location);

	const handleLogin = (e) => {
		e.preventDefault();
		const email = e.target.email.value;
		const password = e.target.password.value;

		loginUser(email, password)
			.then(() => {
				e.target.reset();
				navigate(location.state || "/dashboard");
			})
			.then((error) => console.log(error));
	};
	return (
		<div className="card bg-base-100 mx-auto mt-20 w-full max-w-sm shrink-0 shadow-2xl">
			<div className="card-body">
				<h1 className="text-3xl font-bold">Login now!</h1>
				<form onSubmit={handleLogin}>
					<fieldset className="fieldset">
						<label className="label">Email</label>
						<input
							type="email"
							className="input focus:outline-none"
							placeholder="Email"
							name="email"
						/>
						<label className="label">Password</label>
						<input
							type="password"
							className="input focus:outline-none"
							placeholder="Password"
							name="password"
						/>
						<div>
							<a className="link link-hover">Forgot password?</a>
						</div>
						<button className="btn btn-neutral mt-4">Login</button>
					</fieldset>
				</form>
				<p>
					Don't have an account? Please{" "}
					<Link className="text-blue-500" to="/register">
						Register
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Login;
