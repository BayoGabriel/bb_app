import { Bank } from '@/types/dashboard_types/bank_type';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

// Create Context
const Bulk_Transfer_Context = createContext<any>(null);

export const Bulk_Transfer_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [transfer_bulk, set_transfer_bulk] = useState([]);

  const contactModalRef = useRef<BottomSheet>(null);

  const userBalance = {
    NGN: 2000,
    USD: 1000,
    verified: true,
    freeTransfers: 0,
  };

  const officeSalaryRef = useRef<BottomSheet>(null);
  const addGroupRef = useRef<BottomSheet>(null);
  const deleteModal = useRef<BottomSheet>(null);
  const deleteAccoumtModal = useRef<BottomSheet>(null);
  const reviewModalRef = useRef<BottomSheetModal>(null);
  const transactionReviewRef = useRef<BottomSheetModal>(null);
  const editModalRef = useRef<BottomSheetModal>(null);
  const bankModalRef = useRef<BottomSheetModal>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [accountNum, setAccountNum] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const [selectedCurrency, setSelectedCurrency] = useState({
    code: 'NGN',
    name: userBalance.NGN,
  });

  const [officeSalary, setOfficeSalary] = useState({
    groupName: '',
    amount: '',
    accountNum: '',
  });

  const [group_input_data, set_group_input_data] = useState({ name: '' });

  const [get_group_id, set_get_group_id] = useState({ id: '' });

  const [get_account_id, set_get_account_id] = useState({ id: '' });

  const [group_account_list, set_group_account_list] = useState([]);

  const [resovled_account_number, set_resovled_account_number] = useState('');

  const [amount, set_amount] = useState('');

  const [description, setDescription] = useState('');

  const [transfer_indicator, set_transfer_indicator] = useState('personal');

  const [bulkTo, setBulkTo] = useState(true);
  const [bank, setBank] = useState<Bank>({ name: '', code: '' });

  const handleOpenBankModal = () => bankModalRef.current?.expand();
  const handleCloseBankModal = () => bankModalRef.current?.close();
  const handleOpenReviewModal = () => reviewModalRef.current?.expand();
  const handleCloseReviewModal = () => reviewModalRef.current?.close();

  const handleOpenOfficeSalary = () => officeSalaryRef.current?.expand();
  const handleCloseOfficeSalary = () => officeSalaryRef.current?.close();
  const handleOpenAddGroup = () => {
    addGroupRef.current?.expand();
  };

  const handleCloseAddGroup = () => addGroupRef.current?.close();
  const openDeleteModal = () => deleteModal.current?.expand();
  const closeDeleteModal = () => deleteModal.current?.close();

  const closeAccountDeleteModal = () => deleteAccoumtModal.current?.close();

  const openEditModal = () => editModalRef.current?.expand();
  const closeEditModal = () => editModalRef.current?.close();
  const openTransactionReviewModal = () =>
    transactionReviewRef.current?.present();
  const closeTransactionReviewModal = () =>
    transactionReviewRef.current?.close();

  const handleInput = (value: string) => {
    setAccountNum(value);
    if (value.length < 10) {
      setShowInfo(false);
    }
  };

  const officeSalaryChange = (name: string, value: string) => {
    setOfficeSalary((pre) => ({ ...pre, [name]: value }));
  };

  const handleGroupName = (val: string) => {
    set_group_input_data((pre) => ({ ...pre, name: val }));
  };

  useEffect(() => {
    handleCloseAddGroup();
  }, []);

  return (
    <Bulk_Transfer_Context.Provider
      value={{
        addGroupRef,
        handleOpenOfficeSalary,
        handleCloseOfficeSalary,
        handleGroupName,
        showInfo,
        setShowInfo,
        accountNum,
        setAccountNum,
        handleInput,
        officeSalaryRef,
        officeSalaryChange,
        officeSalary,
        handleOpenAddGroup,
        handleCloseAddGroup,
        deleteModal,
        deleteAccoumtModal,
        openDeleteModal,
        closeDeleteModal,
        closeAccountDeleteModal,
        isEditing,
        setIsEditing,
        setOfficeSalary,
        selectedCurrency,
        setSelectedCurrency,
        transactionReviewRef,
        openTransactionReviewModal,
        closeTransactionReviewModal,
        openEditModal,
        editModalRef,
        closeEditModal,
        bulkTo,
        setBulkTo,
        bank,
        setBank,
        handleOpenBankModal,
        handleCloseBankModal,
        bankModalRef,
        group_input_data,
        set_group_input_data,
        get_group_id,
        set_get_group_id,
        contactModalRef,
        resovled_account_number,
        set_resovled_account_number,
        amount,
        set_amount,
        group_account_list,
        set_group_account_list,
        get_account_id,
        set_get_account_id,
        transfer_bulk,
        set_transfer_bulk,
        reviewModalRef,
        handleOpenReviewModal,
        handleCloseReviewModal,
        description,
        setDescription,

        transfer_indicator,
        set_transfer_indicator,
      }}
    >
      {children}
    </Bulk_Transfer_Context.Provider>
  );
};

// Hook to access modal context
export const use_Bulk_Transfer_Context_Modal_Handler = () => {
  const context = useContext(Bulk_Transfer_Context);
  if (!context) {
    throw new Error(
      'use_Bulk_Transfer_Context_Modal_Handler must be used within a Bulk_Transfer_Provider',
    );
  }
  return context;
};
