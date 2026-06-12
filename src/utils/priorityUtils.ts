export function detectPriority(medicalConcern: string, supportRequired: string): 'High' | 'Medium' | 'Low' {
  const combined = (medicalConcern + " " + supportRequired).toLowerCase();
  
  if (/emergency|accident|severe pain|critical|unconscious|heart attack|stroke/.test(combined)) {
    return 'High';
  }
  
  if (/fever|infection|injury|bleeding|fracture|diabetes|hypertension/.test(combined)) {
    return 'Medium';
  }
  
  return 'Low';
}

export function generateSummary(medicalConcern: string, supportRequired: string): string {
  const truncatedConcern = medicalConcern.length > 60 ? medicalConcern.substring(0, 60) + '...' : medicalConcern;
  return `Patient reported ${truncatedConcern} and requested ${supportRequired}.`;
}
