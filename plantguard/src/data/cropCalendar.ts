import { CropCalendarEntry } from '../types';

/* ═══════════════════════════════════════════════════════
   Crop Calendar — Planting, Harvest & Risk Periods
   ═══════════════════════════════════════════════════════ */

export const cropCalendar: CropCalendarEntry[] = [
  {
    crop: 'Tomato',
    plantingStart: 'Mar', plantingEnd: 'May',
    harvestStart: 'Jul', harvestEnd: 'Oct',
    riskPeriods: [
      { disease: 'Late Blight', start: 'Jul', end: 'Sep' },
      { disease: 'Early Blight', start: 'Jun', end: 'Aug' },
      { disease: 'Leaf Mold', start: 'Apr', end: 'Jul' },
    ],
  },
  {
    crop: 'Potato',
    plantingStart: 'Feb', plantingEnd: 'Apr',
    harvestStart: 'Jun', harvestEnd: 'Sep',
    riskPeriods: [
      { disease: 'Late Blight', start: 'Jun', end: 'Aug' },
      { disease: 'Early Blight', start: 'Jul', end: 'Sep' },
    ],
  },
  {
    crop: 'Corn',
    plantingStart: 'Apr', plantingEnd: 'Jun',
    harvestStart: 'Sep', harvestEnd: 'Nov',
    riskPeriods: [
      { disease: 'Gray Leaf Spot', start: 'Jul', end: 'Sep' },
      { disease: 'Common Rust', start: 'May', end: 'Jul' },
      { disease: 'Northern Leaf Blight', start: 'Jun', end: 'Aug' },
    ],
  },
  {
    crop: 'Apple',
    plantingStart: 'Mar', plantingEnd: 'Apr',
    harvestStart: 'Aug', harvestEnd: 'Nov',
    riskPeriods: [
      { disease: 'Apple Scab', start: 'Apr', end: 'Jun' },
      { disease: 'Cedar Rust', start: 'Apr', end: 'May' },
      { disease: 'Black Rot', start: 'May', end: 'Jul' },
    ],
  },
  {
    crop: 'Grape',
    plantingStart: 'Mar', plantingEnd: 'May',
    harvestStart: 'Aug', harvestEnd: 'Oct',
    riskPeriods: [
      { disease: 'Black Rot', start: 'May', end: 'Jul' },
      { disease: 'Esca', start: 'Jun', end: 'Aug' },
    ],
  },
  {
    crop: 'Rice',
    plantingStart: 'Jun', plantingEnd: 'Jul',
    harvestStart: 'Nov', harvestEnd: 'Dec',
    riskPeriods: [
      { disease: 'Rice Blast', start: 'Aug', end: 'Oct' },
    ],
  },
  {
    crop: 'Wheat',
    plantingStart: 'Oct', plantingEnd: 'Nov',
    harvestStart: 'Mar', harvestEnd: 'May',
    riskPeriods: [
      { disease: 'Stripe Rust', start: 'Feb', end: 'Apr' },
    ],
  },
  {
    crop: 'Cotton',
    plantingStart: 'Apr', plantingEnd: 'May',
    harvestStart: 'Sep', harvestEnd: 'Nov',
    riskPeriods: [
      { disease: 'Bacterial Blight', start: 'Jul', end: 'Sep' },
    ],
  },
  {
    crop: 'Soybean',
    plantingStart: 'May', plantingEnd: 'Jun',
    harvestStart: 'Sep', harvestEnd: 'Oct',
    riskPeriods: [
      { disease: 'Soybean Rust', start: 'Jul', end: 'Sep' },
    ],
  },
];
