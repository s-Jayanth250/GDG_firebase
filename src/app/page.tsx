import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Upload, ScanQrCode, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-verification");
  
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
              The Future of Credential Verification
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
              Trust in Every Certificate
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              CertiTrust eliminates fraud with a secure, blockchain-inspired platform for instant, tamper-proof verification of academic credentials.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/verify">Verify a Certificate</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">University Portal</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">A Simple, Secure Process</h2>
            <p className="mt-4 text-muted-foreground">
              Verify credentials in three easy steps, ensuring authenticity and peace of mind for employers, institutions, and students.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">1. Upload & Issue</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Universities securely upload certificate data. A unique, unforgeable digital record is created for each credential.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-3 rounded-full">
                  <ScanQrCode className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">2. Generate QR Code</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                A unique QR code is generated and embedded into the digital or physical certificate, linking directly to the secure verification record.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-3 rounded-full">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">3. Instantly Verify</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Anyone can scan the QR code or enter the Certificate ID to instantly verify the credential's authenticity against the original record.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-card py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Built for Trust and Security</h2>
                    <p className="text-muted-foreground">Our platform is engineered with top-tier security features to ensure data integrity and prevent any form of credential fraud.</p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-4">
                            <Award className="h-6 w-6 text-primary mt-1 shrink-0" />
                            <div>
                                <h3 className="font-semibold">Tamper-Proof Records</h3>
                                <p className="text-muted-foreground text-sm">Once issued, certificate data cannot be altered, ensuring the authenticity of the record.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Award className="h-6 w-6 text-primary mt-1 shrink-0" />
                            <div>
                                <h3 className="font-semibold">Encrypted Data</h3>
                                <p className="text-muted-foreground text-sm">All sensitive student information is encrypted at rest and in transit, respecting privacy and security standards.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Award className="h-6 w-6 text-primary mt-1 shrink-0" />
                            <div>
                                <h3 className="font-semibold">Role-Based Access</h3>
                                <p className="text-muted-foreground text-sm">Only authorized university personnel can issue and manage certificates, preventing unauthorized activity.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="flex justify-center">
                  {heroImage && (
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      width={600}
                      height={400}
                      className="rounded-lg shadow-lg aspect-[3/2] object-cover"
                      data-ai-hint={heroImage.imageHint}
                    />
                  )}
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
