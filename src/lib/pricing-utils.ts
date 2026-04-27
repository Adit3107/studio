import { DayType, TimeType, PriceRule } from './data-service';

export function getDayType(date: Date): DayType {
  // Simplistic holiday check for demo
  const isHoliday = false; 
  if (isHoliday) return 'holiday';
  
  const day = date.getDay();
  return (day === 0 || day === 6) ? 'weekend' : 'weekday';
}

export function getTimeType(time: string): TimeType {
  const hour = parseInt(time.split(':')[0], 10);
  return hour >= 18 ? 'after6' : 'before6';
}

export function calculatePrice(rules: PriceRule[], date: Date, startTime: string): number {
  const dayType = getDayType(date);
  const timeType = getTimeType(startTime);

  const rule = rules.find(r => r.dayType === dayType && r.timeType === timeType);
  return rule ? rule.amount : 0;
}
