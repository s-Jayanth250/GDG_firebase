'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Certificate } from '@/lib/types';
import { ShieldCheck, ShieldX, ShieldAlert, LoaderCircle, ScanQrCode, CameraOff } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import jsQR from "jsqr";
import { useToast } from '@/hooks/use-toast';

const mockCertificates: Certificate[] = [
  {
    certificateId: 'UNIV-2024-CSE-12345',
    studentName: 'A***n S****a',
    rollNumber: 'CS/20/001',
    course: 'Bachelor of Technology in Computer Science',
    universityName: 'Global Tech University',
    grade: 'A+',
    yearOfPassing: 2024,
    issueDate: '2024-05-20',
    status: 'Valid',
  },
  {
    certificateId: 'UNIV-2023-BBA-67890',
    studentName: 'P***a M***a',
    rollNumber: 'BBA/19/052',
    course: 'Bachelor of Business Administration',
    universityName: 'International Business School',
    grade: 'B',
    yearOfPassing: 2023,
    issueDate: '2023-06-15',
    status: 'Revoked',
  },
];

const VerificationResult = ({ certificate }: { certificate: Certificate | { status: 'Invalid' } }) => {
  if (certificate.status === 'Valid') {
    const cert = certificate as Certificate;
    return (
      <Alert className="border-chart-2/50 bg-chart-2/10">
        <ShieldCheck className="h-5 w-5 text-chart-2" />
        <AlertTitle className="text-chart-2 font-bold">Certificate is Valid</AlertTitle>
        <AlertDescription as="div" className="mt-2 space-y-2 text-sm text-foreground/80">
          <p><strong className="font-semibold text-foreground">Certificate ID:</strong> {cert.certificateId}</p>
          <p><strong className="font-semibold text-foreground">Student Name:</strong> {cert.studentName}</p>
          <p><strong className="font-semibold text-foreground">Course:</strong> {cert.course}</p>
          <p><strong className="font-semibold text-foreground">University:</strong> {cert.universityName}</p>
          <p><strong className="font-semibold text-foreground">Year of Passing:</strong> {cert.yearOfPassing}</p>
          <p><strong className="font-semibold text-foreground">Status:</strong> <span className="font-semibold text-chart-2">{cert.status}</span></p>
        </AlertDescription>
      </Alert>
    );
  }

  if (certificate.status === 'Revoked') {
    return (
      <Alert className="border-accent/50 bg-accent/10">
        <ShieldAlert className="h-5 w-5 text-accent" />
        <AlertTitle className="text-accent font-bold">Certificate has been Revoked</AlertTitle>
        <AlertDescription className="mt-2 text-accent/90">This certificate is no longer valid as it has been revoked by the issuing institution.</AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="destructive">
      <ShieldX className="h-5 w-5" />
      <AlertTitle>Certificate Not Found</AlertTitle>
      <AlertDescription>The Certificate ID you entered does not match any record in our system. Please check the ID and try again.</AlertDescription>
    </Alert>
  );
};


export default function VerifyPage() {
  const [certId, setCertId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<Certificate | { status: 'Invalid' } | null>(null);
  const [searched, setSearched] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const verifyCertificate = (id: string) => {
    if (!id) return;
    setIsLoading(true);
    setSearched(false);
    setResult(null);
    setCertId(id);

    // Mock API call
    setTimeout(() => {
      const foundCert = mockCertificates.find(c => c.certificateId.toLowerCase() === id.toLowerCase());
      setResult(foundCert || { status: 'Invalid' });
      setIsLoading(false);
      setSearched(true);
      if (isScanning) {
        stopScan();
      }
    }, 1500);
  };
  
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCertificate(certId);
  };

  const tick = () => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        const ctx = canvas.getContext('2d');

        if (ctx) {
            canvas.height = video.videoHeight;
            canvas.width = video.videoWidth;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: "dontInvert",
            });

            if (code) {
                verifyCertificate(code.data);
            }
        }
    }
    if (isScanning) {
        requestAnimationFrame(tick);
    }
  };


  const startScan = async () => {
    setIsScanning(true);
    setResult(null);
    setSearched(false);
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        streamRef.current = stream;
        setHasCameraPermission(true);
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
        }
        requestAnimationFrame(tick);
    } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setIsScanning(false);
        toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions in your browser settings to scan QR codes.",
        });
    }
  };

  const stopScan = () => {
    setIsScanning(false);
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  useEffect(() => {
    return () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
    };
  }, []);

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Verify a Certificate</CardTitle>
          <CardDescription className="text-center">
            Enter the unique Certificate ID to verify its authenticity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isScanning ? (
            <>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="certId">Certificate ID</Label>
                  <Input
                    id="certId"
                    placeholder="e.g., UNIV-2024-CSE-12345"
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Verify Now'
                  )}
                </Button>
              </form>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={startScan}>
                <ScanQrCode className="mr-2 h-4 w-4" />
                Scan QR Code
              </Button>
            </>
          ) : (
            <div className="space-y-4">
                <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                    <canvas ref={canvasRef} className="hidden" />
                    {hasCameraPermission === false && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                            <CameraOff className="h-12 w-12 mb-4"/>
                            <h3 className="text-lg font-semibold">Camera Access Denied</h3>
                            <p className="text-center">Please allow camera access in your browser settings.</p>
                        </div>
                    )}
                </div>
                <Button variant="outline" className="w-full" onClick={stopScan}>
                    Cancel Scan
                </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {searched && result && (
        <div className="mt-8">
          <VerificationResult certificate={result} />
        </div>
      )}
    </div>
  );
}
