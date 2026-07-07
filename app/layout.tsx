import type { Metadata } from "next";
import { Doto } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const doto = Doto({
	variable: "--font-doto",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	title: {
		default: "VŒID",
		template: "%s | VŒID",
	},
	description: "Payment orchestration API for ranked cross-border settlement paths.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${GeistSans.variable} ${GeistMono.variable} ${doto.variable} h-full scroll-smooth`}
		>
			<body className="min-h-full flex flex-col bg-[var(--void-black)] text-[var(--void-text)]">
				{children}
			</body>
		</html>
	);
}
