"use client";

import { useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";
import QRCode from 'qrcode';
import type { Certificate } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const mockCertificates: Certificate[] = [
  {
    certificateId: 'UNIV-2024-CSE-12345',
    studentName: 'Ananya Sharma',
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
    studentName: 'Priya Mehta',
    rollNumber: 'BBA/19/052',
    course: 'Bachelor of Business Administration',
    universityName: 'International Business School',
    grade: 'B',
    yearOfPassing: 2023,
    issueDate: '2023-06-15',
    status: 'Valid',
  },
  {
    certificateId: 'UNIV-2022-MBA-45678',
    studentName: 'Rohan Singh',
    rollNumber: 'MBA/20/012',
    course: 'Master of Business Administration',
    universityName: 'Global Tech University',
    grade: 'A',
    yearOfPassing: 2022,
    issueDate: '2022-07-10',
    status: 'Revoked',
  }
];

const CertificateCard = ({ certificate }: { certificate: Certificate }) => {
  const qrCodeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (qrCodeRef.current) {
      QRCode.toCanvas(qrCodeRef.current, certificate.certificateId, { width: 160 }, (error) => {
        if (error) console.error(error);
      });
    }
  }, [certificate.certificateId]);

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{certificate.studentName}</CardTitle>
                <CardDescription>{certificate.certificateId}</CardDescription>
            </div>
            <Badge variant={certificate.status === 'Valid' ? "default" : "destructive"}>
                {certificate.status}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3 text-sm">
            <p><strong className="font-medium text-foreground">Course:</strong> {certificate.course}</p>
            <p><strong className="font-medium text-foreground">University:</strong> {certificate.universityName}</p>
            <p><strong className="font-medium text-foreground">Roll Number:</strong> {certificate.rollNumber}</p>
            <p><strong className="font-medium text-foreground">Grade:</strong> {certificate.grade}</p>
            <p><strong className="font-medium text-foreground">Year of Passing:</strong> {certificate.yearOfPassing}</p>
            <p><strong className="font-medium text-foreground">Issued On:</strong> {certificate.issueDate}</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-4">
          <canvas ref={qrCodeRef} className="rounded-lg" />
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 px-6 py-3 flex justify-end gap-2">
        <Button variant="outline" size="sm"><Printer className="mr-2" /> Print</Button>
        <Button variant="outline" size="sm"><Download className="mr-2" /> Download PDF</Button>
      </CardFooter>
    </Card>
  );
};

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-lg font-semibold md:text-2xl">Issued Certificates</h1>
        <p className="text-muted-foreground">Browse and manage all issued certificates.</p>
       </div>
       <div className="space-y-4">
        {mockCertificates.map((cert) => (
          <CertificateCard key={cert.certificateId} certificate={cert} />
        ))}
       </div>
    </div>
  );
}
