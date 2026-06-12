import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { HeartPulse, ArrowRight, Shield, Users, MapPin, CalendarDays, Activity, Phone, Siren, Info, AlertTriangle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Home() {
  const [liveStats, setLiveStats] = useState({
    patients: 0,
    highPriority: 0,
    volunteers: 0,
    faqQuestions: 0
  });

  useEffect(() => {
    try {
      const patientsData = JSON.parse(localStorage.getItem('jarurat_patients') || '[]');
      const volunteersData = JSON.parse(localStorage.getItem('jarurat_volunteers') || '[]');
      const chatData = JSON.parse(localStorage.getItem('jarurat_chat_history') || '[]');
      
      const highPriority = patientsData.filter((p: any) => p.priority === 'High').length;
      // count only user messages to approximate questions asked
      const userMessages = chatData.filter((m: any) => m.role === 'user').length;

      setLiveStats({
        patients: patientsData.length,
        highPriority: highPriority,
        volunteers: volunteersData.length,
        faqQuestions: userMessages
      });
    } catch (e) {
      console.error("Failed to load live stats", e);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 py-20 lg:py-32">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-secondary/20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            className="flex flex-col items-center text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <HeartPulse className="h-4 w-4" />
              <span>Compassionate Care for All</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
              Healthcare within reach, <span className="text-primary block mt-2">because everyone matters.</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl">
              Jarurat Care brings essential medical support to underserved communities across India. We bridge the gap between people in need and quality healthcare.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/patient">
                <Button size="lg" className="w-full sm:w-auto gap-2 group h-14 px-8 text-base">
                  Request Medical Support
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/volunteer">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-base border-primary/20 hover:bg-primary/5">
                  Become a Volunteer
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">5,000+</h3>
              <p className="text-sm font-medium text-muted-foreground">Patients Helped</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">120+</h3>
              <p className="text-sm font-medium text-muted-foreground">Active Volunteers</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">15</h3>
              <p className="text-sm font-medium text-muted-foreground">Cities Covered</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                <CalendarDays className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">8</h3>
              <p className="text-sm font-medium text-muted-foreground">Years of Service</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission is Simple: Health Dignity.</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that quality healthcare is a fundamental human right, not a privilege reserved for those who can afford it.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Through our network of dedicated volunteers, partner clinics, and community outreach programs, we provide free medical consultations, essential medicines, and critical health guidance to marginalized communities.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Free Medical Consultations",
                  "Essential Medicine Distribution",
                  "Health Awareness Camps",
                  "Hospital Referral Support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                      <Activity className="h-3 w-3" />
                    </div>
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-auto lg:h-[600px] bg-muted"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Fallback pattern in case image generation is not available */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-secondary/80 mix-blend-multiply opacity-60"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                <HeartPulse className="h-24 w-24 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">Healing Together</h3>
                <p className="text-lg opacity-90 max-w-md">Compassion in action across communities.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Support Banner */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Need Medical Help?</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Our team is here to support you. Request assistance today and we will connect you with the right medical resources.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/patient">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto h-14 px-8 text-base font-semibold">
                Request Support Now
              </Button>
            </Link>
            <Link href="/faq">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Ask our FAQ Bot
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section A - Live Statistics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground">Live Community Impact</h2>
            <p className="text-muted-foreground mt-2">Real-time statistics from our platform</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <HeartPulse className="h-8 w-8 text-primary mb-3" />
                <div className="text-4xl font-bold">{liveStats.patients}</div>
                <div className="text-sm text-muted-foreground mt-1">Total Patient Requests</div>
              </CardContent>
            </Card>
            <Card className="bg-card border-red-500/20">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <AlertTriangle className="h-8 w-8 text-red-500 mb-3" />
                <div className="text-4xl font-bold text-red-600 dark:text-red-400">{liveStats.highPriority}</div>
                <div className="text-sm text-muted-foreground mt-1">High Priority Requests</div>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <Users className="h-8 w-8 text-secondary mb-3" />
                <div className="text-4xl font-bold">{liveStats.volunteers}</div>
                <div className="text-sm text-muted-foreground mt-1">Volunteers Registered</div>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <Info className="h-8 w-8 text-blue-500 mb-3" />
                <div className="text-4xl font-bold">{liveStats.faqQuestions}</div>
                <div className="text-sm text-muted-foreground mt-1">FAQ Questions Asked</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section B - Emergency Help Card */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="border-red-500/30 bg-red-50 dark:bg-red-950/20 max-w-4xl mx-auto overflow-hidden">
            <div className="bg-red-500 text-white p-4 flex items-center justify-center gap-2">
              <Siren className="h-6 w-6 animate-pulse" />
              <h3 className="text-xl font-bold">Emergency Contacts</h3>
            </div>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center p-4 bg-white dark:bg-card rounded-xl shadow-sm">
                  <div className="h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Ambulance</div>
                  <div className="text-2xl font-bold text-red-600">108</div>
                </div>
                <div className="flex flex-col items-center p-4 bg-white dark:bg-card rounded-xl shadow-sm">
                  <div className="h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Blood Bank</div>
                  <div className="text-2xl font-bold text-red-600">1910</div>
                </div>
                <div className="flex flex-col items-center p-4 bg-white dark:bg-card rounded-xl shadow-sm">
                  <div className="h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">NGO Helpline</div>
                  <div className="text-xl font-bold text-red-600">+91 98765 43210</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section C - Health Awareness Articles */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground">Health Awareness</h2>
            <p className="text-muted-foreground mt-2">Essential knowledge for you and your family</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">First Aid Tips</h3>
                <p className="text-muted-foreground mb-4 h-12">Learn essential first aid techniques that can help stabilize patients during emergencies before professional help arrives.</p>
                <a href="#" className="text-primary font-medium flex items-center gap-1 hover:underline">
                  Learn More <ChevronRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <Activity className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Preventive Care</h3>
                <p className="text-muted-foreground mb-4 h-12">Discover daily habits, dietary choices, and regular screening routines to prevent common health issues proactively.</p>
                <a href="#" className="text-secondary font-medium flex items-center gap-1 hover:underline">
                  Learn More <ChevronRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
                  <HeartPulse className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Mental Health Support</h3>
                <p className="text-muted-foreground mb-4 h-12">Access resources and strategies to maintain mental well-being, manage stress, and find professional support when needed.</p>
                <a href="#" className="text-blue-500 font-medium flex items-center gap-1 hover:underline">
                  Learn More <ChevronRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
