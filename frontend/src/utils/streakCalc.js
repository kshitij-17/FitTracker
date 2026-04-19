import { parseISO, differenceInDays, isSameDay, subDays, startOfDay, format } from 'date-fns';

export function calculateStats(checkins) {
  // checkins is an array of objects: { date: 'YYYY-MM-DD', status: 'yes' | 'partial' | 'no' }
  // Sort descending (newest first)
  const sorted = [...checkins].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  let currentStreak = 0;
  let bestStreak = 0;
  let momentumScore = 0;

  // Momentum score calculation (all time)
  // Yes = +10, Partial = +5, No = -8
  // Max 100, Min 0
  for (let i = sorted.length - 1; i >= 0; i--) {
    const status = sorted[i].status;
    if (status === 'yes') momentumScore += 10;
    else if (status === 'partial') momentumScore += 5;
    else if (status === 'no') momentumScore -= 8;
    
    if (momentumScore > 100) momentumScore = 100;
    if (momentumScore < 0) momentumScore = 0;
  }

  // Calculate streak
  // A streak continues on 'yes' or 'partial'
  const today = startOfDay(new Date());
  let tempStreak = 0;
  
  // To calculate current streak properly, we need a map of dates
  const checkinMap = new Map();
  sorted.forEach(c => checkinMap.set(c.date, c.status));

  // Count backwards from today
  for (let i = 0; i < 365; i++) {
    const d = subDays(today, i);
    const dateStr = format(d, 'yyyy-MM-dd');
    const status = checkinMap.get(dateStr);

    if (i === 0 && !status) {
      // It's today, and they haven't checked in yet. Streak is still alive from yesterday.
      continue; 
    }

    if (status === 'yes' || status === 'partial') {
      tempStreak++;
    } else {
      // Missed or 'no'
      break;
    }
  }
  currentStreak = tempStreak;

  // Calculate best streak historically
  let historicalBest = 0;
  let currentRun = 0;
  
  // Sort ascending for historical streaks
  const ascending = [...sorted].sort((a, b) => new Date(a.date) - new Date(b.date));
  let lastDate = null;

  for (const c of ascending) {
    if (c.status === 'yes' || c.status === 'partial') {
      if (!lastDate) {
        currentRun = 1;
      } else {
        const diff = differenceInDays(parseISO(c.date), parseISO(lastDate));
        if (diff === 1) {
          currentRun++;
        } else {
          currentRun = 1; // broken
        }
      }
    } else {
      currentRun = 0;
    }
    
    if (currentRun > historicalBest) {
      historicalBest = currentRun;
    }
    lastDate = c.date;
  }
  
  bestStreak = Math.max(currentStreak, historicalBest);

  return { currentStreak, bestStreak, momentumScore, total: sorted.length };
}

export function getLast7Days(checkins) {
  const checkinMap = new Map();
  checkins.forEach(c => checkinMap.set(c.date, c.status));
  
  const days = [];
  const today = startOfDay(new Date());
  
  for (let i = 6; i >= 0; i--) {
    const d = subDays(today, i);
    const dateStr = format(d, 'yyyy-MM-dd');
    days.push({
      date: dateStr,
      dayName: format(d, 'EEEEE'), // M, T, W...
      status: checkinMap.get(dateStr) || 'none'
    });
  }
  return days;
}
