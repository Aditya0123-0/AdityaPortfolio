import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const outputPath = resolve("public", "resume.pdf");
mkdirSync(resolve("public"), { recursive: true });

const pdf = await PDFDocument.create();
const page = pdf.addPage([595, 842]);
const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
const fontRegular = await pdf.embedFont(StandardFonts.Helvetica);

function drawText(text, x, y, size = 12, bold = false, color = rgb(0.96, 0.98, 1)) {
  page.drawText(text, {
    x,
    y,
    size,
    font: bold ? fontBold : fontRegular,
    color,
    lineHeight: size * 1.35
  });
}

page.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: rgb(0.01, 0.03, 0.09) });
page.drawRectangle({ x: 24, y: 24, width: 547, height: 794, borderColor: rgb(0.19, 0.31, 0.9), borderWidth: 1, color: rgb(0.06, 0.09, 0.17) });

drawText("Aditya Wadkar", 44, 770, 26, true);
drawText("Former Volvo Group Software Engineer", 44, 742, 14, false, rgb(0.8, 0.86, 0.94));
drawText("Helping businesses build modern websites and web applications.", 44, 720, 12, false, rgb(0.8, 0.86, 0.94));

drawText("Summary", 44, 680, 14, true);
drawText(
  "Engineer focused on premium frontend experiences, Firebase-backed content systems, SEO-conscious delivery, and conversion-oriented freelance websites.",
  44,
  660,
  11,
  false,
  rgb(0.8, 0.86, 0.94)
);

drawText("Core Skills", 44, 620, 14, true);
drawText("React 19, Vite, TypeScript, Tailwind CSS, Framer Motion", 44, 600, 11, false, rgb(0.8, 0.86, 0.94));
drawText("Firebase Auth, Firestore, Storage, Hosting", 44, 582, 11, false, rgb(0.8, 0.86, 0.94));
drawText("React Hook Form, React Router, SEO, GitHub Actions", 44, 564, 11, false, rgb(0.8, 0.86, 0.94));

drawText("Experience", 44, 524, 14, true);
drawText("Volvo Group | Software Engineer", 44, 504, 11, true);
drawText(
  "Built and supported enterprise software with a focus on reliability, maintainability, and thoughtful delivery.",
  44,
  488,
  11,
  false,
  rgb(0.8, 0.86, 0.94)
);
drawText("Freelance Consultant | Independent", 44, 460, 11, true);
drawText(
  "Designs and ships premium web products for clients who need a strong brand presence and more qualified leads.",
  44,
  444,
  11,
  false,
  rgb(0.8, 0.86, 0.94)
);

drawText("Focus Areas", 320, 680, 14, true);
drawText("Business websites", 320, 660, 11, false, rgb(0.8, 0.86, 0.94));
drawText("Custom web applications", 320, 642, 11, false, rgb(0.8, 0.86, 0.94));
drawText("Lead generation systems", 320, 624, 11, false, rgb(0.8, 0.86, 0.94));
drawText("SEO and performance", 320, 606, 11, false, rgb(0.8, 0.86, 0.94));
drawText("Firebase admin dashboards", 320, 588, 11, false, rgb(0.8, 0.86, 0.94));

drawText("Contact", 320, 524, 14, true);
drawText("Email: hello@adityawadkar.com", 320, 504, 11, false, rgb(0.8, 0.86, 0.94));
drawText("Location: India", 320, 486, 11, false, rgb(0.8, 0.86, 0.94));
drawText("LinkedIn: linkedin.com/in/adityawadkar", 320, 468, 11, false, rgb(0.8, 0.86, 0.94));
drawText("GitHub: github.com/adityawadkar", 320, 450, 11, false, rgb(0.8, 0.86, 0.94));

const bytes = await pdf.save();
writeFileSync(outputPath, bytes);
console.log(`Resume written to ${outputPath}`);
