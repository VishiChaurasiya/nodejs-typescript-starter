export const compareTime = (timeString1: string, timeString2: string): boolean => {
  const dateTime1 = new Date(timeString1);
  const dateTime2 = new Date(timeString2);
  return dateTime1.getTime() > dateTime2.getTime();
};

export const formatDate = (date: string | Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(date).toLocaleDateString(undefined, options);
};

export const formatDateTime = (date: string | Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(date).toLocaleString(undefined, options);
};