import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const produk = () => {
	const [isLogin, setIsLogin] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const { push } = useRouter();

	useEffect(() => {
		// Cek status login dari localStorage
		const loggedIn = localStorage.getItem("isLoggedIn") === "true";
		setIsLogin(loggedIn);
		setIsLoading(false);

		if (!loggedIn) {
			push("/auth/login");
		}
	}, [push]);

	if (isLoading) {
		return <div>Loading...</div>;
	}

	// Jika belum login, jangan render halaman
	if (!isLogin) {
		return null;
	}

	return (
		<div>
			<h1>Produk User Page</h1>
			<p>Anda sudah login!</p>
			<button onClick={() => {
				localStorage.removeItem("isLoggedIn");
				push("/auth/login");
			}}>Logout</button>
		</div>
	);
};

export default produk;
