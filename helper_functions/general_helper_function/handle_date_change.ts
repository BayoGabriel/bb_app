import { handle_date_change_props } from '@/types/general_types/general_type';
import moment from 'moment';
import { Platform } from 'react-native';

const handle_date_change = ({
  type,
  selectedDate,
  setDate,
  setGetDateOne,
  setSendDateOne,
  setOpen,
  setShowDateIndicator,
}: handle_date_change_props) => {
  if (type === 'dismissed') {
    setOpen(false);
    setShowDateIndicator('');
    return;
  }

  if (type === 'set') {
    setDate(selectedDate);

    const formattedDisplayDate = moment(selectedDate).format('DD-MM-YYYY');
    const formattedSendDate = moment(selectedDate).format('YYYY,MM,DD');

    if (Platform.OS === 'android') {
      setGetDateOne(formattedDisplayDate);
      setSendDateOne(formattedSendDate);
      setOpen(false);
      setShowDateIndicator('');
    }
  } else {
    setOpen(false);
    setShowDateIndicator('');
  }
};

export default handle_date_change;
