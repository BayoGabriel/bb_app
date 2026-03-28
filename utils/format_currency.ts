// Function to format the input value as currency
export default function format_currency(value: string) {
  // Ensure value is a number (you might want to add more validation)
  const numericValue = parseFloat(value);
  if (isNaN(numericValue)) {
    return ''; // Invalid input
  }

  // Format the numeric value as currency
  const formattedValue = numericValue.toLocaleString('en-US', {
    style: 'currency',
    currency: 'NGN', // You can customize the currency symbol here
  });

  return formattedValue;
}
