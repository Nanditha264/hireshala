const getDateRange = (startDate, endDate,period = "today") => {
  const now = new Date();

  let start;
  let end;

  switch (period) {
    case "today": {
      start = new Date(now);
      start.setHours(0, 0, 0, 0);

      end = new Date(now);
      end.setHours(23, 59, 59, 999);

      break;
    }

    case "yesterday": {
      start = new Date(now);
      start.setDate(start.getDate() - 1);
      start.setHours(0, 0, 0, 0);

      end = new Date(now);
      end.setDate(end.getDate() - 1);
      end.setHours(23, 59, 59, 999);

      break;
    }

    case "last_month": {
      start = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1,
        0,
        0,
        0,
        0
      );

      end = new Date(
        now.getFullYear(),
        now.getMonth(),
        0,
        23,
        59,
        59,
        999
      );

      break;
    }

    case "last_3_months": {
      start = new Date(
        now.getFullYear(),
        now.getMonth() - 3,
        1,
        0,
        0,
        0,
        0
      );

      end = new Date(
        now.getFullYear(),
        now.getMonth(),
        0,
        23,
        59,
        59,
        999
      );

      break;
    }

    case "custom": {
      if (!startDate || !endDate) {
        throw new Error(
          "startDate and endDate are required for custom period"
        );
      }

      start = new Date(startDate);
      start.setHours(0, 0, 0, 0);

      end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      break;
    }

    default:
      throw new Error(`Invalid period: ${period}`);
  }

  return {
    startDate: start,
    endDate: end,
  };
};

export default getDateRange;