export function numToWords(n) {
  if (!n || isNaN(n)) return '';

  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function h(num) {
    if (num === 0) return '';
    if (num < 20) return ones[num] + ' ';
    if (num < 100) return tens[Math.floor(num / 10)] + ' ' + (num % 10 ? ones[num % 10] + ' ' : '');
    return ones[Math.floor(num / 100)] + '  Hundred ' + (num % 100 ? numWords(num % 100) : '');
  }

  function numWords(num) {
    if (num === 0) return 'Zero';
    let r = '';
    if (Math.floor(num / 10000000)) r += h(Math.floor(num / 10000000)) + 'Crore ';
    if (Math.floor((num % 10000000) / 100000)) r += h(Math.floor((num % 10000000) / 100000)) + 'Lakh ';
    if (Math.floor((num % 100000) / 1000)) r += h(Math.floor((num % 100000) / 1000)) + 'Thousand ';
    if (Math.floor((num % 1000) / 100)) r += h(Math.floor((num % 1000) / 100));
    r += h(num % 100);
    return r.trim();
  }

  return numWords(Math.round(n)) + ' Only';
}
