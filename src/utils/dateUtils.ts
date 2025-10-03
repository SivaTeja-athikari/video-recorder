import moment from 'moment';

export const formatDateTime = (date: Date, format: string = 'YYYY-MM-DD HH:mm') => {
  return moment(date).format(format);
};
