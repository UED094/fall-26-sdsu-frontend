import Navbar from '@/components/navbar';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuList,
	NavigationMenuLink,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

export default function Home() {
	return (
		<div>
			<main>
				<div className="container">
					<h1 className="text-2xl font-bold">Home</h1>
					<p>This is the home page.</p>
				</div>
			</main>
		</div>
	);
}
