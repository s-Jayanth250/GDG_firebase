import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, FileDown, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function BulkUploadPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Bulk Certificate Upload</CardTitle>
          <CardDescription>
            Upload a CSV or Excel file to issue multiple certificates at once.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Alert className="border-accent/50 bg-accent/10">
                <AlertTriangle className="h-4 w-4 text-accent" />
                <AlertTitle className="text-accent">Please follow the format</AlertTitle>
                <AlertDescription className="text-accent/90">
                    Download the template to ensure your file is formatted correctly. The required columns are: `studentName`, `rollNumber`, `course`, `grade`, `yearOfPassing`.
                </AlertDescription>
            </Alert>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="w-full sm:w-auto">
              <FileDown className="mr-2 h-4 w-4" />
              Download CSV Template
            </Button>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="file-upload" className="font-medium">Upload File</label>
            <div className="flex items-center gap-2">
                <Input id="file-upload" type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />
                <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload
                </Button>
            </div>
            <p className="text-xs text-muted-foreground">Supported formats: CSV, XLSX, XLS.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Upload Progress</CardTitle>
            <CardDescription>Monitor the status of your bulk upload.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-40 flex items-center justify-center bg-muted/50 rounded-md">
                <p className="text-muted-foreground">Waiting for file upload...</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
