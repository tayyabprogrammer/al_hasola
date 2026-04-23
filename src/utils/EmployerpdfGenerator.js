import jsPDF from 'jspdf';

export const generateEmployerPDF = (data) => {
  const doc = new jsPDF();
  
  let y = 20;
  
  // Header
  doc.setFillColor(10, 22, 40);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(201, 168, 76);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("AL-HAOSLA INTERNATIONAL", 105, 20, { align: "center" });
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.text("Recruitment Agency", 105, 30, { align: "center" });
  
  // Document Title
  doc.setTextColor(10, 22, 40);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("EMPLOYER INQUIRY DETAILS", 105, 55, { align: "center" });
  
  doc.setDrawColor(201, 168, 76);
  doc.line(40, 62, 170, 62);
  
  // Company Information
  y = 75;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(201, 168, 76);
  doc.text("Company Information", 20, y);
  
  y += 8;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 60, 60);
  
  doc.text(`Company Name: ${data.companyName || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Country: ${data.country || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Workers Required: ${data.workersRequired || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Job Titles: ${data.jobTitles || 'N/A'}`, 25, y);
  
  y += 10;
  
  // Contact Information
  doc.setFont("helvetica", "bold");
  doc.setTextColor(201, 168, 76);
  doc.text("Contact Information", 20, y);
  
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 60, 60);
  
  doc.text(`Contact Person: ${data.contactPerson || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Email: ${data.email || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Phone: ${data.phone || 'N/A'}`, 25, y);
  
  y += 10;
  
  // Additional Requirements
  if (data.message) {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(201, 168, 76);
    doc.text("Additional Requirements", 20, y);
    
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 60);
    doc.text(data.message, 25, y, { maxWidth: 160 });
    y += 15;
  }
  
  // Status & Date
  doc.setFont("helvetica", "bold");
  doc.setTextColor(201, 168, 76);
  doc.text("Inquiry Status", 20, y);
  
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 60, 60);
  doc.text(`Status: ${data.status || 'Pending'}`, 25, y);
  y += 6;
  doc.text(`Inquiry Date: ${new Date(data.createdAt?.toDate()).toLocaleDateString() || new Date().toLocaleDateString()}`, 25, y);
  
  y += 20;
  
  // Footer
  doc.setDrawColor(201, 168, 76);
  doc.line(20, y, 190, y);
  
  y += 10;
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text("This is a computer-generated document. No signature required.", 105, y, { align: "center" });
  
  y += 5;
  doc.setTextColor(201, 168, 76);
  doc.setFontSize(8);
  doc.text("AL-HAOSLA INTERNATIONAL RECRUITMENT AGENCY", 105, y, { align: "center" });
  y += 5;
  doc.setTextColor(100, 100, 100);
  doc.text("BEOE Licensed #5009 | Email: info@alhaosla.com | Phone: +92 300 1234567", 105, y, { align: "center" });
  
  // Save PDF
  doc.save(`Employer_Inquiry_${data.companyName.replace(/\s/g, '_')}.pdf`);
};