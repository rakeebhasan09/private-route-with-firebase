import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Root from "./Layout/Root";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Login from "./components/Login/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import Register from "./components/Register/Register";
import AuthProvider from "./contexts/AuthContext/AuthProvider";
import Orders from "./components/Orders/Orders";
import Wishlist from "./components/Wishlist/Wishlist";
import PrivateRoute from "./Routes/PrivateRoute";

const router = createBrowserRouter([
	{
		path: "/",
		Component: Root,
		children: [
			{
				index: true,
				Component: Home,
			},
			{
				path: "about",
				Component: About,
			},
			{
				path: "contact",
				Component: Contact,
			},
			{
				path: "login",
				Component: Login,
			},
			{
				path: "register",
				Component: Register,
			},
			{
				path: "orders",
				element: (
					<PrivateRoute>
						<Orders></Orders>
					</PrivateRoute>
				),
			},
			{
				path: "wishlist",
				element: (
					<PrivateRoute>
						<Wishlist />
					</PrivateRoute>
				),
			},
			{
				path: "dashboard",
				element: (
					<PrivateRoute>
						<Dashboard />
					</PrivateRoute>
				),
			},
		],
	},
]);

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<AuthProvider>
			<RouterProvider router={router} />
		</AuthProvider>
	</StrictMode>
);
