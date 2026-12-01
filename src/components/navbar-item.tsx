import Link from 'next/link';
import { buttonVariants } from './ui/button';
import { cn } from 'cn';
import { usePathname } from 'next/navigation';

interface NavbarItemProps {
	link: string;
	label: string;
	clickCallback?: () => void;
}
export default function NavbarItem({
	link,
	label,
	clickCallback,
}: Readonly<NavbarItemProps>) {
	const pathname = usePathname();
	const isActive = pathname === link;
	return (
		<div className="relative flex items-center">
			<Link
				href={link}
				className={cn(
					buttonVariants({ variant: 'ghost' }),
					'w-full justify-start text-lg text-muted-foreground hover:text-foreground',
					isActive && 'text-amber-600'
				)}
				onClick={() => {
					if (clickCallback) clickCallback();
				}}
			>
				{label}
			</Link>
			{isActive && (
				<div className="absolute -bottom-0.5 left-1/2 hidden h-1.25 w--[80%] -translate-x-1/2 rounded-xl bg-amber-500 md:block"></div>
			)}
		</div>
	);
}
