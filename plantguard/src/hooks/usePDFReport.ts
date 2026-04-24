import { useState, useCallback } from 'react';
import { AnalysisResult, Language, WeatherData } from '../types';
import { t } from '../data/translations';
import { diseaseDatabase } from '../data/diseases';

/* ═══════════════════════════════════════════════════════
   PDF Report Generator — 6-Page Professional Report
   Uses dynamic import for jsPDF to avoid runtime crashes
   ═══════════════════════════════════════════════════════ */

export function usePDFReport() {
  const [generating, setGenerating] = useState(false);

  const generate = useCallback(async (
    result: AnalysisResult,
    weather: WeatherData,
    language: Language
  ) => {
    setGenerating(true);

    try {
      // Dynamic import to avoid bundle issues
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      const d = result.disease;
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentW = pageW - margin * 2;
      let y = 0;

      const addPage = () => {
        doc.addPage();
        y = 20;
      };

      const checkPage = (needed: number) => {
        if (y + needed > 270) addPage();
      };

      // ═══════ PAGE 1: COVER ═══════
      doc.setFillColor(10, 15, 13);
      doc.rect(0, 0, pageW, 297, 'F');

      // Green accent bar
      doc.setFillColor(22, 163, 74);
      doc.rect(0, 0, pageW, 4, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(32);
      y = 60;
      doc.text('PlantGuard AI', margin, y);

      doc.setFontSize(14);
      doc.setTextColor(74, 222, 128);
      y += 15;
      doc.text('Plant Disease Detection Report', margin, y);

      doc.setDrawColor(22, 163, 74);
      doc.line(margin, y + 8, pageW - margin, y + 8);

      doc.setFontSize(11);
      doc.setTextColor(180, 180, 180);
      y += 25;
      doc.text(`Date: ${new Date(result.timestamp).toLocaleDateString()}`, margin, y);
      y += 8;
      doc.text(`Report ID: ${result.id}`, margin, y);
      y += 8;
      doc.text(`Location: ${weather.location || 'N/A'}`, margin, y);

      // Disease name box
      y += 25;
      doc.setFillColor(22, 163, 74);
      doc.roundedRect(margin, y, contentW, 30, 4, 4, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.text(d.name, margin + 10, y + 20);

      doc.setTextColor(180, 180, 180);
      doc.setFontSize(10);
      y += 40;
      doc.text(`Confidence: ${result.confidence.toFixed(1)}%  |  Severity: ${d.severity}  |  Health Score: ${result.healthScore}/100 (${result.grade})`, margin, y);

      // ═══════ PAGE 2: SUMMARY ═══════
      addPage();
      doc.setFillColor(22, 163, 74);
      doc.rect(0, 0, pageW, 3, 'F');

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(20);
      doc.text('Analysis Summary', margin, y);
      y += 12;

      doc.setFontSize(11);
      doc.setTextColor(80, 80, 80);
      const summaryItems = [
        ['Disease', d.name],
        ['Scientific Name', d.scientificName],
        ['Crop', d.crop],
        ['Category', d.category],
        ['Severity', d.severity],
        ['Confidence', `${result.confidence.toFixed(1)}%`],
        ['Health Score', `${result.healthScore}/100 (${result.grade})`],
        ['Spread Rate', d.spreadRate],
        ['Affected Parts', d.affectedParts.join(', ') || 'N/A'],
        ['Active Season', d.season.join(', ')],
      ];

      summaryItems.forEach(([label, value]) => {
        checkPage(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`${label}:`, margin, y);
        doc.setTextColor(30, 30, 30);
        doc.text(value, margin + 55, y);
        y += 8;
      });

      y += 5;
      checkPage(40);
      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.text('Description', margin, y);
      y += 8;
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      const descLines = doc.splitTextToSize(d.description, contentW);
      doc.text(descLines, margin, y);
      y += descLines.length * 5 + 5;

      // Symptoms
      checkPage(40);
      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.text('Symptoms', margin, y);
      y += 8;
      doc.setFontSize(10);
      d.symptoms.forEach(s => {
        checkPage(8);
        doc.setTextColor(80, 80, 80);
        doc.text(`  •  ${s}`, margin, y);
        y += 6;
      });

      // ═══════ PAGE 3: TREATMENT ═══════
      addPage();
      doc.setFillColor(22, 163, 74);
      doc.rect(0, 0, pageW, 3, 'F');

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(20);
      doc.text('Treatment Recommendations', margin, y);
      y += 15;

      const addTreatmentSection = (title: string, items: string[], color: [number, number, number]) => {
        if (items.length === 0) return;
        checkPage(30);
        doc.setFontSize(13);
        doc.setTextColor(...color);
        doc.text(title, margin, y);
        y += 8;
        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);
        items.forEach(item => {
          checkPage(8);
          const lines = doc.splitTextToSize(`  •  ${item}`, contentW - 10);
          doc.text(lines, margin + 5, y);
          y += lines.length * 5 + 2;
        });
        y += 5;
      };

      addTreatmentSection('Chemical Treatment', d.treatment.chemical, [37, 99, 235]);
      addTreatmentSection('Organic Remedies', d.treatment.organic, [22, 163, 74]);
      addTreatmentSection('Preventive Measures', d.treatment.preventive, [245, 158, 11]);

      // Cost estimate
      if (d.costEstimate) {
        checkPage(20);
        y += 5;
        doc.setFontSize(13);
        doc.setTextColor(30, 30, 30);
        doc.text('Estimated Treatment Cost', margin, y);
        y += 8;
        doc.setFontSize(11);
        doc.setTextColor(22, 163, 74);
        doc.text(`$${d.costEstimate.low} – $${d.costEstimate.high} ${d.costEstimate.currency} per hectare`, margin + 5, y);
      }

      // ═══════ PAGE 4: WEATHER ═══════
      addPage();
      doc.setFillColor(22, 163, 74);
      doc.rect(0, 0, pageW, 3, 'F');

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(20);
      doc.text('Weather & Disease Risk', margin, y);
      y += 15;

      doc.setFontSize(11);
      const weatherItems = [
        ['Temperature', `${weather.temperature}°C`],
        ['Humidity', `${weather.humidity}%`],
        ['Rainfall', `${weather.rainfall}mm`],
        ['Wind Speed', `${weather.windSpeed} km/h`],
        ['Disease Risk', `${weather.diseaseRisk}%`],
        ['Location', weather.location || 'N/A'],
      ];

      weatherItems.forEach(([label, value]) => {
        doc.setTextColor(100, 100, 100);
        doc.text(`${label}:`, margin, y);
        doc.setTextColor(30, 30, 30);
        doc.text(value, margin + 50, y);
        y += 8;
      });

      if (weather.riskFactors.length > 0) {
        y += 5;
        doc.setFontSize(13);
        doc.setTextColor(245, 158, 11);
        doc.text('Risk Factors', margin, y);
        y += 8;
        doc.setFontSize(10);
        weather.riskFactors.forEach(f => {
          checkPage(8);
          doc.setTextColor(80, 80, 80);
          doc.text(`  •  ${f}`, margin, y);
          y += 6;
        });
      }

      // 7-day forecast table
      if (weather.forecast && weather.forecast.length > 0) {
        y += 10;
        checkPage(60);
        doc.setFontSize(13);
        doc.setTextColor(30, 30, 30);
        doc.text('7-Day Forecast', margin, y);
        y += 10;

        // Table header
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, y - 5, contentW, 8, 'F');
        doc.setFontSize(9);
        doc.setTextColor(80, 80, 80);
        const cols = ['Date', 'Condition', 'High/Low', 'Humidity', 'Rain', 'Risk'];
        const colW = contentW / cols.length;
        cols.forEach((col, i) => {
          doc.text(col, margin + i * colW + 2, y);
        });
        y += 6;

        weather.forecast.forEach(day => {
          checkPage(8);
          doc.setTextColor(60, 60, 60);
          const row = [day.date, day.condition, `${day.tempMax}/${day.tempMin}`, `${day.humidity}%`, `${day.rainfall}mm`, `${day.diseaseRisk}%`];
          row.forEach((cell, i) => {
            doc.text(cell, margin + i * colW + 2, y);
          });
          y += 6;
        });
      }

      // ═══════ PAGE 5: SIMILAR DISEASES ═══════
      addPage();
      doc.setFillColor(22, 163, 74);
      doc.rect(0, 0, pageW, 3, 'F');

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(20);
      doc.text('Similar Diseases & Reference', margin, y);
      y += 15;

      if (d.similarDiseases && d.similarDiseases.length > 0) {
        doc.setFontSize(13);
        doc.text('Similar Diseases', margin, y);
        y += 10;
        d.similarDiseases.forEach(sdId => {
          const sd = diseaseDatabase.find(dd => dd.id === sdId);
          if (sd) {
            checkPage(20);
            doc.setFontSize(11);
            doc.setTextColor(30, 30, 30);
            doc.text(sd.name, margin + 5, y);
            y += 6;
            doc.setFontSize(9);
            doc.setTextColor(100, 100, 100);
            doc.text(`${sd.scientificName} | ${sd.severity} | ${sd.crop}`, margin + 10, y);
            y += 10;
          }
        });
      }

      // ═══════ PAGE 6: REFERENCE ═══════
      checkPage(80);
      y += 10;
      doc.setFontSize(13);
      doc.setTextColor(30, 30, 30);
      doc.text('Disclaimer & Reference', margin, y);
      y += 10;
      doc.setFontSize(9);
      doc.setTextColor(120, 120, 120);
      const disclaimer = doc.splitTextToSize(
        'This report is generated by PlantGuard AI using a MobileNetV2 CNN model trained on the PlantVillage dataset (54,000+ images, 38 classes). The analysis is for informational purposes only and should not replace professional agricultural advice. Always consult a local agricultural extension officer for confirmed diagnosis and treatment recommendations. Model accuracy: ~95.2% on validation set. Weather data provided by Open-Meteo API.',
        contentW
      );
      doc.text(disclaimer, margin, y);

      // Footer on every page
      const totalPages = doc.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`PlantGuard AI Report  |  Page ${i} of ${totalPages}  |  ${new Date().toISOString().split('T')[0]}`, margin, 290);
      }

      doc.save(`PlantGuard_${d.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
    } finally {
      setGenerating(false);
    }
  }, []);

  return { generate, generating };
}
