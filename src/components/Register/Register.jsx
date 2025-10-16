import { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const Register = () => {
	const { createNewUser } = use(AuthContext);

	const handleRegisterContext = (e) => {
		e.preventDefault();
		const email = e.target.email.value;
		const password = e.target.password.value;

		createNewUser(email, password)
			.then((result) => {
				console.log(result.user);
			})
			.then((error) => console.log(error));
	};

	// const handleUserRegistration = (e) => {
	// 	e.preventDefault();
	// 	const email = e.target.email.value;
	// 	const password = e.target.password.value;

	// 	createUserWithEmailAndPassword(auth, email, password)
	// 		.then((result) => console.log(result.user))
	// 		.then((error) => console.log(error));
	// };
	return (
		<div className="card bg-base-100 mx-auto mt-20 w-full max-w-sm shrink-0 shadow-2xl">
			<div className="card-body">
				<h1 className="text-3xl font-bold">Register now!</h1>
				<form onSubmit={handleRegisterContext}>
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
							type="text"
							className="input focus:outline-none"
							placeholder="Password"
							name="password"
						/>
						<button className="btn btn-neutral mt-4">
							Register
						</button>
					</fieldset>
				</form>
				<p>
					Already have an account? Please{" "}
					<Link className="text-blue-500" to="/login">
						Login
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Register;
