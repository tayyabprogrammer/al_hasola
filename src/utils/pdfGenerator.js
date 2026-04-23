import jsPDF from 'jspdf';

export const generateWorkerPDF = (data) => {
  const doc = new jsPDF();
  
  // Page 1 - Registration Letter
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
  doc.text("WORKER REGISTRATION CONFIRMATION", 105, 55, { align: "center" });
  
  doc.setDrawColor(201, 168, 76);
  doc.line(40, 62, 170, 62);
  
  // Registration Details
  y = 75;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(201, 168, 76);
  doc.text("Registration Details", 20, y);
  
  y += 8;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 60, 60);
  
  // Personal Information
  doc.setFont("helvetica", "bold");
  doc.text("Personal Information:", 20, y);
  doc.setFont("helvetica", "normal");
  
  y += 7;
  doc.text(`Full Name: ${data.fullName || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Father's Name: ${data.fatherName || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`CNIC Number: ${data.cnic || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Date of Birth: ${data.dateOfBirth || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Phone Number: ${data.phone || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Email: ${data.email || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Current Address: ${data.address || 'N/A'}`, 25, y);
  
  y += 10;
  
  // Passport Information
  doc.setFont("helvetica", "bold");
  doc.text("Passport Information:", 20, y);
  doc.setFont("helvetica", "normal");
  
  y += 7;
  doc.text(`Passport Number: ${data.passportNumber || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Passport Expiry: ${data.passportExpiry || 'N/A'}`, 25, y);
  
  y += 10;
  
  // Professional Information
  doc.setFont("helvetica", "bold");
  doc.text("Professional Information:", 20, y);
  doc.setFont("helvetica", "normal");
  
  y += 7;
  doc.text(`Education: ${data.education || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Experience: ${data.experience || 'N/A'} Years`, 25, y);
  y += 6;
  doc.text(`Skills: ${data.skills || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Job Category: ${data.jobCategory || 'N/A'}`, 25, y);
  y += 6;
  doc.text(`Preferred Country: ${data.preferredCountry || 'N/A'}`, 25, y);
  
  y += 10;
  
  // Additional Message
  if (data.message) {
    doc.setFont("helvetica", "bold");
    doc.text("Additional Message:", 20, y);
    doc.setFont("helvetica", "normal");
    y += 7;
    doc.text(data.message, 25, y, { maxWidth: 160 });
  }
  
  y += 20;
  
  // Footer / Signature
  doc.setDrawColor(201, 168, 76);
  doc.line(20, y, 190, y);
  
  y += 10;
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text("This is a computer-generated document. No signature required.", 105, y, { align: "center" });
  
  y += 5;
  doc.text(`Registration Date: ${new Date().toLocaleDateString()}`, 105, y, { align: "center" });
  
  // Page 2 - Terms & Conditions
  doc.addPage();
  
  doc.setFillColor(10, 22, 40);
  doc.rect(0, 0, 210, 30, 'F');
  
  doc.setTextColor(201, 168, 76);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Terms & Conditions", 105, 20, { align: "center" });
  
  let ty = 45;
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  
  const terms = [
    "1. This registration is valid for 6 months from the date of issue.",
    "2. AL-Haosla International will provide job opportunities based on your profile.",
    "3. Final job placement depends on employer selection and interview performance.",
    "4. All documents submitted must be authentic and verifiable.",
    "5. Any false information may lead to immediate cancellation of registration.",
    "6. Registration fee is non-refundable after document processing begins.",
    "7. Workers must comply with all visa and immigration requirements.",
    "8. AL-Haosla is not responsible for any delays caused by government processes.",
    "9. Workers are required to attend pre-departure training before deployment.",
    "10. Terms and conditions are subject to change without prior notice."
  ];
  
  terms.forEach(term => {
    doc.text(term, 20, ty);
    ty += 8;
  });
  
  ty += 15;
  doc.setDrawColor(201, 168, 76);
  doc.line(20, ty, 190, ty);
  
  ty += 10;
  doc.setTextColor(201, 168, 76);
  doc.setFontSize(10);
  doc.text("AL-HAOSLA INTERNATIONAL RECRUITMENT AGENCY", 105, ty, { align: "center" });
  ty += 6;
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text("BEOE Licensed #5009 | Government Registered", 105, ty, { align: "center" });
  ty += 5;
  doc.text("Email: info@alhaosla.com | Phone: +92 300 1234567", 105, ty, { align: "center" });
  
  // Save PDF
  doc.save(`Worker_Registration_${data.fullName.replace(/\s/g, '_')}.pdf`);
};