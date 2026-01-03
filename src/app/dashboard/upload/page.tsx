"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  studentName: z.string().min(2, "Name must be at least 2 characters."),
  rollNumber: z.string().min(1, "Roll number is required."),
  course: z.string().min(5, "Course name is required."),
  grade: z.string().min(1, "Grade is required."),
  yearOfPassing: z.coerce.number().min(1980).max(new Date().getFullYear() + 1),
});

export default function UploadPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      rollNumber: "",
      course: "",
      grade: "",
      yearOfPassing: new Date().getFullYear(),
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    console.log(values);

    // Mock API call
    setTimeout(() => {
        toast({
            title: "Certificate Issued!",
            description: `Certificate for ${values.studentName} has been successfully issued.`,
        });
        form.reset();
        setIsSubmitting(false);
    }, 1500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manual Certificate Upload</CardTitle>
        <CardDescription>Fill in the details below to issue a new digital certificate.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="studentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rollNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Roll / Registration Number</FormLabel>
                    <FormControl>
                      <Input placeholder="CS/20/001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="course"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Course / Degree</FormLabel>
                    <FormControl>
                      <Input placeholder="Bachelor of Technology in Computer Science" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="grade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Marks / Grade</FormLabel>
                    <FormControl>
                      <Input placeholder="A+ or 9.5 CGPA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="yearOfPassing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Year of Passing</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
              Issue Certificate
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
