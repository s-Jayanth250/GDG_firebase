import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, ShieldCheck, Upload, Award } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function DashboardPage() {
    const stats = [
        { title: "Total Certificates Issued", value: "1,250", icon: ShieldCheck, change: "+20.1% from last month" },
        { title: "Verifications This Month", value: "2,350", icon: Activity, change: "+180.1% from last month" },
        { title: "Pending Uploads", value: "12", icon: Upload, change: "+2 from yesterday" },
    ];

    const recentCertificates = [
        {
            studentName: "Ananya Sharma",
            course: "B.Tech in Computer Science",
            date: "2 days ago",
        },
    ];

  return (
    <>
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Recent Verifications</CardTitle>
                    <CardDescription>An overview of recent verification activity.</CardDescription>
                </CardHeader>
                <CardContent>
                    {/* Placeholder for a chart or list of recent verifications */}
                    <div className="h-80 flex items-center justify-center bg-muted/50 rounded-md">
                        <p className="text-muted-foreground">Verification activity chart coming soon.</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="col-span-4 lg:col-span-3">
                <CardHeader>
                    <CardTitle>Recent Certificates</CardTitle>
                    <CardDescription>You issued 54 certificates this month.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentCertificates.map((cert, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <Avatar className="hidden h-9 w-9 sm:flex">
                                    <AvatarFallback><Award /></AvatarFallback>
                                </Avatar>
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium leading-none">{cert.studentName}</p>
                                    <p className="text-sm text-muted-foreground">{cert.course}</p>
                                </div>
                                <div className="ml-auto text-sm text-muted-foreground">{cert.date}</div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    </>
  );
}
