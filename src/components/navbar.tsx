'use client';

import Logo from './logo';
import NavbarItem from './navbar-item';

const navList = [
	{
		label: 'Home',
		link: '/',
	},
	{
		label: 'Summary',
		link: '/summary',
	},
	{
		label: 'About',
		link: '/about',
	},
	{
		label: 'Support',
		link: '/support',
	},
];

export default function Navbar() {
	return (
		<div className={'border-separate border-b bg-slate-600 md:block hidden'}>
			<nav className={'container flex items-center justify-between'}>
				<div className="flex h-20 min-h-15 items-center gap-x-4">
					<Logo />
					<div className="flex h-full">
						{navList.map((item) => (
							<NavbarItem
								key={item.label}
								label={item.label}
								link={item.link}
							/>
						))}
					</div>
				</div>
			</nav>
		</div>
	);
}
