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
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1,
        "COUT":  0,
        "Name":  "DR BISMILLAH KHAN",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "2",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  2,
        "COUT":  12,
        "Name":  "zakiullah",
        "Percent":  76,
        "CIN":  14
    },
    {
        "Badge":  "3",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  3,
        "COUT":  16,
        "Name":  "Tajmuradkhan",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "4",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  4,
        "COUT":  13,
        "Name":  "Latifullahkhan",
        "Percent":  94,
        "CIN":  17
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2342,
        "COUT":  0,
        "Name":  "Shahid Ullah Wazir",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "7",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  7,
        "COUT":  10,
        "Name":  "Ishaqkhan",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "8",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  8,
        "COUT":  14,
        "Name":  "Faridullah",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "9",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  9,
        "COUT":  1,
        "Name":  "Awais khan",
        "Percent":  88,
        "CIN":  16
    },
    {
        "Badge":  "10",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  10,
        "COUT":  17,
        "Name":  "Naimatullah",
        "Percent":  76,
        "CIN":  20
    },
    {
        "Badge":  "11",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  11,
        "COUT":  30,
        "Name":  "Jalal hameed",
        "Percent":  100,
        "CIN":  26
    },
    {
        "Badge":  "12",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  12,
        "COUT":  3,
        "Name":  "Shafqatullah",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "13",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  13,
        "COUT":  19,
        "Name":  "Wasimkhan",
        "Percent":  76,
        "CIN":  20
    },
    {
        "Badge":  "14",
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  14,
        "COUT":  0,
        "Name":  "Adnan mughal",
        "Percent":  88,
        "CIN":  20
    },
    {
        "Badge":  "15",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  15,
        "COUT":  17,
        "Name":  "Nayabkhan",
        "Percent":  59,
        "CIN":  17
    },
    {
        "Badge":  "16",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  16,
        "COUT":  20,
        "Name":  "Abdulmajeed",
        "Percent":  94,
        "CIN":  22
    },
    {
        "Badge":  "17",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  17,
        "COUT":  17,
        "Name":  "Kashifrashid",
        "Percent":  94,
        "CIN":  19
    },
    {
        "Badge":  "18",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  18,
        "COUT":  11,
        "Name":  "Muhammadfarooq",
        "Percent":  88,
        "CIN":  19
    },
    {
        "Badge":  "19",
        "PresentDays":  13,
        "WeekendCIN":  8,
        "UID":  19,
        "COUT":  21,
        "Name":  "Arslanimtiaz",
        "Percent":  76,
        "CIN":  22
    },
    {
        "Badge":  "20",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  20,
        "COUT":  19,
        "Name":  "Najmuddinsaqib",
        "Percent":  65,
        "CIN":  20
    },
    {
        "Badge":  "21",
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  21,
        "COUT":  1,
        "Name":  "Faridrasool",
        "Percent":  82,
        "CIN":  20
    },
    {
        "Badge":  "22",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  22,
        "COUT":  15,
        "Name":  "Samiullah",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "23",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  23,
        "COUT":  20,
        "Name":  "Arfadalikhan",
        "Percent":  88,
        "CIN":  21
    },
    {
        "Badge":  "24",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  24,
        "COUT":  17,
        "Name":  "Abdulwajid",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "25",
        "PresentDays":  9,
        "WeekendCIN":  5,
        "UID":  25,
        "COUT":  22,
        "Name":  "Nabigul",
        "Percent":  53,
        "CIN":  18
    },
    {
        "Badge":  "26",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  26,
        "COUT":  0,
        "Name":  "Fawad khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "27",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  27,
        "COUT":  0,
        "Name":  "Ahmadayaz",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "28",
        "PresentDays":  14,
        "WeekendCIN":  7,
        "UID":  28,
        "COUT":  0,
        "Name":  "Matiullah",
        "Percent":  82,
        "CIN":  22
    },
    {
        "Badge":  "29",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  2398,
        "COUT":  4,
        "Name":  "29",
        "Percent":  47,
        "CIN":  19
    },
    {
        "Badge":  "30",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  30,
        "COUT":  12,
        "Name":  "Salman",
        "Percent":  53,
        "CIN":  17
    },
    {
        "Badge":  "31",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  31,
        "COUT":  0,
        "Name":  "Akramullah",
        "Percent":  88,
        "CIN":  31
    },
    {
        "Badge":  "32",
        "PresentDays":  12,
        "WeekendCIN":  7,
        "UID":  32,
        "COUT":  17,
        "Name":  "Ihsanullah",
        "Percent":  71,
        "CIN":  21
    },
    {
        "Badge":  "33",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2397,
        "COUT":  0,
        "Name":  "33",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "34",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2399,
        "COUT":  0,
        "Name":  "34",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "35",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  35,
        "COUT":  14,
        "Name":  "Asifiqbal",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "36",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2401,
        "COUT":  0,
        "Name":  "36",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "39",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  39,
        "COUT":  1,
        "Name":  "Aftab",
        "Percent":  47,
        "CIN":  11
    },
    {
        "Badge":  "40",
        "PresentDays":  8,
        "WeekendCIN":  6,
        "UID":  40,
        "COUT":  0,
        "Name":  "Wasim",
        "Percent":  47,
        "CIN":  15
    },
    {
        "Badge":  "42",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  42,
        "COUT":  23,
        "Name":  "Shahzebkhan",
        "Percent":  100,
        "CIN":  24
    },
    {
        "Badge":  "43",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  43,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  71,
        "CIN":  13
    },
    {
        "Badge":  "44",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  44,
        "COUT":  0,
        "Name":  "Tufailkhan",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  87,
        "COUT":  21,
        "Name":  "Muhmmad Rizwan",
        "Percent":  76,
        "CIN":  25
    },
    {
        "Badge":  "50",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  89,
        "COUT":  3,
        "Name":  "Zahidullah",
        "Percent":  88,
        "CIN":  23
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  90,
        "COUT":  11,
        "Name":  "Khanniaz",
        "Percent":  88,
        "CIN":  17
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
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  344,
        "COUT":  0,
        "Name":  "Muhammad Kashif",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "58",
        "PresentDays":  12,
        "WeekendCIN":  9,
        "UID":  94,
        "COUT":  9,
        "Name":  "Farhanullah",
        "Percent":  71,
        "CIN":  25
    },
    {
        "Badge":  "59",
        "PresentDays":  14,
        "WeekendCIN":  1,
        "UID":  61,
        "COUT":  12,
        "Name":  "Sibghatullahshah",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "60",
        "PresentDays":  12,
        "WeekendCIN":  1,
        "UID":  62,
        "COUT":  16,
        "Name":  "Abdulmajid",
        "Percent":  71,
        "CIN":  13
    },
    {
        "Badge":  "64",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  66,
        "COUT":  24,
        "Name":  "Sunny begum",
        "Percent":  88,
        "CIN":  25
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
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  71,
        "COUT":  16,
        "Name":  "Zainab begum",
        "Percent":  88,
        "CIN":  23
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  79,
        "COUT":  14,
        "Name":  "Muhmmadrauf",
        "Percent":  76,
        "CIN":  14
    },
    {
        "Badge":  "78",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  80,
        "COUT":  2,
        "Name":  "Rastali",
        "Percent":  35,
        "CIN":  7
    },
    {
        "Badge":  "79",
        "PresentDays":  16,
        "WeekendCIN":  8,
        "UID":  81,
        "COUT":  22,
        "Name":  "Taimurkhan",
        "Percent":  94,
        "CIN":  27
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
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  84,
        "COUT":  19,
        "Name":  "Kamran",
        "Percent":  94,
        "CIN":  26
    },
    {
        "Badge":  "83",
        "PresentDays":  13,
        "WeekendCIN":  4,
        "UID":  85,
        "COUT":  18,
        "Name":  "Manzoorrahman",
        "Percent":  76,
        "CIN":  24
    },
    {
        "Badge":  "84",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  86,
        "COUT":  7,
        "Name":  "Rehmatshah",
        "Percent":  41,
        "CIN":  9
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  96,
        "COUT":  16,
        "Name":  "Aurangzebkhan",
        "Percent":  94,
        "CIN":  18
    },
    {
        "Badge":  "88",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  98,
        "COUT":  17,
        "Name":  "Muhmmadjamilkhan",
        "Percent":  53,
        "CIN":  17
    },
    {
        "Badge":  "89",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  100,
        "COUT":  0,
        "Name":  "Tabishtariq",
        "Percent":  76,
        "CIN":  21
    },
    {
        "Badge":  "91",
        "PresentDays":  16,
        "WeekendCIN":  3,
        "UID":  102,
        "COUT":  13,
        "Name":  "Sajidali",
        "Percent":  94,
        "CIN":  20
    },
    {
        "Badge":  "92",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  103,
        "COUT":  11,
        "Name":  "Rajabali",
        "Percent":  100,
        "CIN":  21
    },
    {
        "Badge":  "93",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  104,
        "COUT":  18,
        "Name":  "Shaniyousaf",
        "Percent":  94,
        "CIN":  29
    },
    {
        "Badge":  "94",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  105,
        "COUT":  3,
        "Name":  "Sattar",
        "Percent":  76,
        "CIN":  14
    },
    {
        "Badge":  "95",
        "PresentDays":  12,
        "WeekendCIN":  5,
        "UID":  106,
        "COUT":  20,
        "Name":  "Waqasmashi",
        "Percent":  71,
        "CIN":  20
    },
    {
        "Badge":  "96",
        "PresentDays":  13,
        "WeekendCIN":  8,
        "UID":  107,
        "COUT":  21,
        "Name":  "Nishad",
        "Percent":  76,
        "CIN":  24
    },
    {
        "Badge":  "97",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  108,
        "COUT":  18,
        "Name":  "Kashifyousaf",
        "Percent":  100,
        "CIN":  26
    },
    {
        "Badge":  "98",
        "PresentDays":  2,
        "WeekendCIN":  2,
        "UID":  109,
        "COUT":  0,
        "Name":  "Razamashi",
        "Percent":  12,
        "CIN":  4
    },
    {
        "Badge":  "99",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  110,
        "COUT":  9,
        "Name":  "Bilalhusain",
        "Percent":  76,
        "CIN":  19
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  116,
        "COUT":  14,
        "Name":  "Muhib ullah",
        "Percent":  94,
        "CIN":  18
    },
    {
        "Badge":  "106",
        "PresentDays":  16,
        "WeekendCIN":  10,
        "UID":  117,
        "COUT":  42,
        "Name":  "Tahir khan",
        "Percent":  94,
        "CIN":  48
    },
    {
        "Badge":  "107",
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  118,
        "COUT":  19,
        "Name":  "Ihsan ullah",
        "Percent":  100,
        "CIN":  21
    },
    {
        "Badge":  "110",
        "PresentDays":  11,
        "WeekendCIN":  12,
        "UID":  121,
        "COUT":  17,
        "Name":  "Jahanzaib",
        "Percent":  65,
        "CIN":  25
    },
    {
        "Badge":  "111",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  122,
        "COUT":  22,
        "Name":  "Zahir ullah shah",
        "Percent":  100,
        "CIN":  27
    },
    {
        "Badge":  "113",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  124,
        "COUT":  3,
        "Name":  "Farzana",
        "Percent":  12,
        "CIN":  3
    },
    {
        "Badge":  "114",
        "PresentDays":  14,
        "WeekendCIN":  6,
        "UID":  125,
        "COUT":  17,
        "Name":  "Akhtarhussan",
        "Percent":  82,
        "CIN":  24
    },
    {
        "Badge":  "115",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  126,
        "COUT":  2,
        "Name":  "Shama ayaz khan",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "116",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  127,
        "COUT":  19,
        "Name":  "Bilal khan",
        "Percent":  88,
        "CIN":  21
    },
    {
        "Badge":  "118",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  129,
        "COUT":  1,
        "Name":  "Munib khan",
        "Percent":  71,
        "CIN":  12
    },
    {
        "Badge":  "122",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  133,
        "COUT":  2,
        "Name":  "Sherz ali khan",
        "Percent":  6,
        "CIN":  1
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  138,
        "COUT":  14,
        "Name":  "Karamat ullah",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "130",
        "PresentDays":  14,
        "WeekendCIN":  9,
        "UID":  141,
        "COUT":  29,
        "Name":  "Saqlainmushtaq",
        "Percent":  82,
        "CIN":  25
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  144,
        "COUT":  6,
        "Name":  "Farmankhan",
        "Percent":  94,
        "CIN":  18
    },
    {
        "Badge":  "134",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  145,
        "COUT":  16,
        "Name":  "Qismatullahkhan",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "135",
        "PresentDays":  17,
        "WeekendCIN":  2,
        "UID":  146,
        "COUT":  16,
        "Name":  "Noorrahman",
        "Percent":  100,
        "CIN":  21
    },
    {
        "Badge":  "136",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  147,
        "COUT":  12,
        "Name":  "Sajjadkamal",
        "Percent":  88,
        "CIN":  17
    },
    {
        "Badge":  "137",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  148,
        "COUT":  17,
        "Name":  "Faqirzaman",
        "Percent":  94,
        "CIN":  29
    },
    {
        "Badge":  "138",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  149,
        "COUT":  0,
        "Name":  "Ibrahimkhan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "139",
        "PresentDays":  16,
        "WeekendCIN":  3,
        "UID":  150,
        "COUT":  20,
        "Name":  "Shoaib mansoor 1",
        "Percent":  94,
        "CIN":  19
    },
    {
        "Badge":  "140",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  151,
        "COUT":  14,
        "Name":  "Hazratwaseemjalalkhan",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "141",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  152,
        "COUT":  15,
        "Name":  "Akramali",
        "Percent":  94,
        "CIN":  25
    },
    {
        "Badge":  "142",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  153,
        "COUT":  19,
        "Name":  "Misbahullahshah",
        "Percent":  88,
        "CIN":  23
    },
    {
        "Badge":  "143",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  154,
        "COUT":  15,
        "Name":  "Mamtabazkhan",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "144",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  155,
        "COUT":  0,
        "Name":  "Asgharkhan",
        "Percent":  94,
        "CIN":  18
    },
    {
        "Badge":  "145",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  156,
        "COUT":  16,
        "Name":  "Naqibullahkhan",
        "Percent":  94,
        "CIN":  22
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
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  159,
        "COUT":  10,
        "Name":  "Muhammadsadiqkhan",
        "Percent":  71,
        "CIN":  16
    },
    {
        "Badge":  "149",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  160,
        "COUT":  23,
        "Name":  "Khanwalishah",
        "Percent":  88,
        "CIN":  23
    },
    {
        "Badge":  "150",
        "PresentDays":  8,
        "WeekendCIN":  6,
        "UID":  161,
        "COUT":  11,
        "Name":  "Sharafatmasih",
        "Percent":  47,
        "CIN":  17
    },
    {
        "Badge":  "151",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  162,
        "COUT":  15,
        "Name":  "Jamshedanwar",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "153",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  164,
        "COUT":  12,
        "Name":  "Ajmalkhan",
        "Percent":  76,
        "CIN":  19
    },
    {
        "Badge":  "155",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  166,
        "COUT":  8,
        "Name":  "Shahid ullah khan",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "159",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  2271,
        "COUT":  6,
        "Name":  "Hameedullah",
        "Percent":  76,
        "CIN":  24
    },
    {
        "Badge":  "163",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  174,
        "COUT":  6,
        "Name":  "Ulfat inayat",
        "Percent":  88,
        "CIN":  23
    },
    {
        "Badge":  "164",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  175,
        "COUT":  1,
        "Name":  "Shazia",
        "Percent":  76,
        "CIN":  26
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
        "PresentDays":  13,
        "WeekendCIN":  10,
        "UID":  177,
        "COUT":  16,
        "Name":  "Shamshad",
        "Percent":  76,
        "CIN":  25
    },
    {
        "Badge":  "167",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2374,
        "COUT":  0,
        "Name":  "Sanapattars",
        "Percent":  6,
        "CIN":  2
    },
    {
        "Badge":  "169",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2377,
        "COUT":  0,
        "Name":  "169",
        "Percent":  6,
        "CIN":  2
    },
    {
        "Badge":  "170",
        "PresentDays":  14,
        "WeekendCIN":  11,
        "UID":  181,
        "COUT":  21,
        "Name":  "Anjaman ayaz",
        "Percent":  82,
        "CIN":  30
    },
    {
        "Badge":  "171",
        "PresentDays":  13,
        "WeekendCIN":  3,
        "UID":  182,
        "COUT":  10,
        "Name":  "Ashrafhussan",
        "Percent":  76,
        "CIN":  18
    },
    {
        "Badge":  "172",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  183,
        "COUT":  0,
        "Name":  "Yasmeenbegum",
        "Percent":  53,
        "CIN":  11
    },
    {
        "Badge":  "173",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  184,
        "COUT":  43,
        "Name":  "Sarfarazmashi",
        "Percent":  88,
        "CIN":  39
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
        "PresentDays":  10,
        "WeekendCIN":  11,
        "UID":  186,
        "COUT":  15,
        "Name":  "Rohila naz qurashi",
        "Percent":  59,
        "CIN":  21
    },
    {
        "Badge":  "176",
        "PresentDays":  9,
        "WeekendCIN":  9,
        "UID":  187,
        "COUT":  1,
        "Name":  "Khair Zuman",
        "Percent":  53,
        "CIN":  20
    },
    {
        "Badge":  "177",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  188,
        "COUT":  0,
        "Name":  "Hameed Ullah",
        "Percent":  100,
        "CIN":  24
    },
    {
        "Badge":  "179",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  190,
        "COUT":  2,
        "Name":  "Zahid ullah shah",
        "Percent":  88,
        "CIN":  16
    },
    {
        "Badge":  "180",
        "PresentDays":  12,
        "WeekendCIN":  1,
        "UID":  191,
        "COUT":  14,
        "Name":  "Fahad nazif",
        "Percent":  71,
        "CIN":  15
    },
    {
        "Badge":  "181",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  192,
        "COUT":  6,
        "Name":  "Asifullahkhan",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "182",
        "PresentDays":  2,
        "WeekendCIN":  2,
        "UID":  193,
        "COUT":  1,
        "Name":  "Noorislamzaman",
        "Percent":  12,
        "CIN":  4
    },
    {
        "Badge":  "183",
        "PresentDays":  16,
        "WeekendCIN":  10,
        "UID":  194,
        "COUT":  1,
        "Name":  "Liaqatmasih",
        "Percent":  94,
        "CIN":  30
    },
    {
        "Badge":  "185",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  196,
        "COUT":  0,
        "Name":  "Zubaida khatoon",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "186",
        "PresentDays":  14,
        "WeekendCIN":  11,
        "UID":  197,
        "COUT":  27,
        "Name":  "Hameedabegum",
        "Percent":  82,
        "CIN":  29
    },
    {
        "Badge":  "188",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  199,
        "COUT":  5,
        "Name":  "Arshada bibi",
        "Percent":  94,
        "CIN":  20
    },
    {
        "Badge":  "189",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  200,
        "COUT":  10,
        "Name":  "Nazmeena",
        "Percent":  65,
        "CIN":  11
    },
    {
        "Badge":  "190",
        "PresentDays":  12,
        "WeekendCIN":  7,
        "UID":  201,
        "COUT":  0,
        "Name":  "Tehmina naz",
        "Percent":  71,
        "CIN":  20
    },
    {
        "Badge":  "192",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  203,
        "COUT":  0,
        "Name":  "Shaila imtaz",
        "Percent":  18,
        "CIN":  4
    },
    {
        "Badge":  "193",
        "PresentDays":  8,
        "WeekendCIN":  6,
        "UID":  204,
        "COUT":  11,
        "Name":  "Kafayatullah",
        "Percent":  47,
        "CIN":  15
    },
    {
        "Badge":  "194",
        "PresentDays":  11,
        "WeekendCIN":  10,
        "UID":  205,
        "COUT":  15,
        "Name":  "Rehanajabeen",
        "Percent":  65,
        "CIN":  26
    },
    {
        "Badge":  "195",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  206,
        "COUT":  14,
        "Name":  "Aurjmandbanu",
        "Percent":  59,
        "CIN":  16
    },
    {
        "Badge":  "196",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  207,
        "COUT":  13,
        "Name":  "Arsalankhan",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "197",
        "PresentDays":  17,
        "WeekendCIN":  3,
        "UID":  208,
        "COUT":  13,
        "Name":  "Waheedullah",
        "Percent":  100,
        "CIN":  22
    },
    {
        "Badge":  "198",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  209,
        "COUT":  3,
        "Name":  "Javedalikhan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "199",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  210,
        "COUT":  20,
        "Name":  "Hikmatyar",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "200",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  211,
        "COUT":  4,
        "Name":  "Rizwanullah",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "205",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  216,
        "COUT":  1,
        "Name":  "Shakeela naz",
        "Percent":  35,
        "CIN":  7
    },
    {
        "Badge":  "206",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  217,
        "COUT":  20,
        "Name":  "MZubair",
        "Percent":  35,
        "CIN":  8
    },
    {
        "Badge":  "207",
        "PresentDays":  12,
        "WeekendCIN":  10,
        "UID":  218,
        "COUT":  15,
        "Name":  "Mahreen gul",
        "Percent":  71,
        "CIN":  27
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
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  222,
        "COUT":  0,
        "Name":  "Mirqadayaz",
        "Percent":  47,
        "CIN":  13
    },
    {
        "Badge":  "212",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  223,
        "COUT":  17,
        "Name":  "Naimatullahkhan",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "213",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  224,
        "COUT":  14,
        "Name":  "Noor muhammad khan",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "214",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  225,
        "COUT":  11,
        "Name":  "Abidullahkhan",
        "Percent":  76,
        "CIN":  20
    },
    {
        "Badge":  "216",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  227,
        "COUT":  0,
        "Name":  "Ishratbibi",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "218",
        "PresentDays":  10,
        "WeekendCIN":  8,
        "UID":  229,
        "COUT":  0,
        "Name":  "Shafiullah",
        "Percent":  59,
        "CIN":  22
    },
    {
        "Badge":  "219",
        "PresentDays":  7,
        "WeekendCIN":  8,
        "UID":  230,
        "COUT":  1,
        "Name":  "Syadmumnawarshah",
        "Percent":  41,
        "CIN":  20
    },
    {
        "Badge":  "220",
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  231,
        "COUT":  5,
        "Name":  "Ziaullah",
        "Percent":  53,
        "CIN":  18
    },
    {
        "Badge":  "223",
        "PresentDays":  14,
        "WeekendCIN":  3,
        "UID":  234,
        "COUT":  8,
        "Name":  "Ziaullahkhan",
        "Percent":  82,
        "CIN":  20
    },
    {
        "Badge":  "224",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  235,
        "COUT":  16,
        "Name":  "Nasirkhan",
        "Percent":  76,
        "CIN":  22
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
        "PresentDays":  12,
        "WeekendCIN":  5,
        "UID":  239,
        "COUT":  23,
        "Name":  "Zafarullah",
        "Percent":  71,
        "CIN":  24
    },
    {
        "Badge":  "228",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  240,
        "COUT":  20,
        "Name":  "Seemabqureshi",
        "Percent":  82,
        "CIN":  22
    },
    {
        "Badge":  "229",
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  241,
        "COUT":  10,
        "Name":  "Saidasgharshah",
        "Percent":  88,
        "CIN":  20
    },
    {
        "Badge":  "233",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  245,
        "COUT":  11,
        "Name":  "Mushtaq khan",
        "Percent":  76,
        "CIN":  21
    },
    {
        "Badge":  "234",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  246,
        "COUT":  1,
        "Name":  "Irfankhan",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "235",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  247,
        "COUT":  3,
        "Name":  "Saidnawaz",
        "Percent":  76,
        "CIN":  21
    },
    {
        "Badge":  "236",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  248,
        "COUT":  0,
        "Name":  "Tahiralishah",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "237",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  249,
        "COUT":  13,
        "Name":  "Shahroonkhan",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "240",
        "PresentDays":  14,
        "WeekendCIN":  1,
        "UID":  252,
        "COUT":  4,
        "Name":  "Sajjadtabassum",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "241",
        "PresentDays":  2,
        "WeekendCIN":  10,
        "UID":  253,
        "COUT":  13,
        "Name":  "Ejazahmed",
        "Percent":  12,
        "CIN":  13
    },
    {
        "Badge":  "242",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  254,
        "COUT":  18,
        "Name":  "Mureedullah",
        "Percent":  100,
        "CIN":  24
    },
    {
        "Badge":  "243",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  255,
        "COUT":  9,
        "Name":  "Muhammadbaber",
        "Percent":  65,
        "CIN":  17
    },
    {
        "Badge":  "245",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  257,
        "COUT":  7,
        "Name":  "Mohsin khan",
        "Percent":  47,
        "CIN":  14
    },
    {
        "Badge":  "246",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  258,
        "COUT":  19,
        "Name":  "Abidullah",
        "Percent":  100,
        "CIN":  24
    },
    {
        "Badge":  "248",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  260,
        "COUT":  0,
        "Name":  "Saleemkhan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "250",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  262,
        "COUT":  18,
        "Name":  "Arifullah",
        "Percent":  100,
        "CIN":  29
    },
    {
        "Badge":  "251",
        "PresentDays":  11,
        "WeekendCIN":  8,
        "UID":  263,
        "COUT":  19,
        "Name":  "Khair Ullah khan",
        "Percent":  65,
        "CIN":  21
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
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  266,
        "COUT":  20,
        "Name":  "Rahmatullah",
        "Percent":  94,
        "CIN":  22
    },
    {
        "Badge":  "255",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  267,
        "COUT":  20,
        "Name":  "Abdulsabor",
        "Percent":  94,
        "CIN":  21
    },
    {
        "Badge":  "256",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  268,
        "COUT":  0,
        "Name":  "Aminullah",
        "Percent":  24,
        "CIN":  5
    },
    {
        "Badge":  "257",
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  269,
        "COUT":  2,
        "Name":  "Fahadkhan",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "258",
        "PresentDays":  3,
        "WeekendCIN":  7,
        "UID":  270,
        "COUT":  3,
        "Name":  "Rawazkhan",
        "Percent":  18,
        "CIN":  10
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
        "PresentDays":  14,
        "WeekendCIN":  2,
        "UID":  272,
        "COUT":  13,
        "Name":  "Amshidshah",
        "Percent":  82,
        "CIN":  30
    },
    {
        "Badge":  "261",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  273,
        "COUT":  0,
        "Name":  "Naimatullahkhan",
        "Percent":  24,
        "CIN":  6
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
        "PresentDays":  12,
        "WeekendCIN":  11,
        "UID":  276,
        "COUT":  0,
        "Name":  "Abdulghafar",
        "Percent":  71,
        "CIN":  24
    },
    {
        "Badge":  "265",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  277,
        "COUT":  3,
        "Name":  "Nasirurrehman",
        "Percent":  94,
        "CIN":  21
    },
    {
        "Badge":  "266",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  278,
        "COUT":  18,
        "Name":  "Zahidullahkhan",
        "Percent":  88,
        "CIN":  24
    },
    {
        "Badge":  "267",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  279,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "268",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  280,
        "COUT":  18,
        "Name":  "Rasoolniazkhan",
        "Percent":  76,
        "CIN":  22
    },
    {
        "Badge":  "269",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  281,
        "COUT":  9,
        "Name":  "Himayatullah",
        "Percent":  71,
        "CIN":  14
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
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  285,
        "COUT":  5,
        "Name":  "Faiqajabeen",
        "Percent":  47,
        "CIN":  8
    },
    {
        "Badge":  "274",
        "PresentDays":  8,
        "WeekendCIN":  2,
        "UID":  286,
        "COUT":  6,
        "Name":  "Faiqajabeen",
        "Percent":  47,
        "CIN":  10
    },
    {
        "Badge":  "276",
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  288,
        "COUT":  18,
        "Name":  "Sabirnawaz",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "278",
        "PresentDays":  13,
        "WeekendCIN":  7,
        "UID":  290,
        "COUT":  21,
        "Name":  "Wasimkhan",
        "Percent":  76,
        "CIN":  28
    },
    {
        "Badge":  "279",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  291,
        "COUT":  0,
        "Name":  "Irfan ullah",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  294,
        "COUT":  20,
        "Name":  "Arifullahkhan",
        "Percent":  82,
        "CIN":  22
    },
    {
        "Badge":  "283",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  295,
        "COUT":  0,
        "Name":  "Sheralishah",
        "Percent":  76,
        "CIN":  16
    },
    {
        "Badge":  "284",
        "PresentDays":  13,
        "WeekendCIN":  8,
        "UID":  296,
        "COUT":  20,
        "Name":  "Nadeem",
        "Percent":  76,
        "CIN":  24
    },
    {
        "Badge":  "285",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  297,
        "COUT":  0,
        "Name":  "Muhammadnaumankhan",
        "Percent":  29,
        "CIN":  7
    },
    {
        "Badge":  "286",
        "PresentDays":  7,
        "WeekendCIN":  7,
        "UID":  298,
        "COUT":  5,
        "Name":  "Shahzebkhan",
        "Percent":  41,
        "CIN":  14
    },
    {
        "Badge":  "287",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  299,
        "COUT":  0,
        "Name":  "Shahzebkhan",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "289",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  301,
        "COUT":  17,
        "Name":  "Shahidkhan",
        "Percent":  88,
        "CIN":  26
    },
    {
        "Badge":  "291",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  303,
        "COUT":  9,
        "Name":  "Muhammadashrafkhan",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "292",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  304,
        "COUT":  4,
        "Name":  "Jan wali khan",
        "Percent":  76,
        "CIN":  14
    },
    {
        "Badge":  "293",
        "PresentDays":  10,
        "WeekendCIN":  9,
        "UID":  305,
        "COUT":  19,
        "Name":  "Yousafkhan",
        "Percent":  59,
        "CIN":  21
    },
    {
        "Badge":  "294",
        "PresentDays":  14,
        "WeekendCIN":  3,
        "UID":  306,
        "COUT":  16,
        "Name":  "Asmatullahkhan",
        "Percent":  82,
        "CIN":  17
    },
    {
        "Badge":  "295",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  307,
        "COUT":  0,
        "Name":  "Gullnadar",
        "Percent":  71,
        "CIN":  12
    },
    {
        "Badge":  "296",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  308,
        "COUT":  16,
        "Name":  "Muhammadazizkhan",
        "Percent":  94,
        "CIN":  16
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
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  311,
        "COUT":  14,
        "Name":  "Ambernazneen",
        "Percent":  88,
        "CIN":  17
    },
    {
        "Badge":  "301",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  313,
        "COUT":  16,
        "Name":  "Safaidullah",
        "Percent":  94,
        "CIN":  19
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
        "PresentDays":  8,
        "WeekendCIN":  6,
        "UID":  315,
        "COUT":  2,
        "Name":  "Farmanullah",
        "Percent":  47,
        "CIN":  15
    },
    {
        "Badge":  "304",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  316,
        "COUT":  11,
        "Name":  "Sajidkhan",
        "Percent":  59,
        "CIN":  15
    },
    {
        "Badge":  "305",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  317,
        "COUT":  12,
        "Name":  "Amirlaiqshah",
        "Percent":  94,
        "CIN":  21
    },
    {
        "Badge":  "306",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  318,
        "COUT":  0,
        "Name":  "Naikamalkhan",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "307",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  320,
        "COUT":  10,
        "Name":  "Muhammad ibrar",
        "Percent":  53,
        "CIN":  14
    },
    {
        "Badge":  "309",
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  322,
        "COUT":  17,
        "Name":  "Shakirullah",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "310",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  323,
        "COUT":  15,
        "Name":  "Farid ullah khan",
        "Percent":  76,
        "CIN":  23
    },
    {
        "Badge":  "311",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  324,
        "COUT":  0,
        "Name":  "Hashimkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "312",
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  325,
        "COUT":  0,
        "Name":  "Azadkhan",
        "Percent":  88,
        "CIN":  20
    },
    {
        "Badge":  "313",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  326,
        "COUT":  0,
        "Name":  "Muhammadibrahim",
        "Percent":  24,
        "CIN":  6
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
        "PresentDays":  6,
        "WeekendCIN":  6,
        "UID":  333,
        "COUT":  1,
        "Name":  "Saleemjaved",
        "Percent":  35,
        "CIN":  14
    },
    {
        "Badge":  "322",
        "PresentDays":  11,
        "WeekendCIN":  8,
        "UID":  335,
        "COUT":  21,
        "Name":  "Hashamkhan",
        "Percent":  65,
        "CIN":  22
    },
    {
        "Badge":  "326",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  339,
        "COUT":  1,
        "Name":  "DR YOUNAS NAZIR",
        "Percent":  41,
        "CIN":  7
    },
    {
        "Badge":  "327",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  340,
        "COUT":  14,
        "Name":  "Muhammadpervaiz",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "328",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  341,
        "COUT":  15,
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
        "PresentDays":  15,
        "WeekendCIN":  8,
        "UID":  345,
        "COUT":  0,
        "Name":  "Abdul wahab",
        "Percent":  88,
        "CIN":  25
    },
    {
        "Badge":  "331",
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  346,
        "COUT":  6,
        "Name":  "Shafiullah",
        "Percent":  29,
        "CIN":  8
    },
    {
        "Badge":  "333",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  348,
        "COUT":  4,
        "Name":  "Khuramhayat",
        "Percent":  59,
        "CIN":  10
    },
    {
        "Badge":  "339",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  354,
        "COUT":  0,
        "Name":  "FahimUllah",
        "Percent":  76,
        "CIN":  23
    },
    {
        "Badge":  "340",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  355,
        "COUT":  1,
        "Name":  "Sharaz khan",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "341",
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  356,
        "COUT":  11,
        "Name":  "Asmatullah",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "342",
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  357,
        "COUT":  15,
        "Name":  "Wasimsujjad",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "343",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  358,
        "COUT":  23,
        "Name":  "Wahab khan",
        "Percent":  94,
        "CIN":  27
    },
    {
        "Badge":  "344",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  359,
        "COUT":  15,
        "Name":  "Amjad khan",
        "Percent":  65,
        "CIN":  19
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
        "PresentDays":  12,
        "WeekendCIN":  7,
        "UID":  361,
        "COUT":  16,
        "Name":  "Umair shah",
        "Percent":  71,
        "CIN":  23
    },
    {
        "Badge":  "347",
        "PresentDays":  13,
        "WeekendCIN":  19,
        "UID":  362,
        "COUT":  0,
        "Name":  "Samiullah",
        "Percent":  76,
        "CIN":  48
    },
    {
        "Badge":  "348",
        "PresentDays":  8,
        "WeekendCIN":  5,
        "UID":  363,
        "COUT":  3,
        "Name":  "Javidkhan",
        "Percent":  47,
        "CIN":  14
    },
    {
        "Badge":  "352",
        "PresentDays":  12,
        "WeekendCIN":  12,
        "UID":  367,
        "COUT":  28,
        "Name":  "Alam sharaz",
        "Percent":  71,
        "CIN":  27
    },
    {
        "Badge":  "353",
        "PresentDays":  14,
        "WeekendCIN":  16,
        "UID":  368,
        "COUT":  0,
        "Name":  "Abdul wahab shah",
        "Percent":  82,
        "CIN":  39
    },
    {
        "Badge":  "354",
        "PresentDays":  13,
        "WeekendCIN":  2,
        "UID":  369,
        "COUT":  17,
        "Name":  "Shahin shah",
        "Percent":  76,
        "CIN":  23
    },
    {
        "Badge":  "356",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  371,
        "COUT":  1,
        "Name":  "356",
        "Percent":  88,
        "CIN":  16
    },
    {
        "Badge":  "357",
        "PresentDays":  11,
        "WeekendCIN":  9,
        "UID":  372,
        "COUT":  22,
        "Name":  "Fareeq nawaz",
        "Percent":  65,
        "CIN":  23
    },
    {
        "Badge":  "358",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  373,
        "COUT":  0,
        "Name":  "Raghib khan",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "359",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  374,
        "COUT":  22,
        "Name":  "Akram khan",
        "Percent":  76,
        "CIN":  27
    },
    {
        "Badge":  "360",
        "PresentDays":  12,
        "WeekendCIN":  10,
        "UID":  375,
        "COUT":  29,
        "Name":  "Wahee dullah",
        "Percent":  71,
        "CIN":  27
    },
    {
        "Badge":  "362",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  377,
        "COUT":  1,
        "Name":  "Imran khan",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "363",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  378,
        "COUT":  8,
        "Name":  "Farooq khan",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "366",
        "PresentDays":  8,
        "WeekendCIN":  6,
        "UID":  381,
        "COUT":  6,
        "Name":  "Azmat Ali",
        "Percent":  47,
        "CIN":  21
    },
    {
        "Badge":  "367",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  382,
        "COUT":  19,
        "Name":  "Farhat ullah",
        "Percent":  100,
        "CIN":  25
    },
    {
        "Badge":  "368",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  383,
        "COUT":  0,
        "Name":  "Murad ali khan",
        "Percent":  82,
        "CIN":  19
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
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  386,
        "COUT":  21,
        "Name":  "Asfandyar",
        "Percent":  59,
        "CIN":  18
    },
    {
        "Badge":  "372",
        "PresentDays":  6,
        "WeekendCIN":  9,
        "UID":  387,
        "COUT":  20,
        "Name":  "Mohib shah",
        "Percent":  35,
        "CIN":  38
    },
    {
        "Badge":  "373",
        "PresentDays":  12,
        "WeekendCIN":  9,
        "UID":  388,
        "COUT":  16,
        "Name":  "Zafranullahkhan",
        "Percent":  71,
        "CIN":  21
    },
    {
        "Badge":  "374",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  389,
        "COUT":  11,
        "Name":  "Shahabuddin",
        "Percent":  82,
        "CIN":  18
    },
    {
        "Badge":  "375",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  390,
        "COUT":  9,
        "Name":  "Irfan ali  shah",
        "Percent":  94,
        "CIN":  19
    },
    {
        "Badge":  "381",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  396,
        "COUT":  5,
        "Name":  "Saidabdulwadood",
        "Percent":  24,
        "CIN":  6
    },
    {
        "Badge":  "382",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  397,
        "COUT":  17,
        "Name":  "Arifullah",
        "Percent":  94,
        "CIN":  18
    },
    {
        "Badge":  "383",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  398,
        "COUT":  13,
        "Name":  "Shafqatullahjan",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "386",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2402,
        "COUT":  0,
        "Name":  "386",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "387",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  402,
        "COUT":  0,
        "Name":  "Abdulmajid2",
        "Percent":  94,
        "CIN":  16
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
        "PresentDays":  9,
        "WeekendCIN":  6,
        "UID":  407,
        "COUT":  13,
        "Name":  "Arslan khan SG",
        "Percent":  53,
        "CIN":  16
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  409,
        "COUT":  15,
        "Name":  "Naseebrehman",
        "Percent":  94,
        "CIN":  16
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
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  412,
        "COUT":  15,
        "Name":  "MR TAIMOOR SHAH",
        "Percent":  94,
        "CIN":  21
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
        "COUT":  0,
        "Name":  "Sajidayazkhan",
        "Percent":  12,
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
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  436,
        "COUT":  0,
        "Name":  "Drabulwahab",
        "Percent":  18,
        "CIN":  4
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  442,
        "COUT":  0,
        "Name":  "Drrizwanullah",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "436",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1189,
        "COUT":  13,
        "Name":  "Hirayounis",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "444",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  461,
        "COUT":  12,
        "Name":  "Amanatalikhan",
        "Percent":  82,
        "CIN":  23
    },
    {
        "Badge":  "445",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  462,
        "COUT":  0,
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
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  474,
        "COUT":  17,
        "Name":  "Amirullah",
        "Percent":  94,
        "CIN":  22
    },
    {
        "Badge":  "458",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  475,
        "COUT":  1,
        "Name":  "458",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "462",
        "PresentDays":  13,
        "WeekendCIN":  2,
        "UID":  555,
        "COUT":  9,
        "Name":  "Naeem Ullah",
        "Percent":  76,
        "CIN":  16
    },
    {
        "Badge":  "513",
        "PresentDays":  13,
        "WeekendCIN":  10,
        "UID":  629,
        "COUT":  1,
        "Name":  "MATI ULLAH KHAN",
        "Percent":  76,
        "CIN":  26
    },
    {
        "Badge":  "523",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  639,
        "COUT":  0,
        "Name":  "TAIMOOR ALI SHAH",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "534",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  647,
        "COUT":  2,
        "Name":  "Kamran Ali Shah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "546",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  659,
        "COUT":  10,
        "Name":  "Maab",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "567",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  697,
        "COUT":  3,
        "Name":  "Rafiullah",
        "Percent":  29,
        "CIN":  7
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
        "PresentDays":  9,
        "WeekendCIN":  18,
        "UID":  750,
        "COUT":  40,
        "Name":  "IZHAR HUSSAIN",
        "Percent":  53,
        "CIN":  43
    },
    {
        "Badge":  "629",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  762,
        "COUT":  0,
        "Name":  "MUHAMMAD YAHYA HAROON S",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "630",
        "PresentDays":  6,
        "WeekendCIN":  5,
        "UID":  763,
        "COUT":  12,
        "Name":  "SYED ABDUL WADOOD",
        "Percent":  35,
        "CIN":  11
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  826,
        "COUT":  8,
        "Name":  "Nazidullah Khan",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "676",
        "PresentDays":  14,
        "WeekendCIN":  3,
        "UID":  835,
        "COUT":  3,
        "Name":  "MR. YASEEN ULLAH KHAN",
        "Percent":  82,
        "CIN":  31
    },
    {
        "Badge":  "690",
        "PresentDays":  12,
        "WeekendCIN":  17,
        "UID":  852,
        "COUT":  24,
        "Name":  "Zafer Ahmed Qureshi",
        "Percent":  71,
        "CIN":  32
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  927,
        "COUT":  0,
        "Name":  "Zia ur Rahman",
        "Percent":  88,
        "CIN":  15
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
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  974,
        "COUT":  20,
        "Name":  "rasool badshah",
        "Percent":  88,
        "CIN":  21
    },
    {
        "Badge":  "794",
        "PresentDays":  14,
        "WeekendCIN":  3,
        "UID":  977,
        "COUT":  23,
        "Name":  "abid ullah khan",
        "Percent":  82,
        "CIN":  19
    },
    {
        "Badge":  "795",
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  978,
        "COUT":  16,
        "Name":  "Asmat ullah",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "797",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  487,
        "COUT":  1,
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
        "PresentDays":  0,
        "WeekendCIN":  2,
        "UID":  991,
        "COUT":  1,
        "Name":  "Alam Sheraz",
        "Percent":  0,
        "CIN":  3
    },
    {
        "Badge":  "813",
        "PresentDays":  10,
        "WeekendCIN":  9,
        "UID":  992,
        "COUT":  27,
        "Name":  "Hameed Ullah shah",
        "Percent":  59,
        "CIN":  22
    },
    {
        "Badge":  "815",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  994,
        "COUT":  4,
        "Name":  "Farman Ullah Khan",
        "Percent":  24,
        "CIN":  6
    },
    {
        "Badge":  "834",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  668,
        "COUT":  1,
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
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  1004,
        "COUT":  16,
        "Name":  "nazir hussain",
        "Percent":  71,
        "CIN":  16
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
        "PresentDays":  14,
        "WeekendCIN":  7,
        "UID":  1008,
        "COUT":  19,
        "Name":  "Junaid Khan",
        "Percent":  82,
        "CIN":  23
    },
    {
        "Badge":  "861",
        "PresentDays":  14,
        "WeekendCIN":  9,
        "UID":  1009,
        "COUT":  9,
        "Name":  "Zahid Ullah",
        "Percent":  82,
        "CIN":  32
    },
    {
        "Badge":  "862",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  1010,
        "COUT":  22,
        "Name":  "Saeed Khan",
        "Percent":  88,
        "CIN":  25
    },
    {
        "Badge":  "882",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2373,
        "COUT":  4,
        "Name":  "Muhammadshoaib",
        "Percent":  29,
        "CIN":  6
    },
    {
        "Badge":  "915",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1151,
        "COUT":  1,
        "Name":  "Gulbaz",
        "Percent":  18,
        "CIN":  3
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
        "PresentDays":  11,
        "WeekendCIN":  5,
        "UID":  1169,
        "COUT":  1,
        "Name":  "Habibullah",
        "Percent":  65,
        "CIN":  17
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
        "WeekendCIN":  1,
        "UID":  1193,
        "COUT":  0,
        "Name":  "Jabirahmad",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "958",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  1195,
        "COUT":  18,
        "Name":  "Saminanazli",
        "Percent":  94,
        "CIN":  21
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
        "PresentDays":  15,
        "WeekendCIN":  8,
        "UID":  506,
        "COUT":  10,
        "Name":  "AZIZ ALI",
        "Percent":  88,
        "CIN":  26
    },
    {
        "Badge":  "982",
        "PresentDays":  13,
        "WeekendCIN":  10,
        "UID":  1026,
        "COUT":  31,
        "Name":  "Akram Khan",
        "Percent":  76,
        "CIN":  28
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
        "PresentDays":  12,
        "WeekendCIN":  6,
        "UID":  1200,
        "COUT":  2,
        "Name":  "Muhammad israr khan",
        "Percent":  71,
        "CIN":  18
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
        "PresentDays":  9,
        "WeekendCIN":  10,
        "UID":  1042,
        "COUT":  22,
        "Name":  "Fayaz 2",
        "Percent":  53,
        "CIN":  21
    },
    {
        "Badge":  "1017",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  510,
        "COUT":  20,
        "Name":  "Farman Ullah Khan",
        "Percent":  65,
        "CIN":  23
    },
    {
        "Badge":  "1023",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  1047,
        "COUT":  12,
        "Name":  "Farooq Khan",
        "Percent":  59,
        "CIN":  15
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
        "PresentDays":  12,
        "WeekendCIN":  16,
        "UID":  1060,
        "COUT":  0,
        "Name":  "Abdul Wahab Shah",
        "Percent":  71,
        "CIN":  52
    },
    {
        "Badge":  "1097",
        "PresentDays":  6,
        "WeekendCIN":  5,
        "UID":  528,
        "COUT":  0,
        "Name":  "Shakir Ullah Khan",
        "Percent":  35,
        "CIN":  13
    },
    {
        "Badge":  "1101",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  530,
        "COUT":  16,
        "Name":  "Rast Ali",
        "Percent":  71,
        "CIN":  12
    },
    {
        "Badge":  "1102",
        "PresentDays":  7,
        "WeekendCIN":  5,
        "UID":  531,
        "COUT":  1,
        "Name":  "Rafi Ullah Khan",
        "Percent":  41,
        "CIN":  15
    },
    {
        "Badge":  "1115",
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  805,
        "COUT":  5,
        "Name":  "Rehmat Shah",
        "Percent":  29,
        "CIN":  8
    },
    {
        "Badge":  "1124",
        "PresentDays":  13,
        "WeekendCIN":  4,
        "UID":  483,
        "COUT":  17,
        "Name":  "Hidayatullah",
        "Percent":  76,
        "CIN":  20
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
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  812,
        "COUT":  10,
        "Name":  "Zia Ullah Khan",
        "Percent":  82,
        "CIN":  22
    },
    {
        "Badge":  "1143",
        "PresentDays":  11,
        "WeekendCIN":  10,
        "UID":  453,
        "COUT":  15,
        "Name":  "Umar rahman",
        "Percent":  65,
        "CIN":  23
    },
    {
        "Badge":  "1145",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  605,
        "COUT":  15,
        "Name":  "Haroonrashid",
        "Percent":  76,
        "CIN":  15
    },
    {
        "Badge":  "1152",
        "PresentDays":  15,
        "WeekendCIN":  9,
        "UID":  816,
        "COUT":  26,
        "Name":  "Shafi Ullah",
        "Percent":  88,
        "CIN":  33
    },
    {
        "Badge":  "1155",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  536,
        "COUT":  7,
        "Name":  "1155",
        "Percent":  88,
        "CIN":  18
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
        "PresentDays":  7,
        "WeekendCIN":  4,
        "UID":  1202,
        "COUT":  1,
        "Name":  "Somera gul",
        "Percent":  41,
        "CIN":  13
    },
    {
        "Badge":  "1172",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  1203,
        "COUT":  0,
        "Name":  "Sana patras",
        "Percent":  65,
        "CIN":  21
    },
    {
        "Badge":  "1174",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1205,
        "COUT":  0,
        "Name":  "Aiman Yasmeen",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1175",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  1206,
        "COUT":  14,
        "Name":  "Samrad begum",
        "Percent":  82,
        "CIN":  21
    },
    {
        "Badge":  "1177",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  1208,
        "COUT":  12,
        "Name":  "Asim zaman",
        "Percent":  88,
        "CIN":  23
    },
    {
        "Badge":  "1178",
        "PresentDays":  4,
        "WeekendCIN":  9,
        "UID":  1209,
        "COUT":  3,
        "Name":  "Kashifullah",
        "Percent":  24,
        "CIN":  14
    },
    {
        "Badge":  "1180",
        "PresentDays":  11,
        "WeekendCIN":  8,
        "UID":  1211,
        "COUT":  22,
        "Name":  "Zakir Ullah",
        "Percent":  65,
        "CIN":  23
    },
    {
        "Badge":  "1181",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  1212,
        "COUT":  13,
        "Name":  "Touqeer Zia",
        "Percent":  53,
        "CIN":  20
    },
    {
        "Badge":  "1182",
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  1213,
        "COUT":  1,
        "Name":  "1182",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "1184",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  1215,
        "COUT":  16,
        "Name":  "1184",
        "Percent":  82,
        "CIN":  19
    },
    {
        "Badge":  "1187",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  1218,
        "COUT":  1,
        "Name":  "Mushtaqahmad",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "1190",
        "PresentDays":  13,
        "WeekendCIN":  4,
        "UID":  1221,
        "COUT":  1,
        "Name":  "Abdul samad",
        "Percent":  76,
        "CIN":  18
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
        "PresentDays":  17,
        "WeekendCIN":  12,
        "UID":  1224,
        "COUT":  27,
        "Name":  "Rahat ali",
        "Percent":  100,
        "CIN":  37
    },
    {
        "Badge":  "1194",
        "PresentDays":  10,
        "WeekendCIN":  5,
        "UID":  1225,
        "COUT":  5,
        "Name":  "Inamullah",
        "Percent":  59,
        "CIN":  18
    },
    {
        "Badge":  "1202",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  1260,
        "COUT":  18,
        "Name":  "1202",
        "Percent":  100,
        "CIN":  23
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
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  1270,
        "COUT":  2,
        "Name":  "Hidayatullahkhan",
        "Percent":  82,
        "CIN":  19
    },
    {
        "Badge":  "1213",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1271,
        "COUT":  14,
        "Name":  "Akhtarniaz",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1214",
        "PresentDays":  14,
        "WeekendCIN":  8,
        "UID":  1272,
        "COUT":  3,
        "Name":  "Tariq Aziz",
        "Percent":  82,
        "CIN":  28
    },
    {
        "Badge":  "1223",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1289,
        "COUT":  10,
        "Name":  "Inamullah",
        "Percent":  76,
        "CIN":  13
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
        "PresentDays":  14,
        "WeekendCIN":  12,
        "UID":  1291,
        "COUT":  26,
        "Name":  "Salma",
        "Percent":  82,
        "CIN":  31
    },
    {
        "Badge":  "1226",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1292,
        "COUT":  0,
        "Name":  "Drjavedjabbar",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "1227",
        "PresentDays":  14,
        "WeekendCIN":  7,
        "UID":  1293,
        "COUT":  7,
        "Name":  "Sawerabibi",
        "Percent":  82,
        "CIN":  27
    },
    {
        "Badge":  "1228",
        "PresentDays":  14,
        "WeekendCIN":  1,
        "UID":  1294,
        "COUT":  13,
        "Name":  "Akramullah",
        "Percent":  82,
        "CIN":  17
    },
    {
        "Badge":  "1229",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1295,
        "COUT":  10,
        "Name":  "Rafiullah",
        "Percent":  35,
        "CIN":  6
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
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  1297,
        "COUT":  21,
        "Name":  "Haroonrashid",
        "Percent":  82,
        "CIN":  21
    },
    {
        "Badge":  "1232",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  1298,
        "COUT":  7,
        "Name":  "Azeemullah",
        "Percent":  47,
        "CIN":  11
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
        "PresentDays":  12,
        "WeekendCIN":  9,
        "UID":  1301,
        "COUT":  25,
        "Name":  "Gul chaman",
        "Percent":  71,
        "CIN":  24
    },
    {
        "Badge":  "1237",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  1303,
        "COUT":  15,
        "Name":  "Zia muhammad",
        "Percent":  65,
        "CIN":  18
    },
    {
        "Badge":  "1239",
        "PresentDays":  11,
        "WeekendCIN":  10,
        "UID":  1305,
        "COUT":  7,
        "Name":  "Seloon",
        "Percent":  65,
        "CIN":  21
    },
    {
        "Badge":  "1240",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1306,
        "COUT":  0,
        "Name":  "Saminashaheen",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "1242",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  1308,
        "COUT":  0,
        "Name":  "Shahabbibi",
        "Percent":  29,
        "CIN":  7
    },
    {
        "Badge":  "1243",
        "PresentDays":  7,
        "WeekendCIN":  6,
        "UID":  1309,
        "COUT":  13,
        "Name":  "Zeba Gul",
        "Percent":  41,
        "CIN":  16
    },
    {
        "Badge":  "1245",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  1311,
        "COUT":  0,
        "Name":  "Saima majeed",
        "Percent":  24,
        "CIN":  7
    },
    {
        "Badge":  "1246",
        "PresentDays":  13,
        "WeekendCIN":  3,
        "UID":  1312,
        "COUT":  0,
        "Name":  "Khushnood",
        "Percent":  76,
        "CIN":  18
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
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  1329,
        "COUT":  21,
        "Name":  "Shahzeb",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "1252",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1330,
        "COUT":  3,
        "Name":  "Shoaibkhan",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1253",
        "PresentDays":  7,
        "WeekendCIN":  10,
        "UID":  1331,
        "COUT":  16,
        "Name":  "Tariq khan",
        "Percent":  41,
        "CIN":  19
    },
    {
        "Badge":  "1254",
        "PresentDays":  13,
        "WeekendCIN":  10,
        "UID":  1332,
        "COUT":  25,
        "Name":  "Muhammad ishfaq",
        "Percent":  76,
        "CIN":  26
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
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  1336,
        "COUT":  2,
        "Name":  "Amta zaro",
        "Percent":  71,
        "CIN":  21
    },
    {
        "Badge":  "1259",
        "PresentDays":  17,
        "WeekendCIN":  3,
        "UID":  1337,
        "COUT":  19,
        "Name":  "Kameela",
        "Percent":  100,
        "CIN":  20
    },
    {
        "Badge":  "1260",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1314,
        "COUT":  3,
        "Name":  "Nazmeena",
        "Percent":  18,
        "CIN":  4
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
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1338,
        "COUT":  23,
        "Name":  "Wasimnawaz",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "1263",
        "PresentDays":  6,
        "WeekendCIN":  1,
        "UID":  1341,
        "COUT":  1,
        "Name":  "Shayankhan",
        "Percent":  35,
        "CIN":  7
    },
    {
        "Badge":  "1264",
        "PresentDays":  12,
        "WeekendCIN":  9,
        "UID":  1342,
        "COUT":  7,
        "Name":  "Pirmuhammadzubair",
        "Percent":  71,
        "CIN":  29
    },
    {
        "Badge":  "1267",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  1345,
        "COUT":  18,
        "Name":  "Qayyumullah",
        "Percent":  88,
        "CIN":  24
    },
    {
        "Badge":  "1268",
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  1346,
        "COUT":  21,
        "Name":  "Rafia",
        "Percent":  71,
        "CIN":  22
    },
    {
        "Badge":  "1270",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1316,
        "COUT":  17,
        "Name":  "Dil Nazeera",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "1271",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1317,
        "COUT":  2,
        "Name":  "Shaziakarim",
        "Percent":  100,
        "CIN":  33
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
        "PresentDays":  7,
        "WeekendCIN":  13,
        "UID":  1348,
        "COUT":  11,
        "Name":  "Wasif ullah shah",
        "Percent":  41,
        "CIN":  23
    },
    {
        "Badge":  "1274",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1349,
        "COUT":  0,
        "Name":  "Suhrabkhan",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "1275",
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  1350,
        "COUT":  20,
        "Name":  "Mir shahzadi",
        "Percent":  100,
        "CIN":  22
    },
    {
        "Badge":  "1276",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  1351,
        "COUT":  10,
        "Name":  "Drraza",
        "Percent":  94,
        "CIN":  29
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1353,
        "COUT":  0,
        "Name":  "Drwasimsajjad",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "1279",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1354,
        "COUT":  0,
        "Name":  "Drasadullahkhan",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "1280",
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  1355,
        "COUT":  19,
        "Name":  "Hafizullahkhan",
        "Percent":  94,
        "CIN":  23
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
        "PresentDays":  6,
        "WeekendCIN":  5,
        "UID":  1320,
        "COUT":  2,
        "Name":  "Drzakirkhan",
        "Percent":  35,
        "CIN":  12
    },
    {
        "Badge":  "1285",
        "PresentDays":  14,
        "WeekendCIN":  2,
        "UID":  1321,
        "COUT":  0,
        "Name":  "Tabdeela",
        "Percent":  82,
        "CIN":  17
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
        "PresentDays":  17,
        "WeekendCIN":  2,
        "UID":  1325,
        "COUT":  21,
        "Name":  "Fatima mansoom",
        "Percent":  100,
        "CIN":  23
    },
    {
        "Badge":  "1291",
        "PresentDays":  1,
        "WeekendCIN":  1,
        "UID":  1359,
        "COUT":  1,
        "Name":  "Abbasali",
        "Percent":  6,
        "CIN":  2
    },
    {
        "Badge":  "1292",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1360,
        "COUT":  0,
        "Name":  "Drmfarooq",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "1293",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1361,
        "COUT":  5,
        "Name":  "Abdulbari",
        "Percent":  94,
        "CIN":  20
    },
    {
        "Badge":  "1294",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1362,
        "COUT":  15,
        "Name":  "Drattaullah",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "1295",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1363,
        "COUT":  1,
        "Name":  "Wakilnawaz",
        "Percent":  94,
        "CIN":  30
    },
    {
        "Badge":  "1297",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1365,
        "COUT":  0,
        "Name":  "Drtahirullah",
        "Percent":  41,
        "CIN":  7
    },
    {
        "Badge":  "1298",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  1366,
        "COUT":  1,
        "Name":  "Drnafidullahkhan",
        "Percent":  88,
        "CIN":  18
    },
    {
        "Badge":  "1299",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1367,
        "COUT":  0,
        "Name":  "Drmuhammadshoib",
        "Percent":  94,
        "CIN":  16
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1371,
        "COUT":  0,
        "Name":  "Drsosanzarif",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1304",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1372,
        "COUT":  0,
        "Name":  "Sahibrehman",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "1305",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1373,
        "COUT":  3,
        "Name":  "Khaliqnoor",
        "Percent":  94,
        "CIN":  17
    },
    {
        "Badge":  "1306",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1374,
        "COUT":  0,
        "Name":  "Khaliqnoor",
        "Percent":  59,
        "CIN":  10
    },
    {
        "Badge":  "1308",
        "PresentDays":  10,
        "WeekendCIN":  7,
        "UID":  1376,
        "COUT":  13,
        "Name":  "Basraj",
        "Percent":  59,
        "CIN":  21
    },
    {
        "Badge":  "1309",
        "PresentDays":  8,
        "WeekendCIN":  8,
        "UID":  1377,
        "COUT":  0,
        "Name":  "Mohadaman",
        "Percent":  47,
        "CIN":  18
    },
    {
        "Badge":  "1312",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1380,
        "COUT":  0,
        "Name":  "Aqibaxub",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1382,
        "COUT":  1,
        "Name":  "Drinayatullah",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "1315",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1383,
        "COUT":  0,
        "Name":  "Naseerkhan",
        "Percent":  29,
        "CIN":  11
    },
    {
        "Badge":  "1316",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1384,
        "COUT":  0,
        "Name":  "Drsajjad",
        "Percent":  71,
        "CIN":  12
    },
    {
        "Badge":  "1317",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1385,
        "COUT":  8,
        "Name":  "Drshamsuddin",
        "Percent":  59,
        "CIN":  10
    },
    {
        "Badge":  "1323",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  1391,
        "COUT":  0,
        "Name":  "Drainullah",
        "Percent":  53,
        "CIN":  9
    },
    {
        "Badge":  "1327",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  1395,
        "COUT":  18,
        "Name":  "Zeeshankhan",
        "Percent":  94,
        "CIN":  21
    },
    {
        "Badge":  "1328",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  1396,
        "COUT":  7,
        "Name":  "Izaz",
        "Percent":  65,
        "CIN":  20
    },
    {
        "Badge":  "1343",
        "PresentDays":  14,
        "WeekendCIN":  2,
        "UID":  1411,
        "COUT":  16,
        "Name":  "Umerzamankhan",
        "Percent":  82,
        "CIN":  16
    },
    {
        "Badge":  "1348",
        "PresentDays":  8,
        "WeekendCIN":  7,
        "UID":  1416,
        "COUT":  5,
        "Name":  "Drfaizalikhan",
        "Percent":  47,
        "CIN":  24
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1425,
        "COUT":  0,
        "Name":  "Dranwarkamal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1363",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1431,
        "COUT":  15,
        "Name":  "Farmanullahkhan",
        "Percent":  88,
        "CIN":  16
    },
    {
        "Badge":  "1365",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1434,
        "COUT":  1,
        "Name":  "Sharinzaman",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1367",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1436,
        "COUT":  0,
        "Name":  "Drmirfanwazir",
        "Percent":  59,
        "CIN":  10
    },
    {
        "Badge":  "1368",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1437,
        "COUT":  1,
        "Name":  "Yasmeen begum",
        "Percent":  41,
        "CIN":  8
    },
    {
        "Badge":  "1369",
        "PresentDays":  10,
        "WeekendCIN":  16,
        "UID":  1438,
        "COUT":  19,
        "Name":  "Habibullah",
        "Percent":  59,
        "CIN":  38
    },
    {
        "Badge":  "1370",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  1439,
        "COUT":  23,
        "Name":  "Yasmeendai",
        "Percent":  59,
        "CIN":  22
    },
    {
        "Badge":  "1371",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1440,
        "COUT":  1,
        "Name":  "Shafiullahkhan",
        "Percent":  94,
        "CIN":  19
    },
    {
        "Badge":  "1375",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  1444,
        "COUT":  20,
        "Name":  "Haseebullah",
        "Percent":  82,
        "CIN":  22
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
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1447,
        "COUT":  1,
        "Name":  "Sherazadkhan",
        "Percent":  29,
        "CIN":  5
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1455,
        "COUT":  0,
        "Name":  "Rahmanullah",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  12,
        "WeekendCIN":  7,
        "UID":  1467,
        "COUT":  22,
        "Name":  "Syedgulkhan",
        "Percent":  71,
        "CIN":  21
    },
    {
        "Badge":  "1400",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  1469,
        "COUT":  24,
        "Name":  "Ramen",
        "Percent":  100,
        "CIN":  25
    },
    {
        "Badge":  "1405",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  1474,
        "COUT":  1,
        "Name":  "asifmasih",
        "Percent":  94,
        "CIN":  28
    },
    {
        "Badge":  "1407",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  1476,
        "COUT":  7,
        "Name":  "Binyamin",
        "Percent":  76,
        "CIN":  27
    },
    {
        "Badge":  "1410",
        "PresentDays":  13,
        "WeekendCIN":  8,
        "UID":  1479,
        "COUT":  21,
        "Name":  "Shabir mahmood shah",
        "Percent":  76,
        "CIN":  24
    },
    {
        "Badge":  "1412",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1481,
        "COUT":  0,
        "Name":  "Drmuhammadbilalal",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "1421",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2263,
        "COUT":  0,
        "Name":  "Hikmatdriver",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1422",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1491,
        "COUT":  0,
        "Name":  "Yasinullahkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1423",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1492,
        "COUT":  0,
        "Name":  "Alizaman",
        "Percent":  41,
        "CIN":  7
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  429,
        "COUT":  17,
        "Name":  "MR FARASH ALI SHAH",
        "Percent":  88,
        "CIN":  17
    },
    {
        "Badge":  "1453",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1182,
        "COUT":  1,
        "Name":  "Kamran Khan",
        "Percent":  24,
        "CIN":  4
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1496,
        "COUT":  0,
        "Name":  "Masadfarooq",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  1500,
        "COUT":  1,
        "Name":  "Muhammadwakilshah",
        "Percent":  82,
        "CIN":  18
    },
    {
        "Badge":  "1463",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  1501,
        "COUT":  2,
        "Name":  "Shama naz babar",
        "Percent":  88,
        "CIN":  21
    },
    {
        "Badge":  "1464",
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  1502,
        "COUT":  12,
        "Name":  "Amirali",
        "Percent":  94,
        "CIN":  39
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
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  1506,
        "COUT":  2,
        "Name":  "Umairkhan",
        "Percent":  71,
        "CIN":  18
    },
    {
        "Badge":  "1470",
        "PresentDays":  12,
        "WeekendCIN":  5,
        "UID":  1509,
        "COUT":  20,
        "Name":  "Kashifhamid",
        "Percent":  71,
        "CIN":  21
    },
    {
        "Badge":  "1476",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  1515,
        "COUT":  23,
        "Name":  "Ikramullahkhan",
        "Percent":  100,
        "CIN":  25
    },
    {
        "Badge":  "1477",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  1516,
        "COUT":  7,
        "Name":  "Mominshah",
        "Percent":  88,
        "CIN":  25
    },
    {
        "Badge":  "1488",
        "PresentDays":  15,
        "WeekendCIN":  9,
        "UID":  1528,
        "COUT":  23,
        "Name":  "Farhangul",
        "Percent":  88,
        "CIN":  29
    },
    {
        "Badge":  "1489",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  1529,
        "COUT":  12,
        "Name":  "Mudassirkhan",
        "Percent":  53,
        "CIN":  18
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1539,
        "COUT":  0,
        "Name":  "Drmuhammadsiaf",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "1510",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  1339,
        "COUT":  3,
        "Name":  "Ubaidurrehman",
        "Percent":  53,
        "CIN":  16
    },
    {
        "Badge":  "1511",
        "PresentDays":  3,
        "WeekendCIN":  4,
        "UID":  1340,
        "COUT":  8,
        "Name":  "Nafees",
        "Percent":  18,
        "CIN":  10
    },
    {
        "Badge":  "1512",
        "PresentDays":  4,
        "WeekendCIN":  7,
        "UID":  1433,
        "COUT":  4,
        "Name":  "Muhammadsuliman",
        "Percent":  24,
        "CIN":  13
    },
    {
        "Badge":  "1519",
        "PresentDays":  13,
        "WeekendCIN":  4,
        "UID":  1563,
        "COUT":  16,
        "Name":  "Asfandyarkhan",
        "Percent":  76,
        "CIN":  22
    },
    {
        "Badge":  "1541",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  1591,
        "COUT":  6,
        "Name":  "Ashrafali",
        "Percent":  35,
        "CIN":  7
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
        "PresentDays":  16,
        "WeekendCIN":  7,
        "UID":  1677,
        "COUT":  19,
        "Name":  "Irshadahmad",
        "Percent":  94,
        "CIN":  23
    },
    {
        "Badge":  "1551",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1720,
        "COUT":  4,
        "Name":  "Shabana",
        "Percent":  71,
        "CIN":  13
    },
    {
        "Badge":  "1553",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1744,
        "COUT":  8,
        "Name":  "Arifullah",
        "Percent":  71,
        "CIN":  15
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
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1747,
        "COUT":  1,
        "Name":  "Inamullah",
        "Percent":  47,
        "CIN":  8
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
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  1753,
        "COUT":  0,
        "Name":  "Sidra",
        "Percent":  29,
        "CIN":  8
    },
    {
        "Badge":  "1563",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1755,
        "COUT":  0,
        "Name":  "Sumayya",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "1564",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  1756,
        "COUT":  2,
        "Name":  "Najibullah",
        "Percent":  53,
        "CIN":  11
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1772,
        "COUT":  3,
        "Name":  "Ikramullah",
        "Percent":  82,
        "CIN":  15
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
        "PresentDays":  12,
        "WeekendCIN":  11,
        "UID":  1777,
        "COUT":  23,
        "Name":  "Hafiz Ullah",
        "Percent":  71,
        "CIN":  29
    },
    {
        "Badge":  "1587",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1778,
        "COUT":  12,
        "Name":  "Hafeezurrehman",
        "Percent":  71,
        "CIN":  12
    },
    {
        "Badge":  "1588",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1595,
        "COUT":  0,
        "Name":  "Noornabi",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "1590",
        "PresentDays":  10,
        "WeekendCIN":  7,
        "UID":  1799,
        "COUT":  7,
        "Name":  "Tufailnawaz",
        "Percent":  59,
        "CIN":  20
    },
    {
        "Badge":  "1591",
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  1800,
        "COUT":  19,
        "Name":  "Dilfarazkhan",
        "Percent":  94,
        "CIN":  26
    },
    {
        "Badge":  "1593",
        "PresentDays":  5,
        "WeekendCIN":  4,
        "UID":  1804,
        "COUT":  2,
        "Name":  "Nasibullahkhan",
        "Percent":  29,
        "CIN":  11
    },
    {
        "Badge":  "1594",
        "PresentDays":  10,
        "WeekendCIN":  10,
        "UID":  1805,
        "COUT":  14,
        "Name":  "Iqtidar khan",
        "Percent":  59,
        "CIN":  23
    },
    {
        "Badge":  "1595",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  1806,
        "COUT":  22,
        "Name":  "M shoaib 2",
        "Percent":  88,
        "CIN":  27
    },
    {
        "Badge":  "1596",
        "PresentDays":  10,
        "WeekendCIN":  7,
        "UID":  1807,
        "COUT":  8,
        "Name":  "Zia ul islam",
        "Percent":  59,
        "CIN":  21
    },
    {
        "Badge":  "1597",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  1808,
        "COUT":  8,
        "Name":  "Amjadalikhan",
        "Percent":  53,
        "CIN":  14
    },
    {
        "Badge":  "1598",
        "PresentDays":  11,
        "WeekendCIN":  10,
        "UID":  1809,
        "COUT":  14,
        "Name":  "Ilyaskhan",
        "Percent":  65,
        "CIN":  26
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1636,
        "COUT":  0,
        "Name":  "Dr Najid khan",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "1614",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1637,
        "COUT":  2,
        "Name":  "Misbahullah",
        "Percent":  82,
        "CIN":  14
    },
    {
        "Badge":  "1615",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1638,
        "COUT":  0,
        "Name":  "Muhammadmehmood",
        "Percent":  88,
        "CIN":  15
    },
    {
        "Badge":  "1616",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1639,
        "COUT":  0,
        "Name":  "Muhammadbilal",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1619",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1642,
        "COUT":  3,
        "Name":  "Shafqatullahshah",
        "Percent":  24,
        "CIN":  5
    },
    {
        "Badge":  "1626",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1650,
        "COUT":  0,
        "Name":  "Masudurrehman",
        "Percent":  76,
        "CIN":  14
    },
    {
        "Badge":  "1630",
        "PresentDays":  14,
        "WeekendCIN":  7,
        "UID":  1656,
        "COUT":  17,
        "Name":  "Safina muhammad",
        "Percent":  82,
        "CIN":  23
    },
    {
        "Badge":  "1631",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1676,
        "COUT":  0,
        "Name":  "Drmuhammadjamshed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1637",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1831,
        "COUT":  12,
        "Name":  "Busnaz",
        "Percent":  94,
        "CIN":  22
    },
    {
        "Badge":  "1638",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  1832,
        "COUT":  4,
        "Name":  "1638",
        "Percent":  100,
        "CIN":  29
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
        "PresentDays":  11,
        "WeekendCIN":  8,
        "UID":  1840,
        "COUT":  10,
        "Name":  "Sofia",
        "Percent":  65,
        "CIN":  22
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1854,
        "COUT":  12,
        "Name":  "Waqaranwar",
        "Percent":  82,
        "CIN":  15
    },
    {
        "Badge":  "1660",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1848,
        "COUT":  1,
        "Name":  "Muskan",
        "Percent":  41,
        "CIN":  15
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
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1868,
        "COUT":  1,
        "Name":  "Maryana",
        "Percent":  47,
        "CIN":  12
    },
    {
        "Badge":  "1675",
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  1869,
        "COUT":  15,
        "Name":  "Afsheen",
        "Percent":  71,
        "CIN":  26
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
        "PresentDays":  0,
        "WeekendCIN":  2,
        "UID":  1871,
        "COUT":  0,
        "Name":  "Amnaashraf",
        "Percent":  0,
        "CIN":  4
    },
    {
        "Badge":  "1678",
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  1872,
        "COUT":  0,
        "Name":  "Zakir Ullah",
        "Percent":  88,
        "CIN":  21
    },
    {
        "Badge":  "1680",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1874,
        "COUT":  1,
        "Name":  "Muhammadaimin",
        "Percent":  18,
        "CIN":  4
    },
    {
        "Badge":  "1681",
        "PresentDays":  12,
        "WeekendCIN":  36,
        "UID":  1875,
        "COUT":  62,
        "Name":  "Zubair",
        "Percent":  71,
        "CIN":  88
    },
    {
        "Badge":  "1682",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  1876,
        "COUT":  1,
        "Name":  "Saqeena",
        "Percent":  0,
        "CIN":  1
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
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1882,
        "COUT":  0,
        "Name":  "Daniyal",
        "Percent":  65,
        "CIN":  11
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
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1885,
        "COUT":  1,
        "Name":  "Drmuhammadshoaib",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "1692",
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  1905,
        "COUT":  17,
        "Name":  "Munirmuhammadkhan",
        "Percent":  100,
        "CIN":  27
    },
    {
        "Badge":  "1694",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1907,
        "COUT":  17,
        "Name":  "Hamzakhan",
        "Percent":  94,
        "CIN":  21
    },
    {
        "Badge":  "1695",
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  1908,
        "COUT":  18,
        "Name":  "Arshad",
        "Percent":  88,
        "CIN":  28
    },
    {
        "Badge":  "1696",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  1909,
        "COUT":  24,
        "Name":  "Shahfahadullah",
        "Percent":  94,
        "CIN":  23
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
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  1913,
        "COUT":  0,
        "Name":  "Drinamullah",
        "Percent":  24,
        "CIN":  4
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
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1918,
        "COUT":  0,
        "Name":  "Drfazalahad",
        "Percent":  12,
        "CIN":  2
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
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  1921,
        "COUT":  19,
        "Name":  "Muhammadanas",
        "Percent":  88,
        "CIN":  22
    },
    {
        "Badge":  "1709",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  1922,
        "COUT":  27,
        "Name":  "Muhammadusman",
        "Percent":  100,
        "CIN":  23
    },
    {
        "Badge":  "1710",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2265,
        "COUT":  0,
        "Name":  "Saleha",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1711",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  1924,
        "COUT":  22,
        "Name":  "Hazratusman",
        "Percent":  94,
        "CIN":  25
    },
    {
        "Badge":  "1712",
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  1925,
        "COUT":  20,
        "Name":  "Rabia",
        "Percent":  94,
        "CIN":  26
    },
    {
        "Badge":  "1713",
        "PresentDays":  15,
        "WeekendCIN":  9,
        "UID":  1926,
        "COUT":  12,
        "Name":  "Saba",
        "Percent":  88,
        "CIN":  34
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
        "PresentDays":  12,
        "WeekendCIN":  4,
        "UID":  1928,
        "COUT":  16,
        "Name":  "Samiullah",
        "Percent":  71,
        "CIN":  18
    },
    {
        "Badge":  "1717",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1930,
        "COUT":  16,
        "Name":  "Asmaraqiaz",
        "Percent":  94,
        "CIN":  16
    },
    {
        "Badge":  "1718",
        "PresentDays":  17,
        "WeekendCIN":  9,
        "UID":  1931,
        "COUT":  28,
        "Name":  "Mudassir Shah",
        "Percent":  100,
        "CIN":  41
    },
    {
        "Badge":  "1721",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  1934,
        "COUT":  20,
        "Name":  "Fahim Ullah",
        "Percent":  82,
        "CIN":  22
    },
    {
        "Badge":  "1722",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1935,
        "COUT":  10,
        "Name":  "Ihsanullah",
        "Percent":  76,
        "CIN":  17
    },
    {
        "Badge":  "1723",
        "PresentDays":  11,
        "WeekendCIN":  8,
        "UID":  2068,
        "COUT":  23,
        "Name":  "Hassankhan",
        "Percent":  65,
        "CIN":  22
    },
    {
        "Badge":  "1725",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2069,
        "COUT":  0,
        "Name":  "Sajadalikhan",
        "Percent":  6,
        "CIN":  1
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
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  2115,
        "COUT":  16,
        "Name":  "Farman",
        "Percent":  59,
        "CIN":  17
    },
    {
        "Badge":  "1730",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2158,
        "COUT":  2,
        "Name":  "Drqaiser",
        "Percent":  29,
        "CIN":  5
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
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  2161,
        "COUT":  0,
        "Name":  "Anila",
        "Percent":  65,
        "CIN":  11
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  2207,
        "COUT":  4,
        "Name":  "Jawad",
        "Percent":  76,
        "CIN":  13
    },
    {
        "Badge":  "1735",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2236,
        "COUT":  0,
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2241,
        "COUT":  0,
        "Name":  "Afaqrehman",
        "Percent":  6,
        "CIN":  1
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
        "PresentDays":  12,
        "WeekendCIN":  9,
        "UID":  2244,
        "COUT":  24,
        "Name":  "Rehana",
        "Percent":  71,
        "CIN":  25
    },
    {
        "Badge":  "1742",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2248,
        "COUT":  1,
        "Name":  "Adil",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1743",
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  2250,
        "COUT":  12,
        "Name":  "Sherrehman",
        "Percent":  76,
        "CIN":  23
    },
    {
        "Badge":  "1744",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2251,
        "COUT":  4,
        "Name":  "Maria",
        "Percent":  29,
        "CIN":  5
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
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  2253,
        "COUT":  0,
        "Name":  "Anila",
        "Percent":  29,
        "CIN":  6
    },
    {
        "Badge":  "1747",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  2254,
        "COUT":  0,
        "Name":  "Ansarahmed",
        "Percent":  24,
        "CIN":  7
    },
    {
        "Badge":  "1748",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  2255,
        "COUT":  5,
        "Name":  "Rahmanullah",
        "Percent":  71,
        "CIN":  12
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
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "1753",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  2270,
        "COUT":  0,
        "Name":  "Shahzeb",
        "Percent":  71,
        "CIN":  13
    },
    {
        "Badge":  "1754",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2272,
        "COUT":  2,
        "Name":  "Muhammadyaqoob",
        "Percent":  18,
        "CIN":  3
    },
    {
        "Badge":  "1755",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2371,
        "COUT":  0,
        "Name":  "Drasifdin",
        "Percent":  6,
        "CIN":  2
    },
    {
        "Badge":  "1756",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2372,
        "COUT":  0,
        "Name":  "Draamirkhan",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "1757",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2376,
        "COUT":  0,
        "Name":  "Drazizurrehman",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "1840",
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  1936,
        "COUT":  23,
        "Name":  "Abdullah",
        "Percent":  100,
        "CIN":  28
    },
    {
        "Badge":  "2001",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2378,
        "COUT":  4,
        "Name":  "kalsoom",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "2002",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2379,
        "COUT":  4,
        "Name":  "sadaf",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "2003",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2380,
        "COUT":  0,
        "Name":  "shereema",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2004",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2381,
        "COUT":  3,
        "Name":  "asmaghani",
        "Percent":  24,
        "CIN":  4
    },
    {
        "Badge":  "2005",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2382,
        "COUT":  0,
        "Name":  "uroosafarman",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "2006",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2383,
        "COUT":  1,
        "Name":  "shakilashahzad",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "2007",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2384,
        "COUT":  1,
        "Name":  "rahilaakram",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "2008",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2385,
        "COUT":  0,
        "Name":  "rahilaafzal",
        "Percent":  12,
        "CIN":  3
    },
    {
        "Badge":  "2009",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2386,
        "COUT":  0,
        "Name":  "uzrasultan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2010",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2387,
        "COUT":  0,
        "Name":  "zeeshanaakhtar",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2011",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2388,
        "COUT":  0,
        "Name":  "khadijamushtaq",
        "Percent":  6,
        "CIN":  1
    },
    {
        "Badge":  "2012",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2389,
        "COUT":  0,
        "Name":  "naziaparveen",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2013",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2390,
        "COUT":  0,
        "Name":  "kulsumparveen",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "2014",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2391,
        "COUT":  1,
        "Name":  "husnaazim",
        "Percent":  12,
        "CIN":  2
    },
    {
        "Badge":  "2015",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2392,
        "COUT":  0,
        "Name":  "hadiqadawood",
        "Percent":  6,
        "CIN":  1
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
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2394,
        "COUT":  0,
        "Name":  "navidafzal",
        "Percent":  29,
        "CIN":  5
    },
    {
        "Badge":  "2018",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  2395,
        "COUT":  5,
        "Name":  "muhammad akram",
        "Percent":  41,
        "CIN":  8
    },
    {
        "Badge":  "2019",
        "PresentDays":  4,
        "WeekendCIN":  5,
        "UID":  2396,
        "COUT":  6,
        "Name":  "maryam",
        "Percent":  24,
        "CIN":  15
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
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  1537,
        "COUT":  0,
        "Name":  "Drasifimran",
        "Percent":  24,
        "CIN":  5
    },
    {
        "Badge":  "3009",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  1556,
        "COUT":  14,
        "Name":  "Hajishamniaz",
        "Percent":  88,
        "CIN":  27
    },
    {
        "Badge":  "3139",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  1649,
        "COUT":  1,
        "Name":  "Naheed",
        "Percent":  24,
        "CIN":  5
    },
    {
        "Badge":  "3420",
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  1653,
        "COUT":  22,
        "Name":  "Samina",
        "Percent":  71,
        "CIN":  23
    },
    {
        "Badge":  "3421",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1654,
        "COUT":  0,
        "Name":  "Jawahir",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "3818",
        "PresentDays":  13,
        "WeekendCIN":  7,
        "UID":  1719,
        "COUT":  0,
        "Name":  "Farah deeba",
        "Percent":  76,
        "CIN":  22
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
