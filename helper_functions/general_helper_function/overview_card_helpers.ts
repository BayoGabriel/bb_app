// import millify from 'millify'
// import { mainScale, suMainScale } from '../../../utils/RatioScaleFunction'
// import { main_scale, su_main_scale } from '@/utils/ratio_scale_function'

// export const CardMainAmount = (selectedCurrency: any, userData: any) => {
//   const maxAmount = main_scale()
//   return  Number(userData?.balance?.NGN) > maxAmount
//       ? `${millify(Number(userData?.balance?.NGN))}`
//       : userData?.balance?.NGN

// }

// export const SubMainAmount = (selectedCurrency: any, income: any) => {
//   const maxAmount = su_main_scale()

//   return selectedCurrency?.code !== 'NGN'
//     ? Number(income?.data?.income ? income?.data?.income?.toString() : '0') >
//       maxAmount
//       ? `$${millify(
//           Number(income?.data?.income ? income?.data?.income?.toString() : '0')
//         )}`
//       : `$${formatCurrency(
//           income?.data?.income ? income?.data?.income?.toString() : '0'
//         )}`
//     : Number(income?.data?.income ? income?.data?.income?.toString() : '0') >
//       maxAmount
//     ? `₦${millify(
//         Number(income?.data?.income ? income?.data?.income?.toString() : '0')
//       )}`
//     : `₦${formatCurrency(
//         income?.data?.income ? income?.data?.income?.toString() : '0'
//       )}`
// }

// export const SubMainSpentAmount = (selectedCurrency: any, income: any) => {
//   const maxAmount = su_main_scale()

//   return selectedCurrency?.code !== 'NGN'
//     ? Number(income?.data?.income ? income?.data?.spent?.toString() : '0') >
//       maxAmount
//       ? `$${millify(
//           Number(income?.data?.income ? income?.data?.spent?.toString() : '0')
//         )}`
//       : `$${formatCurrency(
//           income?.data?.spent ? income?.data?.spent?.toString() : '0'
//         )}`
//     : Number(income?.data?.income ? income?.data?.spent?.toString() : '0') >
//       maxAmount
//     ? `₦${millify(
//         Number(income?.data?.income ? income?.data?.spent?.toString() : '0')
//       )}`
//     : `₦${formatCurrency(
//         income?.data?.income ? income?.data?.spent?.toString() : '0'
//       )}`
// }
