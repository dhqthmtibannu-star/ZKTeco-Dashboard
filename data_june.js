const attendanceData = [
    {
        "Badge":  "0",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2400,
        "COUT":  0,
        "Name":  "0",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1,
        "COUT":  0,
        "Name":  "DR BISMILLAH KHAN",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "2",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  2,
        "COUT":  8,
        "Name":  "zakiullah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "3",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  3,
        "COUT":  10,
        "Name":  "Tajmuradkhan",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "4",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  4,
        "COUT":  7,
        "Name":  "Latifullahkhan",
        "Percent":  100,
        "CIN":  16
    },
    {
        "Badge":  "5",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2335,
        "COUT":  0,
        "Name":  "Hamid Ullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "6",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2342,
        "COUT":  0,
        "Name":  "Shahid Ullah Wazir",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "7",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  7,
        "COUT":  0,
        "Name":  "Ishaqkhan",
        "Percent":  27,
        "CIN":  5
    },
    {
        "Badge":  "8",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  8,
        "COUT":  2,
        "Name":  "Faridullah",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "9",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  9,
        "COUT":  0,
        "Name":  "Awais khan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "10",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  10,
        "COUT":  6,
        "Name":  "Naimatullah",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "11",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  11,
        "COUT":  13,
        "Name":  "Jalal hameed",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "12",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  12,
        "COUT":  2,
        "Name":  "Shafqatullah",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "13",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  13,
        "COUT":  5,
        "Name":  "Wasimkhan",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "14",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  14,
        "COUT":  0,
        "Name":  "Adnan mughal",
        "Percent":  73,
        "CIN":  9
    },
    {
        "Badge":  "15",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  15,
        "COUT":  7,
        "Name":  "Nayabkhan",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "16",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  16,
        "COUT":  8,
        "Name":  "Abdulmajeed",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "17",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  17,
        "COUT":  7,
        "Name":  "Kashifrashid",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "18",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  18,
        "COUT":  9,
        "Name":  "Muhammadfarooq",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "19",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  19,
        "COUT":  13,
        "Name":  "Arslanimtiaz",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "20",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  20,
        "COUT":  11,
        "Name":  "Najmuddinsaqib",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "21",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  21,
        "COUT":  0,
        "Name":  "Faridrasool",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "22",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  22,
        "COUT":  9,
        "Name":  "Samiullah",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "23",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  23,
        "COUT":  2,
        "Name":  "Arfadalikhan",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "24",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  24,
        "COUT":  9,
        "Name":  "Abdulwajid",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "25",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  25,
        "COUT":  0,
        "Name":  "Nabigul",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "26",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  26,
        "COUT":  0,
        "Name":  "Fawad khan",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "27",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  27,
        "COUT":  0,
        "Name":  "Ahmadayaz",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "28",
        "PresentDays":  7,
        "WeekendCIN":  3,
        "UID":  28,
        "COUT":  3,
        "Name":  "Matiullah",
        "Percent":  64,
        "CIN":  11
    },
    {
        "Badge":  "29",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2398,
        "COUT":  0,
        "Name":  "29",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "30",
        "PresentDays":  3,
        "WeekendCIN":  3,
        "UID":  30,
        "COUT":  9,
        "Name":  "Salman",
        "Percent":  27,
        "CIN":  6
    },
    {
        "Badge":  "31",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  31,
        "COUT":  4,
        "Name":  "Akramullah",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "32",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  32,
        "COUT":  11,
        "Name":  "Ihsanullah",
        "Percent":  73,
        "CIN":  9
    },
    {
        "Badge":  "33",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2397,
        "COUT":  0,
        "Name":  "33",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "34",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  2399,
        "COUT":  11,
        "Name":  "34",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "35",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  35,
        "COUT":  8,
        "Name":  "Asifiqbal",
        "Percent":  100,
        "CIN":  16
    },
    {
        "Badge":  "36",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2401,
        "COUT":  0,
        "Name":  "36",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "39",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  39,
        "COUT":  1,
        "Name":  "Aftab",
        "Percent":  36,
        "CIN":  5
    },
    {
        "Badge":  "40",
        "PresentDays":  1,
        "WeekendCIN":  2,
        "UID":  40,
        "COUT":  3,
        "Name":  "Wasim",
        "Percent":  9,
        "CIN":  3
    },
    {
        "Badge":  "42",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  42,
        "COUT":  6,
        "Name":  "Shahzebkhan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "43",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  43,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "44",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  44,
        "COUT":  0,
        "Name":  "Tufailkhan",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "47",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  47,
        "COUT":  0,
        "Name":  "Sherazadkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "48",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  87,
        "COUT":  9,
        "Name":  "Muhmmad Rizwan",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "50",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  89,
        "COUT":  4,
        "Name":  "Zahidullah",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "51",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  51,
        "COUT":  0,
        "Name":  "Anjamnaheed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "52",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  90,
        "COUT":  5,
        "Name":  "Khanniaz",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "53",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2292,
        "COUT":  0,
        "Name":  "Tariqalishah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "56",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  344,
        "COUT":  1,
        "Name":  "Muhammad Kashif",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "58",
        "PresentDays":  7,
        "WeekendCIN":  5,
        "UID":  94,
        "COUT":  14,
        "Name":  "Farhanullah",
        "Percent":  64,
        "CIN":  13
    },
    {
        "Badge":  "59",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  61,
        "COUT":  10,
        "Name":  "Sibghatullahshah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "60",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  62,
        "COUT":  11,
        "Name":  "Abdulmajid",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "64",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  66,
        "COUT":  7,
        "Name":  "Sunny begum",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "65",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2318,
        "COUT":  0,
        "Name":  "Raheelanaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "67",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  69,
        "COUT":  0,
        "Name":  "Samina nazli",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "69",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  71,
        "COUT":  6,
        "Name":  "Zainab begum",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "71",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2280,
        "COUT":  0,
        "Name":  "Rubinashaheen",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "74",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  76,
        "COUT":  0,
        "Name":  "Abdurrauf",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "76",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2296,
        "COUT":  0,
        "Name":  "Umarfaroorq",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "77",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  79,
        "COUT":  10,
        "Name":  "Muhmmadrauf",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "78",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  80,
        "COUT":  2,
        "Name":  "Rastali",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "79",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  81,
        "COUT":  10,
        "Name":  "Taimurkhan",
        "Percent":  91,
        "CIN":  18
    },
    {
        "Badge":  "81",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  83,
        "COUT":  0,
        "Name":  "Farooqshah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "82",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  84,
        "COUT":  12,
        "Name":  "Kamran",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "83",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  85,
        "COUT":  8,
        "Name":  "Manzoorrahman",
        "Percent":  91,
        "CIN":  16
    },
    {
        "Badge":  "84",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  86,
        "COUT":  1,
        "Name":  "Rehmatshah",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "85",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2312,
        "COUT":  0,
        "Name":  "Hazratali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "86",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  96,
        "COUT":  3,
        "Name":  "Aurangzebkhan",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "88",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  98,
        "COUT":  4,
        "Name":  "Muhmmadjamilkhan",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "89",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  100,
        "COUT":  3,
        "Name":  "Tabishtariq",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "91",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  102,
        "COUT":  6,
        "Name":  "Sajidali",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "92",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  103,
        "COUT":  5,
        "Name":  "Rajabali",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "93",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  104,
        "COUT":  7,
        "Name":  "Shaniyousaf",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "94",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  105,
        "COUT":  1,
        "Name":  "Sattar",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "95",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  106,
        "COUT":  0,
        "Name":  "Waqasmashi",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "96",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  107,
        "COUT":  9,
        "Name":  "Nishad",
        "Percent":  55,
        "CIN":  11
    },
    {
        "Badge":  "97",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  108,
        "COUT":  7,
        "Name":  "Kashifyousaf",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "98",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  109,
        "COUT":  5,
        "Name":  "Razamashi",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "99",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  110,
        "COUT":  9,
        "Name":  "Bilalhusain",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "100",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2300,
        "COUT":  0,
        "Name":  "Tariqbatti",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "105",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  116,
        "COUT":  11,
        "Name":  "Muhib ullah",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "106",
        "PresentDays":  6,
        "WeekendCIN":  7,
        "UID":  117,
        "COUT":  6,
        "Name":  "Tahir khan",
        "Percent":  55,
        "CIN":  15
    },
    {
        "Badge":  "107",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  118,
        "COUT":  12,
        "Name":  "Ihsan ullah",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "110",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  121,
        "COUT":  3,
        "Name":  "Jahanzaib",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "111",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  122,
        "COUT":  11,
        "Name":  "Zahir ullah shah",
        "Percent":  73,
        "CIN":  13
    },
    {
        "Badge":  "113",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  124,
        "COUT":  0,
        "Name":  "Farzana",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "114",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  125,
        "COUT":  8,
        "Name":  "Akhtarhussan",
        "Percent":  100,
        "CIN":  17
    },
    {
        "Badge":  "115",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  126,
        "COUT":  1,
        "Name":  "Shama ayaz khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "116",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  127,
        "COUT":  11,
        "Name":  "Bilal khan",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "118",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  129,
        "COUT":  0,
        "Name":  "Munib khan",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "122",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  133,
        "COUT":  0,
        "Name":  "Sherz ali khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "123",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2314,
        "COUT":  0,
        "Name":  "Muhammadadilkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "127",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  138,
        "COUT":  8,
        "Name":  "Karamat ullah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "130",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  141,
        "COUT":  6,
        "Name":  "Saqlainmushtaq",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "131",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  142,
        "COUT":  0,
        "Name":  "Azazalikhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "132",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  143,
        "COUT":  0,
        "Name":  "Rafiullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "133",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  144,
        "COUT":  1,
        "Name":  "Farmankhan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "134",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  145,
        "COUT":  6,
        "Name":  "Qismatullahkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "135",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  146,
        "COUT":  6,
        "Name":  "Noorrahman",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "136",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  147,
        "COUT":  3,
        "Name":  "Sajjadkamal",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "137",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  148,
        "COUT":  9,
        "Name":  "Faqirzaman",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "138",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  149,
        "COUT":  0,
        "Name":  "Ibrahimkhan",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "139",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  150,
        "COUT":  11,
        "Name":  "Shoaib mansoor 1",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "140",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  151,
        "COUT":  9,
        "Name":  "Hazratwaseemjalalkhan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "141",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  152,
        "COUT":  8,
        "Name":  "Akramali",
        "Percent":  100,
        "CIN":  17
    },
    {
        "Badge":  "142",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  153,
        "COUT":  8,
        "Name":  "Misbahullahshah",
        "Percent":  91,
        "CIN":  15
    },
    {
        "Badge":  "143",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  154,
        "COUT":  6,
        "Name":  "Mamtabazkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "144",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  155,
        "COUT":  0,
        "Name":  "Asgharkhan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "145",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  156,
        "COUT":  10,
        "Name":  "Naqibullahkhan",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "146",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2247,
        "COUT":  0,
        "Name":  "Rashidkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "147",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2302,
        "COUT":  0,
        "Name":  "Abdulhafeez",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "148",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  159,
        "COUT":  7,
        "Name":  "Muhammadsadiqkhan",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "149",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  160,
        "COUT":  10,
        "Name":  "Khanwalishah",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "150",
        "PresentDays":  2,
        "WeekendCIN":  3,
        "UID":  161,
        "COUT":  5,
        "Name":  "Sharafatmasih",
        "Percent":  18,
        "CIN":  5
    },
    {
        "Badge":  "151",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  162,
        "COUT":  11,
        "Name":  "Jamshedanwar",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "153",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  164,
        "COUT":  8,
        "Name":  "Ajmalkhan",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "155",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  166,
        "COUT":  2,
        "Name":  "Shahid ullah khan",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "159",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2271,
        "COUT":  0,
        "Name":  "Hameedullah",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "163",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  174,
        "COUT":  1,
        "Name":  "Ulfat inayat",
        "Percent":  45,
        "CIN":  6
    },
    {
        "Badge":  "164",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  175,
        "COUT":  2,
        "Name":  "Shazia",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "165",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  176,
        "COUT":  0,
        "Name":  "Wakilnawaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "166",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  177,
        "COUT":  1,
        "Name":  "Shamshad",
        "Percent":  73,
        "CIN":  12
    },
    {
        "Badge":  "167",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2374,
        "COUT":  0,
        "Name":  "Sanapattars",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "169",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2377,
        "COUT":  0,
        "Name":  "169",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "170",
        "PresentDays":  7,
        "WeekendCIN":  3,
        "UID":  181,
        "COUT":  3,
        "Name":  "Anjaman ayaz",
        "Percent":  64,
        "CIN":  11
    },
    {
        "Badge":  "171",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  182,
        "COUT":  6,
        "Name":  "Ashrafhussan",
        "Percent":  91,
        "CIN":  16
    },
    {
        "Badge":  "172",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  183,
        "COUT":  0,
        "Name":  "Yasmeenbegum",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "173",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  184,
        "COUT":  8,
        "Name":  "Sarfarazmashi",
        "Percent":  27,
        "CIN":  6
    },
    {
        "Badge":  "174",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  185,
        "COUT":  0,
        "Name":  "Ifrahim",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "175",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  186,
        "COUT":  3,
        "Name":  "Rohila naz qurashi",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "176",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  187,
        "COUT":  4,
        "Name":  "Khair Zuman",
        "Percent":  45,
        "CIN":  7
    },
    {
        "Badge":  "177",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  188,
        "COUT":  0,
        "Name":  "Hameed Ullah",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "179",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  190,
        "COUT":  4,
        "Name":  "Zahid ullah shah",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "180",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  191,
        "COUT":  14,
        "Name":  "Fahad nazif",
        "Percent":  100,
        "CIN":  18
    },
    {
        "Badge":  "181",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  192,
        "COUT":  7,
        "Name":  "Asifullahkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "182",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  193,
        "COUT":  1,
        "Name":  "Noorislamzaman",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "183",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  194,
        "COUT":  1,
        "Name":  "Liaqatmasih",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "185",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  196,
        "COUT":  0,
        "Name":  "Zubaida khatoon",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "186",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  197,
        "COUT":  11,
        "Name":  "Hameedabegum",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "188",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  199,
        "COUT":  0,
        "Name":  "Arshada bibi",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "189",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  200,
        "COUT":  1,
        "Name":  "Nazmeena",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "190",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  201,
        "COUT":  0,
        "Name":  "Tehmina naz",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "192",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  203,
        "COUT":  0,
        "Name":  "Shaila imtaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "193",
        "PresentDays":  4,
        "WeekendCIN":  4,
        "UID":  204,
        "COUT":  6,
        "Name":  "Kafayatullah",
        "Percent":  36,
        "CIN":  8
    },
    {
        "Badge":  "194",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  205,
        "COUT":  0,
        "Name":  "Rehanajabeen",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "195",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  206,
        "COUT":  14,
        "Name":  "Aurjmandbanu",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "196",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  207,
        "COUT":  8,
        "Name":  "Arsalankhan",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "197",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  208,
        "COUT":  10,
        "Name":  "Waheedullah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "198",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  209,
        "COUT":  3,
        "Name":  "Javedalikhan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "199",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  210,
        "COUT":  6,
        "Name":  "Hikmatyar",
        "Percent":  100,
        "CIN":  18
    },
    {
        "Badge":  "200",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  211,
        "COUT":  3,
        "Name":  "Rizwanullah",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "205",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  216,
        "COUT":  0,
        "Name":  "Shakeela naz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "206",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  217,
        "COUT":  10,
        "Name":  "MZubair",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "207",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  218,
        "COUT":  0,
        "Name":  "Mahreen gul",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "208",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2279,
        "COUT":  0,
        "Name":  "Rizwanabegum",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "209",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  220,
        "COUT":  0,
        "Name":  "Ibrarahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "211",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  222,
        "COUT":  0,
        "Name":  "Mirqadayaz",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "212",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  223,
        "COUT":  8,
        "Name":  "Naimatullahkhan",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "213",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  224,
        "COUT":  9,
        "Name":  "Noor muhammad khan",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "214",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  225,
        "COUT":  10,
        "Name":  "Abidullahkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "216",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  227,
        "COUT":  7,
        "Name":  "Ishratbibi",
        "Percent":  36,
        "CIN":  6
    },
    {
        "Badge":  "218",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  229,
        "COUT":  1,
        "Name":  "Shafiullah",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "219",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  230,
        "COUT":  0,
        "Name":  "Syadmumnawarshah",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "220",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  231,
        "COUT":  0,
        "Name":  "Ziaullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "223",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  234,
        "COUT":  1,
        "Name":  "Ziaullahkhan",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "224",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  235,
        "COUT":  9,
        "Name":  "Nasirkhan",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "225",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2281,
        "COUT":  0,
        "Name":  "Abbasali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "227",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  239,
        "COUT":  0,
        "Name":  "Zafarullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "228",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  240,
        "COUT":  0,
        "Name":  "Seemabqureshi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "229",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  241,
        "COUT":  4,
        "Name":  "Saidasgharshah",
        "Percent":  45,
        "CIN":  8
    },
    {
        "Badge":  "233",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  245,
        "COUT":  8,
        "Name":  "Mushtaq khan",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "234",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  246,
        "COUT":  0,
        "Name":  "Irfankhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "235",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  247,
        "COUT":  0,
        "Name":  "Saidnawaz",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "236",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  248,
        "COUT":  0,
        "Name":  "Tahiralishah",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "237",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  249,
        "COUT":  10,
        "Name":  "Shahroonkhan",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "240",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  252,
        "COUT":  5,
        "Name":  "Sajjadtabassum",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "241",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  253,
        "COUT":  3,
        "Name":  "Ejazahmed",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "242",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  254,
        "COUT":  3,
        "Name":  "Mureedullah",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "243",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  255,
        "COUT":  1,
        "Name":  "Muhammadbaber",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "245",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  257,
        "COUT":  5,
        "Name":  "Mohsin khan",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "246",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  258,
        "COUT":  11,
        "Name":  "Abidullah",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "248",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  260,
        "COUT":  0,
        "Name":  "Saleemkhan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "250",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  262,
        "COUT":  10,
        "Name":  "Arifullah",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "251",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  263,
        "COUT":  0,
        "Name":  "Khair Ullah khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "252",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2283,
        "COUT":  0,
        "Name":  "Naikzadgul",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "254",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  266,
        "COUT":  11,
        "Name":  "Rahmatullah",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "255",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  267,
        "COUT":  11,
        "Name":  "Abdulsabor",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "256",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  268,
        "COUT":  1,
        "Name":  "Aminullah",
        "Percent":  36,
        "CIN":  6
    },
    {
        "Badge":  "257",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  269,
        "COUT":  1,
        "Name":  "Fahadkhan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "258",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  270,
        "COUT":  0,
        "Name":  "Rawazkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "259",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2304,
        "COUT":  0,
        "Name":  "Ibrarkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "260",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  272,
        "COUT":  3,
        "Name":  "Amshidshah",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "261",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  273,
        "COUT":  0,
        "Name":  "Naimatullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "262",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2299,
        "COUT":  0,
        "Name":  "Asifalisha",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "264",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  276,
        "COUT":  5,
        "Name":  "Abdulghafar",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "265",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  277,
        "COUT":  9,
        "Name":  "Nasirurrehman",
        "Percent":  18,
        "CIN":  4
    },
    {
        "Badge":  "266",
        "PresentDays":  5,
        "WeekendCIN":  4,
        "UID":  278,
        "COUT":  7,
        "Name":  "Zahidullahkhan",
        "Percent":  45,
        "CIN":  9
    },
    {
        "Badge":  "267",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  279,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "268",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  280,
        "COUT":  11,
        "Name":  "Rasoolniazkhan",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "269",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  281,
        "COUT":  2,
        "Name":  "Himayatullah",
        "Percent":  27,
        "CIN":  4
    },
    {
        "Badge":  "270",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2305,
        "COUT":  0,
        "Name":  "Shahnazbibi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "273",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  285,
        "COUT":  5,
        "Name":  "Faiqajabeen",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "274",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  286,
        "COUT":  2,
        "Name":  "Faiqajabeen",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "276",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  288,
        "COUT":  4,
        "Name":  "Sabirnawaz",
        "Percent":  45,
        "CIN":  8
    },
    {
        "Badge":  "278",
        "PresentDays":  3,
        "WeekendCIN":  3,
        "UID":  290,
        "COUT":  9,
        "Name":  "Wasimkhan",
        "Percent":  27,
        "CIN":  6
    },
    {
        "Badge":  "279",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  291,
        "COUT":  8,
        "Name":  "Irfan ullah",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "281",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  293,
        "COUT":  0,
        "Name":  "Muhammadnazifkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "282",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  294,
        "COUT":  9,
        "Name":  "Arifullahkhan",
        "Percent":  100,
        "CIN":  18
    },
    {
        "Badge":  "283",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  295,
        "COUT":  0,
        "Name":  "Sheralishah",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "284",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  296,
        "COUT":  11,
        "Name":  "Nadeem",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "285",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  297,
        "COUT":  0,
        "Name":  "Muhammadnaumankhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "286",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  298,
        "COUT":  0,
        "Name":  "Shahzebkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "287",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  299,
        "COUT":  1,
        "Name":  "Shahzebkhan",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "289",
        "PresentDays":  7,
        "WeekendCIN":  3,
        "UID":  301,
        "COUT":  13,
        "Name":  "Shahidkhan",
        "Percent":  64,
        "CIN":  11
    },
    {
        "Badge":  "291",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  303,
        "COUT":  10,
        "Name":  "Muhammadashrafkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "292",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  304,
        "COUT":  10,
        "Name":  "Jan wali khan",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "293",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  305,
        "COUT":  17,
        "Name":  "Yousafkhan",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "294",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  306,
        "COUT":  6,
        "Name":  "Asmatullahkhan",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "295",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  307,
        "COUT":  0,
        "Name":  "Gullnadar",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "296",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  308,
        "COUT":  8,
        "Name":  "Muhammadazizkhan",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "297",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2311,
        "COUT":  0,
        "Name":  "Mashokrahman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "299",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  311,
        "COUT":  2,
        "Name":  "Ambernazneen",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "301",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  313,
        "COUT":  10,
        "Name":  "Safaidullah",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "302",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2307,
        "COUT":  0,
        "Name":  "Tahirnaeem",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "303",
        "PresentDays":  1,
        "WeekendCIN":  2,
        "UID":  315,
        "COUT":  1,
        "Name":  "Farmanullah",
        "Percent":  9,
        "CIN":  3
    },
    {
        "Badge":  "304",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  316,
        "COUT":  8,
        "Name":  "Sajidkhan",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "305",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  317,
        "COUT":  4,
        "Name":  "Amirlaiqshah",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "306",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  318,
        "COUT":  0,
        "Name":  "Naikamalkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "307",
        "PresentDays":  2,
        "WeekendCIN":  4,
        "UID":  320,
        "COUT":  3,
        "Name":  "Muhammad ibrar",
        "Percent":  18,
        "CIN":  6
    },
    {
        "Badge":  "309",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  322,
        "COUT":  12,
        "Name":  "Shakirullah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "310",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  323,
        "COUT":  8,
        "Name":  "Farid ullah khan",
        "Percent":  82,
        "CIN":  21
    },
    {
        "Badge":  "311",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  324,
        "COUT":  0,
        "Name":  "Hashimkhan",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "312",
        "PresentDays":  5,
        "WeekendCIN":  4,
        "UID":  325,
        "COUT":  3,
        "Name":  "Azadkhan",
        "Percent":  45,
        "CIN":  13
    },
    {
        "Badge":  "313",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  326,
        "COUT":  0,
        "Name":  "Muhammadibrahim",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "314",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2297,
        "COUT":  0,
        "Name":  "Noumangull",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "317",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  330,
        "COUT":  0,
        "Name":  "Noorsadiqshah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "320",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  333,
        "COUT":  2,
        "Name":  "Saleemjaved",
        "Percent":  27,
        "CIN":  4
    },
    {
        "Badge":  "322",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  335,
        "COUT":  4,
        "Name":  "Hashamkhan",
        "Percent":  55,
        "CIN":  9
    },
    {
        "Badge":  "326",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  339,
        "COUT":  0,
        "Name":  "DR YOUNAS NAZIR",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "327",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  340,
        "COUT":  8,
        "Name":  "Muhammadpervaiz",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "328",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  341,
        "COUT":  8,
        "Name":  "Shahnawazkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "329",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2308,
        "COUT":  0,
        "Name":  "Sajidali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "330",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  345,
        "COUT":  0,
        "Name":  "Abdul wahab",
        "Percent":  27,
        "CIN":  5
    },
    {
        "Badge":  "331",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  346,
        "COUT":  4,
        "Name":  "Shafiullah",
        "Percent":  27,
        "CIN":  6
    },
    {
        "Badge":  "333",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  348,
        "COUT":  1,
        "Name":  "Khuramhayat",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "339",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  354,
        "COUT":  7,
        "Name":  "FahimUllah",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "340",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  355,
        "COUT":  1,
        "Name":  "Sharaz khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "341",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  356,
        "COUT":  9,
        "Name":  "Asmatullah",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "342",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  357,
        "COUT":  4,
        "Name":  "Wasimsujjad",
        "Percent":  82,
        "CIN":  11
    },
    {
        "Badge":  "343",
        "PresentDays":  6,
        "WeekendCIN":  4,
        "UID":  358,
        "COUT":  10,
        "Name":  "Wahab khan",
        "Percent":  55,
        "CIN":  11
    },
    {
        "Badge":  "344",
        "PresentDays":  6,
        "WeekendCIN":  4,
        "UID":  359,
        "COUT":  9,
        "Name":  "Amjad khan",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "345",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2288,
        "COUT":  0,
        "Name":  "Saifulislam",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "346",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  361,
        "COUT":  2,
        "Name":  "Umair shah",
        "Percent":  73,
        "CIN":  12
    },
    {
        "Badge":  "347",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  362,
        "COUT":  11,
        "Name":  "Samiullah",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "348",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  363,
        "COUT":  1,
        "Name":  "Javidkhan",
        "Percent":  36,
        "CIN":  6
    },
    {
        "Badge":  "352",
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  367,
        "COUT":  10,
        "Name":  "Alam sharaz",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "353",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  368,
        "COUT":  4,
        "Name":  "Abdul wahab shah",
        "Percent":  73,
        "CIN":  15
    },
    {
        "Badge":  "354",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  369,
        "COUT":  9,
        "Name":  "Shahin shah",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "356",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  371,
        "COUT":  0,
        "Name":  "356",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "357",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  372,
        "COUT":  15,
        "Name":  "Fareeq nawaz",
        "Percent":  55,
        "CIN":  9
    },
    {
        "Badge":  "358",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  373,
        "COUT":  0,
        "Name":  "Raghib khan",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "359",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  374,
        "COUT":  13,
        "Name":  "Akram khan",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "360",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  375,
        "COUT":  11,
        "Name":  "Wahee dullah",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "362",
        "PresentDays":  1,
        "WeekendCIN":  2,
        "UID":  377,
        "COUT":  2,
        "Name":  "Imran khan",
        "Percent":  9,
        "CIN":  5
    },
    {
        "Badge":  "363",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  378,
        "COUT":  4,
        "Name":  "Farooq khan",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "366",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  381,
        "COUT":  0,
        "Name":  "Azmat Ali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "367",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  382,
        "COUT":  11,
        "Name":  "Farhat ullah",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "368",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  383,
        "COUT":  2,
        "Name":  "Murad ali khan",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "370",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2357,
        "COUT":  0,
        "Name":  "Farhatullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "371",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  386,
        "COUT":  13,
        "Name":  "Asfandyar",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "372",
        "PresentDays":  3,
        "WeekendCIN":  3,
        "UID":  387,
        "COUT":  5,
        "Name":  "Mohib shah",
        "Percent":  27,
        "CIN":  9
    },
    {
        "Badge":  "373",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  388,
        "COUT":  9,
        "Name":  "Zafranullahkhan",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "374",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  389,
        "COUT":  11,
        "Name":  "Shahabuddin",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "375",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  390,
        "COUT":  8,
        "Name":  "Irfan ali  shah",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "381",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  396,
        "COUT":  2,
        "Name":  "Saidabdulwadood",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "382",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  397,
        "COUT":  8,
        "Name":  "Arifullah",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "383",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  398,
        "COUT":  7,
        "Name":  "Shafqatullahjan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "386",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2402,
        "COUT":  3,
        "Name":  "386",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "387",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  402,
        "COUT":  0,
        "Name":  "Abdulmajid2",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "390",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  405,
        "COUT":  0,
        "Name":  "Gulshalikhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "392",
        "PresentDays":  7,
        "WeekendCIN":  6,
        "UID":  407,
        "COUT":  6,
        "Name":  "Arslan khan SG",
        "Percent":  64,
        "CIN":  13
    },
    {
        "Badge":  "393",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  408,
        "COUT":  0,
        "Name":  "Abdulwahid",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "394",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  409,
        "COUT":  8,
        "Name":  "Naseebrehman",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "395",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  410,
        "COUT":  0,
        "Name":  "Hamidkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "397",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  412,
        "COUT":  9,
        "Name":  "MR TAIMOOR SHAH",
        "Percent":  82,
        "CIN":  11
    },
    {
        "Badge":  "399",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2298,
        "COUT":  0,
        "Name":  "Zahoor",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "400",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2364,
        "COUT":  0,
        "Name":  "DR MUHAMMAD SALMAN",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "401",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  416,
        "COUT":  1,
        "Name":  "Sajidayazkhan",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "410",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  425,
        "COUT":  0,
        "Name":  "Naumankhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "419",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  436,
        "COUT":  0,
        "Name":  "Drabulwahab",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "420",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2350,
        "COUT":  0,
        "Name":  "Drharoon",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "422",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2287,
        "COUT":  0,
        "Name":  "Dr Abdul Hanan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "424",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  441,
        "COUT":  0,
        "Name":  "Ponamkgn",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "425",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  442,
        "COUT":  0,
        "Name":  "Drrizwanullah",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "436",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1189,
        "COUT":  5,
        "Name":  "Hirayounis",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "444",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  461,
        "COUT":  5,
        "Name":  "Amanatalikhan",
        "Percent":  100,
        "CIN":  19
    },
    {
        "Badge":  "445",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  462,
        "COUT":  1,
        "Name":  "Inayatullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "453",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2284,
        "COUT":  0,
        "Name":  "DR Asim Ali Shah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "457",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  474,
        "COUT":  6,
        "Name":  "Amirullah",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "458",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  475,
        "COUT":  0,
        "Name":  "458",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "462",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  555,
        "COUT":  5,
        "Name":  "Naeem Ullah",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "513",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  629,
        "COUT":  1,
        "Name":  "MATI ULLAH KHAN",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "523",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  639,
        "COUT":  0,
        "Name":  "TAIMOOR ALI SHAH",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "534",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  647,
        "COUT":  0,
        "Name":  "Kamran Ali Shah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "546",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  659,
        "COUT":  6,
        "Name":  "Maab",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "567",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  697,
        "COUT":  1,
        "Name":  "Rafiullah",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "612",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  745,
        "COUT":  0,
        "Name":  "Zubaida Khanam",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "617",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  750,
        "COUT":  4,
        "Name":  "IZHAR HUSSAIN",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "629",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  762,
        "COUT":  2,
        "Name":  "MUHAMMAD YAHYA HAROON S",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "630",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  763,
        "COUT":  0,
        "Name":  "SYED ABDUL WADOOD",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "661",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2316,
        "COUT":  0,
        "Name":  "Israr Khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "667",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  826,
        "COUT":  4,
        "Name":  "Nazidullah Khan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "676",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  835,
        "COUT":  5,
        "Name":  "MR. YASEEN ULLAH KHAN",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "690",
        "PresentDays":  6,
        "WeekendCIN":  6,
        "UID":  852,
        "COUT":  5,
        "Name":  "Zafer Ahmed Qureshi",
        "Percent":  55,
        "CIN":  14
    },
    {
        "Badge":  "691",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  853,
        "COUT":  0,
        "Name":  "Gul Shah Ali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "731",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  906,
        "COUT":  0,
        "Name":  "MR. MUHAMMAD NASIR",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "747",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  927,
        "COUT":  2,
        "Name":  "Zia ur Rahman",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "787",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2313,
        "COUT":  0,
        "Name":  "Chadar",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "791",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  974,
        "COUT":  13,
        "Name":  "rasool badshah",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "794",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  977,
        "COUT":  5,
        "Name":  "abid ullah khan",
        "Percent":  82,
        "CIN":  11
    },
    {
        "Badge":  "795",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  978,
        "COUT":  6,
        "Name":  "Asmat ullah",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "797",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  487,
        "COUT":  0,
        "Name":  "Mohsin e Azam",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "804",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2294,
        "COUT":  0,
        "Name":  "fayaz khan 1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "812",
        "PresentDays":  2,
        "WeekendCIN":  2,
        "UID":  991,
        "COUT":  1,
        "Name":  "Alam Sheraz",
        "Percent":  18,
        "CIN":  4
    },
    {
        "Badge":  "813",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  992,
        "COUT":  10,
        "Name":  "Hameed Ullah shah",
        "Percent":  73,
        "CIN":  13
    },
    {
        "Badge":  "815",
        "PresentDays":  1,
        "WeekendCIN":  1,
        "UID":  994,
        "COUT":  0,
        "Name":  "Farman Ullah Khan",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "834",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  668,
        "COUT":  0,
        "Name":  "Abdul Wahid Khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "841",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2266,
        "COUT":  0,
        "Name":  "Shabeena",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "842",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1004,
        "COUT":  0,
        "Name":  "nazir hussain",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "844",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2321,
        "COUT":  0,
        "Name":  "MIR SHAZADI KHALA",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "855",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1008,
        "COUT":  5,
        "Name":  "Junaid Khan",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "861",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  1009,
        "COUT":  8,
        "Name":  "Zahid Ullah",
        "Percent":  91,
        "CIN":  15
    },
    {
        "Badge":  "862",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  1010,
        "COUT":  5,
        "Name":  "Saeed Khan",
        "Percent":  82,
        "CIN":  18
    },
    {
        "Badge":  "882",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2373,
        "COUT":  1,
        "Name":  "Muhammadshoaib",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "915",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1151,
        "COUT":  0,
        "Name":  "Gulbaz",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "926",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2310,
        "COUT":  0,
        "Name":  "Dr Ayat Ullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "940",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  1169,
        "COUT":  4,
        "Name":  "Habibullah",
        "Percent":  36,
        "CIN":  5
    },
    {
        "Badge":  "944",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2282,
        "COUT":  0,
        "Name":  "Khalidakhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "948",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2285,
        "COUT":  0,
        "Name":  "Shahidali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "950",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2286,
        "COUT":  0,
        "Name":  "Shakirullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "954",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1193,
        "COUT":  0,
        "Name":  "Jabirahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "958",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  1195,
        "COUT":  7,
        "Name":  "Saminanazli",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "968",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2317,
        "COUT":  0,
        "Name":  "Rahila naz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "973",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  506,
        "COUT":  3,
        "Name":  "AZIZ ALI",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "982",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  1026,
        "COUT":  14,
        "Name":  "Akram Khan",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "994",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  507,
        "COUT":  0,
        "Name":  "khadim ali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  49,
        "COUT":  0,
        "Name":  "MR ARSALAN KHAN",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1006",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1200,
        "COUT":  0,
        "Name":  "Muhammad israr khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1009",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1036,
        "COUT":  0,
        "Name":  "WAQAR AHMED",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1014",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2319,
        "COUT":  0,
        "Name":  "Seraj Khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1015",
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  1042,
        "COUT":  13,
        "Name":  "Fayaz 2",
        "Percent":  45,
        "CIN":  8
    },
    {
        "Badge":  "1017",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  510,
        "COUT":  4,
        "Name":  "Farman Ullah Khan",
        "Percent":  45,
        "CIN":  8
    },
    {
        "Badge":  "1023",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1047,
        "COUT":  5,
        "Name":  "Farooq Khan",
        "Percent":  45,
        "CIN":  6
    },
    {
        "Badge":  "1038",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2315,
        "COUT":  0,
        "Name":  "Shahnaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1052",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1056,
        "COUT":  0,
        "Name":  "Safid Ullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1096",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  1060,
        "COUT":  6,
        "Name":  "Abdul Wahab Shah",
        "Percent":  73,
        "CIN":  16
    },
    {
        "Badge":  "1097",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  528,
        "COUT":  0,
        "Name":  "Shakir Ullah Khan",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "1101",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  530,
        "COUT":  4,
        "Name":  "Rast Ali",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1102",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  531,
        "COUT":  0,
        "Name":  "Rafi Ullah Khan",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "1115",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  805,
        "COUT":  1,
        "Name":  "Rehmat Shah",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "1124",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  483,
        "COUT":  6,
        "Name":  "Hidayatullah",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "1127",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  840,
        "COUT":  0,
        "Name":  "Wasimullahshah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1132",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2289,
        "COUT":  0,
        "Name":  "GULFAM RANA DHQ",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1136",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  812,
        "COUT":  0,
        "Name":  "Zia Ullah Khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1143",
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  453,
        "COUT":  9,
        "Name":  "Umar rahman",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1145",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  605,
        "COUT":  9,
        "Name":  "Haroonrashid",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1152",
        "PresentDays":  5,
        "WeekendCIN":  6,
        "UID":  816,
        "COUT":  8,
        "Name":  "Shafi Ullah",
        "Percent":  45,
        "CIN":  12
    },
    {
        "Badge":  "1155",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  536,
        "COUT":  5,
        "Name":  "1155",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1162",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  819,
        "COUT":  0,
        "Name":  "Ibrar Ahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1171",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1202,
        "COUT":  0,
        "Name":  "Somera gul",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1172",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  1203,
        "COUT":  0,
        "Name":  "Sana patras",
        "Percent":  27,
        "CIN":  5
    },
    {
        "Badge":  "1174",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1205,
        "COUT":  4,
        "Name":  "Aiman Yasmeen",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "1175",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  1206,
        "COUT":  5,
        "Name":  "Samrad begum",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "1177",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1208,
        "COUT":  1,
        "Name":  "Asim zaman",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "1178",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1209,
        "COUT":  8,
        "Name":  "Kashifullah",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "1180",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1211,
        "COUT":  0,
        "Name":  "Zakir Ullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1181",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  1212,
        "COUT":  4,
        "Name":  "Touqeer Zia",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1182",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1213,
        "COUT":  2,
        "Name":  "1182",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "1184",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1215,
        "COUT":  12,
        "Name":  "1184",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1187",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  1218,
        "COUT":  12,
        "Name":  "Mushtaqahmad",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "1190",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1221,
        "COUT":  3,
        "Name":  "Abdul samad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1192",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2291,
        "COUT":  0,
        "Name":  "1192",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1193",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1224,
        "COUT":  12,
        "Name":  "Rahat ali",
        "Percent":  73,
        "CIN":  14
    },
    {
        "Badge":  "1194",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1225,
        "COUT":  0,
        "Name":  "Inamullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1202",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  1260,
        "COUT":  9,
        "Name":  "1202",
        "Percent":  45,
        "CIN":  8
    },
    {
        "Badge":  "1208",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2309,
        "COUT":  0,
        "Name":  "Hajiakhtar",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1212",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1270,
        "COUT":  3,
        "Name":  "Hidayatullahkhan",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1213",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1271,
        "COUT":  10,
        "Name":  "Akhtarniaz",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1214",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1272,
        "COUT":  0,
        "Name":  "Tariq Aziz",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "1223",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1289,
        "COUT":  11,
        "Name":  "Inamullah",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1224",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1290,
        "COUT":  0,
        "Name":  "Muhammadyaqoob",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1225",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  1291,
        "COUT":  13,
        "Name":  "Salma",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "1226",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1292,
        "COUT":  0,
        "Name":  "Drjavedjabbar",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1227",
        "PresentDays":  11,
        "WeekendCIN":  5,
        "UID":  1293,
        "COUT":  11,
        "Name":  "Sawerabibi",
        "Percent":  100,
        "CIN":  19
    },
    {
        "Badge":  "1228",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1294,
        "COUT":  5,
        "Name":  "Akramullah",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1229",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1295,
        "COUT":  3,
        "Name":  "Rafiullah",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "1230",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2301,
        "COUT":  0,
        "Name":  "Tufailahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1231",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  1297,
        "COUT":  9,
        "Name":  "Haroonrashid",
        "Percent":  73,
        "CIN":  9
    },
    {
        "Badge":  "1232",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1298,
        "COUT":  8,
        "Name":  "Azeemullah",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "1234",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2306,
        "COUT":  0,
        "Name":  "Muhammadasif",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1235",
        "PresentDays":  6,
        "WeekendCIN":  4,
        "UID":  1301,
        "COUT":  9,
        "Name":  "Gul chaman",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "1237",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1303,
        "COUT":  13,
        "Name":  "Zia muhammad",
        "Percent":  73,
        "CIN":  12
    },
    {
        "Badge":  "1239",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  1305,
        "COUT":  7,
        "Name":  "Seloon",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "1240",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1306,
        "COUT":  0,
        "Name":  "Saminashaheen",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1242",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1308,
        "COUT":  0,
        "Name":  "Shahabbibi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1243",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1309,
        "COUT":  0,
        "Name":  "Zeba Gul",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1245",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1311,
        "COUT":  0,
        "Name":  "Saima majeed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1246",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1312,
        "COUT":  1,
        "Name":  "Khushnood",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "1247",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1313,
        "COUT":  0,
        "Name":  "Seemab",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1251",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1329,
        "COUT":  10,
        "Name":  "Shahzeb",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "1252",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1330,
        "COUT":  5,
        "Name":  "Shoaibkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1253",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  1331,
        "COUT":  8,
        "Name":  "Tariq khan",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "1254",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1332,
        "COUT":  7,
        "Name":  "Muhammad ishfaq",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "1255",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1333,
        "COUT":  0,
        "Name":  "Qazinafees",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1258",
        "PresentDays":  5,
        "WeekendCIN":  5,
        "UID":  1336,
        "COUT":  4,
        "Name":  "Amta zaro",
        "Percent":  45,
        "CIN":  10
    },
    {
        "Badge":  "1259",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1337,
        "COUT":  0,
        "Name":  "Kameela",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1260",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1314,
        "COUT":  3,
        "Name":  "Nazmeena",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1261",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2273,
        "COUT":  0,
        "Name":  "Shabana shaheen",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1262",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1338,
        "COUT":  0,
        "Name":  "Wasimnawaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1263",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1341,
        "COUT":  1,
        "Name":  "Shayankhan",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "1264",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  1342,
        "COUT":  1,
        "Name":  "Pirmuhammadzubair",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "1267",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1345,
        "COUT":  11,
        "Name":  "Qayyumullah",
        "Percent":  91,
        "CIN":  16
    },
    {
        "Badge":  "1268",
        "PresentDays":  7,
        "WeekendCIN":  3,
        "UID":  1346,
        "COUT":  5,
        "Name":  "Rafia",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "1270",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1316,
        "COUT":  5,
        "Name":  "Dil Nazeera",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "1271",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1317,
        "COUT":  5,
        "Name":  "Shaziakarim",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "1272",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2274,
        "COUT":  0,
        "Name":  "Drwaqarahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1273",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  1348,
        "COUT":  4,
        "Name":  "Wasif ullah shah",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "1274",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1349,
        "COUT":  0,
        "Name":  "Suhrabkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1275",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1350,
        "COUT":  10,
        "Name":  "Mir shahzadi",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "1276",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1351,
        "COUT":  7,
        "Name":  "Drraza",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "1277",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1352,
        "COUT":  0,
        "Name":  "Profdrmuhammadiqbal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1278",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1353,
        "COUT":  1,
        "Name":  "Drwasimsajjad",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1279",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1354,
        "COUT":  0,
        "Name":  "Drasadullahkhan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1280",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  1355,
        "COUT":  11,
        "Name":  "Hafizullahkhan",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "1282",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2275,
        "COUT":  0,
        "Name":  "Raminali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1283",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1320,
        "COUT":  0,
        "Name":  "Drzakirkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1285",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  1321,
        "COUT":  3,
        "Name":  "Tabdeela",
        "Percent":  45,
        "CIN":  6
    },
    {
        "Badge":  "1286",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2276,
        "COUT":  0,
        "Name":  "Drasmatullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1287",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2277,
        "COUT":  0,
        "Name":  "Drmuhammadqaiserkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1288",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2278,
        "COUT":  0,
        "Name":  "Drshakirullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1289",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  1325,
        "COUT":  10,
        "Name":  "Fatima mansoom",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "1291",
        "PresentDays":  0,
        "WeekendCIN":  2,
        "UID":  1359,
        "COUT":  0,
        "Name":  "Abbasali",
        "Percent":  0,
        "CIN":  2
    },
    {
        "Badge":  "1292",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1360,
        "COUT":  0,
        "Name":  "Drmfarooq",
        "Percent":  82,
        "CIN":  10
    },
    {
        "Badge":  "1293",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1361,
        "COUT":  1,
        "Name":  "Abdulbari",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "1294",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1362,
        "COUT":  10,
        "Name":  "Drattaullah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1295",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1363,
        "COUT":  6,
        "Name":  "Wakilnawaz",
        "Percent":  82,
        "CIN":  11
    },
    {
        "Badge":  "1297",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1365,
        "COUT":  0,
        "Name":  "Drtahirullah",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1298",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1366,
        "COUT":  0,
        "Name":  "Drnafidullahkhan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "1299",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1367,
        "COUT":  0,
        "Name":  "Drmuhammadshoib",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1300",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2290,
        "COUT":  0,
        "Name":  "Jawairia",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1302",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2303,
        "COUT":  0,
        "Name":  "Abdulhadi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1303",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1371,
        "COUT":  1,
        "Name":  "Drsosanzarif",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1304",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1372,
        "COUT":  0,
        "Name":  "Sahibrehman",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1305",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1373,
        "COUT":  1,
        "Name":  "Khaliqnoor",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1306",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1374,
        "COUT":  2,
        "Name":  "Khaliqnoor",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "1308",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1376,
        "COUT":  6,
        "Name":  "Basraj",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1309",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1377,
        "COUT":  0,
        "Name":  "Mohadaman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1312",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  1380,
        "COUT":  1,
        "Name":  "Aqibaxub",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "1313",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1381,
        "COUT":  0,
        "Name":  "Adilashraf",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1314",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1382,
        "COUT":  0,
        "Name":  "Drinayatullah",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1315",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  1383,
        "COUT":  0,
        "Name":  "Naseerkhan",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "1316",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1384,
        "COUT":  0,
        "Name":  "Drsajjad",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1317",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1385,
        "COUT":  5,
        "Name":  "Drshamsuddin",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "1323",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1391,
        "COUT":  0,
        "Name":  "Drainullah",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1327",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1395,
        "COUT":  5,
        "Name":  "Zeeshankhan",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "1328",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1396,
        "COUT":  0,
        "Name":  "Izaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1343",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  1411,
        "COUT":  10,
        "Name":  "Umerzamankhan",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "1348",
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  1416,
        "COUT":  7,
        "Name":  "Drfaizalikhan",
        "Percent":  82,
        "CIN":  17
    },
    {
        "Badge":  "1355",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1423,
        "COUT":  0,
        "Name":  "Drmshahidiqbal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1357",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1425,
        "COUT":  0,
        "Name":  "Dranwarkamal",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "1363",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1431,
        "COUT":  10,
        "Name":  "Farmanullahkhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1365",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1434,
        "COUT":  0,
        "Name":  "Sharinzaman",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "1367",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1436,
        "COUT":  0,
        "Name":  "Drmirfanwazir",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "1368",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1437,
        "COUT":  0,
        "Name":  "Yasmeen begum",
        "Percent":  45,
        "CIN":  5
    },
    {
        "Badge":  "1369",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  1438,
        "COUT":  7,
        "Name":  "Habibullah",
        "Percent":  55,
        "CIN":  10
    },
    {
        "Badge":  "1370",
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  1439,
        "COUT":  9,
        "Name":  "Yasmeendai",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "1371",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1440,
        "COUT":  3,
        "Name":  "Shafiullahkhan",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1375",
        "PresentDays":  7,
        "WeekendCIN":  3,
        "UID":  1444,
        "COUT":  16,
        "Name":  "Haseebullah",
        "Percent":  64,
        "CIN":  10
    },
    {
        "Badge":  "1376",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1445,
        "COUT":  0,
        "Name":  "Khalidiqbal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1378",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1447,
        "COUT":  0,
        "Name":  "Sherazadkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1381",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2295,
        "COUT":  0,
        "Name":  "Drjawadshafiq",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1386",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1455,
        "COUT":  1,
        "Name":  "Rahmanullah",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "1387",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2293,
        "COUT":  0,
        "Name":  "Drmuhammadjamal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1398",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1467,
        "COUT":  12,
        "Name":  "Syedgulkhan",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "1400",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1469,
        "COUT":  7,
        "Name":  "Ramen",
        "Percent":  73,
        "CIN":  9
    },
    {
        "Badge":  "1405",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  1474,
        "COUT":  2,
        "Name":  "asifmasih",
        "Percent":  36,
        "CIN":  5
    },
    {
        "Badge":  "1407",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1476,
        "COUT":  0,
        "Name":  "Binyamin",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1410",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1479,
        "COUT":  8,
        "Name":  "Shabir mahmood shah",
        "Percent":  73,
        "CIN":  12
    },
    {
        "Badge":  "1412",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1481,
        "COUT":  0,
        "Name":  "Drmuhammadbilalal",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1421",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2263,
        "COUT":  1,
        "Name":  "Hikmatdriver",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1422",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1491,
        "COUT":  3,
        "Name":  "Yasinullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1423",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1492,
        "COUT":  0,
        "Name":  "Alizaman",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1424",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1493,
        "COUT":  0,
        "Name":  "Abdullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1427",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  429,
        "COUT":  10,
        "Name":  "MR FARASH ALI SHAH",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1453",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1182,
        "COUT":  0,
        "Name":  "Kamran Khan",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "1457",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2258,
        "COUT":  0,
        "Name":  "Saadullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1458",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1496,
        "COUT":  0,
        "Name":  "Masadfarooq",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "1461",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1499,
        "COUT":  0,
        "Name":  "Khadimali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1462",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  1500,
        "COUT":  1,
        "Name":  "Muhammadwakilshah",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "1463",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  1501,
        "COUT":  0,
        "Name":  "Shama naz babar",
        "Percent":  27,
        "CIN":  5
    },
    {
        "Badge":  "1464",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  1502,
        "COUT":  6,
        "Name":  "Amirali",
        "Percent":  91,
        "CIN":  15
    },
    {
        "Badge":  "1466",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1504,
        "COUT":  0,
        "Name":  "Arifullahshah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1468",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  1506,
        "COUT":  0,
        "Name":  "Umairkhan",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "1470",
        "PresentDays":  11,
        "WeekendCIN":  5,
        "UID":  1509,
        "COUT":  12,
        "Name":  "Kashifhamid",
        "Percent":  100,
        "CIN":  17
    },
    {
        "Badge":  "1476",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  1515,
        "COUT":  11,
        "Name":  "Ikramullahkhan",
        "Percent":  100,
        "CIN":  13
    },
    {
        "Badge":  "1477",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1516,
        "COUT":  4,
        "Name":  "Mominshah",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1488",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  1528,
        "COUT":  15,
        "Name":  "Farhangul",
        "Percent":  73,
        "CIN":  11
    },
    {
        "Badge":  "1489",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  1529,
        "COUT":  3,
        "Name":  "Mudassirkhan",
        "Percent":  55,
        "CIN":  7
    },
    {
        "Badge":  "1492",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1531,
        "COUT":  0,
        "Name":  "Tasmia robi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1493",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1532,
        "COUT":  0,
        "Name":  "Rukhsarkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1499",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1539,
        "COUT":  0,
        "Name":  "Drmuhammadsiaf",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1510",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1339,
        "COUT":  0,
        "Name":  "Ubaidurrehman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1511",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1340,
        "COUT":  0,
        "Name":  "Nafees",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1512",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1433,
        "COUT":  0,
        "Name":  "Muhammadsuliman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1519",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1563,
        "COUT":  6,
        "Name":  "Asfandyarkhan",
        "Percent":  82,
        "CIN":  11
    },
    {
        "Badge":  "1541",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1591,
        "COUT":  0,
        "Name":  "Ashrafali",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1546",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1599,
        "COUT":  0,
        "Name":  "Muhammadjunaidkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1550",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1677,
        "COUT":  0,
        "Name":  "Irshadahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1551",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1720,
        "COUT":  0,
        "Name":  "Shabana",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "1553",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1744,
        "COUT":  2,
        "Name":  "Arifullah",
        "Percent":  55,
        "CIN":  7
    },
    {
        "Badge":  "1555",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1746,
        "COUT":  0,
        "Name":  "Ashfaqahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1556",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1747,
        "COUT":  0,
        "Name":  "Inamullah",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "1558",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2262,
        "COUT":  0,
        "Name":  "Fahadsaeed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1560",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1752,
        "COUT":  0,
        "Name":  "Ikramullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1562",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1753,
        "COUT":  4,
        "Name":  "Sidra",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "1563",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1755,
        "COUT":  0,
        "Name":  "Sumayya",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "1564",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1756,
        "COUT":  1,
        "Name":  "Najibullah",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1566",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1760,
        "COUT":  0,
        "Name":  "Hazratumer",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1567",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2259,
        "COUT":  0,
        "Name":  "Fazalmuhammad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1571",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2261,
        "COUT":  0,
        "Name":  "Abdurrahman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1579",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1771,
        "COUT":  0,
        "Name":  "Waqarahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1580",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1750,
        "COUT":  0,
        "Name":  "Muhammad zubair khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1581",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1772,
        "COUT":  0,
        "Name":  "Ikramullah",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1582",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1773,
        "COUT":  0,
        "Name":  "Rehmatullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1586",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1777,
        "COUT":  6,
        "Name":  "Hafiz Ullah",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "1587",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1778,
        "COUT":  6,
        "Name":  "Hafeezurrehman",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "1588",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1595,
        "COUT":  0,
        "Name":  "Noornabi",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1590",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1799,
        "COUT":  2,
        "Name":  "Tufailnawaz",
        "Percent":  91,
        "CIN":  15
    },
    {
        "Badge":  "1591",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  1800,
        "COUT":  10,
        "Name":  "Dilfarazkhan",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "1593",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1804,
        "COUT":  7,
        "Name":  "Nasibullahkhan",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "1594",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1805,
        "COUT":  10,
        "Name":  "Iqtidar khan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1595",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  1806,
        "COUT":  14,
        "Name":  "M shoaib 2",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "1596",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  1807,
        "COUT":  3,
        "Name":  "Zia ul islam",
        "Percent":  100,
        "CIN":  16
    },
    {
        "Badge":  "1597",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1808,
        "COUT":  3,
        "Name":  "Amjadalikhan",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "1598",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  1809,
        "COUT":  7,
        "Name":  "Ilyaskhan",
        "Percent":  64,
        "CIN":  11
    },
    {
        "Badge":  "1600",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1811,
        "COUT":  0,
        "Name":  "Wahidullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1613",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1636,
        "COUT":  1,
        "Name":  "Dr Najid khan",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "1614",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1637,
        "COUT":  0,
        "Name":  "Misbahullah",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "1615",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1638,
        "COUT":  0,
        "Name":  "Muhammadmehmood",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1616",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1639,
        "COUT":  0,
        "Name":  "Muhammadbilal",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1619",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1642,
        "COUT":  0,
        "Name":  "Shafqatullahshah",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1626",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1650,
        "COUT":  1,
        "Name":  "Masudurrehman",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1630",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  1656,
        "COUT":  6,
        "Name":  "Safina muhammad",
        "Percent":  27,
        "CIN":  5
    },
    {
        "Badge":  "1631",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1676,
        "COUT":  0,
        "Name":  "Drmuhammadjamshed",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "1637",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1831,
        "COUT":  10,
        "Name":  "Busnaz",
        "Percent":  82,
        "CIN":  9
    },
    {
        "Badge":  "1638",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  1832,
        "COUT":  3,
        "Name":  "1638",
        "Percent":  73,
        "CIN":  12
    },
    {
        "Badge":  "1643",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1837,
        "COUT":  0,
        "Name":  "Iqraislam",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1645",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1839,
        "COUT":  0,
        "Name":  "Drkashifullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1646",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1840,
        "COUT":  0,
        "Name":  "Sofia",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1647",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1841,
        "COUT":  0,
        "Name":  "Drmohiburrahman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1648",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1842,
        "COUT":  0,
        "Name":  "Drafnanalishah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1656",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1852,
        "COUT":  0,
        "Name":  "Dratifullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1658",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1854,
        "COUT":  7,
        "Name":  "Waqaranwar",
        "Percent":  100,
        "CIN":  12
    },
    {
        "Badge":  "1660",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1848,
        "COUT":  0,
        "Name":  "Muskan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1661",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1856,
        "COUT":  0,
        "Name":  "Kaleemullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1665",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1860,
        "COUT":  0,
        "Name":  "Shahfahad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1666",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1861,
        "COUT":  0,
        "Name":  "Muhammadharis",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1670",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1865,
        "COUT":  0,
        "Name":  "Abidullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1674",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1868,
        "COUT":  1,
        "Name":  "Maryana",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "1675",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1869,
        "COUT":  7,
        "Name":  "Afsheen",
        "Percent":  64,
        "CIN":  9
    },
    {
        "Badge":  "1676",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1870,
        "COUT":  0,
        "Name":  "Hasnain",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1677",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  1871,
        "COUT":  0,
        "Name":  "Amnaashraf",
        "Percent":  27,
        "CIN":  4
    },
    {
        "Badge":  "1678",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1872,
        "COUT":  0,
        "Name":  "Zakir Ullah",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "1680",
        "PresentDays":  4,
        "WeekendCIN":  3,
        "UID":  1874,
        "COUT":  14,
        "Name":  "Muhammadaimin",
        "Percent":  36,
        "CIN":  7
    },
    {
        "Badge":  "1681",
        "PresentDays":  7,
        "WeekendCIN":  8,
        "UID":  1875,
        "COUT":  20,
        "Name":  "Zubair",
        "Percent":  64,
        "CIN":  29
    },
    {
        "Badge":  "1682",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1876,
        "COUT":  0,
        "Name":  "Saqeena",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1684",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2260,
        "COUT":  0,
        "Name":  "Drkamranuddin",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1686",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1882,
        "COUT":  0,
        "Name":  "Daniyal",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1687",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1881,
        "COUT":  0,
        "Name":  "Fahimsajjad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1688",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2320,
        "COUT":  0,
        "Name":  "Mishal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1689",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1883,
        "COUT":  0,
        "Name":  "Drafnanullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1690",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1884,
        "COUT":  0,
        "Name":  "Faryal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1691",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1885,
        "COUT":  0,
        "Name":  "Drmuhammadshoaib",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1692",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1905,
        "COUT":  11,
        "Name":  "Munirmuhammadkhan",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "1694",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1907,
        "COUT":  13,
        "Name":  "Hamzakhan",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1695",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1908,
        "COUT":  10,
        "Name":  "Arshad",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1696",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1909,
        "COUT":  11,
        "Name":  "Shahfahadullah",
        "Percent":  73,
        "CIN":  13
    },
    {
        "Badge":  "1697",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1910,
        "COUT":  0,
        "Name":  "Drmuhammadsafirullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1699",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1912,
        "COUT":  0,
        "Name":  "Drmuhammaddawod",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1700",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1913,
        "COUT":  0,
        "Name":  "Drinamullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1702",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1915,
        "COUT":  0,
        "Name":  "Drmuhammadhamza",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1704",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1917,
        "COUT":  0,
        "Name":  "Draizazahmad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1705",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1918,
        "COUT":  0,
        "Name":  "Drfazalahad",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1706",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1919,
        "COUT":  0,
        "Name":  "Drzakaullahkhattak",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1708",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  1921,
        "COUT":  11,
        "Name":  "Muhammadanas",
        "Percent":  55,
        "CIN":  11
    },
    {
        "Badge":  "1709",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  1922,
        "COUT":  11,
        "Name":  "Muhammadusman",
        "Percent":  100,
        "CIN":  14
    },
    {
        "Badge":  "1710",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2265,
        "COUT":  2,
        "Name":  "Saleha",
        "Percent":  9,
        "CIN":  1
    },
    {
        "Badge":  "1711",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  1924,
        "COUT":  8,
        "Name":  "Hazratusman",
        "Percent":  91,
        "CIN":  13
    },
    {
        "Badge":  "1712",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1925,
        "COUT":  11,
        "Name":  "Rabia",
        "Percent":  82,
        "CIN":  12
    },
    {
        "Badge":  "1713",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1926,
        "COUT":  8,
        "Name":  "Saba",
        "Percent":  91,
        "CIN":  11
    },
    {
        "Badge":  "1714",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1927,
        "COUT":  0,
        "Name":  "Draftabkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1715",
        "PresentDays":  7,
        "WeekendCIN":  4,
        "UID":  1928,
        "COUT":  11,
        "Name":  "Samiullah",
        "Percent":  64,
        "CIN":  13
    },
    {
        "Badge":  "1717",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1930,
        "COUT":  8,
        "Name":  "Asmaraqiaz",
        "Percent":  91,
        "CIN":  10
    },
    {
        "Badge":  "1718",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  1931,
        "COUT":  13,
        "Name":  "Mudassir Shah",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "1721",
        "PresentDays":  7,
        "WeekendCIN":  4,
        "UID":  1934,
        "COUT":  11,
        "Name":  "Fahim Ullah",
        "Percent":  64,
        "CIN":  13
    },
    {
        "Badge":  "1722",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1935,
        "COUT":  7,
        "Name":  "Ihsanullah",
        "Percent":  100,
        "CIN":  11
    },
    {
        "Badge":  "1723",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  2068,
        "COUT":  6,
        "Name":  "Hassankhan",
        "Percent":  36,
        "CIN":  5
    },
    {
        "Badge":  "1725",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2069,
        "COUT":  0,
        "Name":  "Sajadalikhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1727",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2054,
        "COUT":  0,
        "Name":  "Abdulrazzaq",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1728",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2071,
        "COUT":  0,
        "Name":  "Zakir",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1729",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  2115,
        "COUT":  6,
        "Name":  "Farman",
        "Percent":  73,
        "CIN":  13
    },
    {
        "Badge":  "1730",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2158,
        "COUT":  0,
        "Name":  "Drqaiser",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "1731",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2159,
        "COUT":  0,
        "Name":  "Saminazaman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1732",
        "PresentDays":  0,
        "WeekendCIN":  3,
        "UID":  2161,
        "COUT":  0,
        "Name":  "Anila",
        "Percent":  0,
        "CIN":  3
    },
    {
        "Badge":  "1733",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2162,
        "COUT":  0,
        "Name":  "Akhtaralikhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1734",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  2207,
        "COUT":  3,
        "Name":  "Jawad",
        "Percent":  91,
        "CIN":  12
    },
    {
        "Badge":  "1735",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2236,
        "COUT":  1,
        "Name":  "Farhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1736",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2238,
        "COUT":  0,
        "Name":  "Tousif ullah jan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1737",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2240,
        "COUT":  0,
        "Name":  "Mehtabsikander",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1738",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2241,
        "COUT":  0,
        "Name":  "Afaqrehman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1739",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2242,
        "COUT":  0,
        "Name":  "Waqasulhaq",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1740",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2375,
        "COUT":  0,
        "Name":  "Muhammadhamza",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1741",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  2244,
        "COUT":  12,
        "Name":  "Rehana",
        "Percent":  73,
        "CIN":  10
    },
    {
        "Badge":  "1742",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2248,
        "COUT":  0,
        "Name":  "Adil",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1743",
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  2250,
        "COUT":  13,
        "Name":  "Sherrehman",
        "Percent":  45,
        "CIN":  9
    },
    {
        "Badge":  "1744",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2251,
        "COUT":  0,
        "Name":  "Maria",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1745",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2252,
        "COUT":  0,
        "Name":  "Sumaira",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1746",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2253,
        "COUT":  0,
        "Name":  "Anila",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1747",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  2254,
        "COUT":  0,
        "Name":  "Ansarahmed",
        "Percent":  27,
        "CIN":  4
    },
    {
        "Badge":  "1748",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2255,
        "COUT":  8,
        "Name":  "Rahmanullah",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "1749",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2264,
        "COUT":  0,
        "Name":  "Drabdulshakoor",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1750",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2267,
        "COUT":  0,
        "Name":  "Drsafiaiqbal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1751",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2268,
        "COUT":  0,
        "Name":  "Rahimullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1752",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2269,
        "COUT":  0,
        "Name":  "Musawera",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "1753",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2270,
        "COUT":  0,
        "Name":  "Shahzeb",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1754",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2272,
        "COUT":  2,
        "Name":  "Muhammadyaqoob",
        "Percent":  36,
        "CIN":  4
    },
    {
        "Badge":  "1755",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2371,
        "COUT":  0,
        "Name":  "Drasifdin",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1756",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2372,
        "COUT":  4,
        "Name":  "Draamirkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1757",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2376,
        "COUT":  0,
        "Name":  "Drazizurrehman",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1840",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1936,
        "COUT":  9,
        "Name":  "Abdullah",
        "Percent":  100,
        "CIN":  15
    },
    {
        "Badge":  "2001",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  2378,
        "COUT":  8,
        "Name":  "kalsoom",
        "Percent":  73,
        "CIN":  16
    },
    {
        "Badge":  "2002",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  2379,
        "COUT":  7,
        "Name":  "sadaf",
        "Percent":  73,
        "CIN":  15
    },
    {
        "Badge":  "2003",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  2380,
        "COUT":  15,
        "Name":  "shereema",
        "Percent":  45,
        "CIN":  7
    },
    {
        "Badge":  "2004",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2381,
        "COUT":  7,
        "Name":  "asmaghani",
        "Percent":  18,
        "CIN":  2
    },
    {
        "Badge":  "2005",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  2382,
        "COUT":  5,
        "Name":  "uroosafarman",
        "Percent":  91,
        "CIN":  18
    },
    {
        "Badge":  "2006",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  2383,
        "COUT":  9,
        "Name":  "shakilashahzad",
        "Percent":  55,
        "CIN":  9
    },
    {
        "Badge":  "2007",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  2384,
        "COUT":  11,
        "Name":  "rahilaakram",
        "Percent":  36,
        "CIN":  9
    },
    {
        "Badge":  "2008",
        "PresentDays":  6,
        "WeekendCIN":  2,
        "UID":  2385,
        "COUT":  9,
        "Name":  "rahilaafzal",
        "Percent":  55,
        "CIN":  8
    },
    {
        "Badge":  "2009",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  2386,
        "COUT":  14,
        "Name":  "uzrasultan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "2010",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  2387,
        "COUT":  14,
        "Name":  "zeeshanaakhtar",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "2011",
        "PresentDays":  4,
        "WeekendCIN":  3,
        "UID":  2388,
        "COUT":  3,
        "Name":  "khadijamushtaq",
        "Percent":  36,
        "CIN":  7
    },
    {
        "Badge":  "2012",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  2389,
        "COUT":  13,
        "Name":  "naziaparveen",
        "Percent":  91,
        "CIN":  14
    },
    {
        "Badge":  "2013",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  2390,
        "COUT":  11,
        "Name":  "kulsumparveen",
        "Percent":  73,
        "CIN":  17
    },
    {
        "Badge":  "2014",
        "PresentDays":  4,
        "WeekendCIN":  3,
        "UID":  2391,
        "COUT":  13,
        "Name":  "husnaazim",
        "Percent":  36,
        "CIN":  7
    },
    {
        "Badge":  "2015",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  2392,
        "COUT":  8,
        "Name":  "hadiqadawood",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "2016",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2393,
        "COUT":  0,
        "Name":  "afaq",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2017",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2394,
        "COUT":  1,
        "Name":  "navidafzal",
        "Percent":  55,
        "CIN":  6
    },
    {
        "Badge":  "2018",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2395,
        "COUT":  7,
        "Name":  "muhammad akram",
        "Percent":  73,
        "CIN":  8
    },
    {
        "Badge":  "2019",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  2396,
        "COUT":  7,
        "Name":  "maryam",
        "Percent":  82,
        "CIN":  13
    },
    {
        "Badge":  "2283",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2322,
        "COUT":  0,
        "Name":  "Mjaseemshah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "3000",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1537,
        "COUT":  1,
        "Name":  "Drasifimran",
        "Percent":  64,
        "CIN":  7
    },
    {
        "Badge":  "3009",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  1556,
        "COUT":  8,
        "Name":  "Hajishamniaz",
        "Percent":  100,
        "CIN":  17
    },
    {
        "Badge":  "3139",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1649,
        "COUT":  0,
        "Name":  "Naheed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "3420",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1653,
        "COUT":  0,
        "Name":  "Samina",
        "Percent":  64,
        "CIN":  8
    },
    {
        "Badge":  "3421",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  1654,
        "COUT":  10,
        "Name":  "Jawahir",
        "Percent":  91,
        "CIN":  17
    },
    {
        "Badge":  "3818",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1719,
        "COUT":  3,
        "Name":  "Farah deeba",
        "Percent":  27,
        "CIN":  3
    },
    {
        "Badge":  "4040",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1604,
        "COUT":  0,
        "Name":  "4040",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "bÅ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2345,
        "COUT":  0,
        "Name":  "bÅ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÂÃ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2332,
        "COUT":  0,
        "Name":  "ÂÃ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "(U813",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2341,
        "COUT":  0,
        "Name":  "(U813",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "iÄ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2340,
        "COUT":  0,
        "Name":  "iÄ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "U32",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2339,
        "COUT":  0,
        "Name":  "U32",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "gÄ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2338,
        "COUT":  0,
        "Name":  "gÄ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Ä1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2337,
        "COUT":  0,
        "Name":  "Ä1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Å1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2344,
        "COUT":  0,
        "Name":  "Å1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Ã1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2331,
        "COUT":  0,
        "Name":  "Ã1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "T1096",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2324,
        "COUT":  0,
        "Name":  "T1096",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÚÆÂ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2326,
        "COUT":  0,
        "Name":  "ÚÆÂ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ØT106",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2327,
        "COUT":  0,
        "Name":  "ØT106",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÁÂ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2323,
        "COUT":  0,
        "Name":  "ÁÂ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u00012\u0014Å1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2343,
        "COUT":  0,
        "Name":  "\u00012\u0014Å1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2330,
        "COUT":  0,
        "Name":  "1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "U322",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2367,
        "COUT":  0,
        "Name":  "U322",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001AþÂ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2329,
        "COUT":  0,
        "Name":  "\u0001AþÂ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "U1194",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2360,
        "COUT":  0,
        "Name":  "U1194",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u001a\u000bÇ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2361,
        "COUT":  0,
        "Name":  "\u001a\u000bÇ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  " U3420",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2362,
        "COUT":  0,
        "Name":  " U3420",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ïÆ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2359,
        "COUT":  0,
        "Name":  "ïÆ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÿ",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2328,
        "COUT":  0,
        "Name":  "ÿ",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  ";gÅ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2347,
        "COUT":  0,
        "Name":  ";gÅ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\b\bÈ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2368,
        "COUT":  0,
        "Name":  "\b\bÈ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÈU1174",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2369,
        "COUT":  0,
        "Name":  "ÈU1174",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001u\rÈ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2370,
        "COUT":  0,
        "Name":  "\u0001u\rÈ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001´Ç1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2363,
        "COUT":  0,
        "Name":  "\u0001´Ç1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Ç1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2365,
        "COUT":  0,
        "Name":  "Ç1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "ÿÇ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2366,
        "COUT":  0,
        "Name":  "ÿÇ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Æ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2358,
        "COUT":  0,
        "Name":  "Æ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001”ŒÅ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2349,
        "COUT":  0,
        "Name":  "\u0001”ŒÅ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "Å1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2351,
        "COUT":  0,
        "Name":  "Å1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "cÆ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2352,
        "COUT":  0,
        "Name":  "cÆ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "U357",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2346,
        "COUT":  0,
        "Name":  "U357",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "PU149",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2348,
        "COUT":  0,
        "Name":  "PU149",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001v\u000fÄ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2336,
        "COUT":  0,
        "Name":  "\u0001v\u000fÄ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "T1235",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2333,
        "COUT":  0,
        "Name":  "T1235",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "xU795",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2355,
        "COUT":  0,
        "Name":  "xU795",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "\u0001P¨Æ1\u0001",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2356,
        "COUT":  0,
        "Name":  "\u0001P¨Æ1\u0001",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "U139",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2353,
        "COUT":  0,
        "Name":  "U139",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "´hÆ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2354,
        "COUT":  0,
        "Name":  "´hÆ1",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "HÇÃ1",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2334,
        "COUT":  0,
        "Name":  "HÇÃ1",
        "Percent":  0,
        "CIN":  0
    }
];
