import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">CertiTrust</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/verify">Verify Certificate</Link>
          </Button>
          <Button asChild>
            <Link href="/login">University Login</Link>
          </Button>
        </nav>
        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right">
                    <nav className="grid gap-6 text-lg font-medium mt-10">
                        <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                            <span className="text-lg">CertiTrust</span>
                        </Link>
                        <Link href="/verify" className="text-muted-foreground hover:text-foreground">
                            Verify Certificate
                        </Link>
                        <Link href="/login" className="text-muted-foreground hover:text-foreground">
                            University Login
                        </Link>
                    </nav>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
