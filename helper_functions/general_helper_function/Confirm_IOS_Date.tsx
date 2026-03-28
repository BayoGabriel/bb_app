import { confirm_ios_date_props } from '@/types/general_types/general_type';
import moment from 'moment';

const Confirm_IOS_Date = ({
  date,
  showDateIndicator,
  setGetDateOne,
  setSendDateOne,
  setOpen,
  setShowDateIndicator,
}: confirm_ios_date_props) => {
  if (!date) return;

  const formattedDisplayDate = moment(date).format('DD-MM-YYYY');
  const formattedSendDate = moment(date).format('YYYY,MM,DD');

  if (showDateIndicator === 'one') {
    setGetDateOne(formattedDisplayDate);
    setSendDateOne(formattedSendDate);
    setOpen(false);
    setShowDateIndicator('');
  }
};

export default Confirm_IOS_Date;
