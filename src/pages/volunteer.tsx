import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Loader2, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const volunteerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  skills: z.string().min(5, "Please list your relevant skills"),
  availability: z.enum(["Weekdays", "Weekends", "Both", "Flexible"], {
    required_error: "Please select your availability",
  }),
  areaOfInterest: z.enum(["Medical Support", "Administrative", "Outreach", "Fundraising", "Technology", "Other"], {
    required_error: "Please select your area of interest",
  }),
});

type VolunteerFormValues = z.infer<typeof volunteerSchema>;

export default function Volunteer() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<VolunteerFormValues>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      skills: "",
    },
  });

  function onSubmit(data: VolunteerFormValues) {
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      try {
        const existingVolunteers = JSON.parse(localStorage.getItem('jarurat_volunteers') || '[]');
        const newVolunteer = {
          ...data,
          id: crypto.randomUUID(),
          submittedAt: new Date().toISOString()
        };
        
        localStorage.setItem('jarurat_volunteers', JSON.stringify([...existingVolunteers, newVolunteer]));
        
        toast({
          title: "Registration Successful",
          description: "Thank you for joining us! We will contact you soon about upcoming opportunities.",
          variant: "default",
        });
        
        form.reset();
      } catch (error) {
        toast({
          title: "Registration Failed",
          description: "There was an error processing your registration. Please try again.",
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-6">
            <Users className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Become a Volunteer</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our network of dedicated individuals making a real difference in healthcare access. Your time and skills can save lives and bring hope to communities in need.
          </p>
        </div>

        <Card className="border-secondary/20 shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-secondary/5 border-b border-secondary/10 pb-8">
            <CardTitle className="text-xl flex items-center gap-2 text-secondary">
              <Heart className="h-5 w-5" />
              Volunteer Registration
            </CardTitle>
            <CardDescription>
              Tell us about yourself and how you would like to contribute.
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
                      <FormItem className="md:col-span-2">
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@example.com" {...field} className="bg-background" />
                        </FormControl>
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
                    name="areaOfInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Area of Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select area" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Medical Support">Medical Support (Doctors, Nurses, etc.)</SelectItem>
                            <SelectItem value="Administrative">Administrative & Operations</SelectItem>
                            <SelectItem value="Outreach">Community Outreach</SelectItem>
                            <SelectItem value="Fundraising">Fundraising & Events</SelectItem>
                            <SelectItem value="Technology">Technology & IT</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="availability"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Availability</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select availability" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Weekdays">Weekdays</SelectItem>
                            <SelectItem value="Weekends">Weekends</SelectItem>
                            <SelectItem value="Both">Both Weekdays & Weekends</SelectItem>
                            <SelectItem value="Flexible">Flexible / On-call</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Skills & Qualifications</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please list any relevant skills, degrees, or previous volunteer experience..." 
                            className="min-h-[120px] resize-none bg-background" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="pt-6 border-t border-secondary/10">
                  <Button 
                    type="submit" 
                    size="lg" 
                    variant="default"
                    className="w-full h-14 text-lg bg-secondary hover:bg-secondary/90" 
                    disabled={isSubmitting}
                    data-testid="button-submit-volunteer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting Application...
                      </>
                    ) : (
                      "Register as Volunteer"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
