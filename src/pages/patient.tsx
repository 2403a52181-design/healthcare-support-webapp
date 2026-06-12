import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Loader2, HeartPulse, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { detectPriority, generateSummary } from "@/utils/priorityUtils";

const patientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.coerce.number().min(1, "Age must be at least 1").max(120, "Age must be less than 120"),
  gender: z.enum(["Male", "Female", "Other", "Prefer not to say"], {
    required_error: "Please select a gender",
  }),
  phone: z.string().regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Address is required"),
  medicalConcern: z.string().min(10, "Please describe your concern in at least 10 characters"),
  supportRequired: z.enum(["Medical Consultation", "Medicines", "Hospital Referral", "Home Visit", "Other"], {
    required_error: "Please select the type of support needed",
  }),
});

type PatientFormValues = z.infer<typeof patientSchema>;

export default function Patient() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      age: undefined as any,
      phone: "",
      email: "",
      address: "",
      medicalConcern: "",
    },
  });

  function onSubmit(data: PatientFormValues) {
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      try {
        const existingPatients = JSON.parse(localStorage.getItem('jarurat_patients') || '[]');
        const newPatient = {
          ...data,
          id: crypto.randomUUID(),
          priority: detectPriority(data.medicalConcern, data.supportRequired),
          summary: generateSummary(data.medicalConcern, data.supportRequired),
          submittedAt: new Date().toISOString()
        };
        
        localStorage.setItem('jarurat_patients', JSON.stringify([...existingPatients, newPatient]));
        
        toast({
          title: "Support Request Submitted",
          description: "Our team will review your request and contact you soon.",
          variant: "default",
        });
        
        form.reset();
      } catch (error) {
        toast({
          title: "Submission Failed",
          description: "There was an error saving your request. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    }, 1500);
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
            <UserCircle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Request Medical Support</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fill out the form below with your details and medical concern. All information is kept confidential and our team will get back to you to provide the necessary support.
          </p>
        </div>

        <Card className="border-primary/10 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-primary/5 border-b border-primary/10 pb-8">
            <CardTitle className="text-xl flex items-center gap-2 text-primary">
              <HeartPulse className="h-5 w-5" />
              Patient Information
            </CardTitle>
            <CardDescription>
              Please provide accurate information so we can best assist you.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Patient Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="45" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                            <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="9876543210" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Complete Address</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="House No, Street, Locality, City, PIN Code" 
                            className="resize-none bg-background" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="supportRequired"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Type of Support Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select support type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Medical Consultation">Medical Consultation</SelectItem>
                            <SelectItem value="Medicines">Medicines</SelectItem>
                            <SelectItem value="Hospital Referral">Hospital Referral</SelectItem>
                            <SelectItem value="Home Visit">Home Visit</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="medicalConcern"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Describe Medical Concern</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please describe symptoms, duration, and any previous treatments..." 
                            className="min-h-[120px] resize-none bg-background" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="pt-6 border-t">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-14 text-lg" 
                    disabled={isSubmitting}
                    data-testid="button-submit-patient"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      "Submit Support Request"
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    By submitting this form, you agree to allow Jarurat Care to contact you regarding your medical support request.
                  </p>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
