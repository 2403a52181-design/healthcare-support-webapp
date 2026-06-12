import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Download, FileText, AlertTriangle, Shield, Activity, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link } from "wouter";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  medicalConcern: string;
  supportRequired: string;
  priority: 'High' | 'Medium' | 'Low';
  summary: string;
  submittedAt: string;
}

export default function Requests() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");
  
  useEffect(() => {
    try {
      const data = localStorage.getItem('jarurat_patients');
      if (data) {
        setPatients(JSON.parse(data));
      }
    } catch (e) {
      console.error("Failed to load patients", e);
    }
  }, []);

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === "All" || p.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const highPriorityCount = patients.filter(p => p.priority === 'High').length;
  const mediumPriorityCount = patients.filter(p => p.priority === 'Medium').length;

  const downloadCSV = () => {
    const headers = ["Name", "Age", "Gender", "Phone", "Email", "Address", "Medical Concern", "Support Required", "Priority", "Summary", "Date Submitted"];
    
    const rows = filteredPatients.map(p => [
      `"${p.name.replace(/"/g, '""')}"`,
      p.age,
      `"${p.gender}"`,
      `"${p.phone}"`,
      `"${p.email}"`,
      `"${p.address.replace(/"/g, '""')}"`,
      `"${p.medicalConcern.replace(/"/g, '""')}"`,
      `"${p.supportRequired}"`,
      `"${p.priority}"`,
      `"${p.summary.replace(/"/g, '""')}"`,
      `"${new Date(p.submittedAt).toLocaleDateString()}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "patient_requests.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getPriorityBadgeClass = (priority: string) => {
    if (priority === 'High') return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400";
    if (priority === 'Medium') return "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400";
    return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Patient Requests</h1>
            <p className="text-muted-foreground mt-1">Manage and track medical support requests</p>
          </div>
          <Button onClick={downloadCSV} variant="outline" className="gap-2" data-testid="download-csv-btn">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <FileText className="w-8 h-8 text-primary mb-2 opacity-80" />
              <div className="text-3xl font-bold">{patients.length}</div>
              <div className="text-sm text-muted-foreground">Total Requests</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <AlertTriangle className="w-8 h-8 text-red-500 mb-2 opacity-80" />
              <div className="text-3xl font-bold">{highPriorityCount}</div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <Activity className="w-8 h-8 text-amber-500 mb-2 opacity-80" />
              <div className="text-3xl font-bold">{mediumPriorityCount}</div>
              <div className="text-sm text-muted-foreground">Medium Priority</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <Shield className="w-8 h-8 text-blue-500 mb-2 opacity-80" />
              <div className="text-3xl font-bold">{patients.length}</div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by patient name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="search-patient-input"
            />
          </div>
          <div className="w-full md:w-48">
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger data-testid="priority-filter-trigger">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Priorities</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Data Table */}
        {filteredPatients.length > 0 ? (
          <div className="rounded-md border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Medical Concern</TableHead>
                    <TableHead>Support Type</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Date Submitted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell className="max-w-[200px] truncate" title={patient.medicalConcern}>
                        {patient.medicalConcern.length > 40 ? patient.medicalConcern.substring(0, 40) + '...' : patient.medicalConcern}
                      </TableCell>
                      <TableCell>{patient.supportRequired}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityBadgeClass(patient.priority)}`}>
                          {patient.priority || 'Low'}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(patient.submittedAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center border rounded-xl bg-card border-dashed">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <FileText className="h-10 w-10 text-primary opacity-50" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No requests found</h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              {patients.length === 0 
                ? "There are currently no patient requests in the system." 
                : "No requests match your current search filters."}
            </p>
            {patients.length === 0 && (
              <Link href="/patient">
                <Button className="gap-2">
                  Create New Request <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
