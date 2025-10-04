import { TeamRegistrationForm } from '@/components/team-registration-form';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  

export default function TeamRegistrationPage() {
  return (
    <div className="py-20 md:py-32">
        <div className="container mx-auto max-w-2xl px-4 md:px-6">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
                        Team Registration
                    </CardTitle>
                    <CardDescription className="text-lg text-muted-foreground md:text-xl pt-2">
                        Register your team to compete in the league.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <TeamRegistrationForm />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
