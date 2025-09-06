"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Search from "@/components/search";

const navLinks = [
	{ name: "Home", href: "/" },
	{ name: "All Products", href: "/allproducts" },
	{ name: "New In", href: "/new" },
	{ name: "Men", href: "/men" },
	{ name: "Women", href: "/women" },
	{ name: "Padel", href: "/padel" },
	{ name: "Special Prices", href: "/special" },
	{ name: "About", href: "/about" },
	{ name: "Contact", href: "/contact" },
];

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const { getCartItemsCount } = useCart();

	return (
		<>
			<nav className="bg-white text-black w-full shadow-lg border-b border-gray-100 sticky top-0 z-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex items-center justify-between h-16">
						{/* Brand Name Only */}
						<Link href="/" className="flex items-center">
							<span className="font-bold text-2xl sm:text-3xl tracking-wide text-black hover:text-gray-800 transition-colors duration-200">
								SMALL STEPS
							</span>
						</Link>
						
						{/* Desktop Navigation */}
						<div className="hidden md:flex items-center space-x-8">
							{navLinks.map((link) => (
								<Link
									key={link.name}
									href={link.href}
									className="text-black hover:text-gray-700 font-medium text-base transition-colors duration-200 relative group"
								>
									{link.name}
									<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-200 group-hover:w-full"></span>
								</Link>
							))}
							
							{/* Search Icon */}
							<button 
								onClick={() => setSearchOpen(true)}
								className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 group" 
								aria-label="Search"
							>
								<svg className="w-5 h-5 text-black group-hover:text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
								</svg>
							</button>
							
							{/* Cart Icon */}
							<Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 group relative" aria-label="Shopping Cart">
								<svg className="w-5 h-5 text-black group-hover:text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6m0 0L4 5M17 13v6a1 1 0 01-1 1H8a1 1 0 01-1-1v-6m8 0V9a1 1 0 00-1-1H8a1 1 0 00-1-1v4.01" />
								</svg>
								{getCartItemsCount() > 0 && (
									<span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
										{getCartItemsCount()}
									</span>
								)}
							</Link>
						</div>

						{/* Mobile Menu Button */}
						<button
							className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
							onClick={() => setMenuOpen(!menuOpen)}
							aria-label="Toggle menu"
						>
							<svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								{menuOpen ? (
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
								) : (
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
								)}
							</svg>
						</button>
					</div>

					{/* Mobile Menu */}
					{menuOpen && (
						<div className="md:hidden border-t border-gray-200 bg-white">
							<div className="py-2 space-y-1">
								{navLinks.map((link) => (
									<Link
										key={link.name}
										href={link.href}
										className="block px-4 py-3 text-black hover:bg-gray-100 font-medium text-base transition-colors duration-200"
										onClick={() => setMenuOpen(false)}
									>
										{link.name}
									</Link>
								))}
								
								{/* Mobile Search and Cart */}
								<div className="flex items-center justify-center space-x-4 py-3 border-t border-gray-200">
									<button 
										onClick={() => {
											setSearchOpen(true);
											setMenuOpen(false);
										}}
										className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-200" 
										aria-label="Search"
									>
										<svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
										</svg>
									</button>
									
									<Link href="/cart" className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-200 relative" aria-label="Shopping Cart">
										<svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6m0 0L4 5M17 13v6a1 1 0 01-1 1H8a1 1 0 01-1-1v-6m8 0V9a1 1 0 00-1-1H8a1 1 0 00-1-1v4.01" />
										</svg>
										{getCartItemsCount() > 0 && (
											<span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
												{getCartItemsCount()}
											</span>
										)}
									</Link>
								</div>
							</div>
						</div>
					)}
				</div>
			</nav>

			{/* Search Modal */}
			<Search isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
		</>
	);
};

export default Navbar;
