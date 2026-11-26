const getDateRange = (startDate, endDate, period = "today") => {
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

    case "this_week": {
      const dayOfWeek = now.getDay(); // 0 (Sun) - 6 (Sat)
      const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
      start = new Date(now);
      start.setDate(now.getDate() - diffToMonday);
      start.setHours(0, 0, 0, 0);

      end = new Date(now);
      end.setHours(23, 59, 59, 999);

      break;
    }

    case "this_month": {
      start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

      break;
    }

    case "this_year": {
      start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
      end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);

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
      if (!startDate && !endDate) {
        throw new Error(
          "startDate or endDate is required for custom period"
        );
      }

      start = new Date(startDate || endDate);
      start.setHours(0, 0, 0, 0);

      end = new Date(endDate || startDate);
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