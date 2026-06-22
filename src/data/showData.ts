
// This file contains the data for our Broadway shows
// Since we can't directly access Google Sheets, I'm creating a static dataset with sample values
// These would be replaced with actual data from the spreadsheets

export interface ShowData {
  id: string;
  name: string;
  color?: string;
  type: 'success' | 'failure';
  averageWeeklyGross: number;
  highestGrossingWeek: {
    date: string;
    amount: number;
  };
  lowestGrossingWeek: {
    date: string;
    amount: number;
  };
  averageTicketPrice: number;
  averageCapacity: number;
  weeklyGrosses: {
    week: string;
    week_ending?: string;
    gross: number;
  }[];
}

export const shows: ShowData[] = [
  {
    "id": "the-capeman",
    "name": "The Capeman",
    "type": "failure",
    "averageWeeklyGross": 483602.0,
    "highestGrossingWeek": {
      "date": "December 1997",
      "amount": 674450.0
    },
    "lowestGrossingWeek": {
      "date": "March 1998",
      "amount": 377729.0
    },
    "averageTicketPrice": 51.95,
    "averageCapacity": 0.76,
    "weeklyGrosses": [
      {
        "week": "W28",
        "week_ending": "1997-12-14",
        "gross": 577846.0
      },
      {
        "week": "W29",
        "week_ending": "1997-12-21",
        "gross": 507966.0
      },
      {
        "week": "W30",
        "week_ending": "1997-12-28",
        "gross": 674450.0
      },
      {
        "week": "W31",
        "week_ending": "1998-01-04",
        "gross": 647988.0
      },
      {
        "week": "W34",
        "week_ending": "1998-01-25",
        "gross": 385482.0
      },
      {
        "week": "W35",
        "week_ending": "1998-02-01",
        "gross": 393456.0
      },
      {
        "week": "W36",
        "week_ending": "1998-02-08",
        "gross": 474444.0
      },
      {
        "week": "W37",
        "week_ending": "1998-02-15",
        "gross": 491743.0
      },
      {
        "week": "W38",
        "week_ending": "1998-02-22",
        "gross": 475077.0
      },
      {
        "week": "W39",
        "week_ending": "1998-03-01",
        "gross": 404690.0
      },
      {
        "week": "W40",
        "week_ending": "1998-03-08",
        "gross": 377729.0
      },
      {
        "week": "W41",
        "week_ending": "1998-03-15",
        "gross": 399464.0
      },
      {
        "week": "W42",
        "week_ending": "1998-03-22",
        "gross": 452080.0
      },
      {
        "week": "W43",
        "week_ending": "1998-03-29",
        "gross": 508007.0
      }
    ]
  },
  {
    "id": "king-kong",
    "name": "King Kong",
    "type": "failure",
    "averageWeeklyGross": 814332.0,
    "highestGrossingWeek": {
      "date": "December 2018",
      "amount": 1847782.0
    },
    "lowestGrossingWeek": {
      "date": "March 2019",
      "amount": 566245.0
    },
    "averageTicketPrice": 78.47,
    "averageCapacity": 0.74,
    "weeklyGrosses": [
      {
        "week": "W24",
        "week_ending": "2018-11-11",
        "gross": 915800.41
      },
      {
        "week": "W25",
        "week_ending": "2018-11-18",
        "gross": 1018560.75
      },
      {
        "week": "W26",
        "week_ending": "2018-11-25",
        "gross": 1203258.75
      },
      {
        "week": "W27",
        "week_ending": "2018-12-02",
        "gross": 943849.75
      },
      {
        "week": "W28",
        "week_ending": "2018-12-09",
        "gross": 1063913.75
      },
      {
        "week": "W29",
        "week_ending": "2018-12-16",
        "gross": 1001532.8
      },
      {
        "week": "W30",
        "week_ending": "2018-12-23",
        "gross": 1114273.75
      },
      {
        "week": "W31",
        "week_ending": "2018-12-30",
        "gross": 1847782.02
      },
      {
        "week": "W32",
        "week_ending": "2019-01-06",
        "gross": 799952.08
      },
      {
        "week": "W33",
        "week_ending": "2019-01-13",
        "gross": 755706.0
      },
      {
        "week": "W34",
        "week_ending": "2019-01-20",
        "gross": 710009.65
      },
      {
        "week": "W35",
        "week_ending": "2019-01-27",
        "gross": 811776.7
      },
      {
        "week": "W36",
        "week_ending": "2019-02-03",
        "gross": 650580.71
      },
      {
        "week": "W37",
        "week_ending": "2019-02-10",
        "gross": 724935.43
      },
      {
        "week": "W38",
        "week_ending": "2019-02-17",
        "gross": 796282.9
      },
      {
        "week": "W39",
        "week_ending": "2019-02-24",
        "gross": 769000.85
      },
      {
        "week": "W40",
        "week_ending": "2019-03-03",
        "gross": 566244.88
      },
      {
        "week": "W41",
        "week_ending": "2019-03-10",
        "gross": 666973.92
      },
      {
        "week": "W42",
        "week_ending": "2019-03-17",
        "gross": 741398.51
      },
      {
        "week": "W43",
        "week_ending": "2019-03-24",
        "gross": 802074.24
      },
      {
        "week": "W44",
        "week_ending": "2019-03-31",
        "gross": 788044.47
      },
      {
        "week": "W45",
        "week_ending": "2019-04-07",
        "gross": 688781.52
      },
      {
        "week": "W46",
        "week_ending": "2019-04-14",
        "gross": 853393.92
      },
      {
        "week": "W47",
        "week_ending": "2019-04-21",
        "gross": 986113.48
      },
      {
        "week": "W48",
        "week_ending": "2019-04-28",
        "gross": 807054.96
      },
      {
        "week": "W49",
        "week_ending": "2019-05-05",
        "gross": 620396.58
      },
      {
        "week": "W50",
        "week_ending": "2019-05-12",
        "gross": 619539.98
      },
      {
        "week": "W51",
        "week_ending": "2019-05-19",
        "gross": 599964.15
      },
      {
        "week": "W52",
        "week_ending": "2019-05-26",
        "gross": 700003.74
      },
      {
        "week": "W1",
        "week_ending": "2019-06-02",
        "gross": 682451.58
      },
      {
        "week": "W2",
        "week_ending": "2019-06-09",
        "gross": 688827.0
      },
      {
        "week": "W3",
        "week_ending": "2019-06-16",
        "gross": 787654.5
      },
      {
        "week": "W4",
        "week_ending": "2019-06-23",
        "gross": 782914.31
      },
      {
        "week": "W5",
        "week_ending": "2019-06-30",
        "gross": 692975.66
      },
      {
        "week": "W6",
        "week_ending": "2019-07-07",
        "gross": 666542.57
      },
      {
        "week": "W7",
        "week_ending": "2019-07-14",
        "gross": 626114.5
      },
      {
        "week": "W8",
        "week_ending": "2019-07-21",
        "gross": 766092.25
      },
      {
        "week": "W9",
        "week_ending": "2019-07-28",
        "gross": 775856.25
      },
      {
        "week": "W10",
        "week_ending": "2019-08-04",
        "gross": 779522.31
      },
      {
        "week": "W11",
        "week_ending": "2019-08-11",
        "gross": 725499.57
      },
      {
        "week": "W12",
        "week_ending": "2019-08-18",
        "gross": 845976.15
      }
    ]
  },
  {
    "id": "spider-man-turn-off-the-dark",
    "name": "Spider-Man Turn Off the Dark",
    "type": "failure",
    "averageWeeklyGross": 1354845.0,
    "highestGrossingWeek": {
      "date": "January 2012",
      "amount": 2941794.0
    },
    "lowestGrossingWeek": {
      "date": "September 2013",
      "amount": 621960.0
    },
    "averageTicketPrice": 101.62,
    "averageCapacity": 0.87,
    "weeklyGrosses": [
      {
        "week": "W32",
        "week_ending": "2011-01-02",
        "gross": 1880833.0
      },
      {
        "week": "W33",
        "week_ending": "2011-01-09",
        "gross": 1588514.0
      },
      {
        "week": "W35",
        "week_ending": "2011-01-23",
        "gross": 1338162.0
      },
      {
        "week": "W36",
        "week_ending": "2011-01-30",
        "gross": 1293098.0
      },
      {
        "week": "W37",
        "week_ending": "2011-02-06",
        "gross": 1297283.0
      },
      {
        "week": "W38",
        "week_ending": "2011-02-13",
        "gross": 1330014.0
      },
      {
        "week": "W39",
        "week_ending": "2011-02-20",
        "gross": 1476828.0
      },
      {
        "week": "W40",
        "week_ending": "2011-02-27",
        "gross": 1559341.0
      },
      {
        "week": "W41",
        "week_ending": "2011-03-06",
        "gross": 1281776.0
      },
      {
        "week": "W42",
        "week_ending": "2011-03-13",
        "gross": 1360683.0
      },
      {
        "week": "W43",
        "week_ending": "2011-03-20",
        "gross": 1405868.0
      },
      {
        "week": "W44",
        "week_ending": "2011-03-27",
        "gross": 1517600.0
      },
      {
        "week": "W45",
        "week_ending": "2011-04-03",
        "gross": 1387356.0
      },
      {
        "week": "W46",
        "week_ending": "2011-04-10",
        "gross": 1285912.0
      },
      {
        "week": "W47",
        "week_ending": "2011-04-17",
        "gross": 1381937.0
      },
      {
        "week": "W52",
        "week_ending": "2011-05-22",
        "gross": 1260794.0
      },
      {
        "week": "W53",
        "week_ending": "2011-05-29",
        "gross": 1323651.0
      },
      {
        "week": "W1",
        "week_ending": "2011-06-05",
        "gross": 1150208.0
      },
      {
        "week": "W2",
        "week_ending": "2011-06-12",
        "gross": 1210619.0
      },
      {
        "week": "W3",
        "week_ending": "2011-06-19",
        "gross": 1270862.0
      },
      {
        "week": "W4",
        "week_ending": "2011-06-26",
        "gross": 1702866.0
      },
      {
        "week": "W5",
        "week_ending": "2011-07-03",
        "gross": 1690103.0
      },
      {
        "week": "W6",
        "week_ending": "2011-07-10",
        "gross": 1705892.0
      },
      {
        "week": "W7",
        "week_ending": "2011-07-17",
        "gross": 1698775.0
      },
      {
        "week": "W8",
        "week_ending": "2011-07-24",
        "gross": 1811432.0
      },
      {
        "week": "W9",
        "week_ending": "2011-07-31",
        "gross": 1801501.0
      },
      {
        "week": "W10",
        "week_ending": "2011-08-07",
        "gross": 1738322.0
      },
      {
        "week": "W11",
        "week_ending": "2011-08-14",
        "gross": 1722074.0
      },
      {
        "week": "W12",
        "week_ending": "2011-08-21",
        "gross": 1567344.0
      },
      {
        "week": "W14",
        "week_ending": "2011-09-04",
        "gross": 1503442.0
      },
      {
        "week": "W15",
        "week_ending": "2011-09-11",
        "gross": 1197278.0
      },
      {
        "week": "W16",
        "week_ending": "2011-09-18",
        "gross": 1231589.0
      },
      {
        "week": "W17",
        "week_ending": "2011-09-25",
        "gross": 1269403.0
      },
      {
        "week": "W18",
        "week_ending": "2011-10-02",
        "gross": 1324204.0
      },
      {
        "week": "W19",
        "week_ending": "2011-10-09",
        "gross": 1464858.0
      },
      {
        "week": "W20",
        "week_ending": "2011-10-16",
        "gross": 1574705.0
      },
      {
        "week": "W21",
        "week_ending": "2011-10-23",
        "gross": 1502153.0
      },
      {
        "week": "W22",
        "week_ending": "2011-10-30",
        "gross": 1370573.0
      },
      {
        "week": "W23",
        "week_ending": "2011-11-06",
        "gross": 1419223.0
      },
      {
        "week": "W24",
        "week_ending": "2011-11-13",
        "gross": 1502779.0
      },
      {
        "week": "W25",
        "week_ending": "2011-11-20",
        "gross": 1304416.0
      },
      {
        "week": "W26",
        "week_ending": "2011-11-27",
        "gross": 2070196.0
      },
      {
        "week": "W27",
        "week_ending": "2011-12-04",
        "gross": 1385685.0
      },
      {
        "week": "W28",
        "week_ending": "2011-12-11",
        "gross": 1505520.0
      },
      {
        "week": "W29",
        "week_ending": "2011-12-18",
        "gross": 1460570.0
      },
      {
        "week": "W30",
        "week_ending": "2011-12-25",
        "gross": 1759850.0
      },
      {
        "week": "W31",
        "week_ending": "2012-01-01",
        "gross": 2941794.0
      },
      {
        "week": "W32",
        "week_ending": "2012-01-08",
        "gross": 1721734.0
      },
      {
        "week": "W33",
        "week_ending": "2012-01-15",
        "gross": 1436957.0
      },
      {
        "week": "W34",
        "week_ending": "2012-01-22",
        "gross": 1433241.0
      },
      {
        "week": "W35",
        "week_ending": "2012-01-29",
        "gross": 1417922.0
      },
      {
        "week": "W36",
        "week_ending": "2012-02-05",
        "gross": 1268002.0
      },
      {
        "week": "W37",
        "week_ending": "2012-02-12",
        "gross": 1378970.0
      },
      {
        "week": "W38",
        "week_ending": "2012-02-19",
        "gross": 1709139.0
      },
      {
        "week": "W39",
        "week_ending": "2012-02-26",
        "gross": 1643155.0
      },
      {
        "week": "W40",
        "week_ending": "2012-03-04",
        "gross": 1263936.0
      },
      {
        "week": "W41",
        "week_ending": "2012-03-11",
        "gross": 1300006.0
      },
      {
        "week": "W42",
        "week_ending": "2012-03-18",
        "gross": 1578215.0
      },
      {
        "week": "W43",
        "week_ending": "2012-03-25",
        "gross": 1500067.0
      },
      {
        "week": "W44",
        "week_ending": "2012-04-01",
        "gross": 1519872.0
      },
      {
        "week": "W45",
        "week_ending": "2012-04-08",
        "gross": 2010621.0
      },
      {
        "week": "W46",
        "week_ending": "2012-04-15",
        "gross": 1836418.0
      },
      {
        "week": "W47",
        "week_ending": "2012-04-22",
        "gross": 1442773.0
      },
      {
        "week": "W48",
        "week_ending": "2012-04-29",
        "gross": 1371737.0
      },
      {
        "week": "W49",
        "week_ending": "2012-05-06",
        "gross": 1286567.0
      },
      {
        "week": "W50",
        "week_ending": "2012-05-13",
        "gross": 1218638.0
      },
      {
        "week": "W51",
        "week_ending": "2012-05-20",
        "gross": 1377399.0
      },
      {
        "week": "W52",
        "week_ending": "2012-05-27",
        "gross": 1506692.0
      },
      {
        "week": "W1",
        "week_ending": "2012-06-03",
        "gross": 1242960.0
      },
      {
        "week": "W2",
        "week_ending": "2012-06-10",
        "gross": 1489655.0
      },
      {
        "week": "W3",
        "week_ending": "2012-06-17",
        "gross": 1584513.0
      },
      {
        "week": "W4",
        "week_ending": "2012-06-24",
        "gross": 1609734.0
      },
      {
        "week": "W5",
        "week_ending": "2012-07-01",
        "gross": 1608683.0
      },
      {
        "week": "W6",
        "week_ending": "2012-07-08",
        "gross": 1690296.0
      },
      {
        "week": "W7",
        "week_ending": "2012-07-15",
        "gross": 1738983.0
      },
      {
        "week": "W8",
        "week_ending": "2012-07-22",
        "gross": 1770424.0
      },
      {
        "week": "W9",
        "week_ending": "2012-07-29",
        "gross": 1768619.0
      },
      {
        "week": "W10",
        "week_ending": "2012-08-05",
        "gross": 1705189.0
      },
      {
        "week": "W11",
        "week_ending": "2012-08-12",
        "gross": 1691184.0
      },
      {
        "week": "W12",
        "week_ending": "2012-08-19",
        "gross": 1542699.0
      },
      {
        "week": "W13",
        "week_ending": "2012-08-26",
        "gross": 1396354.0
      },
      {
        "week": "W14",
        "week_ending": "2012-09-02",
        "gross": 1430429.0
      },
      {
        "week": "W15",
        "week_ending": "2012-09-09",
        "gross": 1204959.0
      },
      {
        "week": "W16",
        "week_ending": "2012-09-16",
        "gross": 1222322.0
      },
      {
        "week": "W17",
        "week_ending": "2012-09-23",
        "gross": 1113184.0
      },
      {
        "week": "W18",
        "week_ending": "2012-09-30",
        "gross": 1159061.0
      },
      {
        "week": "W19",
        "week_ending": "2012-10-07",
        "gross": 1291290.0
      },
      {
        "week": "W20",
        "week_ending": "2012-10-14",
        "gross": 1306682.0
      },
      {
        "week": "W21",
        "week_ending": "2012-10-21",
        "gross": 1321997.0
      },
      {
        "week": "W22",
        "week_ending": "2012-10-28",
        "gross": 1047792.0
      },
      {
        "week": "W24",
        "week_ending": "2012-11-11",
        "gross": 1077972.0
      },
      {
        "week": "W25",
        "week_ending": "2012-11-18",
        "gross": 1112179.0
      },
      {
        "week": "W26",
        "week_ending": "2012-11-25",
        "gross": 1779777.0
      },
      {
        "week": "W27",
        "week_ending": "2012-12-02",
        "gross": 1098685.0
      },
      {
        "week": "W28",
        "week_ending": "2012-12-09",
        "gross": 1219093.0
      },
      {
        "week": "W29",
        "week_ending": "2012-12-16",
        "gross": 1121302.0
      },
      {
        "week": "W30",
        "week_ending": "2012-12-23",
        "gross": 1471237.0
      },
      {
        "week": "W31",
        "week_ending": "2012-12-30",
        "gross": 2716990.0
      },
      {
        "week": "W32",
        "week_ending": "2013-01-06",
        "gross": 1636789.0
      },
      {
        "week": "W33",
        "week_ending": "2013-01-13",
        "gross": 1129755.0
      },
      {
        "week": "W34",
        "week_ending": "2013-01-20",
        "gross": 1266814.0
      },
      {
        "week": "W35",
        "week_ending": "2013-01-27",
        "gross": 1091830.0
      },
      {
        "week": "W36",
        "week_ending": "2013-02-03",
        "gross": 1008402.0
      },
      {
        "week": "W37",
        "week_ending": "2013-02-10",
        "gross": 1002910.0
      },
      {
        "week": "W38",
        "week_ending": "2013-02-17",
        "gross": 1342250.0
      },
      {
        "week": "W39",
        "week_ending": "2013-02-24",
        "gross": 1212082.0
      },
      {
        "week": "W40",
        "week_ending": "2013-03-03",
        "gross": 1007796.0
      },
      {
        "week": "W41",
        "week_ending": "2013-03-10",
        "gross": 1023945.0
      },
      {
        "week": "W42",
        "week_ending": "2013-03-17",
        "gross": 1264081.0
      },
      {
        "week": "W43",
        "week_ending": "2013-03-24",
        "gross": 1160466.0
      },
      {
        "week": "W44",
        "week_ending": "2013-03-31",
        "gross": 1878326.0
      },
      {
        "week": "W45",
        "week_ending": "2013-04-07",
        "gross": 1409174.0
      },
      {
        "week": "W46",
        "week_ending": "2013-04-14",
        "gross": 1010086.0
      },
      {
        "week": "W47",
        "week_ending": "2013-04-21",
        "gross": 1060466.0
      },
      {
        "week": "W48",
        "week_ending": "2013-04-28",
        "gross": 1033279.0
      },
      {
        "week": "W49",
        "week_ending": "2013-05-05",
        "gross": 1002169.0
      },
      {
        "week": "W50",
        "week_ending": "2013-05-12",
        "gross": 1002757.0
      },
      {
        "week": "W51",
        "week_ending": "2013-05-19",
        "gross": 1032689.0
      },
      {
        "week": "W52",
        "week_ending": "2013-05-26",
        "gross": 1257780.0
      },
      {
        "week": "W1",
        "week_ending": "2013-06-02",
        "gross": 1040596.0
      },
      {
        "week": "W2",
        "week_ending": "2013-06-09",
        "gross": 1034228.0
      },
      {
        "week": "W3",
        "week_ending": "2013-06-16",
        "gross": 1217333.0
      },
      {
        "week": "W4",
        "week_ending": "2013-06-23",
        "gross": 1180826.0
      },
      {
        "week": "W5",
        "week_ending": "2013-06-30",
        "gross": 1186764.0
      },
      {
        "week": "W6",
        "week_ending": "2013-07-07",
        "gross": 1295190.0
      },
      {
        "week": "W7",
        "week_ending": "2013-07-14",
        "gross": 1304956.0
      },
      {
        "week": "W8",
        "week_ending": "2013-07-21",
        "gross": 1277702.0
      },
      {
        "week": "W9",
        "week_ending": "2013-07-28",
        "gross": 1395940.0
      },
      {
        "week": "W10",
        "week_ending": "2013-08-04",
        "gross": 1295262.0
      },
      {
        "week": "W11",
        "week_ending": "2013-08-11",
        "gross": 1106734.0
      },
      {
        "week": "W12",
        "week_ending": "2013-08-18",
        "gross": 1025358.0
      },
      {
        "week": "W13",
        "week_ending": "2013-08-25",
        "gross": 966952.0
      },
      {
        "week": "W14",
        "week_ending": "2013-09-01",
        "gross": 969849.0
      },
      {
        "week": "W15",
        "week_ending": "2013-09-08",
        "gross": 790714.0
      },
      {
        "week": "W16",
        "week_ending": "2013-09-15",
        "gross": 731212.0
      },
      {
        "week": "W17",
        "week_ending": "2013-09-22",
        "gross": 718957.0
      },
      {
        "week": "W18",
        "week_ending": "2013-09-29",
        "gross": 621960.0
      },
      {
        "week": "W19",
        "week_ending": "2013-10-06",
        "gross": 654748.0
      },
      {
        "week": "W20",
        "week_ending": "2013-10-13",
        "gross": 956929.0
      },
      {
        "week": "W21",
        "week_ending": "2013-10-20",
        "gross": 856976.0
      },
      {
        "week": "W22",
        "week_ending": "2013-10-27",
        "gross": 789538.0
      },
      {
        "week": "W23",
        "week_ending": "2013-11-03",
        "gross": 801830.0
      },
      {
        "week": "W24",
        "week_ending": "2013-11-10",
        "gross": 810162.0
      },
      {
        "week": "W25",
        "week_ending": "2013-11-17",
        "gross": 742595.0
      },
      {
        "week": "W26",
        "week_ending": "2013-11-24",
        "gross": 766811.0
      },
      {
        "week": "W27",
        "week_ending": "2013-12-01",
        "gross": 1418373.0
      },
      {
        "week": "W28",
        "week_ending": "2013-12-08",
        "gross": 987825.0
      },
      {
        "week": "W29",
        "week_ending": "2013-12-15",
        "gross": 1054823.0
      },
      {
        "week": "W30",
        "week_ending": "2013-12-22",
        "gross": 1203125.0
      },
      {
        "week": "W31",
        "week_ending": "2013-12-29",
        "gross": 2176436.0
      },
      {
        "week": "W32",
        "week_ending": "2014-01-05",
        "gross": 1782904.0
      }
    ]
  },
  {
    "id": "the-lion-king",
    "name": "The Lion King",
    "type": "success",
    "averageWeeklyGross": 1445379.0,
    "highestGrossingWeek": {
      "date": "December 2018",
      "amount": 3696974.0
    },
    "lowestGrossingWeek": {
      "date": "October 1997",
      "amount": 630828.0
    },
    "averageTicketPrice": 107.4,
    "averageCapacity": 0.98,
    "weeklyGrosses": [
      {
        "week": "W20",
        "week_ending": "1997-10-19",
        "gross": 630828.0
      },
      {
        "week": "W21",
        "week_ending": "1997-10-26",
        "gross": 724213.0
      },
      {
        "week": "W22",
        "week_ending": "1997-11-02",
        "gross": 670304.0
      },
      {
        "week": "W23",
        "week_ending": "1997-11-09",
        "gross": 754386.0
      },
      {
        "week": "W24",
        "week_ending": "1997-11-16",
        "gross": 644121.0
      },
      {
        "week": "W25",
        "week_ending": "1997-11-23",
        "gross": 756492.0
      },
      {
        "week": "W26",
        "week_ending": "1997-11-30",
        "gross": 810968.0
      },
      {
        "week": "W27",
        "week_ending": "1997-12-07",
        "gross": 796753.0
      },
      {
        "week": "W28",
        "week_ending": "1997-12-14",
        "gross": 793589.0
      },
      {
        "week": "W29",
        "week_ending": "1997-12-21",
        "gross": 798660.0
      },
      {
        "week": "W30",
        "week_ending": "1997-12-28",
        "gross": 873877.0
      },
      {
        "week": "W31",
        "week_ending": "1998-01-04",
        "gross": 850663.0
      },
      {
        "week": "W32",
        "week_ending": "1998-01-11",
        "gross": 800239.0
      },
      {
        "week": "W33",
        "week_ending": "1998-01-18",
        "gross": 797481.0
      },
      {
        "week": "W34",
        "week_ending": "1998-01-25",
        "gross": 802440.0
      },
      {
        "week": "W35",
        "week_ending": "1998-02-01",
        "gross": 801929.0
      },
      {
        "week": "W36",
        "week_ending": "1998-02-08",
        "gross": 798506.0
      },
      {
        "week": "W37",
        "week_ending": "1998-02-15",
        "gross": 799732.0
      },
      {
        "week": "W38",
        "week_ending": "1998-02-22",
        "gross": 802273.0
      },
      {
        "week": "W39",
        "week_ending": "1998-03-01",
        "gross": 798182.0
      },
      {
        "week": "W40",
        "week_ending": "1998-03-08",
        "gross": 804279.0
      },
      {
        "week": "W41",
        "week_ending": "1998-03-15",
        "gross": 799203.0
      },
      {
        "week": "W42",
        "week_ending": "1998-03-22",
        "gross": 800528.0
      },
      {
        "week": "W43",
        "week_ending": "1998-03-29",
        "gross": 805082.0
      },
      {
        "week": "W44",
        "week_ending": "1998-04-05",
        "gross": 808447.0
      },
      {
        "week": "W45",
        "week_ending": "1998-04-12",
        "gross": 814406.0
      },
      {
        "week": "W46",
        "week_ending": "1998-04-19",
        "gross": 802568.0
      },
      {
        "week": "W47",
        "week_ending": "1998-04-26",
        "gross": 803935.0
      },
      {
        "week": "W48",
        "week_ending": "1998-05-03",
        "gross": 802938.0
      },
      {
        "week": "W49",
        "week_ending": "1998-05-10",
        "gross": 800983.0
      },
      {
        "week": "W50",
        "week_ending": "1998-05-17",
        "gross": 804308.0
      },
      {
        "week": "W51",
        "week_ending": "1998-05-24",
        "gross": 805954.0
      },
      {
        "week": "W52",
        "week_ending": "1998-05-31",
        "gross": 803183.0
      },
      {
        "week": "W1",
        "week_ending": "1998-06-07",
        "gross": 805676.0
      },
      {
        "week": "W2",
        "week_ending": "1998-06-14",
        "gross": 807614.0
      },
      {
        "week": "W3",
        "week_ending": "1998-06-21",
        "gross": 813300.0
      },
      {
        "week": "W4",
        "week_ending": "1998-06-28",
        "gross": 812324.0
      },
      {
        "week": "W5",
        "week_ending": "1998-07-05",
        "gross": 753653.0
      },
      {
        "week": "W6",
        "week_ending": "1998-07-12",
        "gross": 814589.0
      },
      {
        "week": "W7",
        "week_ending": "1998-07-19",
        "gross": 811551.0
      },
      {
        "week": "W8",
        "week_ending": "1998-07-26",
        "gross": 813166.0
      },
      {
        "week": "W9",
        "week_ending": "1998-08-02",
        "gross": 818535.0
      },
      {
        "week": "W10",
        "week_ending": "1998-08-09",
        "gross": 816377.0
      },
      {
        "week": "W11",
        "week_ending": "1998-08-16",
        "gross": 818561.0
      },
      {
        "week": "W12",
        "week_ending": "1998-08-23",
        "gross": 818863.0
      },
      {
        "week": "W13",
        "week_ending": "1998-08-30",
        "gross": 824408.0
      },
      {
        "week": "W14",
        "week_ending": "1998-09-06",
        "gross": 822329.0
      },
      {
        "week": "W15",
        "week_ending": "1998-09-13",
        "gross": 819025.0
      },
      {
        "week": "W16",
        "week_ending": "1998-09-20",
        "gross": 931077.0
      },
      {
        "week": "W17",
        "week_ending": "1998-09-27",
        "gross": 820589.0
      },
      {
        "week": "W18",
        "week_ending": "1998-10-04",
        "gross": 823434.0
      },
      {
        "week": "W19",
        "week_ending": "1998-10-11",
        "gross": 826495.0
      },
      {
        "week": "W20",
        "week_ending": "1998-10-18",
        "gross": 819282.0
      },
      {
        "week": "W21",
        "week_ending": "1998-10-25",
        "gross": 822182.0
      },
      {
        "week": "W22",
        "week_ending": "1998-11-01",
        "gross": 823426.0
      },
      {
        "week": "W23",
        "week_ending": "1998-11-08",
        "gross": 825130.0
      },
      {
        "week": "W24",
        "week_ending": "1998-11-15",
        "gross": 820156.0
      },
      {
        "week": "W25",
        "week_ending": "1998-11-22",
        "gross": 821097.0
      },
      {
        "week": "W26",
        "week_ending": "1998-11-29",
        "gross": 846977.0
      },
      {
        "week": "W27",
        "week_ending": "1998-12-06",
        "gross": 822221.0
      },
      {
        "week": "W28",
        "week_ending": "1998-12-13",
        "gross": 933996.0
      },
      {
        "week": "W29",
        "week_ending": "1998-12-20",
        "gross": 828521.0
      },
      {
        "week": "W30",
        "week_ending": "1998-12-27",
        "gross": 981588.0
      },
      {
        "week": "W31",
        "week_ending": "1999-01-03",
        "gross": 989132.0
      },
      {
        "week": "W32",
        "week_ending": "1999-01-10",
        "gross": 840619.0
      },
      {
        "week": "W33",
        "week_ending": "1999-01-17",
        "gross": 835021.0
      },
      {
        "week": "W34",
        "week_ending": "1999-01-24",
        "gross": 842989.0
      },
      {
        "week": "W35",
        "week_ending": "1999-01-31",
        "gross": 841484.0
      },
      {
        "week": "W36",
        "week_ending": "1999-02-07",
        "gross": 844634.0
      },
      {
        "week": "W37",
        "week_ending": "1999-02-14",
        "gross": 844483.0
      },
      {
        "week": "W38",
        "week_ending": "1999-02-21",
        "gross": 843721.0
      },
      {
        "week": "W39",
        "week_ending": "1999-02-28",
        "gross": 847230.0
      },
      {
        "week": "W40",
        "week_ending": "1999-03-07",
        "gross": 843978.0
      },
      {
        "week": "W41",
        "week_ending": "1999-03-14",
        "gross": 848099.0
      },
      {
        "week": "W42",
        "week_ending": "1999-03-21",
        "gross": 851059.0
      },
      {
        "week": "W43",
        "week_ending": "1999-03-28",
        "gross": 843815.0
      },
      {
        "week": "W44",
        "week_ending": "1999-04-04",
        "gross": 851585.0
      },
      {
        "week": "W45",
        "week_ending": "1999-04-11",
        "gross": 844159.0
      },
      {
        "week": "W46",
        "week_ending": "1999-04-18",
        "gross": 846833.0
      },
      {
        "week": "W47",
        "week_ending": "1999-04-25",
        "gross": 845483.0
      },
      {
        "week": "W48",
        "week_ending": "1999-05-02",
        "gross": 854622.0
      },
      {
        "week": "W49",
        "week_ending": "1999-05-09",
        "gross": 855643.0
      },
      {
        "week": "W50",
        "week_ending": "1999-05-16",
        "gross": 858808.0
      },
      {
        "week": "W51",
        "week_ending": "1999-05-23",
        "gross": 861315.0
      },
      {
        "week": "W52",
        "week_ending": "1999-05-30",
        "gross": 864679.0
      },
      {
        "week": "W1",
        "week_ending": "1999-06-06",
        "gross": 855748.0
      },
      {
        "week": "W2",
        "week_ending": "1999-06-13",
        "gross": 854935.0
      },
      {
        "week": "W3",
        "week_ending": "1999-06-20",
        "gross": 860234.0
      },
      {
        "week": "W4",
        "week_ending": "1999-06-27",
        "gross": 862783.0
      },
      {
        "week": "W5",
        "week_ending": "1999-07-04",
        "gross": 820679.0
      },
      {
        "week": "W6",
        "week_ending": "1999-07-11",
        "gross": 869539.0
      },
      {
        "week": "W7",
        "week_ending": "1999-07-18",
        "gross": 881271.0
      },
      {
        "week": "W8",
        "week_ending": "1999-07-25",
        "gross": 869974.0
      },
      {
        "week": "W9",
        "week_ending": "1999-08-01",
        "gross": 869372.0
      },
      {
        "week": "W10",
        "week_ending": "1999-08-08",
        "gross": 878976.0
      },
      {
        "week": "W11",
        "week_ending": "1999-08-15",
        "gross": 869230.0
      },
      {
        "week": "W12",
        "week_ending": "1999-08-22",
        "gross": 866065.0
      },
      {
        "week": "W13",
        "week_ending": "1999-08-29",
        "gross": 875926.0
      },
      {
        "week": "W14",
        "week_ending": "1999-09-05",
        "gross": 875772.0
      },
      {
        "week": "W15",
        "week_ending": "1999-09-12",
        "gross": 880717.0
      },
      {
        "week": "W16",
        "week_ending": "1999-09-19",
        "gross": 876449.0
      },
      {
        "week": "W17",
        "week_ending": "1999-09-26",
        "gross": 885051.0
      },
      {
        "week": "W18",
        "week_ending": "1999-10-03",
        "gross": 886261.0
      },
      {
        "week": "W19",
        "week_ending": "1999-10-10",
        "gross": 885627.0
      },
      {
        "week": "W20",
        "week_ending": "1999-10-17",
        "gross": 889473.0
      },
      {
        "week": "W21",
        "week_ending": "1999-10-24",
        "gross": 888071.0
      },
      {
        "week": "W22",
        "week_ending": "1999-10-31",
        "gross": 896172.0
      },
      {
        "week": "W23",
        "week_ending": "1999-11-07",
        "gross": 913819.0
      },
      {
        "week": "W24",
        "week_ending": "1999-11-14",
        "gross": 910038.0
      },
      {
        "week": "W25",
        "week_ending": "1999-11-21",
        "gross": 1033988.0
      },
      {
        "week": "W26",
        "week_ending": "1999-11-28",
        "gross": 938722.0
      },
      {
        "week": "W27",
        "week_ending": "1999-12-05",
        "gross": 913871.0
      },
      {
        "week": "W28",
        "week_ending": "1999-12-12",
        "gross": 910025.0
      },
      {
        "week": "W29",
        "week_ending": "1999-12-19",
        "gross": 914053.0
      },
      {
        "week": "W30",
        "week_ending": "1999-12-26",
        "gross": 1060162.0
      },
      {
        "week": "W31",
        "week_ending": "2000-01-02",
        "gross": 1073188.0
      },
      {
        "week": "W32",
        "week_ending": "2000-01-09",
        "gross": 927843.0
      },
      {
        "week": "W33",
        "week_ending": "2000-01-16",
        "gross": 929752.0
      },
      {
        "week": "W34",
        "week_ending": "2000-01-23",
        "gross": 930450.0
      },
      {
        "week": "W35",
        "week_ending": "2000-01-30",
        "gross": 931178.0
      },
      {
        "week": "W36",
        "week_ending": "2000-02-06",
        "gross": 937552.0
      },
      {
        "week": "W37",
        "week_ending": "2000-02-13",
        "gross": 938336.0
      },
      {
        "week": "W38",
        "week_ending": "2000-02-20",
        "gross": 935542.0
      },
      {
        "week": "W39",
        "week_ending": "2000-02-27",
        "gross": 934636.0
      },
      {
        "week": "W40",
        "week_ending": "2000-03-05",
        "gross": 934933.0
      },
      {
        "week": "W41",
        "week_ending": "2000-03-12",
        "gross": 933213.0
      },
      {
        "week": "W42",
        "week_ending": "2000-03-19",
        "gross": 937600.0
      },
      {
        "week": "W43",
        "week_ending": "2000-03-26",
        "gross": 939304.0
      },
      {
        "week": "W44",
        "week_ending": "2000-04-02",
        "gross": 960835.0
      },
      {
        "week": "W45",
        "week_ending": "2000-04-09",
        "gross": 958265.0
      },
      {
        "week": "W46",
        "week_ending": "2000-04-16",
        "gross": 959999.0
      },
      {
        "week": "W47",
        "week_ending": "2000-04-23",
        "gross": 964737.0
      },
      {
        "week": "W48",
        "week_ending": "2000-04-30",
        "gross": 961711.0
      },
      {
        "week": "W49",
        "week_ending": "2000-05-07",
        "gross": 959589.0
      },
      {
        "week": "W50",
        "week_ending": "2000-05-14",
        "gross": 963134.0
      },
      {
        "week": "W51",
        "week_ending": "2000-05-21",
        "gross": 964387.0
      },
      {
        "week": "W52",
        "week_ending": "2000-05-28",
        "gross": 962857.0
      },
      {
        "week": "W1",
        "week_ending": "2000-06-04",
        "gross": 964310.0
      },
      {
        "week": "W2",
        "week_ending": "2000-06-11",
        "gross": 956694.0
      },
      {
        "week": "W3",
        "week_ending": "2000-06-18",
        "gross": 964503.0
      },
      {
        "week": "W4",
        "week_ending": "2000-06-25",
        "gross": 961264.0
      },
      {
        "week": "W5",
        "week_ending": "2000-07-02",
        "gross": 968402.0
      },
      {
        "week": "W6",
        "week_ending": "2000-07-09",
        "gross": 969515.0
      },
      {
        "week": "W7",
        "week_ending": "2000-07-16",
        "gross": 966584.0
      },
      {
        "week": "W8",
        "week_ending": "2000-07-23",
        "gross": 970981.0
      },
      {
        "week": "W9",
        "week_ending": "2000-07-30",
        "gross": 974824.0
      },
      {
        "week": "W10",
        "week_ending": "2000-08-06",
        "gross": 972985.0
      },
      {
        "week": "W11",
        "week_ending": "2000-08-13",
        "gross": 973930.0
      },
      {
        "week": "W12",
        "week_ending": "2000-08-20",
        "gross": 973104.0
      },
      {
        "week": "W13",
        "week_ending": "2000-08-27",
        "gross": 964452.0
      },
      {
        "week": "W14",
        "week_ending": "2000-09-03",
        "gross": 976522.0
      },
      {
        "week": "W15",
        "week_ending": "2000-09-10",
        "gross": 970056.0
      },
      {
        "week": "W16",
        "week_ending": "2000-09-17",
        "gross": 969988.0
      },
      {
        "week": "W17",
        "week_ending": "2000-09-24",
        "gross": 971283.0
      },
      {
        "week": "W18",
        "week_ending": "2000-10-01",
        "gross": 968967.0
      },
      {
        "week": "W19",
        "week_ending": "2000-10-08",
        "gross": 977709.0
      },
      {
        "week": "W20",
        "week_ending": "2000-10-15",
        "gross": 977671.0
      },
      {
        "week": "W21",
        "week_ending": "2000-10-22",
        "gross": 978184.0
      },
      {
        "week": "W22",
        "week_ending": "2000-10-29",
        "gross": 978596.0
      },
      {
        "week": "W23",
        "week_ending": "2000-11-05",
        "gross": 974363.0
      },
      {
        "week": "W24",
        "week_ending": "2000-11-12",
        "gross": 976833.0
      },
      {
        "week": "W25",
        "week_ending": "2000-11-19",
        "gross": 973330.0
      },
      {
        "week": "W26",
        "week_ending": "2000-11-26",
        "gross": 1004635.0
      },
      {
        "week": "W27",
        "week_ending": "2000-12-03",
        "gross": 975478.0
      },
      {
        "week": "W28",
        "week_ending": "2000-12-10",
        "gross": 971383.0
      },
      {
        "week": "W29",
        "week_ending": "2000-12-17",
        "gross": 976414.0
      },
      {
        "week": "W30",
        "week_ending": "2000-12-24",
        "gross": 1113833.0
      },
      {
        "week": "W31",
        "week_ending": "2000-12-31",
        "gross": 1115828.0
      },
      {
        "week": "W32",
        "week_ending": "2001-01-07",
        "gross": 1005790.0
      },
      {
        "week": "W33",
        "week_ending": "2001-01-14",
        "gross": 1005320.0
      },
      {
        "week": "W34",
        "week_ending": "2001-01-21",
        "gross": 1018959.0
      },
      {
        "week": "W35",
        "week_ending": "2001-01-28",
        "gross": 1007660.0
      },
      {
        "week": "W36",
        "week_ending": "2001-02-04",
        "gross": 1008174.0
      },
      {
        "week": "W37",
        "week_ending": "2001-02-11",
        "gross": 1007037.0
      },
      {
        "week": "W38",
        "week_ending": "2001-02-18",
        "gross": 1005694.0
      },
      {
        "week": "W39",
        "week_ending": "2001-02-25",
        "gross": 1003669.0
      },
      {
        "week": "W40",
        "week_ending": "2001-03-04",
        "gross": 1002691.0
      },
      {
        "week": "W41",
        "week_ending": "2001-03-11",
        "gross": 1001650.0
      },
      {
        "week": "W42",
        "week_ending": "2001-03-18",
        "gross": 1000294.0
      },
      {
        "week": "W43",
        "week_ending": "2001-03-25",
        "gross": 1000684.0
      },
      {
        "week": "W44",
        "week_ending": "2001-04-01",
        "gross": 999755.0
      },
      {
        "week": "W45",
        "week_ending": "2001-04-08",
        "gross": 1001819.0
      },
      {
        "week": "W46",
        "week_ending": "2001-04-15",
        "gross": 996904.0
      },
      {
        "week": "W47",
        "week_ending": "2001-04-22",
        "gross": 998001.0
      },
      {
        "week": "W48",
        "week_ending": "2001-04-29",
        "gross": 998922.0
      },
      {
        "week": "W49",
        "week_ending": "2001-05-06",
        "gross": 999899.0
      },
      {
        "week": "W50",
        "week_ending": "2001-05-13",
        "gross": 1005330.0
      },
      {
        "week": "W51",
        "week_ending": "2001-05-20",
        "gross": 1004297.0
      },
      {
        "week": "W52",
        "week_ending": "2001-05-27",
        "gross": 1005132.0
      },
      {
        "week": "W1",
        "week_ending": "2001-06-03",
        "gross": 1006938.0
      },
      {
        "week": "W2",
        "week_ending": "2001-06-10",
        "gross": 1009013.0
      },
      {
        "week": "W3",
        "week_ending": "2001-06-17",
        "gross": 1005742.0
      },
      {
        "week": "W4",
        "week_ending": "2001-06-24",
        "gross": 1007874.0
      },
      {
        "week": "W5",
        "week_ending": "2001-07-01",
        "gross": 1011053.0
      },
      {
        "week": "W6",
        "week_ending": "2001-07-08",
        "gross": 1017890.0
      },
      {
        "week": "W7",
        "week_ending": "2001-07-15",
        "gross": 1013390.0
      },
      {
        "week": "W8",
        "week_ending": "2001-07-22",
        "gross": 1016290.0
      },
      {
        "week": "W9",
        "week_ending": "2001-07-29",
        "gross": 1020789.0
      },
      {
        "week": "W10",
        "week_ending": "2001-08-05",
        "gross": 1034932.0
      },
      {
        "week": "W11",
        "week_ending": "2001-08-12",
        "gross": 1023575.0
      },
      {
        "week": "W12",
        "week_ending": "2001-08-19",
        "gross": 1028762.0
      },
      {
        "week": "W13",
        "week_ending": "2001-08-26",
        "gross": 1028881.0
      },
      {
        "week": "W14",
        "week_ending": "2001-09-02",
        "gross": 1027709.0
      },
      {
        "week": "W15",
        "week_ending": "2001-09-09",
        "gross": 1025751.0
      },
      {
        "week": "W17",
        "week_ending": "2001-09-23",
        "gross": 938566.0
      },
      {
        "week": "W18",
        "week_ending": "2001-09-30",
        "gross": 1032522.0
      },
      {
        "week": "W19",
        "week_ending": "2001-10-07",
        "gross": 1024209.0
      },
      {
        "week": "W20",
        "week_ending": "2001-10-14",
        "gross": 1013107.0
      },
      {
        "week": "W21",
        "week_ending": "2001-10-21",
        "gross": 1010480.0
      },
      {
        "week": "W22",
        "week_ending": "2001-10-28",
        "gross": 1004357.0
      },
      {
        "week": "W23",
        "week_ending": "2001-11-04",
        "gross": 999218.0
      },
      {
        "week": "W24",
        "week_ending": "2001-11-11",
        "gross": 1035547.0
      },
      {
        "week": "W25",
        "week_ending": "2001-11-18",
        "gross": 1031081.0
      },
      {
        "week": "W26",
        "week_ending": "2001-11-25",
        "gross": 1035865.0
      },
      {
        "week": "W27",
        "week_ending": "2001-12-02",
        "gross": 1032978.0
      },
      {
        "week": "W28",
        "week_ending": "2001-12-09",
        "gross": 1027781.0
      },
      {
        "week": "W29",
        "week_ending": "2001-12-16",
        "gross": 1035198.0
      },
      {
        "week": "W30",
        "week_ending": "2001-12-23",
        "gross": 1045064.0
      },
      {
        "week": "W31",
        "week_ending": "2001-12-30",
        "gross": 1127881.0
      },
      {
        "week": "W32",
        "week_ending": "2002-01-06",
        "gross": 1021614.0
      },
      {
        "week": "W33",
        "week_ending": "2002-01-13",
        "gross": 1048468.0
      },
      {
        "week": "W34",
        "week_ending": "2002-01-20",
        "gross": 1049042.0
      },
      {
        "week": "W35",
        "week_ending": "2002-01-27",
        "gross": 1058307.0
      },
      {
        "week": "W36",
        "week_ending": "2002-02-03",
        "gross": 1050622.0
      },
      {
        "week": "W37",
        "week_ending": "2002-02-10",
        "gross": 1050544.0
      },
      {
        "week": "W38",
        "week_ending": "2002-02-17",
        "gross": 1058976.0
      },
      {
        "week": "W39",
        "week_ending": "2002-02-24",
        "gross": 1065668.0
      },
      {
        "week": "W40",
        "week_ending": "2002-03-03",
        "gross": 1071821.0
      },
      {
        "week": "W41",
        "week_ending": "2002-03-10",
        "gross": 1065119.0
      },
      {
        "week": "W42",
        "week_ending": "2002-03-17",
        "gross": 1066438.0
      },
      {
        "week": "W43",
        "week_ending": "2002-03-24",
        "gross": 1063701.0
      },
      {
        "week": "W44",
        "week_ending": "2002-03-31",
        "gross": 1063522.0
      },
      {
        "week": "W45",
        "week_ending": "2002-04-07",
        "gross": 1064801.0
      },
      {
        "week": "W46",
        "week_ending": "2002-04-14",
        "gross": 1063177.0
      },
      {
        "week": "W47",
        "week_ending": "2002-04-21",
        "gross": 1063910.0
      },
      {
        "week": "W48",
        "week_ending": "2002-04-28",
        "gross": 1068926.0
      },
      {
        "week": "W49",
        "week_ending": "2002-05-05",
        "gross": 1211375.0
      },
      {
        "week": "W50",
        "week_ending": "2002-05-12",
        "gross": 1066105.0
      },
      {
        "week": "W51",
        "week_ending": "2002-05-19",
        "gross": 1068115.0
      },
      {
        "week": "W52",
        "week_ending": "2002-05-26",
        "gross": 1068115.0
      },
      {
        "week": "W1",
        "week_ending": "2002-06-02",
        "gross": 1069964.0
      },
      {
        "week": "W2",
        "week_ending": "2002-06-09",
        "gross": 1063640.0
      },
      {
        "week": "W3",
        "week_ending": "2002-06-16",
        "gross": 1064980.0
      },
      {
        "week": "W4",
        "week_ending": "2002-06-23",
        "gross": 1066093.0
      },
      {
        "week": "W5",
        "week_ending": "2002-06-30",
        "gross": 1080582.0
      },
      {
        "week": "W6",
        "week_ending": "2002-07-07",
        "gross": 1090896.0
      },
      {
        "week": "W7",
        "week_ending": "2002-07-14",
        "gross": 1090191.0
      },
      {
        "week": "W8",
        "week_ending": "2002-07-21",
        "gross": 1088709.0
      },
      {
        "week": "W9",
        "week_ending": "2002-07-28",
        "gross": 1085239.0
      },
      {
        "week": "W10",
        "week_ending": "2002-08-04",
        "gross": 1088628.0
      },
      {
        "week": "W11",
        "week_ending": "2002-08-11",
        "gross": 1092082.0
      },
      {
        "week": "W12",
        "week_ending": "2002-08-18",
        "gross": 1094437.0
      },
      {
        "week": "W13",
        "week_ending": "2002-08-25",
        "gross": 1096345.0
      },
      {
        "week": "W14",
        "week_ending": "2002-09-01",
        "gross": 1105076.0
      },
      {
        "week": "W15",
        "week_ending": "2002-09-08",
        "gross": 1078391.0
      },
      {
        "week": "W16",
        "week_ending": "2002-09-15",
        "gross": 980261.0
      },
      {
        "week": "W17",
        "week_ending": "2002-09-22",
        "gross": 1082778.0
      },
      {
        "week": "W18",
        "week_ending": "2002-09-29",
        "gross": 1088334.0
      },
      {
        "week": "W19",
        "week_ending": "2002-10-06",
        "gross": 1086755.0
      },
      {
        "week": "W20",
        "week_ending": "2002-10-13",
        "gross": 1091624.0
      },
      {
        "week": "W21",
        "week_ending": "2002-10-20",
        "gross": 1110736.0
      },
      {
        "week": "W22",
        "week_ending": "2002-10-27",
        "gross": 1110331.0
      },
      {
        "week": "W23",
        "week_ending": "2002-11-03",
        "gross": 1074602.0
      },
      {
        "week": "W24",
        "week_ending": "2002-11-10",
        "gross": 1109267.0
      },
      {
        "week": "W25",
        "week_ending": "2002-11-17",
        "gross": 1069222.0
      },
      {
        "week": "W26",
        "week_ending": "2002-11-24",
        "gross": 1094189.0
      },
      {
        "week": "W27",
        "week_ending": "2002-12-01",
        "gross": 1115845.0
      },
      {
        "week": "W28",
        "week_ending": "2002-12-08",
        "gross": 1117639.0
      },
      {
        "week": "W29",
        "week_ending": "2002-12-15",
        "gross": 1116868.0
      },
      {
        "week": "W30",
        "week_ending": "2002-12-22",
        "gross": 1117095.0
      },
      {
        "week": "W31",
        "week_ending": "2002-12-29",
        "gross": 1277469.0
      },
      {
        "week": "W32",
        "week_ending": "2003-01-05",
        "gross": 1272925.0
      },
      {
        "week": "W33",
        "week_ending": "2003-01-12",
        "gross": 1055890.0
      },
      {
        "week": "W34",
        "week_ending": "2003-01-19",
        "gross": 1053239.0
      },
      {
        "week": "W35",
        "week_ending": "2003-01-26",
        "gross": 959745.0
      },
      {
        "week": "W36",
        "week_ending": "2003-02-02",
        "gross": 925656.0
      },
      {
        "week": "W37",
        "week_ending": "2003-02-09",
        "gross": 950521.0
      },
      {
        "week": "W38",
        "week_ending": "2003-02-16",
        "gross": 1070267.0
      },
      {
        "week": "W39",
        "week_ending": "2003-02-23",
        "gross": 1117580.0
      },
      {
        "week": "W40",
        "week_ending": "2003-03-02",
        "gross": 980740.0
      },
      {
        "week": "W42",
        "week_ending": "2003-03-16",
        "gross": 1060802.0
      },
      {
        "week": "W43",
        "week_ending": "2003-03-23",
        "gross": 1093755.0
      },
      {
        "week": "W44",
        "week_ending": "2003-03-30",
        "gross": 1082361.0
      },
      {
        "week": "W45",
        "week_ending": "2003-04-06",
        "gross": 976387.0
      },
      {
        "week": "W46",
        "week_ending": "2003-04-13",
        "gross": 1032865.0
      },
      {
        "week": "W47",
        "week_ending": "2003-04-20",
        "gross": 1119408.0
      },
      {
        "week": "W48",
        "week_ending": "2003-04-27",
        "gross": 1113187.0
      },
      {
        "week": "W49",
        "week_ending": "2003-05-04",
        "gross": 1044023.0
      },
      {
        "week": "W50",
        "week_ending": "2003-05-11",
        "gross": 1014886.0
      },
      {
        "week": "W51",
        "week_ending": "2003-05-18",
        "gross": 1112398.0
      },
      {
        "week": "W52",
        "week_ending": "2003-05-25",
        "gross": 1106834.0
      },
      {
        "week": "W1",
        "week_ending": "2003-06-01",
        "gross": 1051564.0
      },
      {
        "week": "W2",
        "week_ending": "2003-06-08",
        "gross": 1101442.0
      },
      {
        "week": "W3",
        "week_ending": "2003-06-15",
        "gross": 1103687.0
      },
      {
        "week": "W4",
        "week_ending": "2003-06-22",
        "gross": 1108569.0
      },
      {
        "week": "W5",
        "week_ending": "2003-06-29",
        "gross": 1116842.0
      },
      {
        "week": "W6",
        "week_ending": "2003-07-06",
        "gross": 1103497.0
      },
      {
        "week": "W7",
        "week_ending": "2003-07-13",
        "gross": 1121839.0
      },
      {
        "week": "W8",
        "week_ending": "2003-07-20",
        "gross": 1121811.0
      },
      {
        "week": "W9",
        "week_ending": "2003-07-27",
        "gross": 1123421.0
      },
      {
        "week": "W10",
        "week_ending": "2003-08-03",
        "gross": 1126928.0
      },
      {
        "week": "W11",
        "week_ending": "2003-08-10",
        "gross": 1126280.0
      },
      {
        "week": "W12",
        "week_ending": "2003-08-17",
        "gross": 982171.0
      },
      {
        "week": "W13",
        "week_ending": "2003-08-24",
        "gross": 1133746.0
      },
      {
        "week": "W14",
        "week_ending": "2003-08-31",
        "gross": 1133810.0
      },
      {
        "week": "W15",
        "week_ending": "2003-09-07",
        "gross": 995280.0
      },
      {
        "week": "W16",
        "week_ending": "2003-09-14",
        "gross": 986915.0
      },
      {
        "week": "W17",
        "week_ending": "2003-09-21",
        "gross": 1013631.0
      },
      {
        "week": "W18",
        "week_ending": "2003-09-28",
        "gross": 1038329.0
      },
      {
        "week": "W19",
        "week_ending": "2003-10-05",
        "gross": 1043453.0
      },
      {
        "week": "W20",
        "week_ending": "2003-10-12",
        "gross": 1092898.0
      },
      {
        "week": "W21",
        "week_ending": "2003-10-19",
        "gross": 1115992.0
      },
      {
        "week": "W22",
        "week_ending": "2003-10-26",
        "gross": 1110678.0
      },
      {
        "week": "W23",
        "week_ending": "2003-11-02",
        "gross": 1097837.0
      },
      {
        "week": "W24",
        "week_ending": "2003-11-09",
        "gross": 1103351.0
      },
      {
        "week": "W25",
        "week_ending": "2003-11-16",
        "gross": 1072458.0
      },
      {
        "week": "W26",
        "week_ending": "2003-11-23",
        "gross": 1065240.0
      },
      {
        "week": "W27",
        "week_ending": "2003-11-30",
        "gross": 1228722.0
      },
      {
        "week": "W28",
        "week_ending": "2003-12-07",
        "gross": 1124516.0
      },
      {
        "week": "W29",
        "week_ending": "2003-12-14",
        "gross": 1127428.0
      },
      {
        "week": "W30",
        "week_ending": "2003-12-21",
        "gross": 1135116.0
      },
      {
        "week": "W31",
        "week_ending": "2003-12-28",
        "gross": 1278574.0
      },
      {
        "week": "W32",
        "week_ending": "2004-01-04",
        "gross": 1274664.0
      },
      {
        "week": "W33",
        "week_ending": "2004-01-11",
        "gross": 1106482.0
      },
      {
        "week": "W34",
        "week_ending": "2004-01-18",
        "gross": 1031912.0
      },
      {
        "week": "W35",
        "week_ending": "2004-01-25",
        "gross": 982833.0
      },
      {
        "week": "W36",
        "week_ending": "2004-02-01",
        "gross": 920217.0
      },
      {
        "week": "W37",
        "week_ending": "2004-02-08",
        "gross": 955571.0
      },
      {
        "week": "W38",
        "week_ending": "2004-02-15",
        "gross": 1019507.0
      },
      {
        "week": "W39",
        "week_ending": "2004-02-22",
        "gross": 1131645.0
      },
      {
        "week": "W40",
        "week_ending": "2004-02-29",
        "gross": 1042163.0
      },
      {
        "week": "W41",
        "week_ending": "2004-03-07",
        "gross": 1144441.0
      },
      {
        "week": "W42",
        "week_ending": "2004-03-14",
        "gross": 1092062.0
      },
      {
        "week": "W43",
        "week_ending": "2004-03-21",
        "gross": 1101352.0
      },
      {
        "week": "W44",
        "week_ending": "2004-03-28",
        "gross": 1114645.0
      },
      {
        "week": "W45",
        "week_ending": "2004-04-04",
        "gross": 1112977.0
      },
      {
        "week": "W46",
        "week_ending": "2004-04-11",
        "gross": 1131543.0
      },
      {
        "week": "W47",
        "week_ending": "2004-04-18",
        "gross": 1126077.0
      },
      {
        "week": "W48",
        "week_ending": "2004-04-25",
        "gross": 1124139.0
      },
      {
        "week": "W49",
        "week_ending": "2004-05-02",
        "gross": 1124461.0
      },
      {
        "week": "W50",
        "week_ending": "2004-05-09",
        "gross": 1091768.0
      },
      {
        "week": "W51",
        "week_ending": "2004-05-16",
        "gross": 1130217.0
      },
      {
        "week": "W52",
        "week_ending": "2004-05-23",
        "gross": 1131296.0
      },
      {
        "week": "W53",
        "week_ending": "2004-05-30",
        "gross": 1133668.0
      },
      {
        "week": "W1",
        "week_ending": "2004-06-06",
        "gross": 1126989.0
      },
      {
        "week": "W2",
        "week_ending": "2004-06-13",
        "gross": 1134409.0
      },
      {
        "week": "W3",
        "week_ending": "2004-06-20",
        "gross": 1143252.0
      },
      {
        "week": "W4",
        "week_ending": "2004-06-27",
        "gross": 1149929.0
      },
      {
        "week": "W5",
        "week_ending": "2004-07-04",
        "gross": 1163350.0
      },
      {
        "week": "W6",
        "week_ending": "2004-07-11",
        "gross": 1162425.0
      },
      {
        "week": "W7",
        "week_ending": "2004-07-18",
        "gross": 1160396.0
      },
      {
        "week": "W8",
        "week_ending": "2004-07-25",
        "gross": 1164986.0
      },
      {
        "week": "W9",
        "week_ending": "2004-08-01",
        "gross": 1165664.0
      },
      {
        "week": "W10",
        "week_ending": "2004-08-08",
        "gross": 1179350.0
      },
      {
        "week": "W11",
        "week_ending": "2004-08-15",
        "gross": 1168783.0
      },
      {
        "week": "W12",
        "week_ending": "2004-08-22",
        "gross": 1169766.0
      },
      {
        "week": "W13",
        "week_ending": "2004-08-29",
        "gross": 1168544.0
      },
      {
        "week": "W14",
        "week_ending": "2004-09-05",
        "gross": 917339.0
      },
      {
        "week": "W15",
        "week_ending": "2004-09-12",
        "gross": 980524.0
      },
      {
        "week": "W16",
        "week_ending": "2004-09-19",
        "gross": 1077422.0
      },
      {
        "week": "W17",
        "week_ending": "2004-09-26",
        "gross": 1087707.0
      },
      {
        "week": "W18",
        "week_ending": "2004-10-03",
        "gross": 1043576.0
      },
      {
        "week": "W19",
        "week_ending": "2004-10-10",
        "gross": 1113510.0
      },
      {
        "week": "W20",
        "week_ending": "2004-10-17",
        "gross": 1133034.0
      },
      {
        "week": "W21",
        "week_ending": "2004-10-24",
        "gross": 1129995.0
      },
      {
        "week": "W22",
        "week_ending": "2004-10-31",
        "gross": 1037102.0
      },
      {
        "week": "W23",
        "week_ending": "2004-11-07",
        "gross": 1104279.0
      },
      {
        "week": "W24",
        "week_ending": "2004-11-14",
        "gross": 1122671.0
      },
      {
        "week": "W25",
        "week_ending": "2004-11-21",
        "gross": 1060740.0
      },
      {
        "week": "W26",
        "week_ending": "2004-11-28",
        "gross": 1273922.0
      },
      {
        "week": "W27",
        "week_ending": "2004-12-05",
        "gross": 1137983.0
      },
      {
        "week": "W28",
        "week_ending": "2004-12-12",
        "gross": 1171959.0
      },
      {
        "week": "W29",
        "week_ending": "2004-12-19",
        "gross": 1162247.0
      },
      {
        "week": "W30",
        "week_ending": "2004-12-26",
        "gross": 1328128.0
      },
      {
        "week": "W31",
        "week_ending": "2005-01-02",
        "gross": 1324447.0
      },
      {
        "week": "W32",
        "week_ending": "2005-01-09",
        "gross": 1153361.0
      },
      {
        "week": "W33",
        "week_ending": "2005-01-16",
        "gross": 1073410.0
      },
      {
        "week": "W34",
        "week_ending": "2005-01-23",
        "gross": 963803.0
      },
      {
        "week": "W35",
        "week_ending": "2005-01-30",
        "gross": 957327.0
      },
      {
        "week": "W36",
        "week_ending": "2005-02-06",
        "gross": 939792.0
      },
      {
        "week": "W37",
        "week_ending": "2005-02-13",
        "gross": 1054043.0
      },
      {
        "week": "W38",
        "week_ending": "2005-02-20",
        "gross": 1100550.0
      },
      {
        "week": "W39",
        "week_ending": "2005-02-27",
        "gross": 1182086.0
      },
      {
        "week": "W40",
        "week_ending": "2005-03-06",
        "gross": 1040347.0
      },
      {
        "week": "W41",
        "week_ending": "2005-03-13",
        "gross": 1122685.0
      },
      {
        "week": "W42",
        "week_ending": "2005-03-20",
        "gross": 1181735.0
      },
      {
        "week": "W43",
        "week_ending": "2005-03-27",
        "gross": 1191674.0
      },
      {
        "week": "W44",
        "week_ending": "2005-04-03",
        "gross": 1180976.0
      },
      {
        "week": "W45",
        "week_ending": "2005-04-10",
        "gross": 1164819.0
      },
      {
        "week": "W46",
        "week_ending": "2005-04-17",
        "gross": 1161149.0
      },
      {
        "week": "W47",
        "week_ending": "2005-04-24",
        "gross": 1174353.0
      },
      {
        "week": "W48",
        "week_ending": "2005-05-01",
        "gross": 1174538.0
      },
      {
        "week": "W49",
        "week_ending": "2005-05-08",
        "gross": 1173238.0
      },
      {
        "week": "W50",
        "week_ending": "2005-05-15",
        "gross": 1157244.0
      },
      {
        "week": "W51",
        "week_ending": "2005-05-22",
        "gross": 1170719.0
      },
      {
        "week": "W52",
        "week_ending": "2005-05-29",
        "gross": 1176169.0
      },
      {
        "week": "W1",
        "week_ending": "2005-06-05",
        "gross": 1169962.0
      },
      {
        "week": "W2",
        "week_ending": "2005-06-12",
        "gross": 1172795.0
      },
      {
        "week": "W3",
        "week_ending": "2005-06-19",
        "gross": 1188112.0
      },
      {
        "week": "W4",
        "week_ending": "2005-06-26",
        "gross": 1195757.0
      },
      {
        "week": "W5",
        "week_ending": "2005-07-03",
        "gross": 1203555.0
      },
      {
        "week": "W6",
        "week_ending": "2005-07-10",
        "gross": 1199226.0
      },
      {
        "week": "W7",
        "week_ending": "2005-07-17",
        "gross": 1205277.0
      },
      {
        "week": "W8",
        "week_ending": "2005-07-24",
        "gross": 1207509.0
      },
      {
        "week": "W9",
        "week_ending": "2005-07-31",
        "gross": 1215288.0
      },
      {
        "week": "W10",
        "week_ending": "2005-08-07",
        "gross": 1213397.0
      },
      {
        "week": "W11",
        "week_ending": "2005-08-14",
        "gross": 1215631.0
      },
      {
        "week": "W12",
        "week_ending": "2005-08-21",
        "gross": 1209394.0
      },
      {
        "week": "W13",
        "week_ending": "2005-08-28",
        "gross": 1199795.0
      },
      {
        "week": "W14",
        "week_ending": "2005-09-04",
        "gross": 1173252.0
      },
      {
        "week": "W15",
        "week_ending": "2005-09-11",
        "gross": 993404.0
      },
      {
        "week": "W16",
        "week_ending": "2005-09-18",
        "gross": 1013711.0
      },
      {
        "week": "W17",
        "week_ending": "2005-09-25",
        "gross": 1069224.0
      },
      {
        "week": "W18",
        "week_ending": "2005-10-02",
        "gross": 1050498.0
      },
      {
        "week": "W19",
        "week_ending": "2005-10-09",
        "gross": 1157746.0
      },
      {
        "week": "W20",
        "week_ending": "2005-10-16",
        "gross": 1140662.0
      },
      {
        "week": "W21",
        "week_ending": "2005-10-23",
        "gross": 1138475.0
      },
      {
        "week": "W22",
        "week_ending": "2005-10-30",
        "gross": 1131223.0
      },
      {
        "week": "W23",
        "week_ending": "2005-11-06",
        "gross": 1059532.0
      },
      {
        "week": "W24",
        "week_ending": "2005-11-13",
        "gross": 1115783.0
      },
      {
        "week": "W25",
        "week_ending": "2005-11-20",
        "gross": 1087714.0
      },
      {
        "week": "W26",
        "week_ending": "2005-11-27",
        "gross": 1414202.0
      },
      {
        "week": "W27",
        "week_ending": "2005-12-04",
        "gross": 1127366.0
      },
      {
        "week": "W28",
        "week_ending": "2005-12-11",
        "gross": 1219268.0
      },
      {
        "week": "W29",
        "week_ending": "2005-12-18",
        "gross": 1185870.0
      },
      {
        "week": "W30",
        "week_ending": "2005-12-25",
        "gross": 1425783.0
      },
      {
        "week": "W31",
        "week_ending": "2006-01-01",
        "gross": 1455498.0
      },
      {
        "week": "W32",
        "week_ending": "2006-01-08",
        "gross": 1218071.0
      },
      {
        "week": "W33",
        "week_ending": "2006-01-15",
        "gross": 1099633.0
      },
      {
        "week": "W34",
        "week_ending": "2006-01-22",
        "gross": 962275.0
      },
      {
        "week": "W35",
        "week_ending": "2006-01-29",
        "gross": 977210.0
      },
      {
        "week": "W36",
        "week_ending": "2006-02-05",
        "gross": 897717.0
      },
      {
        "week": "W37",
        "week_ending": "2006-02-12",
        "gross": 986094.0
      },
      {
        "week": "W38",
        "week_ending": "2006-02-19",
        "gross": 1074557.0
      },
      {
        "week": "W39",
        "week_ending": "2006-02-26",
        "gross": 1260528.0
      },
      {
        "week": "W40",
        "week_ending": "2006-03-05",
        "gross": 1040846.0
      },
      {
        "week": "W41",
        "week_ending": "2006-03-12",
        "gross": 1181736.0
      },
      {
        "week": "W42",
        "week_ending": "2006-03-19",
        "gross": 1220597.0
      },
      {
        "week": "W43",
        "week_ending": "2006-03-26",
        "gross": 1224792.0
      },
      {
        "week": "W44",
        "week_ending": "2006-04-02",
        "gross": 1213701.0
      },
      {
        "week": "W45",
        "week_ending": "2006-04-09",
        "gross": 1177123.0
      },
      {
        "week": "W46",
        "week_ending": "2006-04-16",
        "gross": 1282079.0
      },
      {
        "week": "W47",
        "week_ending": "2006-04-23",
        "gross": 1255147.0
      },
      {
        "week": "W48",
        "week_ending": "2006-04-30",
        "gross": 1157115.0
      },
      {
        "week": "W49",
        "week_ending": "2006-05-07",
        "gross": 1131809.0
      },
      {
        "week": "W50",
        "week_ending": "2006-05-14",
        "gross": 1144193.0
      },
      {
        "week": "W51",
        "week_ending": "2006-05-21",
        "gross": 1207297.0
      },
      {
        "week": "W52",
        "week_ending": "2006-05-28",
        "gross": 1236383.0
      },
      {
        "week": "W1",
        "week_ending": "2006-06-04",
        "gross": 1204853.0
      },
      {
        "week": "W3",
        "week_ending": "2006-06-18",
        "gross": 1194856.0
      },
      {
        "week": "W4",
        "week_ending": "2006-06-25",
        "gross": 1177742.0
      },
      {
        "week": "W5",
        "week_ending": "2006-07-02",
        "gross": 1225189.0
      },
      {
        "week": "W6",
        "week_ending": "2006-07-09",
        "gross": 1207411.0
      },
      {
        "week": "W7",
        "week_ending": "2006-07-16",
        "gross": 1243011.0
      },
      {
        "week": "W8",
        "week_ending": "2006-07-23",
        "gross": 1259937.0
      },
      {
        "week": "W9",
        "week_ending": "2006-07-30",
        "gross": 1254190.0
      },
      {
        "week": "W10",
        "week_ending": "2006-08-06",
        "gross": 1253897.0
      },
      {
        "week": "W11",
        "week_ending": "2006-08-13",
        "gross": 1237982.0
      },
      {
        "week": "W12",
        "week_ending": "2006-08-20",
        "gross": 1220660.0
      },
      {
        "week": "W13",
        "week_ending": "2006-08-27",
        "gross": 1188417.0
      },
      {
        "week": "W14",
        "week_ending": "2006-09-03",
        "gross": 1167779.0
      },
      {
        "week": "W15",
        "week_ending": "2006-09-10",
        "gross": 791994.0
      },
      {
        "week": "W16",
        "week_ending": "2006-09-17",
        "gross": 851632.0
      },
      {
        "week": "W17",
        "week_ending": "2006-09-24",
        "gross": 851985.0
      },
      {
        "week": "W18",
        "week_ending": "2006-10-01",
        "gross": 972501.0
      },
      {
        "week": "W19",
        "week_ending": "2006-10-08",
        "gross": 1099971.0
      },
      {
        "week": "W20",
        "week_ending": "2006-10-15",
        "gross": 1154462.0
      },
      {
        "week": "W21",
        "week_ending": "2006-10-22",
        "gross": 1092744.0
      },
      {
        "week": "W22",
        "week_ending": "2006-10-29",
        "gross": 1027385.0
      },
      {
        "week": "W23",
        "week_ending": "2006-11-05",
        "gross": 1042194.0
      },
      {
        "week": "W24",
        "week_ending": "2006-11-12",
        "gross": 1059416.0
      },
      {
        "week": "W25",
        "week_ending": "2006-11-19",
        "gross": 1025444.0
      },
      {
        "week": "W26",
        "week_ending": "2006-11-26",
        "gross": 1402984.0
      },
      {
        "week": "W27",
        "week_ending": "2006-12-03",
        "gross": 1086393.0
      },
      {
        "week": "W28",
        "week_ending": "2006-12-10",
        "gross": 1179980.0
      },
      {
        "week": "W29",
        "week_ending": "2006-12-17",
        "gross": 1126404.0
      },
      {
        "week": "W30",
        "week_ending": "2006-12-24",
        "gross": 1328451.0
      },
      {
        "week": "W31",
        "week_ending": "2006-12-31",
        "gross": 1466909.0
      },
      {
        "week": "W32",
        "week_ending": "2007-01-07",
        "gross": 1222828.0
      },
      {
        "week": "W33",
        "week_ending": "2007-01-14",
        "gross": 1032612.0
      },
      {
        "week": "W34",
        "week_ending": "2007-01-21",
        "gross": 864047.0
      },
      {
        "week": "W35",
        "week_ending": "2007-01-28",
        "gross": 913368.0
      },
      {
        "week": "W36",
        "week_ending": "2007-02-04",
        "gross": 815332.0
      },
      {
        "week": "W37",
        "week_ending": "2007-02-11",
        "gross": 900309.0
      },
      {
        "week": "W38",
        "week_ending": "2007-02-18",
        "gross": 1122371.0
      },
      {
        "week": "W39",
        "week_ending": "2007-02-25",
        "gross": 1125558.0
      },
      {
        "week": "W40",
        "week_ending": "2007-03-04",
        "gross": 892194.0
      },
      {
        "week": "W41",
        "week_ending": "2007-03-11",
        "gross": 1027155.0
      },
      {
        "week": "W42",
        "week_ending": "2007-03-18",
        "gross": 1129632.0
      },
      {
        "week": "W43",
        "week_ending": "2007-03-25",
        "gross": 1156852.0
      },
      {
        "week": "W44",
        "week_ending": "2007-04-01",
        "gross": 1193494.0
      },
      {
        "week": "W45",
        "week_ending": "2007-04-08",
        "gross": 1310816.0
      },
      {
        "week": "W46",
        "week_ending": "2007-04-15",
        "gross": 1197233.0
      },
      {
        "week": "W47",
        "week_ending": "2007-04-22",
        "gross": 1167001.0
      },
      {
        "week": "W48",
        "week_ending": "2007-04-29",
        "gross": 1151342.0
      },
      {
        "week": "W49",
        "week_ending": "2007-05-06",
        "gross": 1121635.0
      },
      {
        "week": "W50",
        "week_ending": "2007-05-13",
        "gross": 1109580.0
      },
      {
        "week": "W51",
        "week_ending": "2007-05-20",
        "gross": 1163233.0
      },
      {
        "week": "W52",
        "week_ending": "2007-05-27",
        "gross": 1186608.0
      },
      {
        "week": "W1",
        "week_ending": "2007-06-03",
        "gross": 1172793.0
      },
      {
        "week": "W2",
        "week_ending": "2007-06-10",
        "gross": 1210611.0
      },
      {
        "week": "W3",
        "week_ending": "2007-06-17",
        "gross": 1243095.0
      },
      {
        "week": "W4",
        "week_ending": "2007-06-24",
        "gross": 1249073.0
      },
      {
        "week": "W5",
        "week_ending": "2007-07-01",
        "gross": 1271337.0
      },
      {
        "week": "W6",
        "week_ending": "2007-07-08",
        "gross": 1265226.0
      },
      {
        "week": "W7",
        "week_ending": "2007-07-15",
        "gross": 1291898.0
      },
      {
        "week": "W8",
        "week_ending": "2007-07-22",
        "gross": 1283279.0
      },
      {
        "week": "W9",
        "week_ending": "2007-07-29",
        "gross": 1311914.0
      },
      {
        "week": "W10",
        "week_ending": "2007-08-05",
        "gross": 1324689.0
      },
      {
        "week": "W11",
        "week_ending": "2007-08-12",
        "gross": 1320574.0
      },
      {
        "week": "W12",
        "week_ending": "2007-08-19",
        "gross": 1322864.0
      },
      {
        "week": "W13",
        "week_ending": "2007-08-26",
        "gross": 1303298.0
      },
      {
        "week": "W14",
        "week_ending": "2007-09-02",
        "gross": 1262397.0
      },
      {
        "week": "W15",
        "week_ending": "2007-09-09",
        "gross": 943947.0
      },
      {
        "week": "W16",
        "week_ending": "2007-09-16",
        "gross": 987013.0
      },
      {
        "week": "W17",
        "week_ending": "2007-09-23",
        "gross": 1048250.0
      },
      {
        "week": "W18",
        "week_ending": "2007-09-30",
        "gross": 1022471.0
      },
      {
        "week": "W19",
        "week_ending": "2007-10-07",
        "gross": 1171460.0
      },
      {
        "week": "W20",
        "week_ending": "2007-10-14",
        "gross": 1156289.0
      },
      {
        "week": "W21",
        "week_ending": "2007-10-21",
        "gross": 1180225.0
      },
      {
        "week": "W22",
        "week_ending": "2007-10-28",
        "gross": 1163944.0
      },
      {
        "week": "W23",
        "week_ending": "2007-11-04",
        "gross": 1093694.0
      },
      {
        "week": "W28",
        "week_ending": "2007-12-09",
        "gross": 1192075.0
      },
      {
        "week": "W29",
        "week_ending": "2007-12-16",
        "gross": 1126140.0
      },
      {
        "week": "W30",
        "week_ending": "2007-12-23",
        "gross": 1361604.0
      },
      {
        "week": "W31",
        "week_ending": "2007-12-30",
        "gross": 1571941.0
      },
      {
        "week": "W32",
        "week_ending": "2008-01-06",
        "gross": 1294953.0
      },
      {
        "week": "W33",
        "week_ending": "2008-01-13",
        "gross": 1024955.0
      },
      {
        "week": "W34",
        "week_ending": "2008-01-20",
        "gross": 1050324.0
      },
      {
        "week": "W35",
        "week_ending": "2008-01-27",
        "gross": 944846.0
      },
      {
        "week": "W36",
        "week_ending": "2008-02-03",
        "gross": 875769.0
      },
      {
        "week": "W37",
        "week_ending": "2008-02-10",
        "gross": 962925.0
      },
      {
        "week": "W38",
        "week_ending": "2008-02-17",
        "gross": 1168780.0
      },
      {
        "week": "W39",
        "week_ending": "2008-02-24",
        "gross": 1103949.0
      },
      {
        "week": "W40",
        "week_ending": "2008-03-02",
        "gross": 972136.0
      },
      {
        "week": "W41",
        "week_ending": "2008-03-09",
        "gross": 979546.0
      },
      {
        "week": "W42",
        "week_ending": "2008-03-16",
        "gross": 1166716.0
      },
      {
        "week": "W43",
        "week_ending": "2008-03-23",
        "gross": 1323304.0
      },
      {
        "week": "W44",
        "week_ending": "2008-03-30",
        "gross": 1250226.0
      },
      {
        "week": "W45",
        "week_ending": "2008-04-06",
        "gross": 1197762.0
      },
      {
        "week": "W46",
        "week_ending": "2008-04-13",
        "gross": 1206587.0
      },
      {
        "week": "W47",
        "week_ending": "2008-04-20",
        "gross": 1227609.0
      },
      {
        "week": "W48",
        "week_ending": "2008-04-27",
        "gross": 1297216.0
      },
      {
        "week": "W49",
        "week_ending": "2008-05-04",
        "gross": 1229650.0
      },
      {
        "week": "W50",
        "week_ending": "2008-05-11",
        "gross": 1171678.0
      },
      {
        "week": "W51",
        "week_ending": "2008-05-18",
        "gross": 1221435.0
      },
      {
        "week": "W52",
        "week_ending": "2008-05-25",
        "gross": 1251150.0
      },
      {
        "week": "W1",
        "week_ending": "2008-06-01",
        "gross": 1195210.0
      },
      {
        "week": "W2",
        "week_ending": "2008-06-08",
        "gross": 1235749.0
      },
      {
        "week": "W3",
        "week_ending": "2008-06-15",
        "gross": 1244471.0
      },
      {
        "week": "W4",
        "week_ending": "2008-06-22",
        "gross": 1281389.0
      },
      {
        "week": "W5",
        "week_ending": "2008-06-29",
        "gross": 1300807.0
      },
      {
        "week": "W6",
        "week_ending": "2008-07-06",
        "gross": 1298653.0
      },
      {
        "week": "W7",
        "week_ending": "2008-07-13",
        "gross": 1311869.0
      },
      {
        "week": "W8",
        "week_ending": "2008-07-20",
        "gross": 1321116.0
      },
      {
        "week": "W9",
        "week_ending": "2008-07-27",
        "gross": 1324314.0
      },
      {
        "week": "W10",
        "week_ending": "2008-08-03",
        "gross": 1340586.0
      },
      {
        "week": "W11",
        "week_ending": "2008-08-10",
        "gross": 1326825.0
      },
      {
        "week": "W12",
        "week_ending": "2008-08-17",
        "gross": 1339392.0
      },
      {
        "week": "W13",
        "week_ending": "2008-08-24",
        "gross": 1320247.0
      },
      {
        "week": "W14",
        "week_ending": "2008-08-31",
        "gross": 1322667.0
      },
      {
        "week": "W15",
        "week_ending": "2008-09-07",
        "gross": 991099.0
      },
      {
        "week": "W16",
        "week_ending": "2008-09-14",
        "gross": 1097103.0
      },
      {
        "week": "W17",
        "week_ending": "2008-09-21",
        "gross": 1079025.0
      },
      {
        "week": "W18",
        "week_ending": "2008-09-28",
        "gross": 1066186.0
      },
      {
        "week": "W19",
        "week_ending": "2008-10-05",
        "gross": 1096496.0
      },
      {
        "week": "W20",
        "week_ending": "2008-10-12",
        "gross": 1243739.0
      },
      {
        "week": "W21",
        "week_ending": "2008-10-19",
        "gross": 1188374.0
      },
      {
        "week": "W22",
        "week_ending": "2008-10-26",
        "gross": 1078472.0
      },
      {
        "week": "W23",
        "week_ending": "2008-11-02",
        "gross": 986360.0
      },
      {
        "week": "W24",
        "week_ending": "2008-11-09",
        "gross": 994362.0
      },
      {
        "week": "W25",
        "week_ending": "2008-11-16",
        "gross": 896036.0
      },
      {
        "week": "W26",
        "week_ending": "2008-11-23",
        "gross": 968317.0
      },
      {
        "week": "W27",
        "week_ending": "2008-11-30",
        "gross": 1470554.0
      },
      {
        "week": "W28",
        "week_ending": "2008-12-07",
        "gross": 1069298.0
      },
      {
        "week": "W29",
        "week_ending": "2008-12-14",
        "gross": 1056338.0
      },
      {
        "week": "W30",
        "week_ending": "2008-12-21",
        "gross": 1112488.0
      },
      {
        "week": "W31",
        "week_ending": "2008-12-28",
        "gross": 1535136.0
      },
      {
        "week": "W32",
        "week_ending": "2009-01-04",
        "gross": 1555984.0
      },
      {
        "week": "W33",
        "week_ending": "2009-01-11",
        "gross": 1030694.0
      },
      {
        "week": "W34",
        "week_ending": "2009-01-18",
        "gross": 1023125.0
      },
      {
        "week": "W35",
        "week_ending": "2009-01-25",
        "gross": 861468.0
      },
      {
        "week": "W36",
        "week_ending": "2009-02-01",
        "gross": 803913.0
      },
      {
        "week": "W37",
        "week_ending": "2009-02-08",
        "gross": 825320.0
      },
      {
        "week": "W38",
        "week_ending": "2009-02-15",
        "gross": 1050722.0
      },
      {
        "week": "W39",
        "week_ending": "2009-02-22",
        "gross": 1144776.0
      },
      {
        "week": "W40",
        "week_ending": "2009-03-01",
        "gross": 883545.0
      },
      {
        "week": "W41",
        "week_ending": "2009-03-08",
        "gross": 813466.0
      },
      {
        "week": "W42",
        "week_ending": "2009-03-15",
        "gross": 962183.0
      },
      {
        "week": "W43",
        "week_ending": "2009-03-22",
        "gross": 1128139.0
      },
      {
        "week": "W44",
        "week_ending": "2009-03-29",
        "gross": 1099727.0
      },
      {
        "week": "W45",
        "week_ending": "2009-04-05",
        "gross": 1048053.0
      },
      {
        "week": "W46",
        "week_ending": "2009-04-12",
        "gross": 1409411.0
      },
      {
        "week": "W47",
        "week_ending": "2009-04-19",
        "gross": 1386276.0
      },
      {
        "week": "W48",
        "week_ending": "2009-04-26",
        "gross": 1128044.0
      },
      {
        "week": "W49",
        "week_ending": "2009-05-03",
        "gross": 1049168.0
      },
      {
        "week": "W50",
        "week_ending": "2009-05-10",
        "gross": 1049127.0
      },
      {
        "week": "W51",
        "week_ending": "2009-05-17",
        "gross": 1058942.0
      },
      {
        "week": "W52",
        "week_ending": "2009-05-24",
        "gross": 1118909.0
      },
      {
        "week": "W1",
        "week_ending": "2009-05-31",
        "gross": 1210149.0
      },
      {
        "week": "W2",
        "week_ending": "2009-06-07",
        "gross": 1214634.0
      },
      {
        "week": "W3",
        "week_ending": "2009-06-14",
        "gross": 1312280.0
      },
      {
        "week": "W4",
        "week_ending": "2009-06-21",
        "gross": 1326441.0
      },
      {
        "week": "W5",
        "week_ending": "2009-06-28",
        "gross": 1371436.0
      },
      {
        "week": "W6",
        "week_ending": "2009-07-05",
        "gross": 1294159.0
      },
      {
        "week": "W7",
        "week_ending": "2009-07-12",
        "gross": 1428246.0
      },
      {
        "week": "W8",
        "week_ending": "2009-07-19",
        "gross": 1455842.0
      },
      {
        "week": "W9",
        "week_ending": "2009-07-26",
        "gross": 1473681.0
      },
      {
        "week": "W10",
        "week_ending": "2009-08-02",
        "gross": 1467230.0
      },
      {
        "week": "W11",
        "week_ending": "2009-08-09",
        "gross": 1493502.0
      },
      {
        "week": "W12",
        "week_ending": "2009-08-16",
        "gross": 1479613.0
      },
      {
        "week": "W13",
        "week_ending": "2009-08-23",
        "gross": 1444633.0
      },
      {
        "week": "W14",
        "week_ending": "2009-08-30",
        "gross": 1350770.0
      },
      {
        "week": "W15",
        "week_ending": "2009-09-06",
        "gross": 1239731.0
      },
      {
        "week": "W16",
        "week_ending": "2009-09-13",
        "gross": 1105598.0
      },
      {
        "week": "W17",
        "week_ending": "2009-09-20",
        "gross": 1123205.0
      },
      {
        "week": "W18",
        "week_ending": "2009-09-27",
        "gross": 1204242.0
      },
      {
        "week": "W19",
        "week_ending": "2009-10-04",
        "gross": 1161854.0
      },
      {
        "week": "W20",
        "week_ending": "2009-10-11",
        "gross": 1413511.0
      },
      {
        "week": "W21",
        "week_ending": "2009-10-18",
        "gross": 1373872.0
      },
      {
        "week": "W22",
        "week_ending": "2009-10-25",
        "gross": 1291847.0
      },
      {
        "week": "W23",
        "week_ending": "2009-11-01",
        "gross": 1136368.0
      },
      {
        "week": "W24",
        "week_ending": "2009-11-08",
        "gross": 1244389.0
      },
      {
        "week": "W25",
        "week_ending": "2009-11-15",
        "gross": 1166487.0
      },
      {
        "week": "W26",
        "week_ending": "2009-11-22",
        "gross": 1191066.0
      },
      {
        "week": "W27",
        "week_ending": "2009-11-29",
        "gross": 1693074.0
      },
      {
        "week": "W28",
        "week_ending": "2009-12-06",
        "gross": 1356260.0
      },
      {
        "week": "W29",
        "week_ending": "2009-12-13",
        "gross": 1428646.0
      },
      {
        "week": "W30",
        "week_ending": "2009-12-20",
        "gross": 1489984.0
      },
      {
        "week": "W31",
        "week_ending": "2009-12-27",
        "gross": 1714566.0
      },
      {
        "week": "W32",
        "week_ending": "2010-01-03",
        "gross": 1740130.0
      },
      {
        "week": "W33",
        "week_ending": "2010-01-10",
        "gross": 1377959.0
      },
      {
        "week": "W34",
        "week_ending": "2010-01-17",
        "gross": 1287715.0
      },
      {
        "week": "W35",
        "week_ending": "2010-01-24",
        "gross": 1029469.0
      },
      {
        "week": "W36",
        "week_ending": "2010-01-31",
        "gross": 939523.0
      },
      {
        "week": "W37",
        "week_ending": "2010-02-07",
        "gross": 944733.0
      },
      {
        "week": "W38",
        "week_ending": "2010-02-14",
        "gross": 1213222.0
      },
      {
        "week": "W39",
        "week_ending": "2010-02-21",
        "gross": 1454918.0
      },
      {
        "week": "W40",
        "week_ending": "2010-02-28",
        "gross": 1012545.0
      },
      {
        "week": "W41",
        "week_ending": "2010-03-07",
        "gross": 1042653.0
      },
      {
        "week": "W42",
        "week_ending": "2010-03-14",
        "gross": 1191289.0
      },
      {
        "week": "W43",
        "week_ending": "2010-03-21",
        "gross": 1328250.0
      },
      {
        "week": "W44",
        "week_ending": "2010-03-28",
        "gross": 1357896.0
      },
      {
        "week": "W45",
        "week_ending": "2010-04-04",
        "gross": 1544633.0
      },
      {
        "week": "W46",
        "week_ending": "2010-04-11",
        "gross": 1530532.0
      },
      {
        "week": "W47",
        "week_ending": "2010-04-18",
        "gross": 1378187.0
      },
      {
        "week": "W48",
        "week_ending": "2010-04-25",
        "gross": 1412843.0
      },
      {
        "week": "W49",
        "week_ending": "2010-05-02",
        "gross": 1299404.0
      },
      {
        "week": "W50",
        "week_ending": "2010-05-09",
        "gross": 1371385.0
      },
      {
        "week": "W51",
        "week_ending": "2010-05-16",
        "gross": 1391151.0
      },
      {
        "week": "W52",
        "week_ending": "2010-05-23",
        "gross": 1406974.0
      },
      {
        "week": "W1",
        "week_ending": "2010-05-30",
        "gross": 1415009.0
      },
      {
        "week": "W2",
        "week_ending": "2010-06-06",
        "gross": 1472188.0
      },
      {
        "week": "W3",
        "week_ending": "2010-06-13",
        "gross": 1495996.0
      },
      {
        "week": "W4",
        "week_ending": "2010-06-20",
        "gross": 1527708.0
      },
      {
        "week": "W5",
        "week_ending": "2010-06-27",
        "gross": 1551798.0
      },
      {
        "week": "W6",
        "week_ending": "2010-07-04",
        "gross": 1583358.0
      },
      {
        "week": "W7",
        "week_ending": "2010-07-11",
        "gross": 1634367.0
      },
      {
        "week": "W8",
        "week_ending": "2010-07-18",
        "gross": 1624092.0
      },
      {
        "week": "W9",
        "week_ending": "2010-07-25",
        "gross": 1617207.0
      },
      {
        "week": "W10",
        "week_ending": "2010-08-01",
        "gross": 1643193.0
      },
      {
        "week": "W11",
        "week_ending": "2010-08-08",
        "gross": 1636598.0
      },
      {
        "week": "W12",
        "week_ending": "2010-08-15",
        "gross": 1643356.0
      },
      {
        "week": "W13",
        "week_ending": "2010-08-22",
        "gross": 1632627.0
      },
      {
        "week": "W14",
        "week_ending": "2010-08-29",
        "gross": 1546227.0
      },
      {
        "week": "W15",
        "week_ending": "2010-09-05",
        "gross": 1467779.0
      },
      {
        "week": "W16",
        "week_ending": "2010-09-12",
        "gross": 1228315.0
      },
      {
        "week": "W17",
        "week_ending": "2010-09-19",
        "gross": 1210030.0
      },
      {
        "week": "W18",
        "week_ending": "2010-09-26",
        "gross": 1269344.0
      },
      {
        "week": "W19",
        "week_ending": "2010-10-03",
        "gross": 1266452.0
      },
      {
        "week": "W20",
        "week_ending": "2010-10-10",
        "gross": 1544241.0
      },
      {
        "week": "W21",
        "week_ending": "2010-10-17",
        "gross": 1452507.0
      },
      {
        "week": "W22",
        "week_ending": "2010-10-24",
        "gross": 1411468.0
      },
      {
        "week": "W23",
        "week_ending": "2010-10-31",
        "gross": 1259380.0
      },
      {
        "week": "W24",
        "week_ending": "2010-11-07",
        "gross": 1366498.0
      },
      {
        "week": "W25",
        "week_ending": "2010-11-14",
        "gross": 1371477.0
      },
      {
        "week": "W26",
        "week_ending": "2010-11-21",
        "gross": 1331448.0
      },
      {
        "week": "W27",
        "week_ending": "2010-11-28",
        "gross": 1870565.0
      },
      {
        "week": "W28",
        "week_ending": "2010-12-05",
        "gross": 1529019.0
      },
      {
        "week": "W29",
        "week_ending": "2010-12-12",
        "gross": 1575589.0
      },
      {
        "week": "W30",
        "week_ending": "2010-12-19",
        "gross": 1571953.0
      },
      {
        "week": "W31",
        "week_ending": "2010-12-26",
        "gross": 1823766.0
      },
      {
        "week": "W32",
        "week_ending": "2011-01-02",
        "gross": 1993520.0
      },
      {
        "week": "W33",
        "week_ending": "2011-01-09",
        "gross": 1550640.0
      },
      {
        "week": "W34",
        "week_ending": "2011-01-16",
        "gross": 1334354.0
      },
      {
        "week": "W35",
        "week_ending": "2011-01-23",
        "gross": 993169.0
      },
      {
        "week": "W36",
        "week_ending": "2011-01-30",
        "gross": 1139161.0
      },
      {
        "week": "W37",
        "week_ending": "2011-02-06",
        "gross": 1089357.0
      },
      {
        "week": "W38",
        "week_ending": "2011-02-13",
        "gross": 1282552.0
      },
      {
        "week": "W39",
        "week_ending": "2011-02-20",
        "gross": 1534779.0
      },
      {
        "week": "W40",
        "week_ending": "2011-02-27",
        "gross": 1541682.0
      },
      {
        "week": "W41",
        "week_ending": "2011-03-06",
        "gross": 1212418.0
      },
      {
        "week": "W42",
        "week_ending": "2011-03-13",
        "gross": 1498910.0
      },
      {
        "week": "W43",
        "week_ending": "2011-03-20",
        "gross": 1612549.0
      },
      {
        "week": "W44",
        "week_ending": "2011-03-27",
        "gross": 1577631.0
      },
      {
        "week": "W45",
        "week_ending": "2011-04-03",
        "gross": 1580848.0
      },
      {
        "week": "W46",
        "week_ending": "2011-04-10",
        "gross": 1560631.0
      },
      {
        "week": "W47",
        "week_ending": "2011-04-17",
        "gross": 1619576.0
      },
      {
        "week": "W48",
        "week_ending": "2011-04-24",
        "gross": 1911078.0
      },
      {
        "week": "W49",
        "week_ending": "2011-05-01",
        "gross": 1754459.0
      },
      {
        "week": "W50",
        "week_ending": "2011-05-08",
        "gross": 1601654.0
      },
      {
        "week": "W51",
        "week_ending": "2011-05-15",
        "gross": 1562498.0
      },
      {
        "week": "W52",
        "week_ending": "2011-05-22",
        "gross": 1649365.0
      },
      {
        "week": "W53",
        "week_ending": "2011-05-29",
        "gross": 1652879.0
      },
      {
        "week": "W1",
        "week_ending": "2011-06-05",
        "gross": 1656189.0
      },
      {
        "week": "W2",
        "week_ending": "2011-06-12",
        "gross": 1690120.0
      },
      {
        "week": "W3",
        "week_ending": "2011-06-19",
        "gross": 1734459.0
      },
      {
        "week": "W4",
        "week_ending": "2011-06-26",
        "gross": 1748215.0
      },
      {
        "week": "W5",
        "week_ending": "2011-07-03",
        "gross": 1753577.0
      },
      {
        "week": "W6",
        "week_ending": "2011-07-10",
        "gross": 1849388.0
      },
      {
        "week": "W7",
        "week_ending": "2011-07-17",
        "gross": 1841720.0
      },
      {
        "week": "W8",
        "week_ending": "2011-07-24",
        "gross": 1854764.0
      },
      {
        "week": "W9",
        "week_ending": "2011-07-31",
        "gross": 1855567.0
      },
      {
        "week": "W10",
        "week_ending": "2011-08-07",
        "gross": 1851542.0
      },
      {
        "week": "W11",
        "week_ending": "2011-08-14",
        "gross": 1842424.0
      },
      {
        "week": "W12",
        "week_ending": "2011-08-21",
        "gross": 1790309.0
      },
      {
        "week": "W14",
        "week_ending": "2011-09-04",
        "gross": 1592469.0
      },
      {
        "week": "W15",
        "week_ending": "2011-09-11",
        "gross": 1299169.0
      },
      {
        "week": "W16",
        "week_ending": "2011-09-18",
        "gross": 1414948.0
      },
      {
        "week": "W17",
        "week_ending": "2011-09-25",
        "gross": 1352896.0
      },
      {
        "week": "W18",
        "week_ending": "2011-10-02",
        "gross": 1414779.0
      },
      {
        "week": "W19",
        "week_ending": "2011-10-09",
        "gross": 1660023.0
      },
      {
        "week": "W20",
        "week_ending": "2011-10-16",
        "gross": 1669563.0
      },
      {
        "week": "W21",
        "week_ending": "2011-10-23",
        "gross": 1561390.0
      },
      {
        "week": "W22",
        "week_ending": "2011-10-30",
        "gross": 1537920.0
      },
      {
        "week": "W23",
        "week_ending": "2011-11-06",
        "gross": 1579280.0
      },
      {
        "week": "W24",
        "week_ending": "2011-11-13",
        "gross": 1567670.0
      },
      {
        "week": "W25",
        "week_ending": "2011-11-20",
        "gross": 1532701.0
      },
      {
        "week": "W26",
        "week_ending": "2011-11-27",
        "gross": 2079616.0
      },
      {
        "week": "W27",
        "week_ending": "2011-12-04",
        "gross": 1682555.0
      },
      {
        "week": "W28",
        "week_ending": "2011-12-11",
        "gross": 1791917.0
      },
      {
        "week": "W29",
        "week_ending": "2011-12-18",
        "gross": 1833881.0
      },
      {
        "week": "W30",
        "week_ending": "2011-12-25",
        "gross": 1981442.0
      },
      {
        "week": "W31",
        "week_ending": "2012-01-01",
        "gross": 2444132.0
      },
      {
        "week": "W32",
        "week_ending": "2012-01-08",
        "gross": 1872430.0
      },
      {
        "week": "W33",
        "week_ending": "2012-01-15",
        "gross": 1589980.0
      },
      {
        "week": "W34",
        "week_ending": "2012-01-22",
        "gross": 1445999.0
      },
      {
        "week": "W35",
        "week_ending": "2012-01-29",
        "gross": 1382353.0
      },
      {
        "week": "W36",
        "week_ending": "2012-02-05",
        "gross": 1226681.0
      },
      {
        "week": "W37",
        "week_ending": "2012-02-12",
        "gross": 1349837.0
      },
      {
        "week": "W38",
        "week_ending": "2012-02-19",
        "gross": 1665141.0
      },
      {
        "week": "W39",
        "week_ending": "2012-02-26",
        "gross": 1732972.0
      },
      {
        "week": "W40",
        "week_ending": "2012-03-04",
        "gross": 1396438.0
      },
      {
        "week": "W41",
        "week_ending": "2012-03-11",
        "gross": 1520084.0
      },
      {
        "week": "W42",
        "week_ending": "2012-03-18",
        "gross": 1760703.0
      },
      {
        "week": "W43",
        "week_ending": "2012-03-25",
        "gross": 1742053.0
      },
      {
        "week": "W44",
        "week_ending": "2012-04-01",
        "gross": 1843641.0
      },
      {
        "week": "W45",
        "week_ending": "2012-04-08",
        "gross": 2081189.0
      },
      {
        "week": "W46",
        "week_ending": "2012-04-15",
        "gross": 2026374.0
      },
      {
        "week": "W47",
        "week_ending": "2012-04-22",
        "gross": 1804258.0
      },
      {
        "week": "W48",
        "week_ending": "2012-04-29",
        "gross": 1761855.0
      },
      {
        "week": "W49",
        "week_ending": "2012-05-06",
        "gross": 1795178.0
      },
      {
        "week": "W50",
        "week_ending": "2012-05-13",
        "gross": 1717281.0
      },
      {
        "week": "W51",
        "week_ending": "2012-05-20",
        "gross": 1843265.0
      },
      {
        "week": "W52",
        "week_ending": "2012-05-27",
        "gross": 1809051.0
      },
      {
        "week": "W1",
        "week_ending": "2012-06-03",
        "gross": 1781682.0
      },
      {
        "week": "W2",
        "week_ending": "2012-06-10",
        "gross": 1847364.0
      },
      {
        "week": "W3",
        "week_ending": "2012-06-17",
        "gross": 1878450.0
      },
      {
        "week": "W4",
        "week_ending": "2012-06-24",
        "gross": 1953376.0
      },
      {
        "week": "W5",
        "week_ending": "2012-07-01",
        "gross": 1944704.0
      },
      {
        "week": "W6",
        "week_ending": "2012-07-08",
        "gross": 1998159.0
      },
      {
        "week": "W7",
        "week_ending": "2012-07-15",
        "gross": 2002353.0
      },
      {
        "week": "W8",
        "week_ending": "2012-07-22",
        "gross": 2219534.0
      },
      {
        "week": "W9",
        "week_ending": "2012-07-29",
        "gross": 2039698.0
      },
      {
        "week": "W10",
        "week_ending": "2012-08-05",
        "gross": 2013943.0
      },
      {
        "week": "W11",
        "week_ending": "2012-08-12",
        "gross": 2219736.0
      },
      {
        "week": "W12",
        "week_ending": "2012-08-19",
        "gross": 1958780.0
      },
      {
        "week": "W13",
        "week_ending": "2012-08-26",
        "gross": 1753380.0
      },
      {
        "week": "W14",
        "week_ending": "2012-09-02",
        "gross": 1721417.0
      },
      {
        "week": "W15",
        "week_ending": "2012-09-09",
        "gross": 1566963.0
      },
      {
        "week": "W16",
        "week_ending": "2012-09-16",
        "gross": 1599094.0
      },
      {
        "week": "W17",
        "week_ending": "2012-09-23",
        "gross": 1555752.0
      },
      {
        "week": "W18",
        "week_ending": "2012-09-30",
        "gross": 1600129.0
      },
      {
        "week": "W19",
        "week_ending": "2012-10-07",
        "gross": 1831098.0
      },
      {
        "week": "W20",
        "week_ending": "2012-10-14",
        "gross": 1769949.0
      },
      {
        "week": "W21",
        "week_ending": "2012-10-21",
        "gross": 1718718.0
      },
      {
        "week": "W22",
        "week_ending": "2012-10-28",
        "gross": 1431056.0
      },
      {
        "week": "W24",
        "week_ending": "2012-11-11",
        "gross": 1506571.0
      },
      {
        "week": "W25",
        "week_ending": "2012-11-18",
        "gross": 1402169.0
      },
      {
        "week": "W26",
        "week_ending": "2012-11-25",
        "gross": 2125661.0
      },
      {
        "week": "W27",
        "week_ending": "2012-12-02",
        "gross": 1647968.0
      },
      {
        "week": "W28",
        "week_ending": "2012-12-09",
        "gross": 1833258.0
      },
      {
        "week": "W29",
        "week_ending": "2012-12-16",
        "gross": 1840393.0
      },
      {
        "week": "W30",
        "week_ending": "2012-12-23",
        "gross": 2129609.0
      },
      {
        "week": "W31",
        "week_ending": "2012-12-30",
        "gross": 2666616.0
      },
      {
        "week": "W32",
        "week_ending": "2013-01-06",
        "gross": 2017921.0
      },
      {
        "week": "W33",
        "week_ending": "2013-01-13",
        "gross": 1620752.0
      },
      {
        "week": "W34",
        "week_ending": "2013-01-20",
        "gross": 1547560.0
      },
      {
        "week": "W35",
        "week_ending": "2013-01-27",
        "gross": 1515827.0
      },
      {
        "week": "W36",
        "week_ending": "2013-02-03",
        "gross": 1395073.0
      },
      {
        "week": "W37",
        "week_ending": "2013-02-10",
        "gross": 1333769.0
      },
      {
        "week": "W38",
        "week_ending": "2013-02-17",
        "gross": 1795279.0
      },
      {
        "week": "W39",
        "week_ending": "2013-02-24",
        "gross": 1779324.0
      },
      {
        "week": "W40",
        "week_ending": "2013-03-03",
        "gross": 1431205.0
      },
      {
        "week": "W41",
        "week_ending": "2013-03-10",
        "gross": 1567729.0
      },
      {
        "week": "W42",
        "week_ending": "2013-03-17",
        "gross": 1776767.0
      },
      {
        "week": "W43",
        "week_ending": "2013-03-24",
        "gross": 1892803.0
      },
      {
        "week": "W44",
        "week_ending": "2013-03-31",
        "gross": 2385081.0
      },
      {
        "week": "W45",
        "week_ending": "2013-04-07",
        "gross": 2081319.0
      },
      {
        "week": "W46",
        "week_ending": "2013-04-14",
        "gross": 1733283.0
      },
      {
        "week": "W47",
        "week_ending": "2013-04-21",
        "gross": 1835410.0
      },
      {
        "week": "W48",
        "week_ending": "2013-04-28",
        "gross": 1864611.0
      },
      {
        "week": "W49",
        "week_ending": "2013-05-05",
        "gross": 1829570.0
      },
      {
        "week": "W50",
        "week_ending": "2013-05-12",
        "gross": 1846975.0
      },
      {
        "week": "W51",
        "week_ending": "2013-05-19",
        "gross": 1887665.0
      },
      {
        "week": "W52",
        "week_ending": "2013-05-26",
        "gross": 1916698.0
      },
      {
        "week": "W1",
        "week_ending": "2013-06-02",
        "gross": 1870584.0
      },
      {
        "week": "W2",
        "week_ending": "2013-06-09",
        "gross": 1868936.0
      },
      {
        "week": "W3",
        "week_ending": "2013-06-16",
        "gross": 1951428.0
      },
      {
        "week": "W4",
        "week_ending": "2013-06-23",
        "gross": 1963852.0
      },
      {
        "week": "W5",
        "week_ending": "2013-06-30",
        "gross": 1971393.0
      },
      {
        "week": "W6",
        "week_ending": "2013-07-07",
        "gross": 2028471.0
      },
      {
        "week": "W7",
        "week_ending": "2013-07-14",
        "gross": 2070492.0
      },
      {
        "week": "W8",
        "week_ending": "2013-07-21",
        "gross": 2316189.0
      },
      {
        "week": "W9",
        "week_ending": "2013-07-28",
        "gross": 2155758.0
      },
      {
        "week": "W10",
        "week_ending": "2013-08-04",
        "gross": 2145484.0
      },
      {
        "week": "W11",
        "week_ending": "2013-08-11",
        "gross": 2149242.0
      },
      {
        "week": "W12",
        "week_ending": "2013-08-18",
        "gross": 2112788.0
      },
      {
        "week": "W13",
        "week_ending": "2013-08-25",
        "gross": 1875882.0
      },
      {
        "week": "W14",
        "week_ending": "2013-09-01",
        "gross": 1818423.0
      },
      {
        "week": "W15",
        "week_ending": "2013-09-08",
        "gross": 1680327.0
      },
      {
        "week": "W16",
        "week_ending": "2013-09-15",
        "gross": 1697637.0
      },
      {
        "week": "W17",
        "week_ending": "2013-09-22",
        "gross": 1743149.0
      },
      {
        "week": "W18",
        "week_ending": "2013-09-29",
        "gross": 1710914.0
      },
      {
        "week": "W19",
        "week_ending": "2013-10-06",
        "gross": 1722720.0
      },
      {
        "week": "W20",
        "week_ending": "2013-10-13",
        "gross": 1885054.0
      },
      {
        "week": "W21",
        "week_ending": "2013-10-20",
        "gross": 1804890.0
      },
      {
        "week": "W22",
        "week_ending": "2013-10-27",
        "gross": 1798361.0
      },
      {
        "week": "W23",
        "week_ending": "2013-11-03",
        "gross": 1699647.0
      },
      {
        "week": "W24",
        "week_ending": "2013-11-10",
        "gross": 1705540.0
      },
      {
        "week": "W25",
        "week_ending": "2013-11-17",
        "gross": 1437598.0
      },
      {
        "week": "W26",
        "week_ending": "2013-11-24",
        "gross": 1560773.0
      },
      {
        "week": "W27",
        "week_ending": "2013-12-01",
        "gross": 2365402.0
      },
      {
        "week": "W28",
        "week_ending": "2013-12-08",
        "gross": 1955923.0
      },
      {
        "week": "W29",
        "week_ending": "2013-12-15",
        "gross": 1818825.0
      },
      {
        "week": "W30",
        "week_ending": "2013-12-22",
        "gross": 2206379.0
      },
      {
        "week": "W31",
        "week_ending": "2013-12-29",
        "gross": 2837158.0
      },
      {
        "week": "W32",
        "week_ending": "2014-01-05",
        "gross": 2332390.0
      },
      {
        "week": "W33",
        "week_ending": "2014-01-12",
        "gross": 1714261.0
      },
      {
        "week": "W34",
        "week_ending": "2014-01-19",
        "gross": 1653132.0
      },
      {
        "week": "W35",
        "week_ending": "2014-01-26",
        "gross": 1608611.0
      },
      {
        "week": "W36",
        "week_ending": "2014-02-02",
        "gross": 1293167.0
      },
      {
        "week": "W37",
        "week_ending": "2014-02-09",
        "gross": 1397103.0
      },
      {
        "week": "W38",
        "week_ending": "2014-02-16",
        "gross": 1570787.0
      },
      {
        "week": "W39",
        "week_ending": "2014-02-23",
        "gross": 1754208.0
      },
      {
        "week": "W40",
        "week_ending": "2014-03-02",
        "gross": 1474205.0
      },
      {
        "week": "W41",
        "week_ending": "2014-03-09",
        "gross": 1511718.0
      },
      {
        "week": "W42",
        "week_ending": "2014-03-16",
        "gross": 1733679.0
      },
      {
        "week": "W43",
        "week_ending": "2014-03-23",
        "gross": 1828835.0
      },
      {
        "week": "W44",
        "week_ending": "2014-03-30",
        "gross": 1885162.0
      },
      {
        "week": "W45",
        "week_ending": "2014-04-06",
        "gross": 1683062.0
      },
      {
        "week": "W46",
        "week_ending": "2014-04-13",
        "gross": 1914937.0
      },
      {
        "week": "W47",
        "week_ending": "2014-04-20",
        "gross": 2543377.0
      },
      {
        "week": "W48",
        "week_ending": "2014-04-27",
        "gross": 2143746.0
      },
      {
        "week": "W49",
        "week_ending": "2014-05-04",
        "gross": 1940102.0
      },
      {
        "week": "W50",
        "week_ending": "2014-05-11",
        "gross": 1693549.0
      },
      {
        "week": "W51",
        "week_ending": "2014-05-18",
        "gross": 1896455.0
      },
      {
        "week": "W52",
        "week_ending": "2014-05-25",
        "gross": 2006651.0
      },
      {
        "week": "W1",
        "week_ending": "2014-06-01",
        "gross": 1959485.0
      },
      {
        "week": "W2",
        "week_ending": "2014-06-08",
        "gross": 1949684.0
      },
      {
        "week": "W3",
        "week_ending": "2014-06-15",
        "gross": 2043643.0
      },
      {
        "week": "W4",
        "week_ending": "2014-06-22",
        "gross": 2098868.0
      },
      {
        "week": "W5",
        "week_ending": "2014-06-29",
        "gross": 2044928.0
      },
      {
        "week": "W6",
        "week_ending": "2014-07-06",
        "gross": 2066169.0
      },
      {
        "week": "W7",
        "week_ending": "2014-07-13",
        "gross": 2151409.0
      },
      {
        "week": "W8",
        "week_ending": "2014-07-20",
        "gross": 2431017.0
      },
      {
        "week": "W9",
        "week_ending": "2014-07-27",
        "gross": 2304798.0
      },
      {
        "week": "W10",
        "week_ending": "2014-08-03",
        "gross": 2559076.0
      },
      {
        "week": "W11",
        "week_ending": "2014-08-10",
        "gross": 2295313.0
      },
      {
        "week": "W12",
        "week_ending": "2014-08-17",
        "gross": 2208482.0
      },
      {
        "week": "W13",
        "week_ending": "2014-08-24",
        "gross": 1955396.0
      },
      {
        "week": "W14",
        "week_ending": "2014-08-31",
        "gross": 1932032.0
      },
      {
        "week": "W15",
        "week_ending": "2014-09-07",
        "gross": 1677604.0
      },
      {
        "week": "W16",
        "week_ending": "2014-09-14",
        "gross": 1725567.0
      },
      {
        "week": "W17",
        "week_ending": "2014-09-21",
        "gross": 1740907.0
      },
      {
        "week": "W18",
        "week_ending": "2014-09-28",
        "gross": 1754196.0
      },
      {
        "week": "W19",
        "week_ending": "2014-10-05",
        "gross": 1853776.0
      },
      {
        "week": "W20",
        "week_ending": "2014-10-12",
        "gross": 2050270.0
      },
      {
        "week": "W21",
        "week_ending": "2014-10-19",
        "gross": 1895200.0
      },
      {
        "week": "W22",
        "week_ending": "2014-10-26",
        "gross": 1851135.0
      },
      {
        "week": "W23",
        "week_ending": "2014-11-02",
        "gross": 1700190.0
      },
      {
        "week": "W24",
        "week_ending": "2014-11-09",
        "gross": 1737729.0
      },
      {
        "week": "W25",
        "week_ending": "2014-11-16",
        "gross": 1527989.0
      },
      {
        "week": "W26",
        "week_ending": "2014-11-23",
        "gross": 1711467.0
      },
      {
        "week": "W27",
        "week_ending": "2014-11-30",
        "gross": 2422719.0
      },
      {
        "week": "W28",
        "week_ending": "2014-12-07",
        "gross": 1919765.0
      },
      {
        "week": "W29",
        "week_ending": "2014-12-14",
        "gross": 1925063.0
      },
      {
        "week": "W30",
        "week_ending": "2014-12-21",
        "gross": 2200409.0
      },
      {
        "week": "W31",
        "week_ending": "2014-12-28",
        "gross": 2885371.0
      },
      {
        "week": "W32",
        "week_ending": "2015-01-04",
        "gross": 2514994.0
      },
      {
        "week": "W33",
        "week_ending": "2015-01-11",
        "gross": 1840464.0
      },
      {
        "week": "W34",
        "week_ending": "2015-01-18",
        "gross": 1721611.0
      },
      {
        "week": "W35",
        "week_ending": "2015-01-25",
        "gross": 1641207.0
      },
      {
        "week": "W36",
        "week_ending": "2015-02-01",
        "gross": 1337983.0
      },
      {
        "week": "W37",
        "week_ending": "2015-02-08",
        "gross": 1463314.0
      },
      {
        "week": "W38",
        "week_ending": "2015-02-15",
        "gross": 1726042.0
      },
      {
        "week": "W39",
        "week_ending": "2015-02-22",
        "gross": 1940457.0
      },
      {
        "week": "W40",
        "week_ending": "2015-03-01",
        "gross": 1490989.0
      },
      {
        "week": "W41",
        "week_ending": "2015-03-08",
        "gross": 1450034.0
      },
      {
        "week": "W42",
        "week_ending": "2015-03-15",
        "gross": 1824627.0
      },
      {
        "week": "W43",
        "week_ending": "2015-03-22",
        "gross": 1901829.0
      },
      {
        "week": "W44",
        "week_ending": "2015-03-29",
        "gross": 2064202.0
      },
      {
        "week": "W45",
        "week_ending": "2015-04-05",
        "gross": 2633531.0
      },
      {
        "week": "W46",
        "week_ending": "2015-04-12",
        "gross": 2293061.0
      },
      {
        "week": "W47",
        "week_ending": "2015-04-19",
        "gross": 1843463.0
      },
      {
        "week": "W48",
        "week_ending": "2015-04-26",
        "gross": 1972747.0
      },
      {
        "week": "W49",
        "week_ending": "2015-05-03",
        "gross": 1908299.0
      },
      {
        "week": "W50",
        "week_ending": "2015-05-10",
        "gross": 1701798.0
      },
      {
        "week": "W51",
        "week_ending": "2015-05-17",
        "gross": 1966567.0
      },
      {
        "week": "W52",
        "week_ending": "2015-05-24",
        "gross": 2066573.0
      },
      {
        "week": "W1",
        "week_ending": "2015-05-31",
        "gross": 2026910.0
      },
      {
        "week": "W2",
        "week_ending": "2015-06-07",
        "gross": 1959636.0
      },
      {
        "week": "W3",
        "week_ending": "2015-06-14",
        "gross": 2102748.0
      },
      {
        "week": "W4",
        "week_ending": "2015-06-21",
        "gross": 2154719.0
      },
      {
        "week": "W5",
        "week_ending": "2015-06-28",
        "gross": 2120670.0
      },
      {
        "week": "W6",
        "week_ending": "2015-07-05",
        "gross": 2143344.0
      },
      {
        "week": "W7",
        "week_ending": "2015-07-12",
        "gross": 2308891.0
      },
      {
        "week": "W8",
        "week_ending": "2015-07-19",
        "gross": 2620016.0
      },
      {
        "week": "W9",
        "week_ending": "2015-07-26",
        "gross": 2408501.0
      },
      {
        "week": "W10",
        "week_ending": "2015-08-02",
        "gross": 2624288.0
      },
      {
        "week": "W11",
        "week_ending": "2015-08-09",
        "gross": 2333537.0
      },
      {
        "week": "W12",
        "week_ending": "2015-08-16",
        "gross": 2165067.0
      },
      {
        "week": "W13",
        "week_ending": "2015-08-23",
        "gross": 1986190.0
      },
      {
        "week": "W14",
        "week_ending": "2015-08-30",
        "gross": 1835217.0
      },
      {
        "week": "W15",
        "week_ending": "2015-09-06",
        "gross": 1741459.0
      },
      {
        "week": "W16",
        "week_ending": "2015-09-13",
        "gross": 1727320.0
      },
      {
        "week": "W17",
        "week_ending": "2015-09-20",
        "gross": 1791791.0
      },
      {
        "week": "W18",
        "week_ending": "2015-09-27",
        "gross": 1758556.0
      },
      {
        "week": "W19",
        "week_ending": "2015-10-04",
        "gross": 1892393.0
      },
      {
        "week": "W20",
        "week_ending": "2015-10-11",
        "gross": 2033230.0
      },
      {
        "week": "W21",
        "week_ending": "2015-10-18",
        "gross": 1932132.0
      },
      {
        "week": "W22",
        "week_ending": "2015-10-25",
        "gross": 1901907.0
      },
      {
        "week": "W23",
        "week_ending": "2015-11-01",
        "gross": 1640663.0
      },
      {
        "week": "W24",
        "week_ending": "2015-11-08",
        "gross": 1764832.0
      },
      {
        "week": "W25",
        "week_ending": "2015-11-15",
        "gross": 1633344.0
      },
      {
        "week": "W26",
        "week_ending": "2015-11-22",
        "gross": 1712500.0
      },
      {
        "week": "W27",
        "week_ending": "2015-11-29",
        "gross": 2436498.0
      },
      {
        "week": "W28",
        "week_ending": "2015-12-06",
        "gross": 1983820.0
      },
      {
        "week": "W29",
        "week_ending": "2015-12-13",
        "gross": 2008986.0
      },
      {
        "week": "W30",
        "week_ending": "2015-12-20",
        "gross": 2152296.0
      },
      {
        "week": "W32",
        "week_ending": "2016-01-03",
        "gross": 2878505.0
      },
      {
        "week": "W33",
        "week_ending": "2016-01-10",
        "gross": 1812024.0
      },
      {
        "week": "W34",
        "week_ending": "2016-01-17",
        "gross": 1660171.0
      },
      {
        "week": "W36",
        "week_ending": "2016-01-31",
        "gross": 1513498.0
      },
      {
        "week": "W37",
        "week_ending": "2016-02-07",
        "gross": 1533402.5
      },
      {
        "week": "W38",
        "week_ending": "2016-02-14",
        "gross": 1717042.5
      },
      {
        "week": "W39",
        "week_ending": "2016-02-21",
        "gross": 1851720.0
      },
      {
        "week": "W40",
        "week_ending": "2016-02-28",
        "gross": 1469120.0
      },
      {
        "week": "W41",
        "week_ending": "2016-03-06",
        "gross": 1461331.0
      },
      {
        "week": "W42",
        "week_ending": "2016-03-13",
        "gross": 1708789.0
      },
      {
        "week": "W43",
        "week_ending": "2016-03-20",
        "gross": 2044101.0
      },
      {
        "week": "W44",
        "week_ending": "2016-03-27",
        "gross": 2629844.0
      },
      {
        "week": "W45",
        "week_ending": "2016-04-03",
        "gross": 2289548.0
      },
      {
        "week": "W46",
        "week_ending": "2016-04-10",
        "gross": 1996041.0
      },
      {
        "week": "W47",
        "week_ending": "2016-04-17",
        "gross": 1939509.0
      },
      {
        "week": "W48",
        "week_ending": "2016-04-24",
        "gross": 1995760.0
      },
      {
        "week": "W49",
        "week_ending": "2016-05-01",
        "gross": 1950539.0
      },
      {
        "week": "W50",
        "week_ending": "2016-05-08",
        "gross": 2007738.0
      },
      {
        "week": "W51",
        "week_ending": "2016-05-15",
        "gross": 1651070.0
      },
      {
        "week": "W52",
        "week_ending": "2016-05-22",
        "gross": 2056550.0
      },
      {
        "week": "W1",
        "week_ending": "2016-05-29",
        "gross": 2072450.0
      },
      {
        "week": "W2",
        "week_ending": "2016-06-05",
        "gross": 2059644.0
      },
      {
        "week": "W3",
        "week_ending": "2016-06-12",
        "gross": 2071899.0
      },
      {
        "week": "W4",
        "week_ending": "2016-06-19",
        "gross": 2106410.0
      },
      {
        "week": "W5",
        "week_ending": "2016-06-26",
        "gross": 2113062.0
      },
      {
        "week": "W6",
        "week_ending": "2016-07-03",
        "gross": 2164298.0
      },
      {
        "week": "W7",
        "week_ending": "2016-07-10",
        "gross": 2255572.0
      },
      {
        "week": "W8",
        "week_ending": "2016-07-17",
        "gross": 2513984.0
      },
      {
        "week": "W9",
        "week_ending": "2016-07-24",
        "gross": 2310911.0
      },
      {
        "week": "W10",
        "week_ending": "2016-07-31",
        "gross": 2554453.0
      },
      {
        "week": "W11",
        "week_ending": "2016-08-07",
        "gross": 2292428.0
      },
      {
        "week": "W12",
        "week_ending": "2016-08-14",
        "gross": 2233894.0
      },
      {
        "week": "W13",
        "week_ending": "2016-08-21",
        "gross": 2048009.0
      },
      {
        "week": "W14",
        "week_ending": "2016-08-28",
        "gross": 1933277.0
      },
      {
        "week": "W15",
        "week_ending": "2016-09-04",
        "gross": 1867689.0
      },
      {
        "week": "W16",
        "week_ending": "2016-09-11",
        "gross": 1713028.5
      },
      {
        "week": "W17",
        "week_ending": "2016-09-18",
        "gross": 1849065.5
      },
      {
        "week": "W18",
        "week_ending": "2016-09-25",
        "gross": 1789056.0
      },
      {
        "week": "W19",
        "week_ending": "2016-10-02",
        "gross": 1862033.0
      },
      {
        "week": "W20",
        "week_ending": "2016-10-09",
        "gross": 2055928.0
      },
      {
        "week": "W21",
        "week_ending": "2016-10-16",
        "gross": 1962745.0
      },
      {
        "week": "W22",
        "week_ending": "2016-10-23",
        "gross": 1971896.0
      },
      {
        "week": "W23",
        "week_ending": "2016-10-30",
        "gross": 1837613.0
      },
      {
        "week": "W24",
        "week_ending": "2016-11-06",
        "gross": 1834961.0
      },
      {
        "week": "W25",
        "week_ending": "2016-11-13",
        "gross": 1838816.0
      },
      {
        "week": "W26",
        "week_ending": "2016-11-20",
        "gross": 1812204.0
      },
      {
        "week": "W27",
        "week_ending": "2016-11-27",
        "gross": 2496332.0
      },
      {
        "week": "W28",
        "week_ending": "2016-12-04",
        "gross": 1899705.0
      },
      {
        "week": "W29",
        "week_ending": "2016-12-11",
        "gross": 2119872.0
      },
      {
        "week": "W30",
        "week_ending": "2016-12-18",
        "gross": 2191076.0
      },
      {
        "week": "W31",
        "week_ending": "2016-12-25",
        "gross": 2128859.0
      },
      {
        "week": "W32",
        "week_ending": "2017-01-01",
        "gross": 3098330.0
      },
      {
        "week": "W33",
        "week_ending": "2017-01-08",
        "gross": 2045683.0
      },
      {
        "week": "W34",
        "week_ending": "2017-01-15",
        "gross": 1800719.0
      },
      {
        "week": "W35",
        "week_ending": "2017-01-22",
        "gross": 1657163.0
      },
      {
        "week": "W36",
        "week_ending": "2017-01-29",
        "gross": 1647390.0
      },
      {
        "week": "W37",
        "week_ending": "2017-02-05",
        "gross": 1546352.0
      },
      {
        "week": "W38",
        "week_ending": "2017-02-12",
        "gross": 1553274.0
      },
      {
        "week": "W39",
        "week_ending": "2017-02-19",
        "gross": 1845100.0
      },
      {
        "week": "W40",
        "week_ending": "2017-02-26",
        "gross": 1861673.0
      },
      {
        "week": "W41",
        "week_ending": "2017-03-05",
        "gross": 1530680.0
      },
      {
        "week": "W42",
        "week_ending": "2017-03-12",
        "gross": 1740082.0
      },
      {
        "week": "W43",
        "week_ending": "2017-03-19",
        "gross": 1996381.0
      },
      {
        "week": "W44",
        "week_ending": "2017-03-26",
        "gross": 1920626.0
      },
      {
        "week": "W45",
        "week_ending": "2017-04-02",
        "gross": 2007559.0
      },
      {
        "week": "W46",
        "week_ending": "2017-04-09",
        "gross": 2073208.0
      },
      {
        "week": "W47",
        "week_ending": "2017-04-16",
        "gross": 2862724.0
      },
      {
        "week": "W48",
        "week_ending": "2017-04-23",
        "gross": 2151799.0
      },
      {
        "week": "W49",
        "week_ending": "2017-04-30",
        "gross": 1926741.0
      },
      {
        "week": "W50",
        "week_ending": "2017-05-07",
        "gross": 1950008.0
      },
      {
        "week": "W51",
        "week_ending": "2017-05-14",
        "gross": 1638506.0
      },
      {
        "week": "W52",
        "week_ending": "2017-05-21",
        "gross": 1976301.0
      },
      {
        "week": "W1",
        "week_ending": "2017-05-28",
        "gross": 2073973.0
      },
      {
        "week": "W2",
        "week_ending": "2017-06-04",
        "gross": 2031825.0
      },
      {
        "week": "W3",
        "week_ending": "2017-06-11",
        "gross": 2096787.0
      },
      {
        "week": "W4",
        "week_ending": "2017-06-18",
        "gross": 2122697.0
      },
      {
        "week": "W5",
        "week_ending": "2017-06-25",
        "gross": 2146165.0
      },
      {
        "week": "W6",
        "week_ending": "2017-07-02",
        "gross": 2423941.0
      },
      {
        "week": "W7",
        "week_ending": "2017-07-09",
        "gross": 2262716.0
      },
      {
        "week": "W8",
        "week_ending": "2017-07-16",
        "gross": 2511628.0
      },
      {
        "week": "W9",
        "week_ending": "2017-07-23",
        "gross": 2310929.0
      },
      {
        "week": "W10",
        "week_ending": "2017-07-30",
        "gross": 2583039.0
      },
      {
        "week": "W11",
        "week_ending": "2017-08-06",
        "gross": 2276325.0
      },
      {
        "week": "W12",
        "week_ending": "2017-08-13",
        "gross": 2219979.0
      },
      {
        "week": "W13",
        "week_ending": "2017-08-20",
        "gross": 2147648.0
      },
      {
        "week": "W14",
        "week_ending": "2017-08-27",
        "gross": 2053299.0
      },
      {
        "week": "W15",
        "week_ending": "2017-09-03",
        "gross": 1999796.0
      },
      {
        "week": "W16",
        "week_ending": "2017-09-10",
        "gross": 1765446.0
      },
      {
        "week": "W17",
        "week_ending": "2017-09-17",
        "gross": 1791715.0
      },
      {
        "week": "W18",
        "week_ending": "2017-09-24",
        "gross": 1859496.0
      },
      {
        "week": "W19",
        "week_ending": "2017-10-01",
        "gross": 1876322.0
      },
      {
        "week": "W20",
        "week_ending": "2017-10-08",
        "gross": 2277458.0
      },
      {
        "week": "W21",
        "week_ending": "2017-10-15",
        "gross": 2079369.0
      },
      {
        "week": "W22",
        "week_ending": "2017-10-22",
        "gross": 2038474.0
      },
      {
        "week": "W23",
        "week_ending": "2017-10-29",
        "gross": 2019366.0
      },
      {
        "week": "W24",
        "week_ending": "2017-11-05",
        "gross": 1645163.0
      },
      {
        "week": "W25",
        "week_ending": "2017-11-12",
        "gross": 1908293.0
      },
      {
        "week": "W26",
        "week_ending": "2017-11-19",
        "gross": 1758185.0
      },
      {
        "week": "W27",
        "week_ending": "2017-11-26",
        "gross": 2651314.0
      },
      {
        "week": "W28",
        "week_ending": "2017-12-03",
        "gross": 2087845.0
      },
      {
        "week": "W29",
        "week_ending": "2017-12-10",
        "gross": 2305294.0
      },
      {
        "week": "W30",
        "week_ending": "2017-12-17",
        "gross": 2336750.0
      },
      {
        "week": "W31",
        "week_ending": "2017-12-24",
        "gross": 2682893.0
      },
      {
        "week": "W32",
        "week_ending": "2017-12-31",
        "gross": 3099930.0
      },
      {
        "week": "W33",
        "week_ending": "2018-01-07",
        "gross": 2622799.0
      },
      {
        "week": "W34",
        "week_ending": "2018-01-14",
        "gross": 1941493.0
      },
      {
        "week": "W35",
        "week_ending": "2018-01-21",
        "gross": 1852483.0
      },
      {
        "week": "W36",
        "week_ending": "2018-01-28",
        "gross": 1799379.0
      },
      {
        "week": "W37",
        "week_ending": "2018-02-04",
        "gross": 1667193.0
      },
      {
        "week": "W38",
        "week_ending": "2018-02-11",
        "gross": 1724602.0
      },
      {
        "week": "W39",
        "week_ending": "2018-02-18",
        "gross": 2029508.0
      },
      {
        "week": "W40",
        "week_ending": "2018-02-25",
        "gross": 1976388.0
      },
      {
        "week": "W41",
        "week_ending": "2018-03-04",
        "gross": 1797325.0
      },
      {
        "week": "W42",
        "week_ending": "2018-03-11",
        "gross": 1774590.0
      },
      {
        "week": "W43",
        "week_ending": "2018-03-18",
        "gross": 2025434.0
      },
      {
        "week": "W44",
        "week_ending": "2018-03-25",
        "gross": 2071519.0
      },
      {
        "week": "W45",
        "week_ending": "2018-04-01",
        "gross": 3092152.0
      },
      {
        "week": "W46",
        "week_ending": "2018-04-08",
        "gross": 2507181.0
      },
      {
        "week": "W47",
        "week_ending": "2018-04-15",
        "gross": 2136093.0
      },
      {
        "week": "W48",
        "week_ending": "2018-04-22",
        "gross": 2117628.0
      },
      {
        "week": "W49",
        "week_ending": "2018-04-29",
        "gross": 2134280.0
      },
      {
        "week": "W50",
        "week_ending": "2018-05-06",
        "gross": 2116907.0
      },
      {
        "week": "W51",
        "week_ending": "2018-05-13",
        "gross": 1834578.0
      },
      {
        "week": "W52",
        "week_ending": "2018-05-20",
        "gross": 2141255.0
      },
      {
        "week": "W53",
        "week_ending": "2018-05-27",
        "gross": 2200343.0
      },
      {
        "week": "W1",
        "week_ending": "2018-06-03",
        "gross": 2184714.0
      },
      {
        "week": "W2",
        "week_ending": "2018-06-10",
        "gross": 2203934.0
      },
      {
        "week": "W3",
        "week_ending": "2018-06-17",
        "gross": 2285109.0
      },
      {
        "week": "W4",
        "week_ending": "2018-06-24",
        "gross": 2308012.0
      },
      {
        "week": "W5",
        "week_ending": "2018-07-01",
        "gross": 2331687.0
      },
      {
        "week": "W6",
        "week_ending": "2018-07-08",
        "gross": 2493708.0
      },
      {
        "week": "W7",
        "week_ending": "2018-07-15",
        "gross": 2721986.0
      },
      {
        "week": "W8",
        "week_ending": "2018-07-22",
        "gross": 2488032.0
      },
      {
        "week": "W9",
        "week_ending": "2018-07-29",
        "gross": 2784211.0
      },
      {
        "week": "W10",
        "week_ending": "2018-08-05",
        "gross": 2476144.0
      },
      {
        "week": "W11",
        "week_ending": "2018-08-12",
        "gross": 2412158.0
      },
      {
        "week": "W12",
        "week_ending": "2018-08-19",
        "gross": 2340017.0
      },
      {
        "week": "W13",
        "week_ending": "2018-08-26",
        "gross": 2160990.0
      },
      {
        "week": "W14",
        "week_ending": "2018-09-02",
        "gross": 2110602.0
      },
      {
        "week": "W15",
        "week_ending": "2018-09-09",
        "gross": 1874691.0
      },
      {
        "week": "W16",
        "week_ending": "2018-09-16",
        "gross": 1925953.0
      },
      {
        "week": "W17",
        "week_ending": "2018-09-23",
        "gross": 2046978.0
      },
      {
        "week": "W18",
        "week_ending": "2018-09-30",
        "gross": 1990243.0
      },
      {
        "week": "W19",
        "week_ending": "2018-10-07",
        "gross": 2277162.0
      },
      {
        "week": "W20",
        "week_ending": "2018-10-14",
        "gross": 2156939.0
      },
      {
        "week": "W21",
        "week_ending": "2018-10-21",
        "gross": 2216979.0
      },
      {
        "week": "W22",
        "week_ending": "2018-10-28",
        "gross": 2103744.0
      },
      {
        "week": "W23",
        "week_ending": "2018-11-04",
        "gross": 2090669.0
      },
      {
        "week": "W24",
        "week_ending": "2018-11-11",
        "gross": 2082461.0
      },
      {
        "week": "W25",
        "week_ending": "2018-11-18",
        "gross": 2036711.0
      },
      {
        "week": "W26",
        "week_ending": "2018-11-25",
        "gross": 2776228.0
      },
      {
        "week": "W27",
        "week_ending": "2018-12-02",
        "gross": 2198618.0
      },
      {
        "week": "W28",
        "week_ending": "2018-12-09",
        "gross": 2329610.0
      },
      {
        "week": "W29",
        "week_ending": "2018-12-16",
        "gross": 2353831.0
      },
      {
        "week": "W30",
        "week_ending": "2018-12-23",
        "gross": 2761271.0
      },
      {
        "week": "W31",
        "week_ending": "2018-12-30",
        "gross": 3696974.0
      },
      {
        "week": "W32",
        "week_ending": "2019-01-06",
        "gross": 2468269.0
      },
      {
        "week": "W33",
        "week_ending": "2019-01-13",
        "gross": 1848667.0
      },
      {
        "week": "W34",
        "week_ending": "2019-01-20",
        "gross": 1794617.0
      },
      {
        "week": "W35",
        "week_ending": "2019-01-27",
        "gross": 1850189.0
      },
      {
        "week": "W36",
        "week_ending": "2019-02-03",
        "gross": 1649169.0
      },
      {
        "week": "W37",
        "week_ending": "2019-02-10",
        "gross": 1742668.0
      },
      {
        "week": "W38",
        "week_ending": "2019-02-17",
        "gross": 1966141.0
      },
      {
        "week": "W39",
        "week_ending": "2019-02-24",
        "gross": 2017833.0
      },
      {
        "week": "W40",
        "week_ending": "2019-03-03",
        "gross": 1795460.0
      },
      {
        "week": "W41",
        "week_ending": "2019-03-10",
        "gross": 1743799.5
      },
      {
        "week": "W42",
        "week_ending": "2019-03-17",
        "gross": 2024027.0
      },
      {
        "week": "W43",
        "week_ending": "2019-03-24",
        "gross": 2128040.0
      },
      {
        "week": "W44",
        "week_ending": "2019-03-31",
        "gross": 2158754.0
      },
      {
        "week": "W45",
        "week_ending": "2019-04-07",
        "gross": 2160102.0
      },
      {
        "week": "W46",
        "week_ending": "2019-04-14",
        "gross": 2245485.0
      },
      {
        "week": "W47",
        "week_ending": "2019-04-21",
        "gross": 3149674.0
      },
      {
        "week": "W48",
        "week_ending": "2019-04-28",
        "gross": 2451371.0
      },
      {
        "week": "W49",
        "week_ending": "2019-05-05",
        "gross": 2221394.0
      },
      {
        "week": "W50",
        "week_ending": "2019-05-12",
        "gross": 2042084.0
      },
      {
        "week": "W51",
        "week_ending": "2019-05-19",
        "gross": 2108608.0
      },
      {
        "week": "W52",
        "week_ending": "2019-05-26",
        "gross": 2317201.0
      },
      {
        "week": "W1",
        "week_ending": "2019-06-02",
        "gross": 2232096.0
      },
      {
        "week": "W2",
        "week_ending": "2019-06-09",
        "gross": 2315941.0
      },
      {
        "week": "W3",
        "week_ending": "2019-06-16",
        "gross": 2330287.0
      },
      {
        "week": "W4",
        "week_ending": "2019-06-23",
        "gross": 2422497.0
      },
      {
        "week": "W5",
        "week_ending": "2019-06-30",
        "gross": 2427914.0
      },
      {
        "week": "W6",
        "week_ending": "2019-07-07",
        "gross": 2580903.0
      },
      {
        "week": "W7",
        "week_ending": "2019-07-14",
        "gross": 2394536.0
      },
      {
        "week": "W8",
        "week_ending": "2019-07-21",
        "gross": 2538151.0
      },
      {
        "week": "W9",
        "week_ending": "2019-07-28",
        "gross": 2770947.0
      },
      {
        "week": "W10",
        "week_ending": "2019-08-04",
        "gross": 2488843.0
      },
      {
        "week": "W11",
        "week_ending": "2019-08-11",
        "gross": 2459148.0
      },
      {
        "week": "W12",
        "week_ending": "2019-08-18",
        "gross": 2313779.0
      },
      {
        "week": "W13",
        "week_ending": "2019-08-25",
        "gross": 2074579.0
      },
      {
        "week": "W14",
        "week_ending": "2019-09-01",
        "gross": 2036582.0
      },
      {
        "week": "W15",
        "week_ending": "2019-09-08",
        "gross": 1678245.0
      },
      {
        "week": "W16",
        "week_ending": "2019-09-15",
        "gross": 1771473.0
      },
      {
        "week": "W17",
        "week_ending": "2019-09-22",
        "gross": 1846698.0
      },
      {
        "week": "W18",
        "week_ending": "2019-09-29",
        "gross": 1833703.0
      },
      {
        "week": "W19",
        "week_ending": "2019-10-06",
        "gross": 1949218.0
      },
      {
        "week": "W20",
        "week_ending": "2019-10-13",
        "gross": 2242450.0
      },
      {
        "week": "W21",
        "week_ending": "2019-10-20",
        "gross": 2133723.0
      },
      {
        "week": "W22",
        "week_ending": "2019-10-27",
        "gross": 1999095.0
      },
      {
        "week": "W23",
        "week_ending": "2019-11-03",
        "gross": 1968299.0
      },
      {
        "week": "W24",
        "week_ending": "2019-11-10",
        "gross": 1921309.0
      },
      {
        "week": "W25",
        "week_ending": "2019-11-17",
        "gross": 1655921.0
      },
      {
        "week": "W26",
        "week_ending": "2019-11-24",
        "gross": 1846819.0
      },
      {
        "week": "W27",
        "week_ending": "2019-12-01",
        "gross": 2451315.0
      },
      {
        "week": "W28",
        "week_ending": "2019-12-08",
        "gross": 2180133.0
      },
      {
        "week": "W29",
        "week_ending": "2019-12-15",
        "gross": 2084320.0
      },
      {
        "week": "W30",
        "week_ending": "2019-12-22",
        "gross": 2254345.0
      },
      {
        "week": "W31",
        "week_ending": "2019-12-29",
        "gross": 3484184.0
      },
      {
        "week": "W32",
        "week_ending": "2020-01-05",
        "gross": 2493061.0
      },
      {
        "week": "W33",
        "week_ending": "2020-01-12",
        "gross": 1610115.0
      },
      {
        "week": "W34",
        "week_ending": "2020-01-19",
        "gross": 1687677.0
      },
      {
        "week": "W35",
        "week_ending": "2020-01-26",
        "gross": 1615226.0
      },
      {
        "week": "W36",
        "week_ending": "2020-02-02",
        "gross": 1405233.0
      },
      {
        "week": "W37",
        "week_ending": "2020-02-09",
        "gross": 1419206.0
      },
      {
        "week": "W38",
        "week_ending": "2020-02-16",
        "gross": 1673492.0
      },
      {
        "week": "W39",
        "week_ending": "2020-02-23",
        "gross": 1841117.0
      },
      {
        "week": "W40",
        "week_ending": "2020-03-01",
        "gross": 1414593.5
      }
    ]
  },
  {
    "id": "wicked",
    "name": "Wicked",
    "type": "success",
    "averageWeeklyGross": 1603511.0,
    "highestGrossingWeek": {
      "date": "December 2018",
      "amount": 3411819.0
    },
    "lowestGrossingWeek": {
      "date": "October 2003",
      "amount": 732199.0
    },
    "averageTicketPrice": 111.82,
    "averageCapacity": 0.97,
    "weeklyGrosses": [
      {
        "week": "W21",
        "week_ending": "2003-10-19",
        "gross": 821248.0
      },
      {
        "week": "W22",
        "week_ending": "2003-10-26",
        "gross": 732199.0
      },
      {
        "week": "W23",
        "week_ending": "2003-11-02",
        "gross": 799286.0
      },
      {
        "week": "W24",
        "week_ending": "2003-11-09",
        "gross": 892085.0
      },
      {
        "week": "W25",
        "week_ending": "2003-11-16",
        "gross": 926289.0
      },
      {
        "week": "W26",
        "week_ending": "2003-11-23",
        "gross": 886753.0
      },
      {
        "week": "W27",
        "week_ending": "2003-11-30",
        "gross": 1121308.0
      },
      {
        "week": "W28",
        "week_ending": "2003-12-07",
        "gross": 1010245.0
      },
      {
        "week": "W29",
        "week_ending": "2003-12-14",
        "gross": 1023594.0
      },
      {
        "week": "W30",
        "week_ending": "2003-12-21",
        "gross": 1042819.0
      },
      {
        "week": "W31",
        "week_ending": "2003-12-28",
        "gross": 1182972.0
      },
      {
        "week": "W32",
        "week_ending": "2004-01-04",
        "gross": 1188937.0
      },
      {
        "week": "W33",
        "week_ending": "2004-01-11",
        "gross": 1018069.0
      },
      {
        "week": "W34",
        "week_ending": "2004-01-18",
        "gross": 1013453.0
      },
      {
        "week": "W35",
        "week_ending": "2004-01-25",
        "gross": 1004090.0
      },
      {
        "week": "W36",
        "week_ending": "2004-02-01",
        "gross": 951831.0
      },
      {
        "week": "W37",
        "week_ending": "2004-02-08",
        "gross": 944793.0
      },
      {
        "week": "W38",
        "week_ending": "2004-02-15",
        "gross": 1001323.0
      },
      {
        "week": "W39",
        "week_ending": "2004-02-22",
        "gross": 1064731.0
      },
      {
        "week": "W40",
        "week_ending": "2004-02-29",
        "gross": 1010324.0
      },
      {
        "week": "W41",
        "week_ending": "2004-03-07",
        "gross": 956417.0
      },
      {
        "week": "W42",
        "week_ending": "2004-03-14",
        "gross": 1064717.0
      },
      {
        "week": "W43",
        "week_ending": "2004-03-21",
        "gross": 1081471.0
      },
      {
        "week": "W44",
        "week_ending": "2004-03-28",
        "gross": 1070189.0
      },
      {
        "week": "W45",
        "week_ending": "2004-04-04",
        "gross": 1101014.0
      },
      {
        "week": "W46",
        "week_ending": "2004-04-11",
        "gross": 1134594.0
      },
      {
        "week": "W47",
        "week_ending": "2004-04-18",
        "gross": 1104830.0
      },
      {
        "week": "W48",
        "week_ending": "2004-04-25",
        "gross": 1082387.0
      },
      {
        "week": "W49",
        "week_ending": "2004-05-02",
        "gross": 1065341.0
      },
      {
        "week": "W50",
        "week_ending": "2004-05-09",
        "gross": 1092029.0
      },
      {
        "week": "W51",
        "week_ending": "2004-05-16",
        "gross": 1080711.0
      },
      {
        "week": "W52",
        "week_ending": "2004-05-23",
        "gross": 1106282.0
      },
      {
        "week": "W53",
        "week_ending": "2004-05-30",
        "gross": 1107202.0
      },
      {
        "week": "W1",
        "week_ending": "2004-06-06",
        "gross": 953935.0
      },
      {
        "week": "W2",
        "week_ending": "2004-06-13",
        "gross": 1270693.0
      },
      {
        "week": "W3",
        "week_ending": "2004-06-20",
        "gross": 1124528.0
      },
      {
        "week": "W4",
        "week_ending": "2004-06-27",
        "gross": 1135355.0
      },
      {
        "week": "W5",
        "week_ending": "2004-07-04",
        "gross": 1142867.0
      },
      {
        "week": "W6",
        "week_ending": "2004-07-11",
        "gross": 1142433.0
      },
      {
        "week": "W7",
        "week_ending": "2004-07-18",
        "gross": 1166136.0
      },
      {
        "week": "W8",
        "week_ending": "2004-07-25",
        "gross": 1172927.0
      },
      {
        "week": "W9",
        "week_ending": "2004-08-01",
        "gross": 1174985.0
      },
      {
        "week": "W10",
        "week_ending": "2004-08-08",
        "gross": 1187804.0
      },
      {
        "week": "W11",
        "week_ending": "2004-08-15",
        "gross": 1190775.0
      },
      {
        "week": "W12",
        "week_ending": "2004-08-22",
        "gross": 1201761.0
      },
      {
        "week": "W13",
        "week_ending": "2004-08-29",
        "gross": 1204709.0
      },
      {
        "week": "W14",
        "week_ending": "2004-09-05",
        "gross": 1211753.0
      },
      {
        "week": "W15",
        "week_ending": "2004-09-12",
        "gross": 1192471.0
      },
      {
        "week": "W16",
        "week_ending": "2004-09-19",
        "gross": 1165487.0
      },
      {
        "week": "W17",
        "week_ending": "2004-09-26",
        "gross": 1172291.0
      },
      {
        "week": "W18",
        "week_ending": "2004-10-03",
        "gross": 1178866.0
      },
      {
        "week": "W19",
        "week_ending": "2004-10-10",
        "gross": 1202536.0
      },
      {
        "week": "W20",
        "week_ending": "2004-10-17",
        "gross": 1180266.0
      },
      {
        "week": "W21",
        "week_ending": "2004-10-24",
        "gross": 1185795.0
      },
      {
        "week": "W22",
        "week_ending": "2004-10-31",
        "gross": 1195979.0
      },
      {
        "week": "W23",
        "week_ending": "2004-11-07",
        "gross": 1196658.0
      },
      {
        "week": "W24",
        "week_ending": "2004-11-14",
        "gross": 1196397.0
      },
      {
        "week": "W25",
        "week_ending": "2004-11-21",
        "gross": 1212075.0
      },
      {
        "week": "W26",
        "week_ending": "2004-11-28",
        "gross": 1274459.0
      },
      {
        "week": "W27",
        "week_ending": "2004-12-05",
        "gross": 1215046.0
      },
      {
        "week": "W28",
        "week_ending": "2004-12-12",
        "gross": 1228233.0
      },
      {
        "week": "W29",
        "week_ending": "2004-12-19",
        "gross": 1241941.0
      },
      {
        "week": "W30",
        "week_ending": "2004-12-26",
        "gross": 1266203.0
      },
      {
        "week": "W31",
        "week_ending": "2005-01-02",
        "gross": 1276328.0
      },
      {
        "week": "W32",
        "week_ending": "2005-01-09",
        "gross": 1258911.0
      },
      {
        "week": "W33",
        "week_ending": "2005-01-16",
        "gross": 1246349.0
      },
      {
        "week": "W34",
        "week_ending": "2005-01-23",
        "gross": 1232405.0
      },
      {
        "week": "W35",
        "week_ending": "2005-01-30",
        "gross": 1226773.0
      },
      {
        "week": "W36",
        "week_ending": "2005-02-06",
        "gross": 1203023.0
      },
      {
        "week": "W37",
        "week_ending": "2005-02-13",
        "gross": 1200119.0
      },
      {
        "week": "W38",
        "week_ending": "2005-02-20",
        "gross": 1241283.0
      },
      {
        "week": "W39",
        "week_ending": "2005-02-27",
        "gross": 1269846.0
      },
      {
        "week": "W40",
        "week_ending": "2005-03-06",
        "gross": 1211643.0
      },
      {
        "week": "W41",
        "week_ending": "2005-03-13",
        "gross": 1210505.0
      },
      {
        "week": "W42",
        "week_ending": "2005-03-20",
        "gross": 1202076.0
      },
      {
        "week": "W43",
        "week_ending": "2005-03-27",
        "gross": 1211713.0
      },
      {
        "week": "W44",
        "week_ending": "2005-04-03",
        "gross": 1261177.0
      },
      {
        "week": "W45",
        "week_ending": "2005-04-10",
        "gross": 1201309.0
      },
      {
        "week": "W46",
        "week_ending": "2005-04-17",
        "gross": 1203281.0
      },
      {
        "week": "W47",
        "week_ending": "2005-04-24",
        "gross": 1215733.0
      },
      {
        "week": "W48",
        "week_ending": "2005-05-01",
        "gross": 1255997.0
      },
      {
        "week": "W49",
        "week_ending": "2005-05-08",
        "gross": 1230678.0
      },
      {
        "week": "W50",
        "week_ending": "2005-05-15",
        "gross": 1246462.0
      },
      {
        "week": "W51",
        "week_ending": "2005-05-22",
        "gross": 1243774.0
      },
      {
        "week": "W52",
        "week_ending": "2005-05-29",
        "gross": 1255567.0
      },
      {
        "week": "W1",
        "week_ending": "2005-06-05",
        "gross": 1249964.0
      },
      {
        "week": "W2",
        "week_ending": "2005-06-12",
        "gross": 1265536.0
      },
      {
        "week": "W3",
        "week_ending": "2005-06-19",
        "gross": 1267274.0
      },
      {
        "week": "W4",
        "week_ending": "2005-06-26",
        "gross": 1265311.0
      },
      {
        "week": "W5",
        "week_ending": "2005-07-03",
        "gross": 1290478.0
      },
      {
        "week": "W6",
        "week_ending": "2005-07-10",
        "gross": 1302256.0
      },
      {
        "week": "W7",
        "week_ending": "2005-07-17",
        "gross": 1297582.0
      },
      {
        "week": "W8",
        "week_ending": "2005-07-24",
        "gross": 1307492.0
      },
      {
        "week": "W9",
        "week_ending": "2005-07-31",
        "gross": 1311651.0
      },
      {
        "week": "W10",
        "week_ending": "2005-08-07",
        "gross": 1312297.0
      },
      {
        "week": "W11",
        "week_ending": "2005-08-14",
        "gross": 1314515.0
      },
      {
        "week": "W12",
        "week_ending": "2005-08-21",
        "gross": 1312017.0
      },
      {
        "week": "W13",
        "week_ending": "2005-08-28",
        "gross": 1317421.0
      },
      {
        "week": "W14",
        "week_ending": "2005-09-04",
        "gross": 1320047.0
      },
      {
        "week": "W15",
        "week_ending": "2005-09-11",
        "gross": 1276941.0
      },
      {
        "week": "W16",
        "week_ending": "2005-09-18",
        "gross": 1249010.0
      },
      {
        "week": "W17",
        "week_ending": "2005-09-25",
        "gross": 1263292.0
      },
      {
        "week": "W18",
        "week_ending": "2005-10-02",
        "gross": 1266499.0
      },
      {
        "week": "W19",
        "week_ending": "2005-10-09",
        "gross": 1305035.0
      },
      {
        "week": "W20",
        "week_ending": "2005-10-16",
        "gross": 1281947.0
      },
      {
        "week": "W21",
        "week_ending": "2005-10-23",
        "gross": 1301198.0
      },
      {
        "week": "W22",
        "week_ending": "2005-10-30",
        "gross": 1291006.0
      },
      {
        "week": "W23",
        "week_ending": "2005-11-06",
        "gross": 1304041.0
      },
      {
        "week": "W24",
        "week_ending": "2005-11-13",
        "gross": 1318294.0
      },
      {
        "week": "W25",
        "week_ending": "2005-11-20",
        "gross": 1317881.0
      },
      {
        "week": "W26",
        "week_ending": "2005-11-27",
        "gross": 1521159.0
      },
      {
        "week": "W27",
        "week_ending": "2005-12-04",
        "gross": 1351144.0
      },
      {
        "week": "W28",
        "week_ending": "2005-12-11",
        "gross": 1345796.0
      },
      {
        "week": "W29",
        "week_ending": "2005-12-18",
        "gross": 1350164.0
      },
      {
        "week": "W30",
        "week_ending": "2005-12-25",
        "gross": 1439603.0
      },
      {
        "week": "W31",
        "week_ending": "2006-01-01",
        "gross": 1610934.0
      },
      {
        "week": "W32",
        "week_ending": "2006-01-08",
        "gross": 1360955.0
      },
      {
        "week": "W33",
        "week_ending": "2006-01-15",
        "gross": 1362006.0
      },
      {
        "week": "W34",
        "week_ending": "2006-01-22",
        "gross": 1336485.0
      },
      {
        "week": "W35",
        "week_ending": "2006-01-29",
        "gross": 1346750.0
      },
      {
        "week": "W36",
        "week_ending": "2006-02-05",
        "gross": 1303981.0
      },
      {
        "week": "W37",
        "week_ending": "2006-02-12",
        "gross": 1315139.0
      },
      {
        "week": "W38",
        "week_ending": "2006-02-19",
        "gross": 1360859.0
      },
      {
        "week": "W39",
        "week_ending": "2006-02-26",
        "gross": 1411120.0
      },
      {
        "week": "W40",
        "week_ending": "2006-03-05",
        "gross": 1327337.0
      },
      {
        "week": "W41",
        "week_ending": "2006-03-12",
        "gross": 1327886.0
      },
      {
        "week": "W42",
        "week_ending": "2006-03-19",
        "gross": 1338102.0
      },
      {
        "week": "W43",
        "week_ending": "2006-03-26",
        "gross": 1341200.0
      },
      {
        "week": "W44",
        "week_ending": "2006-04-02",
        "gross": 1335008.0
      },
      {
        "week": "W45",
        "week_ending": "2006-04-09",
        "gross": 1354481.0
      },
      {
        "week": "W46",
        "week_ending": "2006-04-16",
        "gross": 1454174.0
      },
      {
        "week": "W47",
        "week_ending": "2006-04-23",
        "gross": 1440426.0
      },
      {
        "week": "W48",
        "week_ending": "2006-04-30",
        "gross": 1310827.0
      },
      {
        "week": "W49",
        "week_ending": "2006-05-07",
        "gross": 1331209.0
      },
      {
        "week": "W50",
        "week_ending": "2006-05-14",
        "gross": 1346016.0
      },
      {
        "week": "W51",
        "week_ending": "2006-05-21",
        "gross": 1355903.0
      },
      {
        "week": "W52",
        "week_ending": "2006-05-28",
        "gross": 1350004.0
      },
      {
        "week": "W1",
        "week_ending": "2006-06-04",
        "gross": 1341770.0
      },
      {
        "week": "W2",
        "week_ending": "2006-06-11",
        "gross": 1340915.0
      },
      {
        "week": "W3",
        "week_ending": "2006-06-18",
        "gross": 1365387.0
      },
      {
        "week": "W4",
        "week_ending": "2006-06-25",
        "gross": 1405687.0
      },
      {
        "week": "W5",
        "week_ending": "2006-07-02",
        "gross": 1431843.0
      },
      {
        "week": "W6",
        "week_ending": "2006-07-09",
        "gross": 1438551.0
      },
      {
        "week": "W7",
        "week_ending": "2006-07-16",
        "gross": 1438835.0
      },
      {
        "week": "W8",
        "week_ending": "2006-07-23",
        "gross": 1443757.0
      },
      {
        "week": "W9",
        "week_ending": "2006-07-30",
        "gross": 1443870.0
      },
      {
        "week": "W10",
        "week_ending": "2006-08-06",
        "gross": 1448975.0
      },
      {
        "week": "W11",
        "week_ending": "2006-08-13",
        "gross": 1452320.0
      },
      {
        "week": "W12",
        "week_ending": "2006-08-20",
        "gross": 1446082.0
      },
      {
        "week": "W13",
        "week_ending": "2006-08-27",
        "gross": 1424998.0
      },
      {
        "week": "W14",
        "week_ending": "2006-09-03",
        "gross": 1452817.0
      },
      {
        "week": "W15",
        "week_ending": "2006-09-10",
        "gross": 1376769.0
      },
      {
        "week": "W16",
        "week_ending": "2006-09-17",
        "gross": 1389174.0
      },
      {
        "week": "W17",
        "week_ending": "2006-09-24",
        "gross": 1367250.0
      },
      {
        "week": "W18",
        "week_ending": "2006-10-01",
        "gross": 1383737.0
      },
      {
        "week": "W19",
        "week_ending": "2006-10-08",
        "gross": 1410150.0
      },
      {
        "week": "W20",
        "week_ending": "2006-10-15",
        "gross": 1411174.0
      },
      {
        "week": "W21",
        "week_ending": "2006-10-22",
        "gross": 1412444.0
      },
      {
        "week": "W22",
        "week_ending": "2006-10-29",
        "gross": 1408440.0
      },
      {
        "week": "W23",
        "week_ending": "2006-11-05",
        "gross": 1385490.0
      },
      {
        "week": "W24",
        "week_ending": "2006-11-12",
        "gross": 1402177.0
      },
      {
        "week": "W25",
        "week_ending": "2006-11-19",
        "gross": 1386066.0
      },
      {
        "week": "W26",
        "week_ending": "2006-11-26",
        "gross": 1715156.0
      },
      {
        "week": "W27",
        "week_ending": "2006-12-03",
        "gross": 1413336.0
      },
      {
        "week": "W28",
        "week_ending": "2006-12-10",
        "gross": 1450534.0
      },
      {
        "week": "W29",
        "week_ending": "2006-12-17",
        "gross": 1440294.0
      },
      {
        "week": "W30",
        "week_ending": "2006-12-24",
        "gross": 1681134.0
      },
      {
        "week": "W31",
        "week_ending": "2006-12-31",
        "gross": 1800310.0
      },
      {
        "week": "W32",
        "week_ending": "2007-01-07",
        "gross": 1404787.0
      },
      {
        "week": "W33",
        "week_ending": "2007-01-14",
        "gross": 1408037.0
      },
      {
        "week": "W34",
        "week_ending": "2007-01-21",
        "gross": 1365614.0
      },
      {
        "week": "W35",
        "week_ending": "2007-01-28",
        "gross": 1349148.0
      },
      {
        "week": "W36",
        "week_ending": "2007-02-04",
        "gross": 1314391.0
      },
      {
        "week": "W37",
        "week_ending": "2007-02-11",
        "gross": 1307183.0
      },
      {
        "week": "W38",
        "week_ending": "2007-02-18",
        "gross": 1407207.0
      },
      {
        "week": "W39",
        "week_ending": "2007-02-25",
        "gross": 1452306.0
      },
      {
        "week": "W40",
        "week_ending": "2007-03-04",
        "gross": 1355906.0
      },
      {
        "week": "W41",
        "week_ending": "2007-03-11",
        "gross": 1370150.0
      },
      {
        "week": "W42",
        "week_ending": "2007-03-18",
        "gross": 1388693.0
      },
      {
        "week": "W43",
        "week_ending": "2007-03-25",
        "gross": 1380917.0
      },
      {
        "week": "W44",
        "week_ending": "2007-04-01",
        "gross": 1392168.0
      },
      {
        "week": "W45",
        "week_ending": "2007-04-08",
        "gross": 1467527.0
      },
      {
        "week": "W46",
        "week_ending": "2007-04-15",
        "gross": 1487336.0
      },
      {
        "week": "W47",
        "week_ending": "2007-04-22",
        "gross": 1401980.0
      },
      {
        "week": "W48",
        "week_ending": "2007-04-29",
        "gross": 1389502.0
      },
      {
        "week": "W49",
        "week_ending": "2007-05-06",
        "gross": 1384931.0
      },
      {
        "week": "W50",
        "week_ending": "2007-05-13",
        "gross": 1390500.0
      },
      {
        "week": "W51",
        "week_ending": "2007-05-20",
        "gross": 1389293.0
      },
      {
        "week": "W52",
        "week_ending": "2007-05-27",
        "gross": 1404241.0
      },
      {
        "week": "W1",
        "week_ending": "2007-06-03",
        "gross": 1388636.0
      },
      {
        "week": "W2",
        "week_ending": "2007-06-10",
        "gross": 1401805.0
      },
      {
        "week": "W3",
        "week_ending": "2007-06-17",
        "gross": 1426820.0
      },
      {
        "week": "W4",
        "week_ending": "2007-06-24",
        "gross": 1445474.0
      },
      {
        "week": "W5",
        "week_ending": "2007-07-01",
        "gross": 1455985.0
      },
      {
        "week": "W6",
        "week_ending": "2007-07-08",
        "gross": 1469948.0
      },
      {
        "week": "W7",
        "week_ending": "2007-07-15",
        "gross": 1468400.0
      },
      {
        "week": "W8",
        "week_ending": "2007-07-22",
        "gross": 1472649.0
      },
      {
        "week": "W9",
        "week_ending": "2007-07-29",
        "gross": 1480955.0
      },
      {
        "week": "W10",
        "week_ending": "2007-08-05",
        "gross": 1489919.0
      },
      {
        "week": "W11",
        "week_ending": "2007-08-12",
        "gross": 1492271.0
      },
      {
        "week": "W12",
        "week_ending": "2007-08-19",
        "gross": 1483860.0
      },
      {
        "week": "W13",
        "week_ending": "2007-08-26",
        "gross": 1472393.0
      },
      {
        "week": "W14",
        "week_ending": "2007-09-02",
        "gross": 1480508.0
      },
      {
        "week": "W15",
        "week_ending": "2007-09-09",
        "gross": 1383807.0
      },
      {
        "week": "W16",
        "week_ending": "2007-09-16",
        "gross": 1353236.0
      },
      {
        "week": "W17",
        "week_ending": "2007-09-23",
        "gross": 1405642.0
      },
      {
        "week": "W18",
        "week_ending": "2007-09-30",
        "gross": 1401662.0
      },
      {
        "week": "W19",
        "week_ending": "2007-10-07",
        "gross": 1398878.0
      },
      {
        "week": "W20",
        "week_ending": "2007-10-14",
        "gross": 1433557.0
      },
      {
        "week": "W21",
        "week_ending": "2007-10-21",
        "gross": 1449978.0
      },
      {
        "week": "W22",
        "week_ending": "2007-10-28",
        "gross": 1435731.0
      },
      {
        "week": "W23",
        "week_ending": "2007-11-04",
        "gross": 1335757.0
      },
      {
        "week": "W28",
        "week_ending": "2007-12-09",
        "gross": 1446244.0
      },
      {
        "week": "W29",
        "week_ending": "2007-12-16",
        "gross": 1449240.0
      },
      {
        "week": "W30",
        "week_ending": "2007-12-23",
        "gross": 1707129.0
      },
      {
        "week": "W31",
        "week_ending": "2007-12-30",
        "gross": 1839950.0
      },
      {
        "week": "W32",
        "week_ending": "2008-01-06",
        "gross": 1494991.0
      },
      {
        "week": "W33",
        "week_ending": "2008-01-13",
        "gross": 1400269.0
      },
      {
        "week": "W34",
        "week_ending": "2008-01-20",
        "gross": 1371768.0
      },
      {
        "week": "W35",
        "week_ending": "2008-01-27",
        "gross": 1343579.0
      },
      {
        "week": "W36",
        "week_ending": "2008-02-03",
        "gross": 1344206.0
      },
      {
        "week": "W37",
        "week_ending": "2008-02-10",
        "gross": 1310705.0
      },
      {
        "week": "W38",
        "week_ending": "2008-02-17",
        "gross": 1363888.0
      },
      {
        "week": "W39",
        "week_ending": "2008-02-24",
        "gross": 1507849.0
      },
      {
        "week": "W40",
        "week_ending": "2008-03-02",
        "gross": 1360610.0
      },
      {
        "week": "W41",
        "week_ending": "2008-03-09",
        "gross": 1378638.0
      },
      {
        "week": "W42",
        "week_ending": "2008-03-16",
        "gross": 1456447.0
      },
      {
        "week": "W43",
        "week_ending": "2008-03-23",
        "gross": 1503737.0
      },
      {
        "week": "W44",
        "week_ending": "2008-03-30",
        "gross": 1544646.0
      },
      {
        "week": "W45",
        "week_ending": "2008-04-06",
        "gross": 1501041.0
      },
      {
        "week": "W46",
        "week_ending": "2008-04-13",
        "gross": 1506420.0
      },
      {
        "week": "W47",
        "week_ending": "2008-04-20",
        "gross": 1507124.0
      },
      {
        "week": "W48",
        "week_ending": "2008-04-27",
        "gross": 1468682.0
      },
      {
        "week": "W49",
        "week_ending": "2008-05-04",
        "gross": 1439333.0
      },
      {
        "week": "W50",
        "week_ending": "2008-05-11",
        "gross": 1434150.0
      },
      {
        "week": "W51",
        "week_ending": "2008-05-18",
        "gross": 1446047.0
      },
      {
        "week": "W52",
        "week_ending": "2008-05-25",
        "gross": 1451486.0
      },
      {
        "week": "W1",
        "week_ending": "2008-06-01",
        "gross": 1432317.0
      },
      {
        "week": "W2",
        "week_ending": "2008-06-08",
        "gross": 1447560.0
      },
      {
        "week": "W3",
        "week_ending": "2008-06-15",
        "gross": 1457315.0
      },
      {
        "week": "W4",
        "week_ending": "2008-06-22",
        "gross": 1475342.0
      },
      {
        "week": "W5",
        "week_ending": "2008-06-29",
        "gross": 1501368.0
      },
      {
        "week": "W6",
        "week_ending": "2008-07-06",
        "gross": 1518261.0
      },
      {
        "week": "W7",
        "week_ending": "2008-07-13",
        "gross": 1513604.0
      },
      {
        "week": "W8",
        "week_ending": "2008-07-20",
        "gross": 1522706.0
      },
      {
        "week": "W9",
        "week_ending": "2008-07-27",
        "gross": 1522686.0
      },
      {
        "week": "W10",
        "week_ending": "2008-08-03",
        "gross": 1533498.0
      },
      {
        "week": "W11",
        "week_ending": "2008-08-10",
        "gross": 1534964.0
      },
      {
        "week": "W12",
        "week_ending": "2008-08-17",
        "gross": 1527832.0
      },
      {
        "week": "W13",
        "week_ending": "2008-08-24",
        "gross": 1511914.0
      },
      {
        "week": "W14",
        "week_ending": "2008-08-31",
        "gross": 1521795.0
      },
      {
        "week": "W15",
        "week_ending": "2008-09-07",
        "gross": 1351513.0
      },
      {
        "week": "W16",
        "week_ending": "2008-09-14",
        "gross": 1351548.0
      },
      {
        "week": "W17",
        "week_ending": "2008-09-21",
        "gross": 1391903.0
      },
      {
        "week": "W18",
        "week_ending": "2008-09-28",
        "gross": 1383988.0
      },
      {
        "week": "W19",
        "week_ending": "2008-10-05",
        "gross": 1402931.0
      },
      {
        "week": "W20",
        "week_ending": "2008-10-12",
        "gross": 1419612.0
      },
      {
        "week": "W21",
        "week_ending": "2008-10-19",
        "gross": 1431479.0
      },
      {
        "week": "W22",
        "week_ending": "2008-10-26",
        "gross": 1418491.0
      },
      {
        "week": "W23",
        "week_ending": "2008-11-02",
        "gross": 1403819.0
      },
      {
        "week": "W24",
        "week_ending": "2008-11-09",
        "gross": 1363108.0
      },
      {
        "week": "W25",
        "week_ending": "2008-11-16",
        "gross": 1305090.0
      },
      {
        "week": "W26",
        "week_ending": "2008-11-23",
        "gross": 1325394.0
      },
      {
        "week": "W27",
        "week_ending": "2008-11-30",
        "gross": 1800907.0
      },
      {
        "week": "W28",
        "week_ending": "2008-12-07",
        "gross": 1402358.0
      },
      {
        "week": "W29",
        "week_ending": "2008-12-14",
        "gross": 1430967.0
      },
      {
        "week": "W30",
        "week_ending": "2008-12-21",
        "gross": 1499186.0
      },
      {
        "week": "W31",
        "week_ending": "2008-12-28",
        "gross": 1803262.0
      },
      {
        "week": "W32",
        "week_ending": "2009-01-04",
        "gross": 1769489.0
      },
      {
        "week": "W33",
        "week_ending": "2009-01-11",
        "gross": 1365879.0
      },
      {
        "week": "W34",
        "week_ending": "2009-01-18",
        "gross": 1302387.0
      },
      {
        "week": "W35",
        "week_ending": "2009-01-25",
        "gross": 1236816.0
      },
      {
        "week": "W36",
        "week_ending": "2009-02-01",
        "gross": 1212812.0
      },
      {
        "week": "W37",
        "week_ending": "2009-02-08",
        "gross": 1169304.0
      },
      {
        "week": "W38",
        "week_ending": "2009-02-15",
        "gross": 1228776.0
      },
      {
        "week": "W39",
        "week_ending": "2009-02-22",
        "gross": 1449915.0
      },
      {
        "week": "W40",
        "week_ending": "2009-03-01",
        "gross": 1241055.0
      },
      {
        "week": "W41",
        "week_ending": "2009-03-08",
        "gross": 1231466.0
      },
      {
        "week": "W42",
        "week_ending": "2009-03-15",
        "gross": 1305496.0
      },
      {
        "week": "W43",
        "week_ending": "2009-03-22",
        "gross": 1444495.0
      },
      {
        "week": "W44",
        "week_ending": "2009-03-29",
        "gross": 1413721.0
      },
      {
        "week": "W45",
        "week_ending": "2009-04-05",
        "gross": 1408086.0
      },
      {
        "week": "W46",
        "week_ending": "2009-04-12",
        "gross": 1524141.0
      },
      {
        "week": "W47",
        "week_ending": "2009-04-19",
        "gross": 1539124.0
      },
      {
        "week": "W48",
        "week_ending": "2009-04-26",
        "gross": 1458664.0
      },
      {
        "week": "W49",
        "week_ending": "2009-05-03",
        "gross": 1384780.0
      },
      {
        "week": "W50",
        "week_ending": "2009-05-10",
        "gross": 1380171.0
      },
      {
        "week": "W51",
        "week_ending": "2009-05-17",
        "gross": 1403974.0
      },
      {
        "week": "W52",
        "week_ending": "2009-05-24",
        "gross": 1416179.0
      },
      {
        "week": "W1",
        "week_ending": "2009-05-31",
        "gross": 1552347.0
      },
      {
        "week": "W2",
        "week_ending": "2009-06-07",
        "gross": 1545886.0
      },
      {
        "week": "W3",
        "week_ending": "2009-06-14",
        "gross": 1572092.0
      },
      {
        "week": "W4",
        "week_ending": "2009-06-21",
        "gross": 1579549.0
      },
      {
        "week": "W5",
        "week_ending": "2009-06-28",
        "gross": 1606120.0
      },
      {
        "week": "W6",
        "week_ending": "2009-07-05",
        "gross": 1573163.0
      },
      {
        "week": "W7",
        "week_ending": "2009-07-12",
        "gross": 1616649.0
      },
      {
        "week": "W8",
        "week_ending": "2009-07-19",
        "gross": 1634385.0
      },
      {
        "week": "W9",
        "week_ending": "2009-07-26",
        "gross": 1632856.0
      },
      {
        "week": "W10",
        "week_ending": "2009-08-02",
        "gross": 1627239.0
      },
      {
        "week": "W11",
        "week_ending": "2009-08-09",
        "gross": 1649459.0
      },
      {
        "week": "W12",
        "week_ending": "2009-08-16",
        "gross": 1645488.0
      },
      {
        "week": "W13",
        "week_ending": "2009-08-23",
        "gross": 1634843.0
      },
      {
        "week": "W14",
        "week_ending": "2009-08-30",
        "gross": 1609027.0
      },
      {
        "week": "W15",
        "week_ending": "2009-09-06",
        "gross": 1549937.0
      },
      {
        "week": "W16",
        "week_ending": "2009-09-13",
        "gross": 1406548.0
      },
      {
        "week": "W17",
        "week_ending": "2009-09-20",
        "gross": 1441683.0
      },
      {
        "week": "W18",
        "week_ending": "2009-09-27",
        "gross": 1481120.0
      },
      {
        "week": "W19",
        "week_ending": "2009-10-04",
        "gross": 1470532.0
      },
      {
        "week": "W20",
        "week_ending": "2009-10-11",
        "gross": 1552645.0
      },
      {
        "week": "W21",
        "week_ending": "2009-10-18",
        "gross": 1554561.0
      },
      {
        "week": "W22",
        "week_ending": "2009-10-25",
        "gross": 1525772.0
      },
      {
        "week": "W23",
        "week_ending": "2009-11-01",
        "gross": 1489548.0
      },
      {
        "week": "W24",
        "week_ending": "2009-11-08",
        "gross": 1511167.0
      },
      {
        "week": "W25",
        "week_ending": "2009-11-15",
        "gross": 1549328.0
      },
      {
        "week": "W26",
        "week_ending": "2009-11-22",
        "gross": 1430006.0
      },
      {
        "week": "W27",
        "week_ending": "2009-11-29",
        "gross": 2086135.0
      },
      {
        "week": "W28",
        "week_ending": "2009-12-06",
        "gross": 1535600.0
      },
      {
        "week": "W29",
        "week_ending": "2009-12-13",
        "gross": 1624400.0
      },
      {
        "week": "W30",
        "week_ending": "2009-12-20",
        "gross": 1604791.0
      },
      {
        "week": "W31",
        "week_ending": "2009-12-27",
        "gross": 2092745.0
      },
      {
        "week": "W32",
        "week_ending": "2010-01-03",
        "gross": 2125740.0
      },
      {
        "week": "W33",
        "week_ending": "2010-01-10",
        "gross": 1539959.0
      },
      {
        "week": "W34",
        "week_ending": "2010-01-17",
        "gross": 1460131.0
      },
      {
        "week": "W35",
        "week_ending": "2010-01-24",
        "gross": 1377097.0
      },
      {
        "week": "W36",
        "week_ending": "2010-01-31",
        "gross": 1337056.0
      },
      {
        "week": "W37",
        "week_ending": "2010-02-07",
        "gross": 1285902.0
      },
      {
        "week": "W38",
        "week_ending": "2010-02-14",
        "gross": 1359810.0
      },
      {
        "week": "W39",
        "week_ending": "2010-02-21",
        "gross": 1602783.0
      },
      {
        "week": "W40",
        "week_ending": "2010-02-28",
        "gross": 1353808.0
      },
      {
        "week": "W41",
        "week_ending": "2010-03-07",
        "gross": 1337882.0
      },
      {
        "week": "W42",
        "week_ending": "2010-03-14",
        "gross": 1505286.0
      },
      {
        "week": "W43",
        "week_ending": "2010-03-21",
        "gross": 1583765.0
      },
      {
        "week": "W44",
        "week_ending": "2010-03-28",
        "gross": 1565719.0
      },
      {
        "week": "W45",
        "week_ending": "2010-04-04",
        "gross": 1686510.0
      },
      {
        "week": "W46",
        "week_ending": "2010-04-11",
        "gross": 1678013.0
      },
      {
        "week": "W47",
        "week_ending": "2010-04-18",
        "gross": 1561198.0
      },
      {
        "week": "W48",
        "week_ending": "2010-04-25",
        "gross": 1565019.0
      },
      {
        "week": "W49",
        "week_ending": "2010-05-02",
        "gross": 1510925.0
      },
      {
        "week": "W50",
        "week_ending": "2010-05-09",
        "gross": 1529199.0
      },
      {
        "week": "W51",
        "week_ending": "2010-05-16",
        "gross": 1549754.0
      },
      {
        "week": "W52",
        "week_ending": "2010-05-23",
        "gross": 1576010.0
      },
      {
        "week": "W1",
        "week_ending": "2010-05-30",
        "gross": 1570390.0
      },
      {
        "week": "W2",
        "week_ending": "2010-06-06",
        "gross": 1570925.0
      },
      {
        "week": "W3",
        "week_ending": "2010-06-13",
        "gross": 1614485.0
      },
      {
        "week": "W4",
        "week_ending": "2010-06-20",
        "gross": 1620876.0
      },
      {
        "week": "W5",
        "week_ending": "2010-06-27",
        "gross": 1641718.0
      },
      {
        "week": "W6",
        "week_ending": "2010-07-04",
        "gross": 1620851.0
      },
      {
        "week": "W7",
        "week_ending": "2010-07-11",
        "gross": 1650562.0
      },
      {
        "week": "W8",
        "week_ending": "2010-07-18",
        "gross": 1681570.0
      },
      {
        "week": "W9",
        "week_ending": "2010-07-25",
        "gross": 1707154.0
      },
      {
        "week": "W10",
        "week_ending": "2010-08-01",
        "gross": 1720540.0
      },
      {
        "week": "W11",
        "week_ending": "2010-08-08",
        "gross": 1745925.0
      },
      {
        "week": "W12",
        "week_ending": "2010-08-15",
        "gross": 1733834.0
      },
      {
        "week": "W13",
        "week_ending": "2010-08-22",
        "gross": 1688034.0
      },
      {
        "week": "W14",
        "week_ending": "2010-08-29",
        "gross": 1664108.0
      },
      {
        "week": "W15",
        "week_ending": "2010-09-05",
        "gross": 1622078.0
      },
      {
        "week": "W16",
        "week_ending": "2010-09-12",
        "gross": 1400569.0
      },
      {
        "week": "W17",
        "week_ending": "2010-09-19",
        "gross": 1479055.0
      },
      {
        "week": "W18",
        "week_ending": "2010-09-26",
        "gross": 1495013.0
      },
      {
        "week": "W19",
        "week_ending": "2010-10-03",
        "gross": 1507992.0
      },
      {
        "week": "W20",
        "week_ending": "2010-10-10",
        "gross": 1602698.0
      },
      {
        "week": "W21",
        "week_ending": "2010-10-17",
        "gross": 1576947.0
      },
      {
        "week": "W22",
        "week_ending": "2010-10-24",
        "gross": 1573370.0
      },
      {
        "week": "W23",
        "week_ending": "2010-10-31",
        "gross": 1541013.0
      },
      {
        "week": "W24",
        "week_ending": "2010-11-07",
        "gross": 1547866.0
      },
      {
        "week": "W25",
        "week_ending": "2010-11-14",
        "gross": 1567087.0
      },
      {
        "week": "W26",
        "week_ending": "2010-11-21",
        "gross": 1509711.0
      },
      {
        "week": "W27",
        "week_ending": "2010-11-28",
        "gross": 2150665.0
      },
      {
        "week": "W28",
        "week_ending": "2010-12-05",
        "gross": 1566919.0
      },
      {
        "week": "W29",
        "week_ending": "2010-12-12",
        "gross": 1645313.0
      },
      {
        "week": "W30",
        "week_ending": "2010-12-19",
        "gross": 1631743.0
      },
      {
        "week": "W31",
        "week_ending": "2010-12-26",
        "gross": 2153110.0
      },
      {
        "week": "W32",
        "week_ending": "2011-01-02",
        "gross": 2228235.0
      },
      {
        "week": "W33",
        "week_ending": "2011-01-09",
        "gross": 1588456.0
      },
      {
        "week": "W34",
        "week_ending": "2011-01-16",
        "gross": 1540868.0
      },
      {
        "week": "W35",
        "week_ending": "2011-01-23",
        "gross": 1401082.0
      },
      {
        "week": "W36",
        "week_ending": "2011-01-30",
        "gross": 1308560.0
      },
      {
        "week": "W37",
        "week_ending": "2011-02-06",
        "gross": 1214880.0
      },
      {
        "week": "W38",
        "week_ending": "2011-02-13",
        "gross": 1436121.0
      },
      {
        "week": "W39",
        "week_ending": "2011-02-20",
        "gross": 1526036.0
      },
      {
        "week": "W40",
        "week_ending": "2011-02-27",
        "gross": 1660095.0
      },
      {
        "week": "W41",
        "week_ending": "2011-03-06",
        "gross": 1388574.0
      },
      {
        "week": "W42",
        "week_ending": "2011-03-13",
        "gross": 1545232.0
      },
      {
        "week": "W43",
        "week_ending": "2011-03-20",
        "gross": 1670779.0
      },
      {
        "week": "W44",
        "week_ending": "2011-03-27",
        "gross": 1627422.0
      },
      {
        "week": "W45",
        "week_ending": "2011-04-03",
        "gross": 1623653.0
      },
      {
        "week": "W46",
        "week_ending": "2011-04-10",
        "gross": 1646991.0
      },
      {
        "week": "W47",
        "week_ending": "2011-04-17",
        "gross": 1663270.0
      },
      {
        "week": "W48",
        "week_ending": "2011-04-24",
        "gross": 1843855.0
      },
      {
        "week": "W49",
        "week_ending": "2011-05-01",
        "gross": 1736420.0
      },
      {
        "week": "W50",
        "week_ending": "2011-05-08",
        "gross": 1599916.0
      },
      {
        "week": "W51",
        "week_ending": "2011-05-15",
        "gross": 1606974.0
      },
      {
        "week": "W52",
        "week_ending": "2011-05-22",
        "gross": 1696763.0
      },
      {
        "week": "W53",
        "week_ending": "2011-05-29",
        "gross": 1732752.0
      },
      {
        "week": "W1",
        "week_ending": "2011-06-05",
        "gross": 1705602.0
      },
      {
        "week": "W2",
        "week_ending": "2011-06-12",
        "gross": 1752076.0
      },
      {
        "week": "W3",
        "week_ending": "2011-06-19",
        "gross": 1775427.0
      },
      {
        "week": "W4",
        "week_ending": "2011-06-26",
        "gross": 1830739.0
      },
      {
        "week": "W5",
        "week_ending": "2011-07-03",
        "gross": 1835710.0
      },
      {
        "week": "W6",
        "week_ending": "2011-07-10",
        "gross": 1867819.0
      },
      {
        "week": "W7",
        "week_ending": "2011-07-17",
        "gross": 1863700.0
      },
      {
        "week": "W8",
        "week_ending": "2011-07-24",
        "gross": 1882731.0
      },
      {
        "week": "W9",
        "week_ending": "2011-07-31",
        "gross": 1892399.0
      },
      {
        "week": "W10",
        "week_ending": "2011-08-07",
        "gross": 1887489.0
      },
      {
        "week": "W11",
        "week_ending": "2011-08-14",
        "gross": 1886230.0
      },
      {
        "week": "W12",
        "week_ending": "2011-08-21",
        "gross": 1820989.0
      },
      {
        "week": "W14",
        "week_ending": "2011-09-04",
        "gross": 1602104.0
      },
      {
        "week": "W15",
        "week_ending": "2011-09-11",
        "gross": 1253990.0
      },
      {
        "week": "W16",
        "week_ending": "2011-09-18",
        "gross": 1479369.0
      },
      {
        "week": "W17",
        "week_ending": "2011-09-25",
        "gross": 1561913.0
      },
      {
        "week": "W18",
        "week_ending": "2011-10-02",
        "gross": 1593748.0
      },
      {
        "week": "W19",
        "week_ending": "2011-10-09",
        "gross": 1656867.0
      },
      {
        "week": "W20",
        "week_ending": "2011-10-16",
        "gross": 1675421.0
      },
      {
        "week": "W21",
        "week_ending": "2011-10-23",
        "gross": 1698824.0
      },
      {
        "week": "W22",
        "week_ending": "2011-10-30",
        "gross": 1629545.0
      },
      {
        "week": "W23",
        "week_ending": "2011-11-06",
        "gross": 1535611.0
      },
      {
        "week": "W24",
        "week_ending": "2011-11-13",
        "gross": 1646583.0
      },
      {
        "week": "W25",
        "week_ending": "2011-11-20",
        "gross": 1535489.0
      },
      {
        "week": "W26",
        "week_ending": "2011-11-27",
        "gross": 2205025.0
      },
      {
        "week": "W27",
        "week_ending": "2011-12-04",
        "gross": 1656955.0
      },
      {
        "week": "W28",
        "week_ending": "2011-12-11",
        "gross": 1777817.0
      },
      {
        "week": "W29",
        "week_ending": "2011-12-18",
        "gross": 1762301.0
      },
      {
        "week": "W30",
        "week_ending": "2011-12-25",
        "gross": 2107015.0
      },
      {
        "week": "W31",
        "week_ending": "2012-01-01",
        "gross": 2712535.0
      },
      {
        "week": "W32",
        "week_ending": "2012-01-08",
        "gross": 1850216.0
      },
      {
        "week": "W33",
        "week_ending": "2012-01-15",
        "gross": 1792976.0
      },
      {
        "week": "W34",
        "week_ending": "2012-01-22",
        "gross": 1534111.0
      },
      {
        "week": "W35",
        "week_ending": "2012-01-29",
        "gross": 1503461.0
      },
      {
        "week": "W36",
        "week_ending": "2012-02-05",
        "gross": 1349433.0
      },
      {
        "week": "W37",
        "week_ending": "2012-02-12",
        "gross": 1508501.0
      },
      {
        "week": "W38",
        "week_ending": "2012-02-19",
        "gross": 1903024.0
      },
      {
        "week": "W39",
        "week_ending": "2012-02-26",
        "gross": 1872679.0
      },
      {
        "week": "W40",
        "week_ending": "2012-03-04",
        "gross": 1501011.0
      },
      {
        "week": "W41",
        "week_ending": "2012-03-11",
        "gross": 1662595.0
      },
      {
        "week": "W42",
        "week_ending": "2012-03-18",
        "gross": 1942288.0
      },
      {
        "week": "W43",
        "week_ending": "2012-03-25",
        "gross": 1808773.0
      },
      {
        "week": "W44",
        "week_ending": "2012-04-01",
        "gross": 1841661.0
      },
      {
        "week": "W45",
        "week_ending": "2012-04-08",
        "gross": 2183025.0
      },
      {
        "week": "W46",
        "week_ending": "2012-04-15",
        "gross": 2153975.0
      },
      {
        "week": "W47",
        "week_ending": "2012-04-22",
        "gross": 1800949.0
      },
      {
        "week": "W48",
        "week_ending": "2012-04-29",
        "gross": 1742571.0
      },
      {
        "week": "W49",
        "week_ending": "2012-05-06",
        "gross": 1643258.0
      },
      {
        "week": "W50",
        "week_ending": "2012-05-13",
        "gross": 1579314.0
      },
      {
        "week": "W51",
        "week_ending": "2012-05-20",
        "gross": 1831193.0
      },
      {
        "week": "W52",
        "week_ending": "2012-05-27",
        "gross": 1896633.0
      },
      {
        "week": "W1",
        "week_ending": "2012-06-03",
        "gross": 1802133.0
      },
      {
        "week": "W2",
        "week_ending": "2012-06-10",
        "gross": 1990184.0
      },
      {
        "week": "W3",
        "week_ending": "2012-06-17",
        "gross": 1980203.0
      },
      {
        "week": "W4",
        "week_ending": "2012-06-24",
        "gross": 2038405.0
      },
      {
        "week": "W5",
        "week_ending": "2012-07-01",
        "gross": 2033004.0
      },
      {
        "week": "W6",
        "week_ending": "2012-07-08",
        "gross": 1920563.0
      },
      {
        "week": "W7",
        "week_ending": "2012-07-15",
        "gross": 1980214.0
      },
      {
        "week": "W8",
        "week_ending": "2012-07-22",
        "gross": 2145917.0
      },
      {
        "week": "W9",
        "week_ending": "2012-07-29",
        "gross": 2055433.0
      },
      {
        "week": "W10",
        "week_ending": "2012-08-05",
        "gross": 2013559.0
      },
      {
        "week": "W11",
        "week_ending": "2012-08-12",
        "gross": 2147461.0
      },
      {
        "week": "W12",
        "week_ending": "2012-08-19",
        "gross": 1818537.0
      },
      {
        "week": "W13",
        "week_ending": "2012-08-26",
        "gross": 1690150.0
      },
      {
        "week": "W14",
        "week_ending": "2012-09-02",
        "gross": 1700412.0
      },
      {
        "week": "W15",
        "week_ending": "2012-09-09",
        "gross": 1313195.0
      },
      {
        "week": "W16",
        "week_ending": "2012-09-16",
        "gross": 1435082.0
      },
      {
        "week": "W17",
        "week_ending": "2012-09-23",
        "gross": 1495735.0
      },
      {
        "week": "W18",
        "week_ending": "2012-09-30",
        "gross": 1536124.0
      },
      {
        "week": "W19",
        "week_ending": "2012-10-07",
        "gross": 1806846.0
      },
      {
        "week": "W20",
        "week_ending": "2012-10-14",
        "gross": 1691769.0
      },
      {
        "week": "W21",
        "week_ending": "2012-10-21",
        "gross": 1717002.0
      },
      {
        "week": "W22",
        "week_ending": "2012-10-28",
        "gross": 1657271.0
      },
      {
        "week": "W23",
        "week_ending": "2012-11-04",
        "gross": 1166275.0
      },
      {
        "week": "W24",
        "week_ending": "2012-11-11",
        "gross": 1506283.0
      },
      {
        "week": "W25",
        "week_ending": "2012-11-18",
        "gross": 1598476.0
      },
      {
        "week": "W26",
        "week_ending": "2012-11-25",
        "gross": 2290819.0
      },
      {
        "week": "W27",
        "week_ending": "2012-12-02",
        "gross": 1696781.0
      },
      {
        "week": "W28",
        "week_ending": "2012-12-09",
        "gross": 1825121.0
      },
      {
        "week": "W29",
        "week_ending": "2012-12-16",
        "gross": 1866094.0
      },
      {
        "week": "W30",
        "week_ending": "2012-12-23",
        "gross": 2100170.0
      },
      {
        "week": "W31",
        "week_ending": "2012-12-30",
        "gross": 2947172.0
      },
      {
        "week": "W32",
        "week_ending": "2013-01-06",
        "gross": 2106339.0
      },
      {
        "week": "W33",
        "week_ending": "2013-01-13",
        "gross": 1519043.0
      },
      {
        "week": "W34",
        "week_ending": "2013-01-20",
        "gross": 1700024.0
      },
      {
        "week": "W35",
        "week_ending": "2013-01-27",
        "gross": 1493804.0
      },
      {
        "week": "W36",
        "week_ending": "2013-02-03",
        "gross": 1419249.0
      },
      {
        "week": "W37",
        "week_ending": "2013-02-10",
        "gross": 1355055.0
      },
      {
        "week": "W38",
        "week_ending": "2013-02-17",
        "gross": 1875920.0
      },
      {
        "week": "W39",
        "week_ending": "2013-02-24",
        "gross": 1657584.0
      },
      {
        "week": "W40",
        "week_ending": "2013-03-03",
        "gross": 1544023.0
      },
      {
        "week": "W41",
        "week_ending": "2013-03-10",
        "gross": 1663310.0
      },
      {
        "week": "W42",
        "week_ending": "2013-03-17",
        "gross": 1950727.0
      },
      {
        "week": "W43",
        "week_ending": "2013-03-24",
        "gross": 1940002.0
      },
      {
        "week": "W44",
        "week_ending": "2013-03-31",
        "gross": 2633547.0
      },
      {
        "week": "W45",
        "week_ending": "2013-04-07",
        "gross": 2257034.0
      },
      {
        "week": "W46",
        "week_ending": "2013-04-14",
        "gross": 1749291.0
      },
      {
        "week": "W47",
        "week_ending": "2013-04-21",
        "gross": 1810911.0
      },
      {
        "week": "W48",
        "week_ending": "2013-04-28",
        "gross": 1735066.0
      },
      {
        "week": "W49",
        "week_ending": "2013-05-05",
        "gross": 1651541.0
      },
      {
        "week": "W50",
        "week_ending": "2013-05-12",
        "gross": 1697007.0
      },
      {
        "week": "W51",
        "week_ending": "2013-05-19",
        "gross": 1748141.0
      },
      {
        "week": "W52",
        "week_ending": "2013-05-26",
        "gross": 1858318.0
      },
      {
        "week": "W1",
        "week_ending": "2013-06-02",
        "gross": 1776282.0
      },
      {
        "week": "W2",
        "week_ending": "2013-06-09",
        "gross": 1770507.0
      },
      {
        "week": "W3",
        "week_ending": "2013-06-16",
        "gross": 1849045.0
      },
      {
        "week": "W4",
        "week_ending": "2013-06-23",
        "gross": 2041391.0
      },
      {
        "week": "W5",
        "week_ending": "2013-06-30",
        "gross": 1985154.0
      },
      {
        "week": "W6",
        "week_ending": "2013-07-07",
        "gross": 1893488.0
      },
      {
        "week": "W7",
        "week_ending": "2013-07-14",
        "gross": 1986489.0
      },
      {
        "week": "W8",
        "week_ending": "2013-07-21",
        "gross": 1907228.0
      },
      {
        "week": "W9",
        "week_ending": "2013-07-28",
        "gross": 2088425.0
      },
      {
        "week": "W10",
        "week_ending": "2013-08-04",
        "gross": 1880559.0
      },
      {
        "week": "W11",
        "week_ending": "2013-08-11",
        "gross": 2053281.0
      },
      {
        "week": "W12",
        "week_ending": "2013-08-18",
        "gross": 1871050.0
      },
      {
        "week": "W13",
        "week_ending": "2013-08-25",
        "gross": 1708781.0
      },
      {
        "week": "W14",
        "week_ending": "2013-09-01",
        "gross": 1692789.0
      },
      {
        "week": "W15",
        "week_ending": "2013-09-08",
        "gross": 1373885.0
      },
      {
        "week": "W16",
        "week_ending": "2013-09-15",
        "gross": 1452909.0
      },
      {
        "week": "W17",
        "week_ending": "2013-09-22",
        "gross": 1471059.0
      },
      {
        "week": "W18",
        "week_ending": "2013-09-29",
        "gross": 1467774.0
      },
      {
        "week": "W19",
        "week_ending": "2013-10-06",
        "gross": 1543608.0
      },
      {
        "week": "W20",
        "week_ending": "2013-10-13",
        "gross": 1874654.0
      },
      {
        "week": "W21",
        "week_ending": "2013-10-20",
        "gross": 1719816.0
      },
      {
        "week": "W22",
        "week_ending": "2013-10-27",
        "gross": 1693555.0
      },
      {
        "week": "W23",
        "week_ending": "2013-11-03",
        "gross": 1736957.0
      },
      {
        "week": "W24",
        "week_ending": "2013-11-10",
        "gross": 1864819.0
      },
      {
        "week": "W25",
        "week_ending": "2013-11-17",
        "gross": 1587882.0
      },
      {
        "week": "W26",
        "week_ending": "2013-11-24",
        "gross": 1632849.0
      },
      {
        "week": "W27",
        "week_ending": "2013-12-01",
        "gross": 2625327.0
      },
      {
        "week": "W28",
        "week_ending": "2013-12-08",
        "gross": 2036322.0
      },
      {
        "week": "W29",
        "week_ending": "2013-12-15",
        "gross": 1971945.0
      },
      {
        "week": "W30",
        "week_ending": "2013-12-22",
        "gross": 2153098.0
      },
      {
        "week": "W31",
        "week_ending": "2013-12-29",
        "gross": 3201333.0
      },
      {
        "week": "W32",
        "week_ending": "2014-01-05",
        "gross": 2454630.0
      },
      {
        "week": "W33",
        "week_ending": "2014-01-12",
        "gross": 1679996.0
      },
      {
        "week": "W34",
        "week_ending": "2014-01-19",
        "gross": 1749967.0
      },
      {
        "week": "W35",
        "week_ending": "2014-01-26",
        "gross": 1598920.0
      },
      {
        "week": "W36",
        "week_ending": "2014-02-02",
        "gross": 1403247.0
      },
      {
        "week": "W37",
        "week_ending": "2014-02-09",
        "gross": 1493721.0
      },
      {
        "week": "W38",
        "week_ending": "2014-02-16",
        "gross": 1803846.0
      },
      {
        "week": "W39",
        "week_ending": "2014-02-23",
        "gross": 1765925.0
      },
      {
        "week": "W40",
        "week_ending": "2014-03-02",
        "gross": 1539830.0
      },
      {
        "week": "W41",
        "week_ending": "2014-03-09",
        "gross": 1667093.0
      },
      {
        "week": "W42",
        "week_ending": "2014-03-16",
        "gross": 1861649.0
      },
      {
        "week": "W43",
        "week_ending": "2014-03-23",
        "gross": 1874352.0
      },
      {
        "week": "W44",
        "week_ending": "2014-03-30",
        "gross": 1946536.0
      },
      {
        "week": "W45",
        "week_ending": "2014-04-06",
        "gross": 1806067.0
      },
      {
        "week": "W46",
        "week_ending": "2014-04-13",
        "gross": 1930362.0
      },
      {
        "week": "W47",
        "week_ending": "2014-04-20",
        "gross": 2769554.0
      },
      {
        "week": "W48",
        "week_ending": "2014-04-27",
        "gross": 2074749.0
      },
      {
        "week": "W49",
        "week_ending": "2014-05-04",
        "gross": 1732110.0
      },
      {
        "week": "W50",
        "week_ending": "2014-05-11",
        "gross": 1736317.0
      },
      {
        "week": "W51",
        "week_ending": "2014-05-18",
        "gross": 1755218.0
      },
      {
        "week": "W52",
        "week_ending": "2014-05-25",
        "gross": 1881975.0
      },
      {
        "week": "W1",
        "week_ending": "2014-06-01",
        "gross": 1804729.0
      },
      {
        "week": "W2",
        "week_ending": "2014-06-08",
        "gross": 1924272.0
      },
      {
        "week": "W3",
        "week_ending": "2014-06-15",
        "gross": 1969827.0
      },
      {
        "week": "W4",
        "week_ending": "2014-06-22",
        "gross": 2027347.0
      },
      {
        "week": "W5",
        "week_ending": "2014-06-29",
        "gross": 2107598.0
      },
      {
        "week": "W6",
        "week_ending": "2014-07-06",
        "gross": 1988092.0
      },
      {
        "week": "W7",
        "week_ending": "2014-07-13",
        "gross": 1936778.0
      },
      {
        "week": "W8",
        "week_ending": "2014-07-20",
        "gross": 1966367.0
      },
      {
        "week": "W9",
        "week_ending": "2014-07-27",
        "gross": 2012891.0
      },
      {
        "week": "W10",
        "week_ending": "2014-08-03",
        "gross": 2181109.0
      },
      {
        "week": "W11",
        "week_ending": "2014-08-10",
        "gross": 2059477.0
      },
      {
        "week": "W12",
        "week_ending": "2014-08-17",
        "gross": 2026702.0
      },
      {
        "week": "W13",
        "week_ending": "2014-08-24",
        "gross": 1795268.0
      },
      {
        "week": "W14",
        "week_ending": "2014-08-31",
        "gross": 1708228.0
      },
      {
        "week": "W15",
        "week_ending": "2014-09-07",
        "gross": 1340668.0
      },
      {
        "week": "W16",
        "week_ending": "2014-09-14",
        "gross": 1462840.0
      },
      {
        "week": "W17",
        "week_ending": "2014-09-21",
        "gross": 1356354.0
      },
      {
        "week": "W18",
        "week_ending": "2014-09-28",
        "gross": 1386090.0
      },
      {
        "week": "W19",
        "week_ending": "2014-10-05",
        "gross": 1406222.0
      },
      {
        "week": "W20",
        "week_ending": "2014-10-12",
        "gross": 1806175.0
      },
      {
        "week": "W21",
        "week_ending": "2014-10-19",
        "gross": 1680849.0
      },
      {
        "week": "W22",
        "week_ending": "2014-10-26",
        "gross": 1489079.0
      },
      {
        "week": "W23",
        "week_ending": "2014-11-02",
        "gross": 1329813.0
      },
      {
        "week": "W24",
        "week_ending": "2014-11-09",
        "gross": 1621169.0
      },
      {
        "week": "W25",
        "week_ending": "2014-11-16",
        "gross": 1361772.0
      },
      {
        "week": "W26",
        "week_ending": "2014-11-23",
        "gross": 1452509.0
      },
      {
        "week": "W27",
        "week_ending": "2014-11-30",
        "gross": 2432132.0
      },
      {
        "week": "W28",
        "week_ending": "2014-12-07",
        "gross": 1814918.0
      },
      {
        "week": "W29",
        "week_ending": "2014-12-14",
        "gross": 1746037.0
      },
      {
        "week": "W30",
        "week_ending": "2014-12-21",
        "gross": 1986719.0
      },
      {
        "week": "W31",
        "week_ending": "2014-12-28",
        "gross": 2903309.0
      },
      {
        "week": "W32",
        "week_ending": "2015-01-04",
        "gross": 2740642.0
      },
      {
        "week": "W33",
        "week_ending": "2015-01-11",
        "gross": 1593224.0
      },
      {
        "week": "W34",
        "week_ending": "2015-01-18",
        "gross": 1684664.0
      },
      {
        "week": "W35",
        "week_ending": "2015-01-25",
        "gross": 1500725.0
      },
      {
        "week": "W36",
        "week_ending": "2015-02-01",
        "gross": 1291035.0
      },
      {
        "week": "W37",
        "week_ending": "2015-02-08",
        "gross": 1262017.0
      },
      {
        "week": "W38",
        "week_ending": "2015-02-15",
        "gross": 1586692.0
      },
      {
        "week": "W39",
        "week_ending": "2015-02-22",
        "gross": 1646631.0
      },
      {
        "week": "W40",
        "week_ending": "2015-03-01",
        "gross": 1204467.0
      },
      {
        "week": "W41",
        "week_ending": "2015-03-08",
        "gross": 1352213.0
      },
      {
        "week": "W42",
        "week_ending": "2015-03-15",
        "gross": 1818766.0
      },
      {
        "week": "W43",
        "week_ending": "2015-03-22",
        "gross": 1855247.0
      },
      {
        "week": "W44",
        "week_ending": "2015-03-29",
        "gross": 1872149.0
      },
      {
        "week": "W45",
        "week_ending": "2015-04-05",
        "gross": 2358372.0
      },
      {
        "week": "W46",
        "week_ending": "2015-04-12",
        "gross": 2181861.0
      },
      {
        "week": "W47",
        "week_ending": "2015-04-19",
        "gross": 1655749.0
      },
      {
        "week": "W48",
        "week_ending": "2015-04-26",
        "gross": 1740459.0
      },
      {
        "week": "W49",
        "week_ending": "2015-05-03",
        "gross": 1387456.0
      },
      {
        "week": "W50",
        "week_ending": "2015-05-10",
        "gross": 1469322.0
      },
      {
        "week": "W51",
        "week_ending": "2015-05-17",
        "gross": 1601725.0
      },
      {
        "week": "W52",
        "week_ending": "2015-05-24",
        "gross": 1776153.0
      },
      {
        "week": "W1",
        "week_ending": "2015-05-31",
        "gross": 1670922.0
      },
      {
        "week": "W2",
        "week_ending": "2015-06-07",
        "gross": 1737141.0
      },
      {
        "week": "W3",
        "week_ending": "2015-06-14",
        "gross": 1954144.0
      },
      {
        "week": "W4",
        "week_ending": "2015-06-21",
        "gross": 1947674.0
      },
      {
        "week": "W5",
        "week_ending": "2015-06-28",
        "gross": 2047143.0
      },
      {
        "week": "W6",
        "week_ending": "2015-07-05",
        "gross": 1864235.0
      },
      {
        "week": "W7",
        "week_ending": "2015-07-12",
        "gross": 1900091.0
      },
      {
        "week": "W8",
        "week_ending": "2015-07-19",
        "gross": 2167815.0
      },
      {
        "week": "W9",
        "week_ending": "2015-07-26",
        "gross": 2002632.0
      },
      {
        "week": "W10",
        "week_ending": "2015-08-02",
        "gross": 2118401.0
      },
      {
        "week": "W11",
        "week_ending": "2015-08-09",
        "gross": 1980056.0
      },
      {
        "week": "W12",
        "week_ending": "2015-08-16",
        "gross": 1913037.0
      },
      {
        "week": "W13",
        "week_ending": "2015-08-23",
        "gross": 1751974.0
      },
      {
        "week": "W14",
        "week_ending": "2015-08-30",
        "gross": 1492152.0
      },
      {
        "week": "W15",
        "week_ending": "2015-09-06",
        "gross": 1560536.0
      },
      {
        "week": "W16",
        "week_ending": "2015-09-13",
        "gross": 1472236.0
      },
      {
        "week": "W17",
        "week_ending": "2015-09-20",
        "gross": 1570535.0
      },
      {
        "week": "W18",
        "week_ending": "2015-09-27",
        "gross": 1426156.0
      },
      {
        "week": "W19",
        "week_ending": "2015-10-04",
        "gross": 1454570.0
      },
      {
        "week": "W20",
        "week_ending": "2015-10-11",
        "gross": 1765268.0
      },
      {
        "week": "W21",
        "week_ending": "2015-10-18",
        "gross": 1720707.0
      },
      {
        "week": "W22",
        "week_ending": "2015-10-25",
        "gross": 1621057.0
      },
      {
        "week": "W23",
        "week_ending": "2015-11-01",
        "gross": 1346650.0
      },
      {
        "week": "W24",
        "week_ending": "2015-11-08",
        "gross": 1583873.0
      },
      {
        "week": "W25",
        "week_ending": "2015-11-15",
        "gross": 1646787.0
      },
      {
        "week": "W26",
        "week_ending": "2015-11-22",
        "gross": 1508157.0
      },
      {
        "week": "W27",
        "week_ending": "2015-11-29",
        "gross": 2290873.0
      },
      {
        "week": "W28",
        "week_ending": "2015-12-06",
        "gross": 1683339.0
      },
      {
        "week": "W29",
        "week_ending": "2015-12-13",
        "gross": 1732290.0
      },
      {
        "week": "W30",
        "week_ending": "2015-12-20",
        "gross": 1903218.0
      },
      {
        "week": "W32",
        "week_ending": "2016-01-03",
        "gross": 2940096.0
      },
      {
        "week": "W33",
        "week_ending": "2016-01-10",
        "gross": 1552322.0
      },
      {
        "week": "W34",
        "week_ending": "2016-01-17",
        "gross": 1590318.0
      },
      {
        "week": "W36",
        "week_ending": "2016-01-31",
        "gross": 1469621.5
      },
      {
        "week": "W37",
        "week_ending": "2016-02-07",
        "gross": 1429695.5
      },
      {
        "week": "W38",
        "week_ending": "2016-02-14",
        "gross": 1695452.5
      },
      {
        "week": "W39",
        "week_ending": "2016-02-21",
        "gross": 1747324.0
      },
      {
        "week": "W40",
        "week_ending": "2016-02-28",
        "gross": 1295960.0
      },
      {
        "week": "W41",
        "week_ending": "2016-03-06",
        "gross": 1337007.0
      },
      {
        "week": "W42",
        "week_ending": "2016-03-13",
        "gross": 1662470.0
      },
      {
        "week": "W43",
        "week_ending": "2016-03-20",
        "gross": 1934807.0
      },
      {
        "week": "W44",
        "week_ending": "2016-03-27",
        "gross": 2532613.0
      },
      {
        "week": "W45",
        "week_ending": "2016-04-03",
        "gross": 2215826.0
      },
      {
        "week": "W46",
        "week_ending": "2016-04-10",
        "gross": 1676579.0
      },
      {
        "week": "W47",
        "week_ending": "2016-04-17",
        "gross": 1612361.0
      },
      {
        "week": "W48",
        "week_ending": "2016-04-24",
        "gross": 1660014.0
      },
      {
        "week": "W49",
        "week_ending": "2016-05-01",
        "gross": 1625910.0
      },
      {
        "week": "W50",
        "week_ending": "2016-05-08",
        "gross": 1474349.0
      },
      {
        "week": "W51",
        "week_ending": "2016-05-15",
        "gross": 1478453.0
      },
      {
        "week": "W52",
        "week_ending": "2016-05-22",
        "gross": 1673967.0
      },
      {
        "week": "W1",
        "week_ending": "2016-05-29",
        "gross": 1744424.0
      },
      {
        "week": "W2",
        "week_ending": "2016-06-05",
        "gross": 1684817.0
      },
      {
        "week": "W3",
        "week_ending": "2016-06-12",
        "gross": 1859038.0
      },
      {
        "week": "W4",
        "week_ending": "2016-06-19",
        "gross": 1818372.0
      },
      {
        "week": "W5",
        "week_ending": "2016-06-26",
        "gross": 1969159.0
      },
      {
        "week": "W6",
        "week_ending": "2016-07-03",
        "gross": 1863121.0
      },
      {
        "week": "W7",
        "week_ending": "2016-07-10",
        "gross": 1758107.0
      },
      {
        "week": "W8",
        "week_ending": "2016-07-17",
        "gross": 1780497.0
      },
      {
        "week": "W9",
        "week_ending": "2016-07-24",
        "gross": 1896987.0
      },
      {
        "week": "W10",
        "week_ending": "2016-07-31",
        "gross": 1899742.0
      },
      {
        "week": "W11",
        "week_ending": "2016-08-07",
        "gross": 1927412.0
      },
      {
        "week": "W12",
        "week_ending": "2016-08-14",
        "gross": 1779664.0
      },
      {
        "week": "W13",
        "week_ending": "2016-08-21",
        "gross": 1575605.0
      },
      {
        "week": "W14",
        "week_ending": "2016-08-28",
        "gross": 1458862.0
      },
      {
        "week": "W15",
        "week_ending": "2016-09-04",
        "gross": 1408374.0
      },
      {
        "week": "W16",
        "week_ending": "2016-09-11",
        "gross": 1393167.5
      },
      {
        "week": "W17",
        "week_ending": "2016-09-18",
        "gross": 1500093.5
      },
      {
        "week": "W18",
        "week_ending": "2016-09-25",
        "gross": 1285548.0
      },
      {
        "week": "W19",
        "week_ending": "2016-10-02",
        "gross": 1368350.0
      },
      {
        "week": "W20",
        "week_ending": "2016-10-09",
        "gross": 1719802.0
      },
      {
        "week": "W21",
        "week_ending": "2016-10-16",
        "gross": 1653148.0
      },
      {
        "week": "W22",
        "week_ending": "2016-10-23",
        "gross": 1682068.0
      },
      {
        "week": "W23",
        "week_ending": "2016-10-30",
        "gross": 1456974.0
      },
      {
        "week": "W24",
        "week_ending": "2016-11-06",
        "gross": 1435835.0
      },
      {
        "week": "W25",
        "week_ending": "2016-11-13",
        "gross": 1752417.0
      },
      {
        "week": "W26",
        "week_ending": "2016-11-20",
        "gross": 1481062.0
      },
      {
        "week": "W27",
        "week_ending": "2016-11-27",
        "gross": 2286976.0
      },
      {
        "week": "W28",
        "week_ending": "2016-12-04",
        "gross": 1736046.0
      },
      {
        "week": "W29",
        "week_ending": "2016-12-11",
        "gross": 1909374.0
      },
      {
        "week": "W30",
        "week_ending": "2016-12-18",
        "gross": 2092270.0
      },
      {
        "week": "W31",
        "week_ending": "2016-12-25",
        "gross": 2245595.0
      },
      {
        "week": "W32",
        "week_ending": "2017-01-01",
        "gross": 3162603.0
      },
      {
        "week": "W33",
        "week_ending": "2017-01-08",
        "gross": 1845325.0
      },
      {
        "week": "W34",
        "week_ending": "2017-01-15",
        "gross": 1668863.0
      },
      {
        "week": "W35",
        "week_ending": "2017-01-22",
        "gross": 1609231.0
      },
      {
        "week": "W36",
        "week_ending": "2017-01-29",
        "gross": 1511001.0
      },
      {
        "week": "W37",
        "week_ending": "2017-02-05",
        "gross": 1464623.0
      },
      {
        "week": "W38",
        "week_ending": "2017-02-12",
        "gross": 1306187.0
      },
      {
        "week": "W39",
        "week_ending": "2017-02-19",
        "gross": 1807973.0
      },
      {
        "week": "W40",
        "week_ending": "2017-02-26",
        "gross": 1764072.0
      },
      {
        "week": "W41",
        "week_ending": "2017-03-05",
        "gross": 1515568.0
      },
      {
        "week": "W42",
        "week_ending": "2017-03-12",
        "gross": 1697075.0
      },
      {
        "week": "W43",
        "week_ending": "2017-03-19",
        "gross": 1913854.0
      },
      {
        "week": "W44",
        "week_ending": "2017-03-26",
        "gross": 1838772.0
      },
      {
        "week": "W45",
        "week_ending": "2017-04-02",
        "gross": 1875410.0
      },
      {
        "week": "W46",
        "week_ending": "2017-04-09",
        "gross": 1898005.0
      },
      {
        "week": "W47",
        "week_ending": "2017-04-16",
        "gross": 2554030.0
      },
      {
        "week": "W48",
        "week_ending": "2017-04-23",
        "gross": 1972644.0
      },
      {
        "week": "W49",
        "week_ending": "2017-04-30",
        "gross": 1591560.0
      },
      {
        "week": "W50",
        "week_ending": "2017-05-07",
        "gross": 1539527.0
      },
      {
        "week": "W51",
        "week_ending": "2017-05-14",
        "gross": 1641456.0
      },
      {
        "week": "W52",
        "week_ending": "2017-05-21",
        "gross": 1730401.0
      },
      {
        "week": "W1",
        "week_ending": "2017-05-28",
        "gross": 1803868.0
      },
      {
        "week": "W2",
        "week_ending": "2017-06-04",
        "gross": 1862923.0
      },
      {
        "week": "W3",
        "week_ending": "2017-06-11",
        "gross": 1929353.0
      },
      {
        "week": "W4",
        "week_ending": "2017-06-18",
        "gross": 1959694.0
      },
      {
        "week": "W5",
        "week_ending": "2017-06-25",
        "gross": 1975981.0
      },
      {
        "week": "W6",
        "week_ending": "2017-07-02",
        "gross": 2000408.0
      },
      {
        "week": "W7",
        "week_ending": "2017-07-09",
        "gross": 1920520.0
      },
      {
        "week": "W8",
        "week_ending": "2017-07-16",
        "gross": 1900445.0
      },
      {
        "week": "W9",
        "week_ending": "2017-07-23",
        "gross": 1948437.0
      },
      {
        "week": "W10",
        "week_ending": "2017-07-30",
        "gross": 1996228.0
      },
      {
        "week": "W11",
        "week_ending": "2017-08-06",
        "gross": 1952642.0
      },
      {
        "week": "W12",
        "week_ending": "2017-08-13",
        "gross": 2066330.0
      },
      {
        "week": "W13",
        "week_ending": "2017-08-20",
        "gross": 1792574.0
      },
      {
        "week": "W14",
        "week_ending": "2017-08-27",
        "gross": 1608955.0
      },
      {
        "week": "W15",
        "week_ending": "2017-09-03",
        "gross": 1674670.0
      },
      {
        "week": "W16",
        "week_ending": "2017-09-10",
        "gross": 1420777.5
      },
      {
        "week": "W17",
        "week_ending": "2017-09-17",
        "gross": 1492476.5
      },
      {
        "week": "W18",
        "week_ending": "2017-09-24",
        "gross": 1408133.0
      },
      {
        "week": "W19",
        "week_ending": "2017-10-01",
        "gross": 1419065.0
      },
      {
        "week": "W20",
        "week_ending": "2017-10-08",
        "gross": 1869463.0
      },
      {
        "week": "W21",
        "week_ending": "2017-10-15",
        "gross": 1767617.0
      },
      {
        "week": "W22",
        "week_ending": "2017-10-22",
        "gross": 1695922.0
      },
      {
        "week": "W23",
        "week_ending": "2017-10-29",
        "gross": 1524660.0
      },
      {
        "week": "W24",
        "week_ending": "2017-11-05",
        "gross": 1514501.0
      },
      {
        "week": "W25",
        "week_ending": "2017-11-12",
        "gross": 1629694.0
      },
      {
        "week": "W26",
        "week_ending": "2017-11-19",
        "gross": 1464141.0
      },
      {
        "week": "W27",
        "week_ending": "2017-11-26",
        "gross": 2401024.0
      },
      {
        "week": "W28",
        "week_ending": "2017-12-03",
        "gross": 1825028.0
      },
      {
        "week": "W29",
        "week_ending": "2017-12-10",
        "gross": 1894095.0
      },
      {
        "week": "W30",
        "week_ending": "2017-12-17",
        "gross": 2000828.0
      },
      {
        "week": "W31",
        "week_ending": "2017-12-24",
        "gross": 2220606.0
      },
      {
        "week": "W32",
        "week_ending": "2017-12-31",
        "gross": 3301067.0
      },
      {
        "week": "W33",
        "week_ending": "2018-01-07",
        "gross": 1926621.0
      },
      {
        "week": "W34",
        "week_ending": "2018-01-14",
        "gross": 1646233.0
      },
      {
        "week": "W35",
        "week_ending": "2018-01-21",
        "gross": 1583593.0
      },
      {
        "week": "W36",
        "week_ending": "2018-01-28",
        "gross": 1497083.0
      },
      {
        "week": "W37",
        "week_ending": "2018-02-04",
        "gross": 1369478.5
      },
      {
        "week": "W38",
        "week_ending": "2018-02-11",
        "gross": 1311395.0
      },
      {
        "week": "W39",
        "week_ending": "2018-02-18",
        "gross": 1818771.0
      },
      {
        "week": "W40",
        "week_ending": "2018-02-25",
        "gross": 1744347.0
      },
      {
        "week": "W41",
        "week_ending": "2018-03-04",
        "gross": 1375941.0
      },
      {
        "week": "W42",
        "week_ending": "2018-03-11",
        "gross": 1572946.0
      },
      {
        "week": "W43",
        "week_ending": "2018-03-18",
        "gross": 1877627.0
      },
      {
        "week": "W44",
        "week_ending": "2018-03-25",
        "gross": 1815639.0
      },
      {
        "week": "W45",
        "week_ending": "2018-04-01",
        "gross": 2723040.0
      },
      {
        "week": "W46",
        "week_ending": "2018-04-08",
        "gross": 2390664.0
      },
      {
        "week": "W47",
        "week_ending": "2018-04-15",
        "gross": 1744175.0
      },
      {
        "week": "W48",
        "week_ending": "2018-04-22",
        "gross": 1798728.0
      },
      {
        "week": "W49",
        "week_ending": "2018-04-29",
        "gross": 1651308.0
      },
      {
        "week": "W50",
        "week_ending": "2018-05-06",
        "gross": 1493289.0
      },
      {
        "week": "W51",
        "week_ending": "2018-05-13",
        "gross": 1541991.0
      },
      {
        "week": "W52",
        "week_ending": "2018-05-20",
        "gross": 1749587.0
      },
      {
        "week": "W53",
        "week_ending": "2018-05-27",
        "gross": 1805838.0
      },
      {
        "week": "W1",
        "week_ending": "2018-06-03",
        "gross": 1854648.0
      },
      {
        "week": "W2",
        "week_ending": "2018-06-10",
        "gross": 1923023.0
      },
      {
        "week": "W3",
        "week_ending": "2018-06-17",
        "gross": 1945441.0
      },
      {
        "week": "W4",
        "week_ending": "2018-06-24",
        "gross": 1982377.0
      },
      {
        "week": "W5",
        "week_ending": "2018-07-01",
        "gross": 1963807.0
      },
      {
        "week": "W6",
        "week_ending": "2018-07-08",
        "gross": 1981742.0
      },
      {
        "week": "W7",
        "week_ending": "2018-07-15",
        "gross": 1864640.0
      },
      {
        "week": "W8",
        "week_ending": "2018-07-22",
        "gross": 1958763.0
      },
      {
        "week": "W9",
        "week_ending": "2018-07-29",
        "gross": 2199140.0
      },
      {
        "week": "W10",
        "week_ending": "2018-08-05",
        "gross": 1921398.0
      },
      {
        "week": "W11",
        "week_ending": "2018-08-12",
        "gross": 1899969.0
      },
      {
        "week": "W12",
        "week_ending": "2018-08-19",
        "gross": 1760385.0
      },
      {
        "week": "W13",
        "week_ending": "2018-08-26",
        "gross": 1467931.0
      },
      {
        "week": "W14",
        "week_ending": "2018-09-02",
        "gross": 1539772.0
      },
      {
        "week": "W15",
        "week_ending": "2018-09-09",
        "gross": 1406290.5
      },
      {
        "week": "W16",
        "week_ending": "2018-09-16",
        "gross": 1460436.0
      },
      {
        "week": "W17",
        "week_ending": "2018-09-23",
        "gross": 1311800.5
      },
      {
        "week": "W18",
        "week_ending": "2018-09-30",
        "gross": 1335224.0
      },
      {
        "week": "W19",
        "week_ending": "2018-10-07",
        "gross": 1773676.0
      },
      {
        "week": "W20",
        "week_ending": "2018-10-14",
        "gross": 1649536.0
      },
      {
        "week": "W21",
        "week_ending": "2018-10-21",
        "gross": 1704955.0
      },
      {
        "week": "W22",
        "week_ending": "2018-10-28",
        "gross": 1545030.0
      },
      {
        "week": "W23",
        "week_ending": "2018-11-04",
        "gross": 1676014.0
      },
      {
        "week": "W24",
        "week_ending": "2018-11-11",
        "gross": 1770608.0
      },
      {
        "week": "W25",
        "week_ending": "2018-11-18",
        "gross": 1527418.0
      },
      {
        "week": "W26",
        "week_ending": "2018-11-25",
        "gross": 2478106.0
      },
      {
        "week": "W27",
        "week_ending": "2018-12-02",
        "gross": 1874882.0
      },
      {
        "week": "W28",
        "week_ending": "2018-12-09",
        "gross": 2000580.0
      },
      {
        "week": "W29",
        "week_ending": "2018-12-16",
        "gross": 2045142.0
      },
      {
        "week": "W30",
        "week_ending": "2018-12-23",
        "gross": 2264992.0
      },
      {
        "week": "W31",
        "week_ending": "2018-12-30",
        "gross": 3411819.0
      },
      {
        "week": "W32",
        "week_ending": "2019-01-06",
        "gross": 2040256.0
      },
      {
        "week": "W33",
        "week_ending": "2019-01-13",
        "gross": 1403103.0
      },
      {
        "week": "W34",
        "week_ending": "2019-01-20",
        "gross": 1478702.0
      },
      {
        "week": "W35",
        "week_ending": "2019-01-27",
        "gross": 1532751.0
      },
      {
        "week": "W36",
        "week_ending": "2019-02-03",
        "gross": 1363201.5
      },
      {
        "week": "W37",
        "week_ending": "2019-02-10",
        "gross": 1445082.5
      },
      {
        "week": "W38",
        "week_ending": "2019-02-17",
        "gross": 1644307.0
      },
      {
        "week": "W39",
        "week_ending": "2019-02-24",
        "gross": 1609708.0
      },
      {
        "week": "W40",
        "week_ending": "2019-03-03",
        "gross": 1350938.0
      },
      {
        "week": "W41",
        "week_ending": "2019-03-10",
        "gross": 1555919.0
      },
      {
        "week": "W42",
        "week_ending": "2019-03-17",
        "gross": 1836854.0
      },
      {
        "week": "W43",
        "week_ending": "2019-03-24",
        "gross": 1937089.0
      },
      {
        "week": "W44",
        "week_ending": "2019-03-31",
        "gross": 1925972.0
      },
      {
        "week": "W45",
        "week_ending": "2019-04-07",
        "gross": 1833162.0
      },
      {
        "week": "W46",
        "week_ending": "2019-04-14",
        "gross": 1756669.0
      },
      {
        "week": "W47",
        "week_ending": "2019-04-21",
        "gross": 2633078.0
      },
      {
        "week": "W48",
        "week_ending": "2019-04-28",
        "gross": 2001066.0
      },
      {
        "week": "W49",
        "week_ending": "2019-05-05",
        "gross": 1610389.0
      },
      {
        "week": "W50",
        "week_ending": "2019-05-12",
        "gross": 1588434.0
      },
      {
        "week": "W51",
        "week_ending": "2019-05-19",
        "gross": 1660962.0
      },
      {
        "week": "W52",
        "week_ending": "2019-05-26",
        "gross": 1751069.0
      },
      {
        "week": "W1",
        "week_ending": "2019-06-02",
        "gross": 1818939.0
      },
      {
        "week": "W2",
        "week_ending": "2019-06-09",
        "gross": 1960837.0
      },
      {
        "week": "W3",
        "week_ending": "2019-06-16",
        "gross": 1924730.0
      },
      {
        "week": "W4",
        "week_ending": "2019-06-23",
        "gross": 1992828.0
      },
      {
        "week": "W5",
        "week_ending": "2019-06-30",
        "gross": 1884103.0
      },
      {
        "week": "W6",
        "week_ending": "2019-07-07",
        "gross": 1917159.0
      },
      {
        "week": "W7",
        "week_ending": "2019-07-14",
        "gross": 1574763.0
      },
      {
        "week": "W8",
        "week_ending": "2019-07-21",
        "gross": 1917793.0
      },
      {
        "week": "W9",
        "week_ending": "2019-07-28",
        "gross": 2076615.0
      },
      {
        "week": "W10",
        "week_ending": "2019-08-04",
        "gross": 1839043.0
      },
      {
        "week": "W11",
        "week_ending": "2019-08-11",
        "gross": 1766537.0
      },
      {
        "week": "W12",
        "week_ending": "2019-08-18",
        "gross": 1598241.0
      },
      {
        "week": "W13",
        "week_ending": "2019-08-25",
        "gross": 1398360.5
      },
      {
        "week": "W14",
        "week_ending": "2019-09-01",
        "gross": 1511003.0
      },
      {
        "week": "W15",
        "week_ending": "2019-09-08",
        "gross": 1351232.5
      },
      {
        "week": "W16",
        "week_ending": "2019-09-15",
        "gross": 1451091.5
      },
      {
        "week": "W17",
        "week_ending": "2019-09-22",
        "gross": 1308200.0
      },
      {
        "week": "W18",
        "week_ending": "2019-09-29",
        "gross": 1376195.0
      },
      {
        "week": "W19",
        "week_ending": "2019-10-06",
        "gross": 1307871.0
      },
      {
        "week": "W20",
        "week_ending": "2019-10-13",
        "gross": 1839657.0
      },
      {
        "week": "W21",
        "week_ending": "2019-10-20",
        "gross": 1677867.0
      },
      {
        "week": "W22",
        "week_ending": "2019-10-27",
        "gross": 1486184.5
      },
      {
        "week": "W23",
        "week_ending": "2019-11-03",
        "gross": 1441623.5
      },
      {
        "week": "W24",
        "week_ending": "2019-11-10",
        "gross": 1612019.5
      },
      {
        "week": "W25",
        "week_ending": "2019-11-17",
        "gross": 1324358.5
      },
      {
        "week": "W26",
        "week_ending": "2019-11-24",
        "gross": 1585415.0
      },
      {
        "week": "W27",
        "week_ending": "2019-12-01",
        "gross": 2200777.0
      },
      {
        "week": "W28",
        "week_ending": "2019-12-08",
        "gross": 1929278.0
      },
      {
        "week": "W29",
        "week_ending": "2019-12-15",
        "gross": 2022209.0
      },
      {
        "week": "W30",
        "week_ending": "2019-12-22",
        "gross": 2401820.0
      },
      {
        "week": "W31",
        "week_ending": "2019-12-29",
        "gross": 3217944.0
      },
      {
        "week": "W32",
        "week_ending": "2020-01-05",
        "gross": 2200110.0
      },
      {
        "week": "W33",
        "week_ending": "2020-01-12",
        "gross": 1337825.0
      },
      {
        "week": "W34",
        "week_ending": "2020-01-19",
        "gross": 1472994.0
      },
      {
        "week": "W35",
        "week_ending": "2020-01-26",
        "gross": 1469430.5
      },
      {
        "week": "W36",
        "week_ending": "2020-02-02",
        "gross": 1301830.0
      },
      {
        "week": "W37",
        "week_ending": "2020-02-09",
        "gross": 1410131.5
      },
      {
        "week": "W38",
        "week_ending": "2020-02-16",
        "gross": 1528895.0
      },
      {
        "week": "W39",
        "week_ending": "2020-02-23",
        "gross": 1602999.0
      },
      {
        "week": "W40",
        "week_ending": "2020-03-01",
        "gross": 1202089.5
      }
    ]
  },
  {
    "id": "hamilton",
    "name": "Hamilton",
    "type": "success",
    "averageWeeklyGross": 2683460.0,
    "highestGrossingWeek": {
      "date": "December 2018",
      "amount": 4041493.0
    },
    "lowestGrossingWeek": {
      "date": "August 2015",
      "amount": 1255163.0
    },
    "averageTicketPrice": 249.68,
    "averageCapacity": 1.02,
    "weeklyGrosses": [
      {
        "week": "W8",
        "week_ending": "2015-07-19",
        "gross": 1288436.0
      },
      {
        "week": "W9",
        "week_ending": "2015-07-26",
        "gross": 1302511.0
      },
      {
        "week": "W10",
        "week_ending": "2015-08-02",
        "gross": 1490816.0
      },
      {
        "week": "W11",
        "week_ending": "2015-08-09",
        "gross": 1255163.0
      },
      {
        "week": "W12",
        "week_ending": "2015-08-16",
        "gross": 1459314.0
      },
      {
        "week": "W13",
        "week_ending": "2015-08-23",
        "gross": 1456753.0
      },
      {
        "week": "W14",
        "week_ending": "2015-08-30",
        "gross": 1548928.0
      },
      {
        "week": "W15",
        "week_ending": "2015-09-06",
        "gross": 1697070.0
      },
      {
        "week": "W16",
        "week_ending": "2015-09-13",
        "gross": 1561640.0
      },
      {
        "week": "W17",
        "week_ending": "2015-09-20",
        "gross": 1545346.0
      },
      {
        "week": "W18",
        "week_ending": "2015-09-27",
        "gross": 1567451.0
      },
      {
        "week": "W19",
        "week_ending": "2015-10-04",
        "gross": 1481172.0
      },
      {
        "week": "W20",
        "week_ending": "2015-10-11",
        "gross": 1678091.0
      },
      {
        "week": "W21",
        "week_ending": "2015-10-18",
        "gross": 1478877.0
      },
      {
        "week": "W22",
        "week_ending": "2015-10-25",
        "gross": 1489233.0
      },
      {
        "week": "W23",
        "week_ending": "2015-11-01",
        "gross": 1595089.0
      },
      {
        "week": "W24",
        "week_ending": "2015-11-08",
        "gross": 1772253.0
      },
      {
        "week": "W25",
        "week_ending": "2015-11-15",
        "gross": 1596311.0
      },
      {
        "week": "W26",
        "week_ending": "2015-11-22",
        "gross": 1450763.0
      },
      {
        "week": "W27",
        "week_ending": "2015-11-29",
        "gross": 1833886.0
      },
      {
        "week": "W28",
        "week_ending": "2015-12-06",
        "gross": 1613691.0
      },
      {
        "week": "W29",
        "week_ending": "2015-12-13",
        "gross": 1639634.0
      },
      {
        "week": "W30",
        "week_ending": "2015-12-20",
        "gross": 1658598.0
      },
      {
        "week": "W32",
        "week_ending": "2016-01-03",
        "gross": 1959785.0
      },
      {
        "week": "W33",
        "week_ending": "2016-01-10",
        "gross": 1712792.0
      },
      {
        "week": "W34",
        "week_ending": "2016-01-17",
        "gross": 1769360.0
      },
      {
        "week": "W36",
        "week_ending": "2016-01-31",
        "gross": 1732653.0
      },
      {
        "week": "W37",
        "week_ending": "2016-02-07",
        "gross": 1771086.0
      },
      {
        "week": "W38",
        "week_ending": "2016-02-14",
        "gross": 1792099.0
      },
      {
        "week": "W39",
        "week_ending": "2016-02-21",
        "gross": 1750924.0
      },
      {
        "week": "W40",
        "week_ending": "2016-02-28",
        "gross": 1755010.0
      },
      {
        "week": "W41",
        "week_ending": "2016-03-06",
        "gross": 1766223.0
      },
      {
        "week": "W42",
        "week_ending": "2016-03-13",
        "gross": 1758555.0
      },
      {
        "week": "W43",
        "week_ending": "2016-03-20",
        "gross": 1740104.0
      },
      {
        "week": "W44",
        "week_ending": "2016-03-27",
        "gross": 1719570.0
      },
      {
        "week": "W45",
        "week_ending": "2016-04-03",
        "gross": 1822594.0
      },
      {
        "week": "W46",
        "week_ending": "2016-04-10",
        "gross": 1813655.0
      },
      {
        "week": "W47",
        "week_ending": "2016-04-17",
        "gross": 1678620.0
      },
      {
        "week": "W48",
        "week_ending": "2016-04-24",
        "gross": 1813024.0
      },
      {
        "week": "W49",
        "week_ending": "2016-05-01",
        "gross": 1818758.0
      },
      {
        "week": "W50",
        "week_ending": "2016-05-08",
        "gross": 1833473.0
      },
      {
        "week": "W51",
        "week_ending": "2016-05-15",
        "gross": 1686168.0
      },
      {
        "week": "W52",
        "week_ending": "2016-05-22",
        "gross": 1764808.0
      },
      {
        "week": "W1",
        "week_ending": "2016-05-29",
        "gross": 1917923.0
      },
      {
        "week": "W2",
        "week_ending": "2016-06-05",
        "gross": 1854989.0
      },
      {
        "week": "W3",
        "week_ending": "2016-06-12",
        "gross": 2028207.5
      },
      {
        "week": "W4",
        "week_ending": "2016-06-19",
        "gross": 2026838.0
      },
      {
        "week": "W5",
        "week_ending": "2016-06-26",
        "gross": 2007222.0
      },
      {
        "week": "W6",
        "week_ending": "2016-07-03",
        "gross": 2022790.0
      },
      {
        "week": "W7",
        "week_ending": "2016-07-10",
        "gross": 2053263.0
      },
      {
        "week": "W8",
        "week_ending": "2016-07-17",
        "gross": 2282206.5
      },
      {
        "week": "W9",
        "week_ending": "2016-07-24",
        "gross": 2046711.0
      },
      {
        "week": "W10",
        "week_ending": "2016-07-31",
        "gross": 2041865.0
      },
      {
        "week": "W11",
        "week_ending": "2016-08-07",
        "gross": 2062862.0
      },
      {
        "week": "W12",
        "week_ending": "2016-08-14",
        "gross": 2045095.0
      },
      {
        "week": "W13",
        "week_ending": "2016-08-21",
        "gross": 2065377.0
      },
      {
        "week": "W14",
        "week_ending": "2016-08-28",
        "gross": 2054058.0
      },
      {
        "week": "W15",
        "week_ending": "2016-09-04",
        "gross": 2091791.0
      },
      {
        "week": "W16",
        "week_ending": "2016-09-11",
        "gross": 2150229.0
      },
      {
        "week": "W17",
        "week_ending": "2016-09-18",
        "gross": 2159038.0
      },
      {
        "week": "W18",
        "week_ending": "2016-09-25",
        "gross": 2419442.0
      },
      {
        "week": "W19",
        "week_ending": "2016-10-02",
        "gross": 2174750.0
      },
      {
        "week": "W20",
        "week_ending": "2016-10-09",
        "gross": 2214118.0
      },
      {
        "week": "W21",
        "week_ending": "2016-10-16",
        "gross": 2163854.5
      },
      {
        "week": "W22",
        "week_ending": "2016-10-23",
        "gross": 1993088.0
      },
      {
        "week": "W23",
        "week_ending": "2016-10-30",
        "gross": 2215641.0
      },
      {
        "week": "W24",
        "week_ending": "2016-11-06",
        "gross": 2227546.25
      },
      {
        "week": "W25",
        "week_ending": "2016-11-13",
        "gross": 2452745.5
      },
      {
        "week": "W26",
        "week_ending": "2016-11-20",
        "gross": 2454656.0
      },
      {
        "week": "W27",
        "week_ending": "2016-11-27",
        "gross": 3260088.75
      },
      {
        "week": "W28",
        "week_ending": "2016-12-04",
        "gross": 2233259.0
      },
      {
        "week": "W29",
        "week_ending": "2016-12-11",
        "gross": 2443438.0
      },
      {
        "week": "W30",
        "week_ending": "2016-12-18",
        "gross": 2240487.5
      },
      {
        "week": "W31",
        "week_ending": "2016-12-25",
        "gross": 3303537.5
      },
      {
        "week": "W32",
        "week_ending": "2017-01-01",
        "gross": 3335429.5
      },
      {
        "week": "W33",
        "week_ending": "2017-01-08",
        "gross": 2456491.0
      },
      {
        "week": "W34",
        "week_ending": "2017-01-15",
        "gross": 2451260.25
      },
      {
        "week": "W35",
        "week_ending": "2017-01-22",
        "gross": 2451720.5
      },
      {
        "week": "W36",
        "week_ending": "2017-01-29",
        "gross": 2465369.0
      },
      {
        "week": "W37",
        "week_ending": "2017-02-05",
        "gross": 3214897.0
      },
      {
        "week": "W38",
        "week_ending": "2017-02-12",
        "gross": 2903693.0
      },
      {
        "week": "W39",
        "week_ending": "2017-02-19",
        "gross": 2866806.0
      },
      {
        "week": "W40",
        "week_ending": "2017-02-26",
        "gross": 3133414.5
      },
      {
        "week": "W41",
        "week_ending": "2017-03-05",
        "gross": 2835098.5
      },
      {
        "week": "W42",
        "week_ending": "2017-03-12",
        "gross": 3145635.5
      },
      {
        "week": "W43",
        "week_ending": "2017-03-19",
        "gross": 2865344.0
      },
      {
        "week": "W44",
        "week_ending": "2017-03-26",
        "gross": 3095696.0
      },
      {
        "week": "W45",
        "week_ending": "2017-04-02",
        "gross": 2814628.0
      },
      {
        "week": "W46",
        "week_ending": "2017-04-09",
        "gross": 2978761.0
      },
      {
        "week": "W47",
        "week_ending": "2017-04-16",
        "gross": 3117682.0
      },
      {
        "week": "W48",
        "week_ending": "2017-04-23",
        "gross": 3130197.0
      },
      {
        "week": "W49",
        "week_ending": "2017-04-30",
        "gross": 2786937.5
      },
      {
        "week": "W50",
        "week_ending": "2017-05-07",
        "gross": 3141642.0
      },
      {
        "week": "W51",
        "week_ending": "2017-05-14",
        "gross": 2823182.5
      },
      {
        "week": "W52",
        "week_ending": "2017-05-21",
        "gross": 3133555.0
      },
      {
        "week": "W1",
        "week_ending": "2017-05-28",
        "gross": 2759708.0
      },
      {
        "week": "W2",
        "week_ending": "2017-06-04",
        "gross": 3054910.0
      },
      {
        "week": "W3",
        "week_ending": "2017-06-11",
        "gross": 2741983.0
      },
      {
        "week": "W4",
        "week_ending": "2017-06-18",
        "gross": 3038936.0
      },
      {
        "week": "W5",
        "week_ending": "2017-06-25",
        "gross": 3043232.0
      },
      {
        "week": "W6",
        "week_ending": "2017-07-02",
        "gross": 3053850.0
      },
      {
        "week": "W7",
        "week_ending": "2017-07-09",
        "gross": 3061008.0
      },
      {
        "week": "W8",
        "week_ending": "2017-07-16",
        "gross": 3019947.0
      },
      {
        "week": "W9",
        "week_ending": "2017-07-23",
        "gross": 3033266.0
      },
      {
        "week": "W10",
        "week_ending": "2017-07-30",
        "gross": 3019825.0
      },
      {
        "week": "W11",
        "week_ending": "2017-08-06",
        "gross": 3046154.0
      },
      {
        "week": "W12",
        "week_ending": "2017-08-13",
        "gross": 3040435.0
      },
      {
        "week": "W13",
        "week_ending": "2017-08-20",
        "gross": 2969573.0
      },
      {
        "week": "W14",
        "week_ending": "2017-08-27",
        "gross": 2964052.0
      },
      {
        "week": "W15",
        "week_ending": "2017-09-03",
        "gross": 2987202.0
      },
      {
        "week": "W16",
        "week_ending": "2017-09-10",
        "gross": 2953869.0
      },
      {
        "week": "W17",
        "week_ending": "2017-09-17",
        "gross": 2932511.0
      },
      {
        "week": "W18",
        "week_ending": "2017-09-24",
        "gross": 2932833.0
      },
      {
        "week": "W19",
        "week_ending": "2017-10-01",
        "gross": 2941667.0
      },
      {
        "week": "W20",
        "week_ending": "2017-10-08",
        "gross": 2928486.0
      },
      {
        "week": "W21",
        "week_ending": "2017-10-15",
        "gross": 2930747.0
      },
      {
        "week": "W22",
        "week_ending": "2017-10-22",
        "gross": 2917295.0
      },
      {
        "week": "W23",
        "week_ending": "2017-10-29",
        "gross": 2665092.0
      },
      {
        "week": "W24",
        "week_ending": "2017-11-05",
        "gross": 2929235.0
      },
      {
        "week": "W25",
        "week_ending": "2017-11-12",
        "gross": 3143107.0
      },
      {
        "week": "W26",
        "week_ending": "2017-11-19",
        "gross": 2826330.0
      },
      {
        "week": "W27",
        "week_ending": "2017-11-26",
        "gross": 3453772.0
      },
      {
        "week": "W28",
        "week_ending": "2017-12-03",
        "gross": 2837331.0
      },
      {
        "week": "W29",
        "week_ending": "2017-12-10",
        "gross": 2909360.0
      },
      {
        "week": "W30",
        "week_ending": "2017-12-17",
        "gross": 2827018.0
      },
      {
        "week": "W31",
        "week_ending": "2017-12-24",
        "gross": 3797844.0
      },
      {
        "week": "W32",
        "week_ending": "2017-12-31",
        "gross": 3854874.0
      },
      {
        "week": "W33",
        "week_ending": "2018-01-07",
        "gross": 3132598.0
      },
      {
        "week": "W34",
        "week_ending": "2018-01-14",
        "gross": 3105160.0
      },
      {
        "week": "W35",
        "week_ending": "2018-01-21",
        "gross": 3096068.0
      },
      {
        "week": "W36",
        "week_ending": "2018-01-28",
        "gross": 3086536.0
      },
      {
        "week": "W37",
        "week_ending": "2018-02-04",
        "gross": 2789366.0
      },
      {
        "week": "W38",
        "week_ending": "2018-02-11",
        "gross": 3062978.0
      },
      {
        "week": "W39",
        "week_ending": "2018-02-18",
        "gross": 3088002.0
      },
      {
        "week": "W40",
        "week_ending": "2018-02-25",
        "gross": 3096384.0
      },
      {
        "week": "W41",
        "week_ending": "2018-03-04",
        "gross": 3070115.0
      },
      {
        "week": "W42",
        "week_ending": "2018-03-11",
        "gross": 3149330.0
      },
      {
        "week": "W43",
        "week_ending": "2018-03-18",
        "gross": 3151020.0
      },
      {
        "week": "W44",
        "week_ending": "2018-03-25",
        "gross": 3082528.5
      },
      {
        "week": "W45",
        "week_ending": "2018-04-01",
        "gross": 2882014.0
      },
      {
        "week": "W46",
        "week_ending": "2018-04-08",
        "gross": 3142588.0
      },
      {
        "week": "W47",
        "week_ending": "2018-04-15",
        "gross": 3139968.0
      },
      {
        "week": "W48",
        "week_ending": "2018-04-22",
        "gross": 3081677.0
      },
      {
        "week": "W49",
        "week_ending": "2018-04-29",
        "gross": 2823279.0
      },
      {
        "week": "W50",
        "week_ending": "2018-05-06",
        "gross": 3101303.0
      },
      {
        "week": "W51",
        "week_ending": "2018-05-13",
        "gross": 2816606.0
      },
      {
        "week": "W52",
        "week_ending": "2018-05-20",
        "gross": 3120832.0
      },
      {
        "week": "W53",
        "week_ending": "2018-05-27",
        "gross": 2987818.0
      },
      {
        "week": "W1",
        "week_ending": "2018-06-03",
        "gross": 3123872.0
      },
      {
        "week": "W2",
        "week_ending": "2018-06-10",
        "gross": 2847041.0
      },
      {
        "week": "W3",
        "week_ending": "2018-06-17",
        "gross": 3131174.0
      },
      {
        "week": "W4",
        "week_ending": "2018-06-24",
        "gross": 3132866.0
      },
      {
        "week": "W5",
        "week_ending": "2018-07-01",
        "gross": 3119095.0
      },
      {
        "week": "W6",
        "week_ending": "2018-07-08",
        "gross": 3173284.0
      },
      {
        "week": "W7",
        "week_ending": "2018-07-15",
        "gross": 3109924.0
      },
      {
        "week": "W8",
        "week_ending": "2018-07-22",
        "gross": 3143813.0
      },
      {
        "week": "W9",
        "week_ending": "2018-07-29",
        "gross": 3152927.0
      },
      {
        "week": "W10",
        "week_ending": "2018-08-05",
        "gross": 3150942.0
      },
      {
        "week": "W11",
        "week_ending": "2018-08-12",
        "gross": 3142518.0
      },
      {
        "week": "W12",
        "week_ending": "2018-08-19",
        "gross": 3115391.0
      },
      {
        "week": "W13",
        "week_ending": "2018-08-26",
        "gross": 3249628.0
      },
      {
        "week": "W14",
        "week_ending": "2018-09-02",
        "gross": 3250034.0
      },
      {
        "week": "W15",
        "week_ending": "2018-09-09",
        "gross": 3209201.0
      },
      {
        "week": "W16",
        "week_ending": "2018-09-16",
        "gross": 3201498.0
      },
      {
        "week": "W17",
        "week_ending": "2018-09-23",
        "gross": 3237826.0
      },
      {
        "week": "W18",
        "week_ending": "2018-09-30",
        "gross": 3246831.0
      },
      {
        "week": "W19",
        "week_ending": "2018-10-07",
        "gross": 3227193.0
      },
      {
        "week": "W20",
        "week_ending": "2018-10-14",
        "gross": 3245544.0
      },
      {
        "week": "W21",
        "week_ending": "2018-10-21",
        "gross": 3248164.0
      },
      {
        "week": "W22",
        "week_ending": "2018-10-28",
        "gross": 2945615.0
      },
      {
        "week": "W23",
        "week_ending": "2018-11-04",
        "gross": 2824675.0
      },
      {
        "week": "W24",
        "week_ending": "2018-11-11",
        "gross": 2943951.0
      },
      {
        "week": "W25",
        "week_ending": "2018-11-18",
        "gross": 2934086.0
      },
      {
        "week": "W26",
        "week_ending": "2018-11-25",
        "gross": 3808299.0
      },
      {
        "week": "W27",
        "week_ending": "2018-12-02",
        "gross": 2947169.0
      },
      {
        "week": "W28",
        "week_ending": "2018-12-09",
        "gross": 2945976.0
      },
      {
        "week": "W29",
        "week_ending": "2018-12-16",
        "gross": 3255649.0
      },
      {
        "week": "W30",
        "week_ending": "2018-12-23",
        "gross": 3612858.0
      },
      {
        "week": "W31",
        "week_ending": "2018-12-30",
        "gross": 4041493.0
      },
      {
        "week": "W32",
        "week_ending": "2019-01-06",
        "gross": 3344261.0
      },
      {
        "week": "W33",
        "week_ending": "2019-01-13",
        "gross": 3157730.0
      },
      {
        "week": "W34",
        "week_ending": "2019-01-20",
        "gross": 3217087.0
      },
      {
        "week": "W35",
        "week_ending": "2019-01-27",
        "gross": 3147991.0
      },
      {
        "week": "W36",
        "week_ending": "2019-02-03",
        "gross": 3128049.0
      },
      {
        "week": "W37",
        "week_ending": "2019-02-10",
        "gross": 3108317.0
      },
      {
        "week": "W38",
        "week_ending": "2019-02-17",
        "gross": 2947001.0
      },
      {
        "week": "W39",
        "week_ending": "2019-02-24",
        "gross": 3150186.0
      },
      {
        "week": "W40",
        "week_ending": "2019-03-03",
        "gross": 3085519.5
      },
      {
        "week": "W41",
        "week_ending": "2019-03-10",
        "gross": 3188375.0
      },
      {
        "week": "W42",
        "week_ending": "2019-03-17",
        "gross": 3196394.0
      },
      {
        "week": "W43",
        "week_ending": "2019-03-24",
        "gross": 2949405.0
      },
      {
        "week": "W44",
        "week_ending": "2019-03-31",
        "gross": 3237554.0
      },
      {
        "week": "W45",
        "week_ending": "2019-04-07",
        "gross": 2940209.0
      },
      {
        "week": "W46",
        "week_ending": "2019-04-14",
        "gross": 3191118.0
      },
      {
        "week": "W47",
        "week_ending": "2019-04-21",
        "gross": 3299435.0
      },
      {
        "week": "W48",
        "week_ending": "2019-04-28",
        "gross": 3243577.0
      },
      {
        "week": "W49",
        "week_ending": "2019-05-05",
        "gross": 3188340.0
      },
      {
        "week": "W50",
        "week_ending": "2019-05-12",
        "gross": 3139022.0
      },
      {
        "week": "W51",
        "week_ending": "2019-05-19",
        "gross": 3223611.0
      },
      {
        "week": "W52",
        "week_ending": "2019-05-26",
        "gross": 2924092.0
      },
      {
        "week": "W1",
        "week_ending": "2019-06-02",
        "gross": 3153319.0
      },
      {
        "week": "W2",
        "week_ending": "2019-06-09",
        "gross": 2873104.0
      },
      {
        "week": "W3",
        "week_ending": "2019-06-16",
        "gross": 3184710.0
      },
      {
        "week": "W4",
        "week_ending": "2019-06-23",
        "gross": 3179856.0
      },
      {
        "week": "W5",
        "week_ending": "2019-06-30",
        "gross": 3210888.0
      },
      {
        "week": "W6",
        "week_ending": "2019-07-07",
        "gross": 3092755.0
      },
      {
        "week": "W7",
        "week_ending": "2019-07-14",
        "gross": 2674170.0
      },
      {
        "week": "W8",
        "week_ending": "2019-07-21",
        "gross": 3102306.0
      },
      {
        "week": "W9",
        "week_ending": "2019-07-28",
        "gross": 3068812.0
      },
      {
        "week": "W10",
        "week_ending": "2019-08-04",
        "gross": 3066826.0
      },
      {
        "week": "W11",
        "week_ending": "2019-08-11",
        "gross": 3040621.0
      },
      {
        "week": "W12",
        "week_ending": "2019-08-18",
        "gross": 2966602.0
      },
      {
        "week": "W13",
        "week_ending": "2019-08-25",
        "gross": 2944167.0
      },
      {
        "week": "W14",
        "week_ending": "2019-09-01",
        "gross": 3014212.0
      },
      {
        "week": "W15",
        "week_ending": "2019-09-08",
        "gross": 2911182.0
      },
      {
        "week": "W16",
        "week_ending": "2019-09-15",
        "gross": 2904447.0
      },
      {
        "week": "W17",
        "week_ending": "2019-09-22",
        "gross": 2973580.0
      },
      {
        "week": "W18",
        "week_ending": "2019-09-29",
        "gross": 2991505.0
      },
      {
        "week": "W19",
        "week_ending": "2019-10-06",
        "gross": 2992845.0
      },
      {
        "week": "W20",
        "week_ending": "2019-10-13",
        "gross": 3090992.0
      },
      {
        "week": "W21",
        "week_ending": "2019-10-20",
        "gross": 2788638.0
      },
      {
        "week": "W22",
        "week_ending": "2019-10-27",
        "gross": 2965824.0
      },
      {
        "week": "W23",
        "week_ending": "2019-11-03",
        "gross": 2408121.0
      },
      {
        "week": "W24",
        "week_ending": "2019-11-10",
        "gross": 3088806.0
      },
      {
        "week": "W25",
        "week_ending": "2019-11-17",
        "gross": 2765850.0
      },
      {
        "week": "W26",
        "week_ending": "2019-11-24",
        "gross": 2654389.0
      },
      {
        "week": "W27",
        "week_ending": "2019-12-01",
        "gross": 3379716.0
      },
      {
        "week": "W28",
        "week_ending": "2019-12-08",
        "gross": 3060685.0
      },
      {
        "week": "W29",
        "week_ending": "2019-12-15",
        "gross": 2769865.0
      },
      {
        "week": "W30",
        "week_ending": "2019-12-22",
        "gross": 3203616.0
      },
      {
        "week": "W31",
        "week_ending": "2019-12-29",
        "gross": 3646320.0
      },
      {
        "week": "W32",
        "week_ending": "2020-01-05",
        "gross": 3194411.0
      },
      {
        "week": "W33",
        "week_ending": "2020-01-12",
        "gross": 2763874.0
      },
      {
        "week": "W34",
        "week_ending": "2020-01-19",
        "gross": 2724599.0
      },
      {
        "week": "W35",
        "week_ending": "2020-01-26",
        "gross": 2674005.0
      },
      {
        "week": "W36",
        "week_ending": "2020-02-02",
        "gross": 2676538.0
      },
      {
        "week": "W37",
        "week_ending": "2020-02-09",
        "gross": 2692357.0
      },
      {
        "week": "W38",
        "week_ending": "2020-02-16",
        "gross": 2553721.0
      },
      {
        "week": "W39",
        "week_ending": "2020-02-23",
        "gross": 2763624.0
      },
      {
        "week": "W40",
        "week_ending": "2020-03-01",
        "gross": 2696189.0
      }
    ]
  }
];
