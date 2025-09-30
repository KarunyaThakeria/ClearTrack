// Simple date utility functions to replace date-fns for this prototype

export const format = (date: Date, formatStr: string): string => {
  const options: Intl.DateTimeFormatOptions = {};
  
  if (formatStr === 'PPP') {
    // Full date format
    options.year = 'numeric';
    options.month = 'long';
    options.day = 'numeric';
  } else if (formatStr === 'PP') {
    // Medium date format
    options.year = 'numeric';
    options.month = 'short';
    options.day = 'numeric';
  } else {
    // Default format
    options.year = 'numeric';
    options.month = 'short';
    options.day = 'numeric';
  }
  
  return date.toLocaleDateString('en-US', options);
};