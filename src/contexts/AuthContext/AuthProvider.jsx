import { AuthContext } from "./AuthContext";
import {
	createUserWithEmailAndPassword,
	onAuthStateChanged,
	signInWithEmailAndPassword,
	signOut,
} from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import { useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	// Create New User
	const createNewUser = (email, password) => {
		setLoading(true);
		return createUserWithEmailAndPassword(auth, email, password);
	};

	// Login User
	const loginUser = (email, password) => {
		setLoading(true);
		return signInWithEmailAndPassword(auth, email, password);
	};

	// Get logged in user info
	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			console.log("current user in auth state changed", currentUser);
			setUser(currentUser);
			setLoading(false);
		});

		return () => {
			unsubscribe();
		};
	}, []);

	// onAuthStateChanged(auth, (currentUser) => {
	// 	if (currentUser) {
	// 		console.log("inside obserbar if", currentUser);
	// 	} else {
	// 		console.log("inside obserbar else", currentUser);
	// 	}
	// });

	// Log Out User
	const logOutUser = () => {
		setLoading(true);
		return signOut(auth);
	};

	const authInfo = {
		user,
		loading,
		createNewUser,
		loginUser,
		logOutUser,
	};
	return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
