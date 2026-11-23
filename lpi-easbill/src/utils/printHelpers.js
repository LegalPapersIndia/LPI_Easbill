// Bank section tab dikhao jab Business Settings me koi bhi bank/QR detail bhari ho
export const hasBankDetails = (b) =>
  !!(
    b &&
    (b.accountHolderName ||
      b.bankName ||
      b.accountNumber ||
      b.ifscCode ||
      b.branchName ||
      b.paymentQrCode)
  );

// Bank details sirf wahi documents pe jo customer ko jaate hain (payment lene ke liye)
// "quotation" type hi ab Proforma Invoice hai
export const showsBankDetails = (type) => type === "sales" || type === "quotation";