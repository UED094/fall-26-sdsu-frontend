'use client';

import Link from 'next/link';
import Logo from './logo';
import NavbarItem from './navbar-item';
import { Button } from './ui/button';
import { LogIn, UserRoundPlus } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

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
				<div className="flex items-center gap-2">
					<Link href="/sign-in">
						<Button
							variant="ghost"
							size="icon"
						>
							<LogIn />
						</Button>
					</Link>
					<Link href="/sign-up">
						<Button
							variant="ghost"
							size="icon"
						>
							<UserRoundPlus />
						</Button>
					</Link>
					<ModeToggle />
				</div>
			</nav>
		</div>
	);
}
