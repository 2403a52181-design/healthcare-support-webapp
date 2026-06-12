import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Users, CalendarDays, ChevronRight, CheckCircle, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string;
  availability: string;
  areaOfInterest: string;
  submittedAt: string;
}

export default function VolunteerDashboard() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const data = localStorage.getItem('jarurat_volunteers');
      if (data) {
        setVolunteers(JSON.parse(data));
      }
    } catch (e) {
      console.error("Failed to load volunteers", e);
    }
  }, []);

  const filteredVolunteers = volunteers.filter(v => 
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.areaOfInterest.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats Breakdown
  const interestsBreakdown = volunteers.reduce((acc, curr) => {
    acc[curr.areaOfInterest] = (acc[curr.areaOfInterest] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const availabilityBreakdown = volunteers.reduce((acc, curr) => {
    acc[curr.availability] = (acc[curr.availability] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };
  
  const fadeUp = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Volunteer Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage and connect with your volunteer network</p>
        </div>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-secondary/5 border-secondary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl font-bold">{volunteers.length}</div>
                  <div className="text-sm font-medium text-muted-foreground">Total Volunteers</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> By Area of Interest
              </h3>
              <div className="space-y-2">
                {Object.entries(interestsBreakdown).slice(0, 3).map(([area, count]) => (
                  <div key={area} className="flex justify-between items-center text-sm">
                    <span className="truncate pr-2">{area}</span>
                    <span className="font-medium bg-secondary/10 text-secondary px-2 py-0.5 rounded-full text-xs">
                      {count}
                    </span>
                  </div>
                ))}
                {Object.keys(interestsBreakdown).length === 0 && (
                  <div className="text-sm text-muted-foreground">No data yet</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> By Availability
              </h3>
              <div className="space-y-2">
                {Object.entries(availabilityBreakdown).slice(0, 3).map(([avail, count]) => (
                  <div key={avail} className="flex justify-between items-center text-sm">
                    <span className="truncate pr-2">{avail}</span>
                    <span className="font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">
                      {count}
                    </span>
                  </div>
                ))}
                {Object.keys(availabilityBreakdown).length === 0 && (
                  <div className="text-sm text-muted-foreground">No data yet</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search volunteers by name or interest..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="search-volunteer-input"
            />
          </div>
        </div>

        {/* Volunteer Grid */}
        {filteredVolunteers.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {filteredVolunteers.map(volunteer => (
              <motion.div key={volunteer.id} variants={fadeUp}>
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg leading-tight">{volunteer.name}</h3>
                        <span className="inline-block mt-2 text-xs font-medium bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full">
                          {volunteer.areaOfInterest}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-6 flex-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="truncate" title={volunteer.email}>{volunteer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{volunteer.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="w-4 h-4 shrink-0" />
                        <span>{volunteer.availability}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t mt-auto text-sm">
                      <p className="font-medium mb-1">Skills:</p>
                      <p className="text-muted-foreground line-clamp-2" title={volunteer.skills}>
                        {volunteer.skills}
                      </p>
                      <p className="text-xs text-muted-foreground mt-4 text-right">
                        Joined {new Date(volunteer.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center border rounded-xl bg-card border-dashed">
            <div className="h-20 w-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
              <Users className="h-10 w-10 text-secondary opacity-50" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No volunteers found</h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              {volunteers.length === 0 
                ? "You haven't received any volunteer registrations yet." 
                : "No volunteers match your current search."}
            </p>
            {volunteers.length === 0 && (
              <Link href="/volunteer">
                <Button variant="secondary" className="gap-2">
                  View Volunteer Form <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
