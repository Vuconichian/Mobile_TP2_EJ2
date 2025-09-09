export const parsePaymentData = (data: string): string => {
  if (data && data.startsWith('PAY:')) {
    const parts = data.substring(4).split('|');
    if (parts.length === 3) {
      const [id, amount, currency] = parts;
      return `ID: ${id}\nMonto: ${amount}\nMoneda: ${currency}`;
    }
  }
  return data;
};