import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { message } from "antd";
import dayjs from "dayjs";

export const exportTransactionsToExcel = (
  transactions = [],
  constants = {}
) => {
  try {
    // ✅ Validate data
    if (!Array.isArray(transactions) || transactions.length === 0) {
      message.warning("No data available to export");
      return;
    }

    const formattedData = transactions?.map((item = {}) => {
      const transactionType =
        Object.entries(constants?.transactionType || {}).find(
          ([, val]) => val === item?.transaction_type
        )?.[0] || "-";

      const paymentStatus =
        Object.entries(constants?.paymentStatus || {}).find(
          ([, val]) => val === item?.payment_status
        )?.[0] || "-";

      const isCredit =
        item?.direction === constants?.direction?.CREDIT;

      const isDebit =
        item?.direction === constants?.direction?.DEBIT;

      return {
        "Mobile Number": item?.user?.mobile || "N/A",

        Name: item?.user?.name || "N/A",

        "Transaction Time": item?.timestamp
          ? dayjs(item.timestamp).format("DD MMM YYYY, hh:mm A")
          : "N/A",

        Type: transactionType,

        Credits: isCredit ? item?.final_amount ?? 0 : "-",

        Debits: isDebit ? item?.final_amount ?? 0 : "-",

        "Final Amount": item?.final_amount ?? 0,

        Status: paymentStatus,
      };
    });

    if (!formattedData.length) {
      message.warning("No data available to export");
      return;
    }

    // ✅ Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    // ✅ Auto column width based on headers
    worksheet["!cols"] = Object.keys(formattedData?.[0] || {}).map(
      () => ({
        wch: 22,
      })
    );

    // ✅ Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Transactions"
    );

    // ✅ Generate file
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, `Transaction_Report_${Date.now()}.xlsx`);

    message.success("Excel exported successfully");
  } catch (error) {
    console.error("Transaction Excel Export Error:", error);
    message.error("Something went wrong while exporting Excel");
  }
};