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
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1,
        "COUT":  0,
        "Name":  "DR BISMILLAH KHAN",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "2",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  2,
        "COUT":  15,
        "Name":  "zakiullah",
        "Percent":  74,
        "CIN":  18
    },
    {
        "Badge":  "3",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  3,
        "COUT":  18,
        "Name":  "Tajmuradkhan",
        "Percent":  74,
        "CIN":  18
    },
    {
        "Badge":  "4",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  4,
        "COUT":  16,
        "Name":  "Latifullahkhan",
        "Percent":  74,
        "CIN":  19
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  7,
        "COUT":  0,
        "Name":  "Ishaqkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "8",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  8,
        "COUT":  16,
        "Name":  "Faridullah",
        "Percent":  70,
        "CIN":  17
    },
    {
        "Badge":  "9",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  9,
        "COUT":  1,
        "Name":  "Awais khan",
        "Percent":  48,
        "CIN":  11
    },
    {
        "Badge":  "10",
        "PresentDays":  21,
        "WeekendCIN":  5,
        "UID":  10,
        "COUT":  18,
        "Name":  "Naimatullah",
        "Percent":  91,
        "CIN":  31
    },
    {
        "Badge":  "11",
        "PresentDays":  22,
        "WeekendCIN":  7,
        "UID":  11,
        "COUT":  22,
        "Name":  "Jalal hameed",
        "Percent":  96,
        "CIN":  30
    },
    {
        "Badge":  "12",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  12,
        "COUT":  1,
        "Name":  "Shafqatullah",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "13",
        "PresentDays":  18,
        "WeekendCIN":  3,
        "UID":  13,
        "COUT":  14,
        "Name":  "Wasimkhan",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "14",
        "PresentDays":  13,
        "WeekendCIN":  1,
        "UID":  14,
        "COUT":  0,
        "Name":  "Adnan mughal",
        "Percent":  57,
        "CIN":  14
    },
    {
        "Badge":  "15",
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  15,
        "COUT":  28,
        "Name":  "Nayabkhan",
        "Percent":  65,
        "CIN":  21
    },
    {
        "Badge":  "16",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  16,
        "COUT":  3,
        "Name":  "Abdulmajeed",
        "Percent":  22,
        "CIN":  6
    },
    {
        "Badge":  "17",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  17,
        "COUT":  19,
        "Name":  "Kashifrashid",
        "Percent":  65,
        "CIN":  20
    },
    {
        "Badge":  "18",
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  18,
        "COUT":  18,
        "Name":  "Muhammadfarooq",
        "Percent":  65,
        "CIN":  17
    },
    {
        "Badge":  "19",
        "PresentDays":  18,
        "WeekendCIN":  4,
        "UID":  19,
        "COUT":  21,
        "Name":  "Arslanimtiaz",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "20",
        "PresentDays":  18,
        "WeekendCIN":  2,
        "UID":  20,
        "COUT":  20,
        "Name":  "Najmuddinsaqib",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "21",
        "PresentDays":  17,
        "WeekendCIN":  3,
        "UID":  21,
        "COUT":  2,
        "Name":  "Faridrasool",
        "Percent":  74,
        "CIN":  20
    },
    {
        "Badge":  "22",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  22,
        "COUT":  18,
        "Name":  "Samiullah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "23",
        "PresentDays":  18,
        "WeekendCIN":  11,
        "UID":  23,
        "COUT":  5,
        "Name":  "Arfadalikhan",
        "Percent":  78,
        "CIN":  40
    },
    {
        "Badge":  "24",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  24,
        "COUT":  18,
        "Name":  "Abdulwajid",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "25",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  25,
        "COUT":  1,
        "Name":  "Nabigul",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "26",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  26,
        "COUT":  0,
        "Name":  "Fawad khan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "27",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  27,
        "COUT":  0,
        "Name":  "Ahmadayaz",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "28",
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  28,
        "COUT":  15,
        "Name":  "Matiullah",
        "Percent":  52,
        "CIN":  15
    },
    {
        "Badge":  "29",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2398,
        "COUT":  0,
        "Name":  "Drabidnawazkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "30",
        "PresentDays":  9,
        "WeekendCIN":  8,
        "UID":  30,
        "COUT":  10,
        "Name":  "Salman",
        "Percent":  39,
        "CIN":  18
    },
    {
        "Badge":  "31",
        "PresentDays":  19,
        "WeekendCIN":  3,
        "UID":  31,
        "COUT":  18,
        "Name":  "Akramullah",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "32",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  32,
        "COUT":  21,
        "Name":  "Ihsanullah",
        "Percent":  57,
        "CIN":  19
    },
    {
        "Badge":  "33",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  2397,
        "COUT":  0,
        "Name":  "Drmuhammadtahir",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "34",
        "PresentDays":  22,
        "WeekendCIN":  3,
        "UID":  2399,
        "COUT":  23,
        "Name":  "Arshad",
        "Percent":  96,
        "CIN":  28
    },
    {
        "Badge":  "35",
        "PresentDays":  20,
        "WeekendCIN":  3,
        "UID":  35,
        "COUT":  11,
        "Name":  "Asifiqbal",
        "Percent":  87,
        "CIN":  23
    },
    {
        "Badge":  "36",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  2401,
        "COUT":  4,
        "Name":  "Ismailjan",
        "Percent":  65,
        "CIN":  16
    },
    {
        "Badge":  "37",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2404,
        "COUT":  0,
        "Name":  "Irfanfaisal",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "38",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  2403,
        "COUT":  10,
        "Name":  "Syedjamal",
        "Percent":  74,
        "CIN":  22
    },
    {
        "Badge":  "39",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  39,
        "COUT":  1,
        "Name":  "Aftab",
        "Percent":  22,
        "CIN":  6
    },
    {
        "Badge":  "40",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  40,
        "COUT":  1,
        "Name":  "Wasim",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "41",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2405,
        "COUT":  3,
        "Name":  "Sohailabbas",
        "Percent":  26,
        "CIN":  6
    },
    {
        "Badge":  "42",
        "PresentDays":  19,
        "WeekendCIN":  3,
        "UID":  42,
        "COUT":  18,
        "Name":  "Shahzebkhan",
        "Percent":  83,
        "CIN":  22
    },
    {
        "Badge":  "43",
        "PresentDays":  16,
        "WeekendCIN":  3,
        "UID":  43,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  70,
        "CIN":  19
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
        "Badge":  "45",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2406,
        "COUT":  1,
        "Name":  "Drzarshadkhan",
        "Percent":  22,
        "CIN":  6
    },
    {
        "Badge":  "46",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2407,
        "COUT":  0,
        "Name":  "Drmuhammadismail",
        "Percent":  9,
        "CIN":  4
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
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  87,
        "COUT":  11,
        "Name":  "Muhmmad Rizwan",
        "Percent":  52,
        "CIN":  24
    },
    {
        "Badge":  "49",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2408,
        "COUT":  3,
        "Name":  "Drmanzooramin",
        "Percent":  26,
        "CIN":  6
    },
    {
        "Badge":  "50",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  89,
        "COUT":  10,
        "Name":  "Zahidullah",
        "Percent":  70,
        "CIN":  19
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
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  90,
        "COUT":  1,
        "Name":  "Khanniaz",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "53",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2292,
        "COUT":  1,
        "Name":  "Tariqalishah",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "54",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2409,
        "COUT":  3,
        "Name":  "Drjabirkhan",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "55",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  2410,
        "COUT":  4,
        "Name":  "Muhammadiqbal",
        "Percent":  65,
        "CIN":  19
    },
    {
        "Badge":  "56",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  344,
        "COUT":  1,
        "Name":  "Muhammad Kashif",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "57",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  2411,
        "COUT":  10,
        "Name":  "Drrafidullahkhan",
        "Percent":  61,
        "CIN":  16
    },
    {
        "Badge":  "58",
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  94,
        "COUT":  14,
        "Name":  "Farhanullah",
        "Percent":  74,
        "CIN":  26
    },
    {
        "Badge":  "59",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  61,
        "COUT":  18,
        "Name":  "Sibghatullahshah",
        "Percent":  61,
        "CIN":  14
    },
    {
        "Badge":  "60",
        "PresentDays":  14,
        "WeekendCIN":  2,
        "UID":  62,
        "COUT":  18,
        "Name":  "Abdulmajid",
        "Percent":  61,
        "CIN":  16
    },
    {
        "Badge":  "61",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  2412,
        "COUT":  10,
        "Name":  "Dralihabib",
        "Percent":  43,
        "CIN":  11
    },
    {
        "Badge":  "62",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2413,
        "COUT":  5,
        "Name":  "Drmuhammadsaadfarooq",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "63",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2414,
        "COUT":  12,
        "Name":  "Drshamsulhaq",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "64",
        "PresentDays":  13,
        "WeekendCIN":  3,
        "UID":  66,
        "COUT":  14,
        "Name":  "Sunny begum",
        "Percent":  57,
        "CIN":  16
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
        "Badge":  "66",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  2415,
        "COUT":  9,
        "Name":  "Dribrarkhan",
        "Percent":  61,
        "CIN":  19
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
        "Badge":  "68",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2416,
        "COUT":  4,
        "Name":  "Drsajjadanwar",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "69",
        "PresentDays":  20,
        "WeekendCIN":  5,
        "UID":  71,
        "COUT":  13,
        "Name":  "Zainab begum",
        "Percent":  87,
        "CIN":  27
    },
    {
        "Badge":  "70",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  2417,
        "COUT":  8,
        "Name":  "Drrabehaqasim",
        "Percent":  57,
        "CIN":  14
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
        "Badge":  "72",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2418,
        "COUT":  3,
        "Name":  "Drmubasharali",
        "Percent":  17,
        "CIN":  4
    },
    {
        "Badge":  "73",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  2421,
        "COUT":  2,
        "Name":  "Saba",
        "Percent":  39,
        "CIN":  10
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
        "Badge":  "75",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  2422,
        "COUT":  7,
        "Name":  "Amaila",
        "Percent":  61,
        "CIN":  19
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
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  79,
        "COUT":  18,
        "Name":  "Muhmmadrauf",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "78",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  80,
        "COUT":  3,
        "Name":  "Rastali",
        "Percent":  22,
        "CIN":  5
    },
    {
        "Badge":  "79",
        "PresentDays":  21,
        "WeekendCIN":  8,
        "UID":  81,
        "COUT":  24,
        "Name":  "Taimurkhan",
        "Percent":  91,
        "CIN":  32
    },
    {
        "Badge":  "80",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  2420,
        "COUT":  6,
        "Name":  "Ayesha",
        "Percent":  61,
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
        "PresentDays":  21,
        "WeekendCIN":  5,
        "UID":  84,
        "COUT":  22,
        "Name":  "Kamran",
        "Percent":  91,
        "CIN":  29
    },
    {
        "Badge":  "83",
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  85,
        "COUT":  12,
        "Name":  "Manzoorrahman",
        "Percent":  65,
        "CIN":  22
    },
    {
        "Badge":  "84",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  86,
        "COUT":  3,
        "Name":  "Rehmatshah",
        "Percent":  39,
        "CIN":  12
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
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  96,
        "COUT":  8,
        "Name":  "Aurangzebkhan",
        "Percent":  74,
        "CIN":  24
    },
    {
        "Badge":  "87",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  2419,
        "COUT":  3,
        "Name":  "Mashal",
        "Percent":  57,
        "CIN":  15
    },
    {
        "Badge":  "88",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  98,
        "COUT":  8,
        "Name":  "Muhmmadjamilkhan",
        "Percent":  26,
        "CIN":  7
    },
    {
        "Badge":  "89",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  100,
        "COUT":  4,
        "Name":  "Tabishtariq",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "90",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2423,
        "COUT":  0,
        "Name":  "Drsalmanahmad",
        "Percent":  4,
        "CIN":  2
    },
    {
        "Badge":  "91",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  102,
        "COUT":  20,
        "Name":  "Sajidali",
        "Percent":  39,
        "CIN":  14
    },
    {
        "Badge":  "92",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  103,
        "COUT":  12,
        "Name":  "Rajabali",
        "Percent":  70,
        "CIN":  20
    },
    {
        "Badge":  "93",
        "PresentDays":  22,
        "WeekendCIN":  2,
        "UID":  104,
        "COUT":  18,
        "Name":  "Shaniyousaf",
        "Percent":  96,
        "CIN":  31
    },
    {
        "Badge":  "94",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  105,
        "COUT":  1,
        "Name":  "Sattar",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "95",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  106,
        "COUT":  1,
        "Name":  "Waqasmashi",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "96",
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  107,
        "COUT":  24,
        "Name":  "Nishad",
        "Percent":  70,
        "CIN":  21
    },
    {
        "Badge":  "97",
        "PresentDays":  23,
        "WeekendCIN":  2,
        "UID":  108,
        "COUT":  14,
        "Name":  "Kashifyousaf",
        "Percent":  100,
        "CIN":  26
    },
    {
        "Badge":  "98",
        "PresentDays":  14,
        "WeekendCIN":  2,
        "UID":  109,
        "COUT":  19,
        "Name":  "Razamashi",
        "Percent":  61,
        "CIN":  16
    },
    {
        "Badge":  "99",
        "PresentDays":  13,
        "WeekendCIN":  4,
        "UID":  110,
        "COUT":  20,
        "Name":  "Bilalhusain",
        "Percent":  57,
        "CIN":  18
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
        "Badge":  "101",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2424,
        "COUT":  0,
        "Name":  "Drmuhammadzubair",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "102",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  2425,
        "COUT":  1,
        "Name":  "Drfaisalhayat",
        "Percent":  35,
        "CIN":  10
    },
    {
        "Badge":  "103",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2426,
        "COUT":  0,
        "Name":  "Drhassanjalil",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "104",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2427,
        "COUT":  0,
        "Name":  "Drziyadiqbal",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "105",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  116,
        "COUT":  13,
        "Name":  "Muhib ullah",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "106",
        "PresentDays":  18,
        "WeekendCIN":  8,
        "UID":  117,
        "COUT":  26,
        "Name":  "Tahir khan",
        "Percent":  78,
        "CIN":  26
    },
    {
        "Badge":  "107",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  118,
        "COUT":  29,
        "Name":  "Ihsan ullah",
        "Percent":  65,
        "CIN":  17
    },
    {
        "Badge":  "108",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  2428,
        "COUT":  14,
        "Name":  "Sidramajid",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "109",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2429,
        "COUT":  3,
        "Name":  "Saleemmuhammad",
        "Percent":  17,
        "CIN":  4
    },
    {
        "Badge":  "110",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  121,
        "COUT":  0,
        "Name":  "Jahanzaib",
        "Percent":  48,
        "CIN":  14
    },
    {
        "Badge":  "111",
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  122,
        "COUT":  21,
        "Name":  "Zahir ullah shah",
        "Percent":  74,
        "CIN":  26
    },
    {
        "Badge":  "112",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2430,
        "COUT":  0,
        "Name":  "Drabdulwakilsherani",
        "Percent":  4,
        "CIN":  1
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
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  125,
        "COUT":  22,
        "Name":  "Akhtarhussan",
        "Percent":  70,
        "CIN":  23
    },
    {
        "Badge":  "115",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  126,
        "COUT":  0,
        "Name":  "Shama ayaz khan",
        "Percent":  13,
        "CIN":  4
    },
    {
        "Badge":  "116",
        "PresentDays":  20,
        "WeekendCIN":  5,
        "UID":  127,
        "COUT":  13,
        "Name":  "Bilal khan",
        "Percent":  87,
        "CIN":  25
    },
    {
        "Badge":  "117",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2431,
        "COUT":  0,
        "Name":  "Drnasirshakir",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "118",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  129,
        "COUT":  0,
        "Name":  "Munib khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "119",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2432,
        "COUT":  1,
        "Name":  "Samina",
        "Percent":  17,
        "CIN":  4
    },
    {
        "Badge":  "120",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2433,
        "COUT":  1,
        "Name":  "Afsheen",
        "Percent":  26,
        "CIN":  6
    },
    {
        "Badge":  "121",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2434,
        "COUT":  2,
        "Name":  "Shahidkhan",
        "Percent":  17,
        "CIN":  4
    },
    {
        "Badge":  "122",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  133,
        "COUT":  2,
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
        "Badge":  "124",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2435,
        "COUT":  0,
        "Name":  "124",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "127",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  138,
        "COUT":  15,
        "Name":  "Karamat ullah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "130",
        "PresentDays":  9,
        "WeekendCIN":  7,
        "UID":  141,
        "COUT":  14,
        "Name":  "Saqlainmushtaq",
        "Percent":  39,
        "CIN":  16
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
        "COUT":  4,
        "Name":  "Farmankhan",
        "Percent":  70,
        "CIN":  17
    },
    {
        "Badge":  "134",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  145,
        "COUT":  9,
        "Name":  "Qismatullahkhan",
        "Percent":  74,
        "CIN":  22
    },
    {
        "Badge":  "135",
        "PresentDays":  23,
        "WeekendCIN":  2,
        "UID":  146,
        "COUT":  19,
        "Name":  "Noorrahman",
        "Percent":  100,
        "CIN":  28
    },
    {
        "Badge":  "136",
        "PresentDays":  19,
        "WeekendCIN":  2,
        "UID":  147,
        "COUT":  10,
        "Name":  "Sajjadkamal",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "137",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  148,
        "COUT":  17,
        "Name":  "Faqirzaman",
        "Percent":  74,
        "CIN":  25
    },
    {
        "Badge":  "138",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  149,
        "COUT":  1,
        "Name":  "Ibrahimkhan",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "139",
        "PresentDays":  19,
        "WeekendCIN":  3,
        "UID":  150,
        "COUT":  16,
        "Name":  "Shoaib mansoor 1",
        "Percent":  83,
        "CIN":  26
    },
    {
        "Badge":  "140",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  151,
        "COUT":  7,
        "Name":  "Hazratwaseemjalalkhan",
        "Percent":  57,
        "CIN":  15
    },
    {
        "Badge":  "141",
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  152,
        "COUT":  19,
        "Name":  "Akramali",
        "Percent":  70,
        "CIN":  18
    },
    {
        "Badge":  "142",
        "PresentDays":  21,
        "WeekendCIN":  3,
        "UID":  153,
        "COUT":  11,
        "Name":  "Misbahullahshah",
        "Percent":  91,
        "CIN":  24
    },
    {
        "Badge":  "143",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  154,
        "COUT":  18,
        "Name":  "Mamtabazkhan",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "144",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  155,
        "COUT":  4,
        "Name":  "Asgharkhan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "145",
        "PresentDays":  19,
        "WeekendCIN":  1,
        "UID":  156,
        "COUT":  18,
        "Name":  "Naqibullahkhan",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "146",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2247,
        "COUT":  0,
        "Name":  "Rashidkhan",
        "Percent":  4,
        "CIN":  1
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
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  159,
        "COUT":  16,
        "Name":  "Muhammadsadiqkhan",
        "Percent":  70,
        "CIN":  18
    },
    {
        "Badge":  "149",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  160,
        "COUT":  30,
        "Name":  "Khanwalishah",
        "Percent":  43,
        "CIN":  13
    },
    {
        "Badge":  "150",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  161,
        "COUT":  7,
        "Name":  "Sharafatmasih",
        "Percent":  26,
        "CIN":  9
    },
    {
        "Badge":  "151",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  162,
        "COUT":  17,
        "Name":  "Jamshedanwar",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "153",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  164,
        "COUT":  8,
        "Name":  "Ajmalkhan",
        "Percent":  48,
        "CIN":  16
    },
    {
        "Badge":  "155",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  166,
        "COUT":  4,
        "Name":  "Shahid ullah khan",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "159",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2271,
        "COUT":  1,
        "Name":  "Hameedullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "163",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  174,
        "COUT":  7,
        "Name":  "Ulfat inayat",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "164",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  175,
        "COUT":  0,
        "Name":  "Shazia",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  20,
        "WeekendCIN":  6,
        "UID":  177,
        "COUT":  9,
        "Name":  "Shamshad",
        "Percent":  87,
        "CIN":  30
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
        "PresentDays":  16,
        "WeekendCIN":  8,
        "UID":  181,
        "COUT":  17,
        "Name":  "Anjaman ayaz",
        "Percent":  70,
        "CIN":  27
    },
    {
        "Badge":  "171",
        "PresentDays":  11,
        "WeekendCIN":  2,
        "UID":  182,
        "COUT":  8,
        "Name":  "Ashrafhussan",
        "Percent":  48,
        "CIN":  14
    },
    {
        "Badge":  "172",
        "PresentDays":  10,
        "WeekendCIN":  1,
        "UID":  183,
        "COUT":  0,
        "Name":  "Yasmeenbegum",
        "Percent":  43,
        "CIN":  11
    },
    {
        "Badge":  "173",
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  184,
        "COUT":  13,
        "Name":  "Sarfarazmashi",
        "Percent":  52,
        "CIN":  20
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
        "Percent":  26,
        "CIN":  9
    },
    {
        "Badge":  "176",
        "PresentDays":  13,
        "WeekendCIN":  2,
        "UID":  187,
        "COUT":  3,
        "Name":  "Khair Zuman",
        "Percent":  57,
        "CIN":  16
    },
    {
        "Badge":  "177",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  188,
        "COUT":  0,
        "Name":  "Hameed Ullah",
        "Percent":  30,
        "CIN":  7
    },
    {
        "Badge":  "179",
        "PresentDays":  20,
        "WeekendCIN":  0,
        "UID":  190,
        "COUT":  2,
        "Name":  "Zahid ullah shah",
        "Percent":  87,
        "CIN":  20
    },
    {
        "Badge":  "180",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  191,
        "COUT":  17,
        "Name":  "Fahad nazif",
        "Percent":  78,
        "CIN":  20
    },
    {
        "Badge":  "181",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  192,
        "COUT":  17,
        "Name":  "Asifullahkhan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "182",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  193,
        "COUT":  2,
        "Name":  "Noorislamzaman",
        "Percent":  17,
        "CIN":  6
    },
    {
        "Badge":  "183",
        "PresentDays":  19,
        "WeekendCIN":  6,
        "UID":  194,
        "COUT":  4,
        "Name":  "Liaqatmasih",
        "Percent":  83,
        "CIN":  27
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
        "PresentDays":  22,
        "WeekendCIN":  5,
        "UID":  197,
        "COUT":  13,
        "Name":  "Hameedabegum",
        "Percent":  96,
        "CIN":  36
    },
    {
        "Badge":  "188",
        "PresentDays":  11,
        "WeekendCIN":  1,
        "UID":  199,
        "COUT":  17,
        "Name":  "Arshada bibi",
        "Percent":  48,
        "CIN":  12
    },
    {
        "Badge":  "189",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  200,
        "COUT":  2,
        "Name":  "Nazmeena",
        "Percent":  35,
        "CIN":  8
    },
    {
        "Badge":  "190",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  201,
        "COUT":  0,
        "Name":  "Tehmina naz",
        "Percent":  39,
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
        "PresentDays":  7,
        "WeekendCIN":  5,
        "UID":  204,
        "COUT":  12,
        "Name":  "Kafayatullah",
        "Percent":  30,
        "CIN":  12
    },
    {
        "Badge":  "194",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  205,
        "COUT":  1,
        "Name":  "Rehanajabeen",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "195",
        "PresentDays":  20,
        "WeekendCIN":  8,
        "UID":  206,
        "COUT":  19,
        "Name":  "Aurjmandbanu",
        "Percent":  87,
        "CIN":  31
    },
    {
        "Badge":  "196",
        "PresentDays":  21,
        "WeekendCIN":  0,
        "UID":  207,
        "COUT":  15,
        "Name":  "Arsalankhan",
        "Percent":  91,
        "CIN":  23
    },
    {
        "Badge":  "197",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  208,
        "COUT":  19,
        "Name":  "Waheedullah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "198",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  209,
        "COUT":  6,
        "Name":  "Javedalikhan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "199",
        "PresentDays":  22,
        "WeekendCIN":  0,
        "UID":  210,
        "COUT":  15,
        "Name":  "Hikmatyar",
        "Percent":  96,
        "CIN":  24
    },
    {
        "Badge":  "200",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  211,
        "COUT":  1,
        "Name":  "Rizwanullah",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "205",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  216,
        "COUT":  4,
        "Name":  "Shakeela naz",
        "Percent":  70,
        "CIN":  18
    },
    {
        "Badge":  "206",
        "PresentDays":  18,
        "WeekendCIN":  4,
        "UID":  217,
        "COUT":  22,
        "Name":  "MZubair",
        "Percent":  78,
        "CIN":  24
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  220,
        "COUT":  0,
        "Name":  "Ibrarahmad",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "211",
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  222,
        "COUT":  0,
        "Name":  "Mirqadayaz",
        "Percent":  17,
        "CIN":  4
    },
    {
        "Badge":  "212",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  223,
        "COUT":  14,
        "Name":  "Naimatullahkhan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "213",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  224,
        "COUT":  1,
        "Name":  "Noor muhammad khan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "214",
        "PresentDays":  13,
        "WeekendCIN":  7,
        "UID":  225,
        "COUT":  13,
        "Name":  "Abidullahkhan",
        "Percent":  57,
        "CIN":  20
    },
    {
        "Badge":  "216",
        "PresentDays":  18,
        "WeekendCIN":  8,
        "UID":  227,
        "COUT":  21,
        "Name":  "Ishratbibi",
        "Percent":  78,
        "CIN":  26
    },
    {
        "Badge":  "218",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  229,
        "COUT":  2,
        "Name":  "Shafiullah",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "219",
        "PresentDays":  1,
        "WeekendCIN":  2,
        "UID":  230,
        "COUT":  2,
        "Name":  "Syadmumnawarshah",
        "Percent":  4,
        "CIN":  3
    },
    {
        "Badge":  "220",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  231,
        "COUT":  1,
        "Name":  "Ziaullah",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "223",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  234,
        "COUT":  17,
        "Name":  "Ziaullahkhan",
        "Percent":  78,
        "CIN":  19
    },
    {
        "Badge":  "224",
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  235,
        "COUT":  14,
        "Name":  "Nasirkhan",
        "Percent":  65,
        "CIN":  19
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  240,
        "COUT":  0,
        "Name":  "Seemabqureshi",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "229",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  241,
        "COUT":  16,
        "Name":  "Saidasgharshah",
        "Percent":  65,
        "CIN":  19
    },
    {
        "Badge":  "233",
        "PresentDays":  10,
        "WeekendCIN":  8,
        "UID":  245,
        "COUT":  10,
        "Name":  "Mushtaq khan",
        "Percent":  43,
        "CIN":  20
    },
    {
        "Badge":  "234",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  246,
        "COUT":  0,
        "Name":  "Irfankhan",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "235",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  247,
        "COUT":  0,
        "Name":  "Saidnawaz",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "236",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  248,
        "COUT":  0,
        "Name":  "Tahiralishah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "237",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  249,
        "COUT":  14,
        "Name":  "Shahroonkhan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "240",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  252,
        "COUT":  12,
        "Name":  "Sajjadtabassum",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "241",
        "PresentDays":  16,
        "WeekendCIN":  3,
        "UID":  253,
        "COUT":  8,
        "Name":  "Ejazahmed",
        "Percent":  70,
        "CIN":  22
    },
    {
        "Badge":  "242",
        "PresentDays":  17,
        "WeekendCIN":  3,
        "UID":  254,
        "COUT":  5,
        "Name":  "Mureedullah",
        "Percent":  74,
        "CIN":  20
    },
    {
        "Badge":  "243",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  255,
        "COUT":  1,
        "Name":  "Muhammadbaber",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "245",
        "PresentDays":  14,
        "WeekendCIN":  7,
        "UID":  257,
        "COUT":  0,
        "Name":  "Mohsin khan",
        "Percent":  61,
        "CIN":  21
    },
    {
        "Badge":  "246",
        "PresentDays":  17,
        "WeekendCIN":  3,
        "UID":  258,
        "COUT":  20,
        "Name":  "Abidullah",
        "Percent":  74,
        "CIN":  20
    },
    {
        "Badge":  "248",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  260,
        "COUT":  3,
        "Name":  "Saleemkhan",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "250",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  262,
        "COUT":  2,
        "Name":  "Arifullah",
        "Percent":  9,
        "CIN":  3
    },
    {
        "Badge":  "251",
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  263,
        "COUT":  19,
        "Name":  "Khair Ullah khan",
        "Percent":  13,
        "CIN":  7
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
        "PresentDays":  18,
        "WeekendCIN":  5,
        "UID":  266,
        "COUT":  19,
        "Name":  "Rahmatullah",
        "Percent":  78,
        "CIN":  23
    },
    {
        "Badge":  "255",
        "PresentDays":  22,
        "WeekendCIN":  4,
        "UID":  267,
        "COUT":  24,
        "Name":  "Abdulsabor",
        "Percent":  96,
        "CIN":  27
    },
    {
        "Badge":  "256",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  268,
        "COUT":  1,
        "Name":  "Aminullah",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "257",
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  269,
        "COUT":  6,
        "Name":  "Fahadkhan",
        "Percent":  74,
        "CIN":  18
    },
    {
        "Badge":  "258",
        "PresentDays":  8,
        "WeekendCIN":  3,
        "UID":  270,
        "COUT":  3,
        "Name":  "Rawazkhan",
        "Percent":  35,
        "CIN":  12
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
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  272,
        "COUT":  7,
        "Name":  "Amshidshah",
        "Percent":  48,
        "CIN":  13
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
        "PresentDays":  16,
        "WeekendCIN":  8,
        "UID":  276,
        "COUT":  1,
        "Name":  "Abdulghafar",
        "Percent":  70,
        "CIN":  25
    },
    {
        "Badge":  "265",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  277,
        "COUT":  14,
        "Name":  "Nasirurrehman",
        "Percent":  48,
        "CIN":  15
    },
    {
        "Badge":  "266",
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  278,
        "COUT":  17,
        "Name":  "Zahidullahkhan",
        "Percent":  52,
        "CIN":  16
    },
    {
        "Badge":  "267",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  279,
        "COUT":  0,
        "Name":  "Irfanullahkhan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "268",
        "PresentDays":  22,
        "WeekendCIN":  3,
        "UID":  280,
        "COUT":  14,
        "Name":  "Rasoolniazkhan",
        "Percent":  96,
        "CIN":  30
    },
    {
        "Badge":  "269",
        "PresentDays":  23,
        "WeekendCIN":  0,
        "UID":  281,
        "COUT":  9,
        "Name":  "Himayatullah",
        "Percent":  100,
        "CIN":  30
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
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  285,
        "COUT":  8,
        "Name":  "Faiqajabeen",
        "Percent":  30,
        "CIN":  7
    },
    {
        "Badge":  "274",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  286,
        "COUT":  5,
        "Name":  "Faiqajabeen",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "276",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  288,
        "COUT":  17,
        "Name":  "Sabirnawaz",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "278",
        "PresentDays":  20,
        "WeekendCIN":  4,
        "UID":  290,
        "COUT":  8,
        "Name":  "Wasimkhan",
        "Percent":  87,
        "CIN":  33
    },
    {
        "Badge":  "279",
        "PresentDays":  10,
        "WeekendCIN":  2,
        "UID":  291,
        "COUT":  10,
        "Name":  "Irfan ullah",
        "Percent":  43,
        "CIN":  12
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
        "PresentDays":  19,
        "WeekendCIN":  4,
        "UID":  294,
        "COUT":  22,
        "Name":  "Arifullahkhan",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "283",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  295,
        "COUT":  0,
        "Name":  "Sheralishah",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "284",
        "PresentDays":  14,
        "WeekendCIN":  5,
        "UID":  296,
        "COUT":  23,
        "Name":  "Nadeem",
        "Percent":  61,
        "CIN":  20
    },
    {
        "Badge":  "285",
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  297,
        "COUT":  11,
        "Name":  "Muhammadnaumankhan",
        "Percent":  35,
        "CIN":  12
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  299,
        "COUT":  0,
        "Name":  "Shahzebkhan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "289",
        "PresentDays":  21,
        "WeekendCIN":  5,
        "UID":  301,
        "COUT":  26,
        "Name":  "Shahidkhan",
        "Percent":  91,
        "CIN":  29
    },
    {
        "Badge":  "291",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  303,
        "COUT":  16,
        "Name":  "Muhammadashrafkhan",
        "Percent":  70,
        "CIN":  17
    },
    {
        "Badge":  "292",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  304,
        "COUT":  10,
        "Name":  "Jan wali khan",
        "Percent":  70,
        "CIN":  17
    },
    {
        "Badge":  "293",
        "PresentDays":  14,
        "WeekendCIN":  8,
        "UID":  305,
        "COUT":  22,
        "Name":  "Yousafkhan",
        "Percent":  61,
        "CIN":  22
    },
    {
        "Badge":  "294",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  306,
        "COUT":  14,
        "Name":  "Asmatullahkhan",
        "Percent":  78,
        "CIN":  21
    },
    {
        "Badge":  "295",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  307,
        "COUT":  0,
        "Name":  "Gullnadar",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "296",
        "PresentDays":  21,
        "WeekendCIN":  1,
        "UID":  308,
        "COUT":  19,
        "Name":  "Muhammadazizkhan",
        "Percent":  91,
        "CIN":  25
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  311,
        "COUT":  0,
        "Name":  "Ambernazneen",
        "Percent":  61,
        "CIN":  14
    },
    {
        "Badge":  "301",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  313,
        "COUT":  16,
        "Name":  "Safaidullah",
        "Percent":  70,
        "CIN":  22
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
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  315,
        "COUT":  0,
        "Name":  "Farmanullah",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "304",
        "PresentDays":  20,
        "WeekendCIN":  4,
        "UID":  316,
        "COUT":  24,
        "Name":  "Sajidkhan",
        "Percent":  87,
        "CIN":  26
    },
    {
        "Badge":  "305",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  317,
        "COUT":  7,
        "Name":  "Amirlaiqshah",
        "Percent":  74,
        "CIN":  24
    },
    {
        "Badge":  "306",
        "PresentDays":  19,
        "WeekendCIN":  0,
        "UID":  318,
        "COUT":  3,
        "Name":  "Naikamalkhan",
        "Percent":  83,
        "CIN":  19
    },
    {
        "Badge":  "307",
        "PresentDays":  7,
        "WeekendCIN":  2,
        "UID":  320,
        "COUT":  6,
        "Name":  "Muhammad ibrar",
        "Percent":  30,
        "CIN":  10
    },
    {
        "Badge":  "309",
        "PresentDays":  18,
        "WeekendCIN":  1,
        "UID":  322,
        "COUT":  18,
        "Name":  "Shakirullah",
        "Percent":  78,
        "CIN":  21
    },
    {
        "Badge":  "310",
        "PresentDays":  14,
        "WeekendCIN":  1,
        "UID":  323,
        "COUT":  17,
        "Name":  "Farid ullah khan",
        "Percent":  61,
        "CIN":  18
    },
    {
        "Badge":  "311",
        "PresentDays":  19,
        "WeekendCIN":  2,
        "UID":  324,
        "COUT":  26,
        "Name":  "Hashimkhan",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "312",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  325,
        "COUT":  0,
        "Name":  "Azadkhan",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  5,
        "WeekendCIN":  3,
        "UID":  333,
        "COUT":  8,
        "Name":  "Saleemjaved",
        "Percent":  22,
        "CIN":  8
    },
    {
        "Badge":  "322",
        "PresentDays":  14,
        "WeekendCIN":  6,
        "UID":  335,
        "COUT":  18,
        "Name":  "Hashamkhan",
        "Percent":  61,
        "CIN":  23
    },
    {
        "Badge":  "326",
        "PresentDays":  16,
        "WeekendCIN":  1,
        "UID":  339,
        "COUT":  12,
        "Name":  "DR YOUNAS NAZIR",
        "Percent":  70,
        "CIN":  18
    },
    {
        "Badge":  "327",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  340,
        "COUT":  14,
        "Name":  "Muhammadpervaiz",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "328",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  341,
        "COUT":  14,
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
        "PresentDays":  5,
        "WeekendCIN":  5,
        "UID":  345,
        "COUT":  1,
        "Name":  "Abdul wahab",
        "Percent":  22,
        "CIN":  10
    },
    {
        "Badge":  "331",
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  346,
        "COUT":  3,
        "Name":  "Shafiullah",
        "Percent":  13,
        "CIN":  4
    },
    {
        "Badge":  "333",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  348,
        "COUT":  1,
        "Name":  "Khuramhayat",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "339",
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  354,
        "COUT":  12,
        "Name":  "FahimUllah",
        "Percent":  52,
        "CIN":  16
    },
    {
        "Badge":  "340",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  355,
        "COUT":  0,
        "Name":  "Sharaz khan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "341",
        "PresentDays":  21,
        "WeekendCIN":  0,
        "UID":  356,
        "COUT":  15,
        "Name":  "Asmatullah",
        "Percent":  91,
        "CIN":  27
    },
    {
        "Badge":  "342",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  357,
        "COUT":  10,
        "Name":  "Wasimsujjad",
        "Percent":  52,
        "CIN":  13
    },
    {
        "Badge":  "343",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  358,
        "COUT":  23,
        "Name":  "Wahab khan",
        "Percent":  57,
        "CIN":  23
    },
    {
        "Badge":  "344",
        "PresentDays":  13,
        "WeekendCIN":  10,
        "UID":  359,
        "COUT":  20,
        "Name":  "Amjad khan",
        "Percent":  57,
        "CIN":  23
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
        "PresentDays":  4,
        "WeekendCIN":  4,
        "UID":  361,
        "COUT":  3,
        "Name":  "Umair shah",
        "Percent":  17,
        "CIN":  8
    },
    {
        "Badge":  "347",
        "PresentDays":  18,
        "WeekendCIN":  7,
        "UID":  362,
        "COUT":  18,
        "Name":  "Samiullah",
        "Percent":  78,
        "CIN":  28
    },
    {
        "Badge":  "348",
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  363,
        "COUT":  11,
        "Name":  "Javidkhan",
        "Percent":  39,
        "CIN":  13
    },
    {
        "Badge":  "352",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  367,
        "COUT":  21,
        "Name":  "Alam sharaz",
        "Percent":  74,
        "CIN":  24
    },
    {
        "Badge":  "353",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  368,
        "COUT":  14,
        "Name":  "Abdul wahab shah",
        "Percent":  48,
        "CIN":  15
    },
    {
        "Badge":  "354",
        "PresentDays":  18,
        "WeekendCIN":  1,
        "UID":  369,
        "COUT":  19,
        "Name":  "Shahin shah",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "356",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  371,
        "COUT":  0,
        "Name":  "356",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "357",
        "PresentDays":  19,
        "WeekendCIN":  3,
        "UID":  372,
        "COUT":  18,
        "Name":  "Fareeq nawaz",
        "Percent":  83,
        "CIN":  24
    },
    {
        "Badge":  "358",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  373,
        "COUT":  0,
        "Name":  "Raghib khan",
        "Percent":  65,
        "CIN":  16
    },
    {
        "Badge":  "359",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  374,
        "COUT":  28,
        "Name":  "Akram khan",
        "Percent":  48,
        "CIN":  21
    },
    {
        "Badge":  "360",
        "PresentDays":  21,
        "WeekendCIN":  3,
        "UID":  375,
        "COUT":  20,
        "Name":  "Wahee dullah",
        "Percent":  91,
        "CIN":  27
    },
    {
        "Badge":  "362",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  377,
        "COUT":  3,
        "Name":  "Imran khan",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "363",
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  378,
        "COUT":  6,
        "Name":  "Farooq khan",
        "Percent":  48,
        "CIN":  11
    },
    {
        "Badge":  "366",
        "PresentDays":  10,
        "WeekendCIN":  3,
        "UID":  381,
        "COUT":  9,
        "Name":  "Azmat Ali",
        "Percent":  43,
        "CIN":  14
    },
    {
        "Badge":  "367",
        "PresentDays":  18,
        "WeekendCIN":  4,
        "UID":  382,
        "COUT":  22,
        "Name":  "Farhat ullah",
        "Percent":  78,
        "CIN":  23
    },
    {
        "Badge":  "368",
        "PresentDays":  20,
        "WeekendCIN":  3,
        "UID":  383,
        "COUT":  0,
        "Name":  "Murad ali khan",
        "Percent":  87,
        "CIN":  23
    },
    {
        "Badge":  "370",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2357,
        "COUT":  0,
        "Name":  "Farhatullahkhan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "371",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  386,
        "COUT":  22,
        "Name":  "Asfandyar",
        "Percent":  52,
        "CIN":  19
    },
    {
        "Badge":  "372",
        "PresentDays":  10,
        "WeekendCIN":  8,
        "UID":  387,
        "COUT":  25,
        "Name":  "Mohib shah",
        "Percent":  43,
        "CIN":  30
    },
    {
        "Badge":  "373",
        "PresentDays":  12,
        "WeekendCIN":  3,
        "UID":  388,
        "COUT":  14,
        "Name":  "Zafranullahkhan",
        "Percent":  52,
        "CIN":  17
    },
    {
        "Badge":  "374",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  389,
        "COUT":  14,
        "Name":  "Shahabuddin",
        "Percent":  70,
        "CIN":  18
    },
    {
        "Badge":  "375",
        "PresentDays":  17,
        "WeekendCIN":  7,
        "UID":  390,
        "COUT":  17,
        "Name":  "Irfan ali  shah",
        "Percent":  74,
        "CIN":  25
    },
    {
        "Badge":  "381",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  396,
        "COUT":  2,
        "Name":  "Saidabdulwadood",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "382",
        "PresentDays":  22,
        "WeekendCIN":  1,
        "UID":  397,
        "COUT":  18,
        "Name":  "Arifullah",
        "Percent":  96,
        "CIN":  26
    },
    {
        "Badge":  "383",
        "PresentDays":  9,
        "WeekendCIN":  0,
        "UID":  398,
        "COUT":  12,
        "Name":  "Shafqatullahjan",
        "Percent":  39,
        "CIN":  9
    },
    {
        "Badge":  "386",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  2402,
        "COUT":  10,
        "Name":  "KhawarNazir",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "387",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  402,
        "COUT":  1,
        "Name":  "Abdulmajid2",
        "Percent":  65,
        "CIN":  15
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
        "PresentDays":  13,
        "WeekendCIN":  6,
        "UID":  407,
        "COUT":  5,
        "Name":  "Arslan khan SG",
        "Percent":  57,
        "CIN":  20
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
        "COUT":  7,
        "Name":  "Naseebrehman",
        "Percent":  70,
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
        "WeekendCIN":  2,
        "UID":  412,
        "COUT":  23,
        "Name":  "MR TAIMOOR SHAH",
        "Percent":  70,
        "CIN":  24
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
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  416,
        "COUT":  0,
        "Name":  "Sajidayazkhan",
        "Percent":  48,
        "CIN":  11
    },
    {
        "Badge":  "410",
        "PresentDays":  0,
        "WeekendCIN":  1,
        "UID":  425,
        "COUT":  1,
        "Name":  "Naumankhan",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "419",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  436,
        "COUT":  0,
        "Name":  "Drabulwahab",
        "Percent":  4,
        "CIN":  1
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
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  442,
        "COUT":  0,
        "Name":  "Drrizwanullah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "436",
        "PresentDays":  19,
        "WeekendCIN":  0,
        "UID":  1189,
        "COUT":  14,
        "Name":  "Hirayounis",
        "Percent":  83,
        "CIN":  25
    },
    {
        "Badge":  "444",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  461,
        "COUT":  15,
        "Name":  "Amanatalikhan",
        "Percent":  74,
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
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  474,
        "COUT":  8,
        "Name":  "Amirullah",
        "Percent":  74,
        "CIN":  18
    },
    {
        "Badge":  "458",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  475,
        "COUT":  0,
        "Name":  "458",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "462",
        "PresentDays":  12,
        "WeekendCIN":  2,
        "UID":  555,
        "COUT":  14,
        "Name":  "Naeem Ullah",
        "Percent":  52,
        "CIN":  14
    },
    {
        "Badge":  "513",
        "PresentDays":  12,
        "WeekendCIN":  6,
        "UID":  629,
        "COUT":  17,
        "Name":  "MATI ULLAH KHAN",
        "Percent":  52,
        "CIN":  18
    },
    {
        "Badge":  "523",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  639,
        "COUT":  1,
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
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  659,
        "COUT":  18,
        "Name":  "Maab",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "567",
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  697,
        "COUT":  16,
        "Name":  "Rafiullah",
        "Percent":  65,
        "CIN":  17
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
        "WeekendCIN":  5,
        "UID":  750,
        "COUT":  10,
        "Name":  "IZHAR HUSSAIN",
        "Percent":  39,
        "CIN":  14
    },
    {
        "Badge":  "629",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  762,
        "COUT":  7,
        "Name":  "MUHAMMAD YAHYA HAROON S",
        "Percent":  43,
        "CIN":  18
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
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  826,
        "COUT":  1,
        "Name":  "Nazidullah Khan",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "676",
        "PresentDays":  21,
        "WeekendCIN":  2,
        "UID":  835,
        "COUT":  17,
        "Name":  "MR. YASEEN ULLAH KHAN",
        "Percent":  91,
        "CIN":  25
    },
    {
        "Badge":  "690",
        "PresentDays":  17,
        "WeekendCIN":  7,
        "UID":  852,
        "COUT":  24,
        "Name":  "Zafer Ahmed Qureshi",
        "Percent":  74,
        "CIN":  24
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
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  927,
        "COUT":  3,
        "Name":  "Zia ur Rahman",
        "Percent":  61,
        "CIN":  14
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
        "PresentDays":  20,
        "WeekendCIN":  2,
        "UID":  974,
        "COUT":  16,
        "Name":  "rasool badshah",
        "Percent":  87,
        "CIN":  23
    },
    {
        "Badge":  "794",
        "PresentDays":  22,
        "WeekendCIN":  1,
        "UID":  977,
        "COUT":  20,
        "Name":  "abid ullah khan",
        "Percent":  96,
        "CIN":  24
    },
    {
        "Badge":  "795",
        "PresentDays":  19,
        "WeekendCIN":  0,
        "UID":  978,
        "COUT":  21,
        "Name":  "Asmat ullah",
        "Percent":  83,
        "CIN":  24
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
        "PresentDays":  1,
        "WeekendCIN":  2,
        "UID":  991,
        "COUT":  1,
        "Name":  "Alam Sheraz",
        "Percent":  4,
        "CIN":  3
    },
    {
        "Badge":  "813",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  992,
        "COUT":  24,
        "Name":  "Hameed Ullah shah",
        "Percent":  74,
        "CIN":  25
    },
    {
        "Badge":  "815",
        "PresentDays":  4,
        "WeekendCIN":  1,
        "UID":  994,
        "COUT":  3,
        "Name":  "Farman Ullah Khan",
        "Percent":  17,
        "CIN":  6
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
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  1008,
        "COUT":  24,
        "Name":  "Junaid Khan",
        "Percent":  74,
        "CIN":  28
    },
    {
        "Badge":  "861",
        "PresentDays":  20,
        "WeekendCIN":  4,
        "UID":  1009,
        "COUT":  15,
        "Name":  "Zahid Ullah",
        "Percent":  87,
        "CIN":  30
    },
    {
        "Badge":  "862",
        "PresentDays":  13,
        "WeekendCIN":  9,
        "UID":  1010,
        "COUT":  16,
        "Name":  "Saeed Khan",
        "Percent":  57,
        "CIN":  28
    },
    {
        "Badge":  "882",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2373,
        "COUT":  1,
        "Name":  "Muhammadshoaib",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "915",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1151,
        "COUT":  0,
        "Name":  "Gulbaz",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  20,
        "WeekendCIN":  1,
        "UID":  1169,
        "COUT":  3,
        "Name":  "Habibullah",
        "Percent":  87,
        "CIN":  21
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
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  1193,
        "COUT":  2,
        "Name":  "Jabirahmad",
        "Percent":  13,
        "CIN":  4
    },
    {
        "Badge":  "958",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  1195,
        "COUT":  13,
        "Name":  "Saminanazli",
        "Percent":  70,
        "CIN":  22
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
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  506,
        "COUT":  1,
        "Name":  "AZIZ ALI",
        "Percent":  74,
        "CIN":  25
    },
    {
        "Badge":  "982",
        "PresentDays":  11,
        "WeekendCIN":  7,
        "UID":  1026,
        "COUT":  28,
        "Name":  "Akram Khan",
        "Percent":  48,
        "CIN":  21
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
        "WeekendCIN":  5,
        "UID":  1200,
        "COUT":  8,
        "Name":  "Muhammad israr khan",
        "Percent":  52,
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
        "PresentDays":  21,
        "WeekendCIN":  4,
        "UID":  1042,
        "COUT":  23,
        "Name":  "Fayaz 2",
        "Percent":  91,
        "CIN":  28
    },
    {
        "Badge":  "1017",
        "PresentDays":  15,
        "WeekendCIN":  7,
        "UID":  510,
        "COUT":  20,
        "Name":  "Farman Ullah Khan",
        "Percent":  65,
        "CIN":  29
    },
    {
        "Badge":  "1023",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1047,
        "COUT":  12,
        "Name":  "Farooq Khan",
        "Percent":  30,
        "CIN":  7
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
        "COUT":  1,
        "Name":  "Safid Ullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1096",
        "PresentDays":  14,
        "WeekendCIN":  6,
        "UID":  1060,
        "COUT":  23,
        "Name":  "Abdul Wahab Shah",
        "Percent":  61,
        "CIN":  23
    },
    {
        "Badge":  "1097",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  528,
        "COUT":  0,
        "Name":  "Shakir Ullah Khan",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1101",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  530,
        "COUT":  14,
        "Name":  "Rast Ali",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1102",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  531,
        "COUT":  0,
        "Name":  "Rafi Ullah Khan",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "1115",
        "PresentDays":  6,
        "WeekendCIN":  3,
        "UID":  805,
        "COUT":  0,
        "Name":  "Rehmat Shah",
        "Percent":  26,
        "CIN":  9
    },
    {
        "Badge":  "1124",
        "PresentDays":  18,
        "WeekendCIN":  1,
        "UID":  483,
        "COUT":  15,
        "Name":  "Hidayatullah",
        "Percent":  78,
        "CIN":  26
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
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  812,
        "COUT":  16,
        "Name":  "Zia Ullah Khan",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "1143",
        "PresentDays":  15,
        "WeekendCIN":  9,
        "UID":  453,
        "COUT":  13,
        "Name":  "Umar rahman",
        "Percent":  65,
        "CIN":  31
    },
    {
        "Badge":  "1145",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  605,
        "COUT":  14,
        "Name":  "Haroonrashid",
        "Percent":  78,
        "CIN":  21
    },
    {
        "Badge":  "1152",
        "PresentDays":  18,
        "WeekendCIN":  7,
        "UID":  816,
        "COUT":  13,
        "Name":  "Shafi Ullah",
        "Percent":  78,
        "CIN":  33
    },
    {
        "Badge":  "1155",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  536,
        "COUT":  1,
        "Name":  "1155",
        "Percent":  9,
        "CIN":  2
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
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  1203,
        "COUT":  2,
        "Name":  "Sana patras",
        "Percent":  43,
        "CIN":  16
    },
    {
        "Badge":  "1174",
        "PresentDays":  23,
        "WeekendCIN":  1,
        "UID":  1205,
        "COUT":  22,
        "Name":  "Aiman Yasmeen",
        "Percent":  100,
        "CIN":  26
    },
    {
        "Badge":  "1175",
        "PresentDays":  9,
        "WeekendCIN":  5,
        "UID":  1206,
        "COUT":  2,
        "Name":  "Samrad begum",
        "Percent":  39,
        "CIN":  14
    },
    {
        "Badge":  "1177",
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1208,
        "COUT":  2,
        "Name":  "Asim zaman",
        "Percent":  30,
        "CIN":  8
    },
    {
        "Badge":  "1178",
        "PresentDays":  12,
        "WeekendCIN":  4,
        "UID":  1209,
        "COUT":  16,
        "Name":  "Kashifullah",
        "Percent":  52,
        "CIN":  17
    },
    {
        "Badge":  "1180",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  1211,
        "COUT":  12,
        "Name":  "Zakir Ullah",
        "Percent":  48,
        "CIN":  17
    },
    {
        "Badge":  "1181",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  1212,
        "COUT":  5,
        "Name":  "Touqeer Zia",
        "Percent":  43,
        "CIN":  16
    },
    {
        "Badge":  "1182",
        "PresentDays":  9,
        "WeekendCIN":  4,
        "UID":  1213,
        "COUT":  2,
        "Name":  "1182",
        "Percent":  39,
        "CIN":  13
    },
    {
        "Badge":  "1184",
        "PresentDays":  16,
        "WeekendCIN":  3,
        "UID":  1215,
        "COUT":  2,
        "Name":  "1184",
        "Percent":  70,
        "CIN":  19
    },
    {
        "Badge":  "1187",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1218,
        "COUT":  15,
        "Name":  "Mushtaqahmad",
        "Percent":  48,
        "CIN":  15
    },
    {
        "Badge":  "1190",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1221,
        "COUT":  0,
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
        "PresentDays":  15,
        "WeekendCIN":  6,
        "UID":  1224,
        "COUT":  18,
        "Name":  "Rahat ali",
        "Percent":  65,
        "CIN":  24
    },
    {
        "Badge":  "1194",
        "PresentDays":  12,
        "WeekendCIN":  4,
        "UID":  1225,
        "COUT":  13,
        "Name":  "Inamullah",
        "Percent":  52,
        "CIN":  17
    },
    {
        "Badge":  "1202",
        "PresentDays":  17,
        "WeekendCIN":  2,
        "UID":  1260,
        "COUT":  20,
        "Name":  "1202",
        "Percent":  74,
        "CIN":  22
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
        "PresentDays":  20,
        "WeekendCIN":  3,
        "UID":  1270,
        "COUT":  2,
        "Name":  "Hidayatullahkhan",
        "Percent":  87,
        "CIN":  23
    },
    {
        "Badge":  "1213",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1271,
        "COUT":  16,
        "Name":  "Akhtarniaz",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1214",
        "PresentDays":  6,
        "WeekendCIN":  8,
        "UID":  1272,
        "COUT":  1,
        "Name":  "Tariq Aziz",
        "Percent":  26,
        "CIN":  15
    },
    {
        "Badge":  "1223",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1289,
        "COUT":  9,
        "Name":  "Inamullah",
        "Percent":  70,
        "CIN":  18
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
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  1291,
        "COUT":  4,
        "Name":  "Salma",
        "Percent":  17,
        "CIN":  6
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
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  1293,
        "COUT":  11,
        "Name":  "Sawerabibi",
        "Percent":  61,
        "CIN":  22
    },
    {
        "Badge":  "1228",
        "PresentDays":  18,
        "WeekendCIN":  1,
        "UID":  1294,
        "COUT":  15,
        "Name":  "Akramullah",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "1229",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1295,
        "COUT":  0,
        "Name":  "Rafiullah",
        "Percent":  0,
        "CIN":  0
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
        "PresentDays":  18,
        "WeekendCIN":  2,
        "UID":  1297,
        "COUT":  22,
        "Name":  "Haroonrashid",
        "Percent":  78,
        "CIN":  20
    },
    {
        "Badge":  "1232",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  1298,
        "COUT":  4,
        "Name":  "Azeemullah",
        "Percent":  65,
        "CIN":  16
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
        "WeekendCIN":  6,
        "UID":  1301,
        "COUT":  21,
        "Name":  "Gul chaman",
        "Percent":  52,
        "CIN":  18
    },
    {
        "Badge":  "1237",
        "PresentDays":  13,
        "WeekendCIN":  7,
        "UID":  1303,
        "COUT":  15,
        "Name":  "Zia muhammad",
        "Percent":  57,
        "CIN":  20
    },
    {
        "Badge":  "1239",
        "PresentDays":  18,
        "WeekendCIN":  7,
        "UID":  1305,
        "COUT":  4,
        "Name":  "Seloon",
        "Percent":  78,
        "CIN":  25
    },
    {
        "Badge":  "1240",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1306,
        "COUT":  0,
        "Name":  "Saminashaheen",
        "Percent":  65,
        "CIN":  15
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
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  1311,
        "COUT":  3,
        "Name":  "Saima majeed",
        "Percent":  17,
        "CIN":  7
    },
    {
        "Badge":  "1246",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1312,
        "COUT":  1,
        "Name":  "Khushnood",
        "Percent":  65,
        "CIN":  15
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
        "PresentDays":  17,
        "WeekendCIN":  2,
        "UID":  1329,
        "COUT":  11,
        "Name":  "Shahzeb",
        "Percent":  74,
        "CIN":  23
    },
    {
        "Badge":  "1252",
        "PresentDays":  9,
        "WeekendCIN":  1,
        "UID":  1330,
        "COUT":  2,
        "Name":  "Shoaibkhan",
        "Percent":  39,
        "CIN":  10
    },
    {
        "Badge":  "1253",
        "PresentDays":  7,
        "WeekendCIN":  4,
        "UID":  1331,
        "COUT":  8,
        "Name":  "Tariq khan",
        "Percent":  30,
        "CIN":  12
    },
    {
        "Badge":  "1254",
        "PresentDays":  18,
        "WeekendCIN":  10,
        "UID":  1332,
        "COUT":  14,
        "Name":  "Muhammad ishfaq",
        "Percent":  78,
        "CIN":  38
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
        "PresentDays":  3,
        "WeekendCIN":  1,
        "UID":  1336,
        "COUT":  4,
        "Name":  "Amta zaro",
        "Percent":  13,
        "CIN":  4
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1314,
        "COUT":  12,
        "Name":  "Nazmeena",
        "Percent":  57,
        "CIN":  16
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
        "PresentDays":  7,
        "WeekendCIN":  1,
        "UID":  1338,
        "COUT":  10,
        "Name":  "Wasimnawaz",
        "Percent":  30,
        "CIN":  12
    },
    {
        "Badge":  "1263",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1341,
        "COUT":  3,
        "Name":  "Shayankhan",
        "Percent":  30,
        "CIN":  7
    },
    {
        "Badge":  "1264",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  1342,
        "COUT":  3,
        "Name":  "Pirmuhammadzubair",
        "Percent":  9,
        "CIN":  3
    },
    {
        "Badge":  "1267",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1345,
        "COUT":  15,
        "Name":  "Qayyumullah",
        "Percent":  74,
        "CIN":  19
    },
    {
        "Badge":  "1268",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  1346,
        "COUT":  11,
        "Name":  "Rafia",
        "Percent":  17,
        "CIN":  6
    },
    {
        "Badge":  "1270",
        "PresentDays":  20,
        "WeekendCIN":  0,
        "UID":  1316,
        "COUT":  14,
        "Name":  "Dil Nazeera",
        "Percent":  87,
        "CIN":  26
    },
    {
        "Badge":  "1271",
        "PresentDays":  22,
        "WeekendCIN":  0,
        "UID":  1317,
        "COUT":  14,
        "Name":  "Shaziakarim",
        "Percent":  96,
        "CIN":  30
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1348,
        "COUT":  5,
        "Name":  "Wasif ullah shah",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "1274",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1349,
        "COUT":  3,
        "Name":  "Suhrabkhan",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1275",
        "PresentDays":  22,
        "WeekendCIN":  2,
        "UID":  1350,
        "COUT":  16,
        "Name":  "Mir shahzadi",
        "Percent":  96,
        "CIN":  29
    },
    {
        "Badge":  "1276",
        "PresentDays":  14,
        "WeekendCIN":  4,
        "UID":  1351,
        "COUT":  4,
        "Name":  "Drraza",
        "Percent":  61,
        "CIN":  31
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
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1353,
        "COUT":  1,
        "Name":  "Drwasimsajjad",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1279",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1354,
        "COUT":  2,
        "Name":  "Drasadullahkhan",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "1280",
        "PresentDays":  20,
        "WeekendCIN":  3,
        "UID":  1355,
        "COUT":  23,
        "Name":  "Hafizullahkhan",
        "Percent":  87,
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
        "PresentDays":  9,
        "WeekendCIN":  2,
        "UID":  1321,
        "COUT":  12,
        "Name":  "Tabdeela",
        "Percent":  39,
        "CIN":  11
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
        "WeekendCIN":  6,
        "UID":  1325,
        "COUT":  18,
        "Name":  "Fatima mansoom",
        "Percent":  74,
        "CIN":  23
    },
    {
        "Badge":  "1291",
        "PresentDays":  1,
        "WeekendCIN":  1,
        "UID":  1359,
        "COUT":  0,
        "Name":  "Abbasali",
        "Percent":  4,
        "CIN":  2
    },
    {
        "Badge":  "1292",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1360,
        "COUT":  1,
        "Name":  "Drmfarooq",
        "Percent":  74,
        "CIN":  18
    },
    {
        "Badge":  "1293",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1361,
        "COUT":  4,
        "Name":  "Abdulbari",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1294",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1362,
        "COUT":  3,
        "Name":  "Drattaullah",
        "Percent":  61,
        "CIN":  14
    },
    {
        "Badge":  "1295",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1363,
        "COUT":  16,
        "Name":  "Wakilnawaz",
        "Percent":  78,
        "CIN":  19
    },
    {
        "Badge":  "1297",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1365,
        "COUT":  0,
        "Name":  "Drtahirullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1298",
        "PresentDays":  15,
        "WeekendCIN":  1,
        "UID":  1366,
        "COUT":  3,
        "Name":  "Drnafidullahkhan",
        "Percent":  65,
        "CIN":  17
    },
    {
        "Badge":  "1299",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1367,
        "COUT":  0,
        "Name":  "Drmuhammadshoib",
        "Percent":  78,
        "CIN":  18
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1371,
        "COUT":  0,
        "Name":  "Drsosanzarif",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1304",
        "PresentDays":  16,
        "WeekendCIN":  0,
        "UID":  1372,
        "COUT":  3,
        "Name":  "Sahibrehman",
        "Percent":  70,
        "CIN":  16
    },
    {
        "Badge":  "1305",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1373,
        "COUT":  6,
        "Name":  "Khaliqnoor",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1306",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1374,
        "COUT":  4,
        "Name":  "Khaliqnoor",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "1308",
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  1376,
        "COUT":  16,
        "Name":  "Basraj",
        "Percent":  70,
        "CIN":  21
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
        "WeekendCIN":  1,
        "UID":  1381,
        "COUT":  0,
        "Name":  "Adilashraf",
        "Percent":  0,
        "CIN":  1
    },
    {
        "Badge":  "1314",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1382,
        "COUT":  1,
        "Name":  "Drinayatullah",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "1315",
        "PresentDays":  2,
        "WeekendCIN":  1,
        "UID":  1383,
        "COUT":  3,
        "Name":  "Naseerkhan",
        "Percent":  9,
        "CIN":  3
    },
    {
        "Badge":  "1316",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1384,
        "COUT":  0,
        "Name":  "Drsajjad",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1317",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1385,
        "COUT":  10,
        "Name":  "Drshamsuddin",
        "Percent":  43,
        "CIN":  10
    },
    {
        "Badge":  "1323",
        "PresentDays":  8,
        "WeekendCIN":  0,
        "UID":  1391,
        "COUT":  0,
        "Name":  "Drainullah",
        "Percent":  35,
        "CIN":  8
    },
    {
        "Badge":  "1327",
        "PresentDays":  21,
        "WeekendCIN":  0,
        "UID":  1395,
        "COUT":  21,
        "Name":  "Zeeshankhan",
        "Percent":  91,
        "CIN":  22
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
        "PresentDays":  19,
        "WeekendCIN":  1,
        "UID":  1411,
        "COUT":  22,
        "Name":  "Umerzamankhan",
        "Percent":  83,
        "CIN":  23
    },
    {
        "Badge":  "1348",
        "PresentDays":  5,
        "WeekendCIN":  1,
        "UID":  1416,
        "COUT":  8,
        "Name":  "Drfaizalikhan",
        "Percent":  22,
        "CIN":  7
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
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1425,
        "COUT":  0,
        "Name":  "Dranwarkamal",
        "Percent":  13,
        "CIN":  3
    },
    {
        "Badge":  "1363",
        "PresentDays":  19,
        "WeekendCIN":  0,
        "UID":  1431,
        "COUT":  9,
        "Name":  "Farmanullahkhan",
        "Percent":  83,
        "CIN":  21
    },
    {
        "Badge":  "1365",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1434,
        "COUT":  0,
        "Name":  "Sharinzaman",
        "Percent":  43,
        "CIN":  10
    },
    {
        "Badge":  "1367",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  1436,
        "COUT":  0,
        "Name":  "Drmirfanwazir",
        "Percent":  43,
        "CIN":  10
    },
    {
        "Badge":  "1368",
        "PresentDays":  4,
        "WeekendCIN":  2,
        "UID":  1437,
        "COUT":  0,
        "Name":  "Yasmeen begum",
        "Percent":  17,
        "CIN":  6
    },
    {
        "Badge":  "1369",
        "PresentDays":  12,
        "WeekendCIN":  6,
        "UID":  1438,
        "COUT":  5,
        "Name":  "Habibullah",
        "Percent":  52,
        "CIN":  20
    },
    {
        "Badge":  "1370",
        "PresentDays":  18,
        "WeekendCIN":  3,
        "UID":  1439,
        "COUT":  18,
        "Name":  "Yasmeendai",
        "Percent":  78,
        "CIN":  25
    },
    {
        "Badge":  "1371",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1440,
        "COUT":  4,
        "Name":  "Shafiullahkhan",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "1375",
        "PresentDays":  21,
        "WeekendCIN":  8,
        "UID":  1444,
        "COUT":  26,
        "Name":  "Haseebullah",
        "Percent":  91,
        "CIN":  31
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1455,
        "COUT":  0,
        "Name":  "Rahmanullah",
        "Percent":  4,
        "CIN":  1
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
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  1467,
        "COUT":  22,
        "Name":  "Syedgulkhan",
        "Percent":  65,
        "CIN":  17
    },
    {
        "Badge":  "1400",
        "PresentDays":  19,
        "WeekendCIN":  5,
        "UID":  1469,
        "COUT":  12,
        "Name":  "Ramen",
        "Percent":  83,
        "CIN":  26
    },
    {
        "Badge":  "1405",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1474,
        "COUT":  3,
        "Name":  "asifmasih",
        "Percent":  52,
        "CIN":  12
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
        "PresentDays":  16,
        "WeekendCIN":  9,
        "UID":  1479,
        "COUT":  19,
        "Name":  "Shabir mahmood shah",
        "Percent":  70,
        "CIN":  28
    },
    {
        "Badge":  "1412",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1481,
        "COUT":  1,
        "Name":  "Drmuhammadbilalal",
        "Percent":  57,
        "CIN":  13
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1491,
        "COUT":  0,
        "Name":  "Yasinullahkhan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "1423",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1492,
        "COUT":  0,
        "Name":  "Alizaman",
        "Percent":  13,
        "CIN":  3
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
        "PresentDays":  17,
        "WeekendCIN":  1,
        "UID":  429,
        "COUT":  17,
        "Name":  "MR FARASH ALI SHAH",
        "Percent":  74,
        "CIN":  20
    },
    {
        "Badge":  "1453",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1182,
        "COUT":  0,
        "Name":  "Kamran Khan",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "1457",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2258,
        "COUT":  1,
        "Name":  "Saadullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1458",
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1496,
        "COUT":  3,
        "Name":  "Masadfarooq",
        "Percent":  22,
        "CIN":  6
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
        "PresentDays":  11,
        "WeekendCIN":  0,
        "UID":  1500,
        "COUT":  0,
        "Name":  "Muhammadwakilshah",
        "Percent":  48,
        "CIN":  11
    },
    {
        "Badge":  "1463",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1501,
        "COUT":  9,
        "Name":  "Shama naz babar",
        "Percent":  39,
        "CIN":  13
    },
    {
        "Badge":  "1464",
        "PresentDays":  15,
        "WeekendCIN":  4,
        "UID":  1502,
        "COUT":  22,
        "Name":  "Amirali",
        "Percent":  65,
        "CIN":  20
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
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1506,
        "COUT":  2,
        "Name":  "Umairkhan",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "1470",
        "PresentDays":  10,
        "WeekendCIN":  8,
        "UID":  1509,
        "COUT":  15,
        "Name":  "Kashifhamid",
        "Percent":  43,
        "CIN":  19
    },
    {
        "Badge":  "1476",
        "PresentDays":  20,
        "WeekendCIN":  5,
        "UID":  1515,
        "COUT":  22,
        "Name":  "Ikramullahkhan",
        "Percent":  87,
        "CIN":  26
    },
    {
        "Badge":  "1477",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1516,
        "COUT":  6,
        "Name":  "Mominshah",
        "Percent":  78,
        "CIN":  20
    },
    {
        "Badge":  "1488",
        "PresentDays":  20,
        "WeekendCIN":  5,
        "UID":  1528,
        "COUT":  22,
        "Name":  "Farhangul",
        "Percent":  87,
        "CIN":  28
    },
    {
        "Badge":  "1489",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  1529,
        "COUT":  11,
        "Name":  "Mudassirkhan",
        "Percent":  74,
        "CIN":  22
    },
    {
        "Badge":  "1492",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1531,
        "COUT":  2,
        "Name":  "Tasmia robi",
        "Percent":  13,
        "CIN":  3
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
        "WeekendCIN":  1,
        "UID":  1539,
        "COUT":  0,
        "Name":  "Drmuhammadsiaf",
        "Percent":  0,
        "CIN":  1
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
        "PresentDays":  14,
        "WeekendCIN":  1,
        "UID":  1563,
        "COUT":  11,
        "Name":  "Asfandyarkhan",
        "Percent":  61,
        "CIN":  17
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
        "PresentDays":  8,
        "WeekendCIN":  4,
        "UID":  1677,
        "COUT":  2,
        "Name":  "Irshadahmad",
        "Percent":  35,
        "CIN":  12
    },
    {
        "Badge":  "1551",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1720,
        "COUT":  0,
        "Name":  "Shabana",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "1553",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1744,
        "COUT":  8,
        "Name":  "Arifullah",
        "Percent":  65,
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1747,
        "COUT":  0,
        "Name":  "Inamullah",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1558",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2262,
        "COUT":  0,
        "Name":  "Fahadsaeed",
        "Percent":  13,
        "CIN":  4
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
        "PresentDays":  3,
        "WeekendCIN":  2,
        "UID":  1753,
        "COUT":  2,
        "Name":  "Sidra",
        "Percent":  13,
        "CIN":  5
    },
    {
        "Badge":  "1563",
        "PresentDays":  13,
        "WeekendCIN":  0,
        "UID":  1755,
        "COUT":  3,
        "Name":  "Sumayya",
        "Percent":  57,
        "CIN":  13
    },
    {
        "Badge":  "1564",
        "PresentDays":  13,
        "WeekendCIN":  1,
        "UID":  1756,
        "COUT":  0,
        "Name":  "Najibullah",
        "Percent":  57,
        "CIN":  14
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
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  1750,
        "COUT":  19,
        "Name":  "Muhammad zubair khan",
        "Percent":  70,
        "CIN":  23
    },
    {
        "Badge":  "1581",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1772,
        "COUT":  0,
        "Name":  "Ikramullah",
        "Percent":  9,
        "CIN":  2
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
        "PresentDays":  17,
        "WeekendCIN":  8,
        "UID":  1777,
        "COUT":  19,
        "Name":  "Hafiz Ullah",
        "Percent":  74,
        "CIN":  28
    },
    {
        "Badge":  "1587",
        "PresentDays":  7,
        "WeekendCIN":  0,
        "UID":  1778,
        "COUT":  12,
        "Name":  "Hafeezurrehman",
        "Percent":  30,
        "CIN":  8
    },
    {
        "Badge":  "1588",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1595,
        "COUT":  0,
        "Name":  "Noornabi",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1590",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  1799,
        "COUT":  10,
        "Name":  "Tufailnawaz",
        "Percent":  39,
        "CIN":  12
    },
    {
        "Badge":  "1591",
        "PresentDays":  18,
        "WeekendCIN":  2,
        "UID":  1800,
        "COUT":  10,
        "Name":  "Dilfarazkhan",
        "Percent":  78,
        "CIN":  24
    },
    {
        "Badge":  "1593",
        "PresentDays":  21,
        "WeekendCIN":  6,
        "UID":  1804,
        "COUT":  7,
        "Name":  "Nasibullahkhan",
        "Percent":  91,
        "CIN":  27
    },
    {
        "Badge":  "1594",
        "PresentDays":  13,
        "WeekendCIN":  5,
        "UID":  1805,
        "COUT":  14,
        "Name":  "Iqtidar khan",
        "Percent":  57,
        "CIN":  19
    },
    {
        "Badge":  "1595",
        "PresentDays":  18,
        "WeekendCIN":  3,
        "UID":  1806,
        "COUT":  18,
        "Name":  "M shoaib 2",
        "Percent":  78,
        "CIN":  22
    },
    {
        "Badge":  "1596",
        "PresentDays":  12,
        "WeekendCIN":  4,
        "UID":  1807,
        "COUT":  10,
        "Name":  "Zia ul islam",
        "Percent":  52,
        "CIN":  17
    },
    {
        "Badge":  "1597",
        "PresentDays":  10,
        "WeekendCIN":  4,
        "UID":  1808,
        "COUT":  11,
        "Name":  "Amjadalikhan",
        "Percent":  43,
        "CIN":  16
    },
    {
        "Badge":  "1598",
        "PresentDays":  15,
        "WeekendCIN":  5,
        "UID":  1809,
        "COUT":  14,
        "Name":  "Ilyaskhan",
        "Percent":  65,
        "CIN":  24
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
        "PresentDays":  21,
        "WeekendCIN":  1,
        "UID":  1636,
        "COUT":  1,
        "Name":  "Dr Najid khan",
        "Percent":  91,
        "CIN":  22
    },
    {
        "Badge":  "1614",
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1637,
        "COUT":  0,
        "Name":  "Misbahullah",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1615",
        "PresentDays":  20,
        "WeekendCIN":  0,
        "UID":  1638,
        "COUT":  0,
        "Name":  "Muhammadmehmood",
        "Percent":  87,
        "CIN":  20
    },
    {
        "Badge":  "1616",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1639,
        "COUT":  1,
        "Name":  "Muhammadbilal",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1619",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1642,
        "COUT":  0,
        "Name":  "Shafqatullahshah",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "1626",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1650,
        "COUT":  0,
        "Name":  "Masudurrehman",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "1630",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  1656,
        "COUT":  11,
        "Name":  "Safina muhammad",
        "Percent":  43,
        "CIN":  17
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
        "PresentDays":  20,
        "WeekendCIN":  0,
        "UID":  1831,
        "COUT":  11,
        "Name":  "Busnaz",
        "Percent":  87,
        "CIN":  30
    },
    {
        "Badge":  "1638",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  1832,
        "COUT":  12,
        "Name":  "1638",
        "Percent":  74,
        "CIN":  23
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
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  1841,
        "COUT":  0,
        "Name":  "Drmohiburrahman",
        "Percent":  4,
        "CIN":  1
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  1854,
        "COUT":  17,
        "Name":  "Waqaranwar",
        "Percent":  65,
        "CIN":  16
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
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1868,
        "COUT":  0,
        "Name":  "Maryana",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1675",
        "PresentDays":  20,
        "WeekendCIN":  4,
        "UID":  1869,
        "COUT":  16,
        "Name":  "Afsheen",
        "Percent":  87,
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
        "PresentDays":  1,
        "WeekendCIN":  1,
        "UID":  1871,
        "COUT":  1,
        "Name":  "Amnaashraf",
        "Percent":  4,
        "CIN":  2
    },
    {
        "Badge":  "1678",
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  1872,
        "COUT":  1,
        "Name":  "Zakir Ullah",
        "Percent":  52,
        "CIN":  21
    },
    {
        "Badge":  "1680",
        "PresentDays":  12,
        "WeekendCIN":  6,
        "UID":  1874,
        "COUT":  16,
        "Name":  "Muhammadaimin",
        "Percent":  52,
        "CIN":  20
    },
    {
        "Badge":  "1681",
        "PresentDays":  21,
        "WeekendCIN":  7,
        "UID":  1875,
        "COUT":  20,
        "Name":  "Zubair",
        "Percent":  91,
        "CIN":  43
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
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  1882,
        "COUT":  6,
        "Name":  "Daniyal",
        "Percent":  52,
        "CIN":  12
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
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  1885,
        "COUT":  0,
        "Name":  "Drmuhammadshoaib",
        "Percent":  22,
        "CIN":  5
    },
    {
        "Badge":  "1692",
        "PresentDays":  21,
        "WeekendCIN":  7,
        "UID":  1905,
        "COUT":  19,
        "Name":  "Munirmuhammadkhan",
        "Percent":  91,
        "CIN":  29
    },
    {
        "Badge":  "1694",
        "PresentDays":  17,
        "WeekendCIN":  0,
        "UID":  1907,
        "COUT":  14,
        "Name":  "Hamzakhan",
        "Percent":  74,
        "CIN":  17
    },
    {
        "Badge":  "1695",
        "PresentDays":  11,
        "WeekendCIN":  3,
        "UID":  1908,
        "COUT":  16,
        "Name":  "Arshad",
        "Percent":  48,
        "CIN":  14
    },
    {
        "Badge":  "1696",
        "PresentDays":  21,
        "WeekendCIN":  4,
        "UID":  1909,
        "COUT":  19,
        "Name":  "Shahfahadullah",
        "Percent":  91,
        "CIN":  28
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
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  1918,
        "COUT":  0,
        "Name":  "Drfazalahad",
        "Percent":  13,
        "CIN":  4
    },
    {
        "Badge":  "1706",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  1919,
        "COUT":  1,
        "Name":  "Drzakaullahkhattak",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1708",
        "PresentDays":  15,
        "WeekendCIN":  2,
        "UID":  1921,
        "COUT":  17,
        "Name":  "Muhammadanas",
        "Percent":  65,
        "CIN":  18
    },
    {
        "Badge":  "1709",
        "PresentDays":  22,
        "WeekendCIN":  6,
        "UID":  1922,
        "COUT":  24,
        "Name":  "Muhammadusman",
        "Percent":  96,
        "CIN":  34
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
        "PresentDays":  20,
        "WeekendCIN":  3,
        "UID":  1924,
        "COUT":  24,
        "Name":  "Hazratusman",
        "Percent":  87,
        "CIN":  25
    },
    {
        "Badge":  "1712",
        "PresentDays":  17,
        "WeekendCIN":  5,
        "UID":  1925,
        "COUT":  18,
        "Name":  "Rabia",
        "Percent":  74,
        "CIN":  24
    },
    {
        "Badge":  "1713",
        "PresentDays":  16,
        "WeekendCIN":  2,
        "UID":  1926,
        "COUT":  8,
        "Name":  "Saba",
        "Percent":  70,
        "CIN":  24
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
        "PresentDays":  16,
        "WeekendCIN":  4,
        "UID":  1928,
        "COUT":  18,
        "Name":  "Samiullah",
        "Percent":  70,
        "CIN":  21
    },
    {
        "Badge":  "1717",
        "PresentDays":  18,
        "WeekendCIN":  0,
        "UID":  1930,
        "COUT":  19,
        "Name":  "Asmaraqiaz",
        "Percent":  78,
        "CIN":  18
    },
    {
        "Badge":  "1718",
        "PresentDays":  19,
        "WeekendCIN":  6,
        "UID":  1931,
        "COUT":  30,
        "Name":  "Mudassir Shah",
        "Percent":  83,
        "CIN":  26
    },
    {
        "Badge":  "1721",
        "PresentDays":  16,
        "WeekendCIN":  6,
        "UID":  1934,
        "COUT":  25,
        "Name":  "Fahim Ullah",
        "Percent":  70,
        "CIN":  22
    },
    {
        "Badge":  "1722",
        "PresentDays":  14,
        "WeekendCIN":  0,
        "UID":  1935,
        "COUT":  11,
        "Name":  "Ihsanullah",
        "Percent":  61,
        "CIN":  15
    },
    {
        "Badge":  "1723",
        "PresentDays":  18,
        "WeekendCIN":  7,
        "UID":  2068,
        "COUT":  21,
        "Name":  "Hassankhan",
        "Percent":  78,
        "CIN":  27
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
        "PresentDays":  13,
        "WeekendCIN":  7,
        "UID":  2115,
        "COUT":  18,
        "Name":  "Farman",
        "Percent":  57,
        "CIN":  23
    },
    {
        "Badge":  "1730",
        "PresentDays":  6,
        "WeekendCIN":  0,
        "UID":  2158,
        "COUT":  2,
        "Name":  "Drqaiser",
        "Percent":  26,
        "CIN":  6
    },
    {
        "Badge":  "1731",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2159,
        "COUT":  0,
        "Name":  "Saminazaman",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "1732",
        "PresentDays":  12,
        "WeekendCIN":  6,
        "UID":  2161,
        "COUT":  17,
        "Name":  "Anila",
        "Percent":  52,
        "CIN":  18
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  2207,
        "COUT":  3,
        "Name":  "Jawad",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "1735",
        "PresentDays":  19,
        "WeekendCIN":  7,
        "UID":  2236,
        "COUT":  17,
        "Name":  "Farhan",
        "Percent":  83,
        "CIN":  26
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
        "PresentDays":  16,
        "WeekendCIN":  5,
        "UID":  2244,
        "COUT":  23,
        "Name":  "Rehana",
        "Percent":  70,
        "CIN":  23
    },
    {
        "Badge":  "1742",
        "PresentDays":  1,
        "WeekendCIN":  0,
        "UID":  2248,
        "COUT":  0,
        "Name":  "Adil",
        "Percent":  4,
        "CIN":  1
    },
    {
        "Badge":  "1743",
        "PresentDays":  17,
        "WeekendCIN":  6,
        "UID":  2250,
        "COUT":  10,
        "Name":  "Sherrehman",
        "Percent":  74,
        "CIN":  24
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
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  2253,
        "COUT":  0,
        "Name":  "Anila",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "1747",
        "PresentDays":  0,
        "WeekendCIN":  0,
        "UID":  2254,
        "COUT":  0,
        "Name":  "Ansarahmed",
        "Percent":  0,
        "CIN":  0
    },
    {
        "Badge":  "1748",
        "PresentDays":  10,
        "WeekendCIN":  0,
        "UID":  2255,
        "COUT":  4,
        "Name":  "Rahmanullah",
        "Percent":  43,
        "CIN":  11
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
        "PresentDays":  5,
        "WeekendCIN":  0,
        "UID":  2269,
        "COUT":  0,
        "Name":  "Musawera",
        "Percent":  22,
        "CIN":  5
    },
    {
        "Badge":  "1753",
        "PresentDays":  8,
        "WeekendCIN":  1,
        "UID":  2270,
        "COUT":  0,
        "Name":  "Shahzeb",
        "Percent":  35,
        "CIN":  9
    },
    {
        "Badge":  "1754",
        "PresentDays":  3,
        "WeekendCIN":  0,
        "UID":  2272,
        "COUT":  2,
        "Name":  "Muhammadyaqoob",
        "Percent":  13,
        "CIN":  3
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
        "PresentDays":  4,
        "WeekendCIN":  0,
        "UID":  2372,
        "COUT":  1,
        "Name":  "Draamirkhan",
        "Percent":  17,
        "CIN":  6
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
        "PresentDays":  21,
        "WeekendCIN":  3,
        "UID":  1936,
        "COUT":  17,
        "Name":  "Abdullah",
        "Percent":  91,
        "CIN":  27
    },
    {
        "Badge":  "2001",
        "PresentDays":  12,
        "WeekendCIN":  8,
        "UID":  2378,
        "COUT":  17,
        "Name":  "kalsoom",
        "Percent":  52,
        "CIN":  20
    },
    {
        "Badge":  "2002",
        "PresentDays":  16,
        "WeekendCIN":  8,
        "UID":  2379,
        "COUT":  19,
        "Name":  "sadaf",
        "Percent":  70,
        "CIN":  25
    },
    {
        "Badge":  "2003",
        "PresentDays":  14,
        "WeekendCIN":  9,
        "UID":  2380,
        "COUT":  21,
        "Name":  "shereema",
        "Percent":  61,
        "CIN":  25
    },
    {
        "Badge":  "2004",
        "PresentDays":  5,
        "WeekendCIN":  2,
        "UID":  2381,
        "COUT":  15,
        "Name":  "asmaghani",
        "Percent":  22,
        "CIN":  7
    },
    {
        "Badge":  "2005",
        "PresentDays":  5,
        "WeekendCIN":  5,
        "UID":  2382,
        "COUT":  17,
        "Name":  "uroosafarman",
        "Percent":  22,
        "CIN":  11
    },
    {
        "Badge":  "2006",
        "PresentDays":  12,
        "WeekendCIN":  5,
        "UID":  2383,
        "COUT":  18,
        "Name":  "shakilashahzad",
        "Percent":  52,
        "CIN":  18
    },
    {
        "Badge":  "2007",
        "PresentDays":  23,
        "WeekendCIN":  8,
        "UID":  2384,
        "COUT":  29,
        "Name":  "rahilaakram",
        "Percent":  100,
        "CIN":  32
    },
    {
        "Badge":  "2008",
        "PresentDays":  21,
        "WeekendCIN":  8,
        "UID":  2385,
        "COUT":  28,
        "Name":  "rahilaafzal",
        "Percent":  91,
        "CIN":  30
    },
    {
        "Badge":  "2009",
        "PresentDays":  18,
        "WeekendCIN":  8,
        "UID":  2386,
        "COUT":  30,
        "Name":  "uzrasultan",
        "Percent":  78,
        "CIN":  27
    },
    {
        "Badge":  "2010",
        "PresentDays":  18,
        "WeekendCIN":  8,
        "UID":  2387,
        "COUT":  30,
        "Name":  "zeeshan akhtar",
        "Percent":  78,
        "CIN":  27
    },
    {
        "Badge":  "2011",
        "PresentDays":  14,
        "WeekendCIN":  11,
        "UID":  2388,
        "COUT":  15,
        "Name":  "khadijamushtaq",
        "Percent":  61,
        "CIN":  31
    },
    {
        "Badge":  "2012",
        "PresentDays":  18,
        "WeekendCIN":  11,
        "UID":  2389,
        "COUT":  23,
        "Name":  "naziaparveen",
        "Percent":  78,
        "CIN":  32
    },
    {
        "Badge":  "2013",
        "PresentDays":  18,
        "WeekendCIN":  12,
        "UID":  2390,
        "COUT":  16,
        "Name":  "kulsumparveen",
        "Percent":  78,
        "CIN":  37
    },
    {
        "Badge":  "2014",
        "PresentDays":  11,
        "WeekendCIN":  4,
        "UID":  2391,
        "COUT":  19,
        "Name":  "husnaazim",
        "Percent":  48,
        "CIN":  18
    },
    {
        "Badge":  "2015",
        "PresentDays":  18,
        "WeekendCIN":  8,
        "UID":  2392,
        "COUT":  24,
        "Name":  "hadiqadawood",
        "Percent":  78,
        "CIN":  27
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
        "PresentDays":  15,
        "WeekendCIN":  0,
        "UID":  2394,
        "COUT":  2,
        "Name":  "navidafzal",
        "Percent":  65,
        "CIN":  15
    },
    {
        "Badge":  "2018",
        "PresentDays":  12,
        "WeekendCIN":  0,
        "UID":  2395,
        "COUT":  2,
        "Name":  "muhammad akram",
        "Percent":  52,
        "CIN":  12
    },
    {
        "Badge":  "2019",
        "PresentDays":  9,
        "WeekendCIN":  3,
        "UID":  2396,
        "COUT":  21,
        "Name":  "maryam",
        "Percent":  39,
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
        "COUT":  2,
        "Name":  "Drasifimran",
        "Percent":  30,
        "CIN":  8
    },
    {
        "Badge":  "3009",
        "PresentDays":  17,
        "WeekendCIN":  4,
        "UID":  1556,
        "COUT":  10,
        "Name":  "Hajishamniaz",
        "Percent":  74,
        "CIN":  25
    },
    {
        "Badge":  "3139",
        "PresentDays":  2,
        "WeekendCIN":  0,
        "UID":  1649,
        "COUT":  0,
        "Name":  "Naheed",
        "Percent":  9,
        "CIN":  2
    },
    {
        "Badge":  "3420",
        "PresentDays":  10,
        "WeekendCIN":  6,
        "UID":  1653,
        "COUT":  21,
        "Name":  "Samina",
        "Percent":  43,
        "CIN":  16
    },
    {
        "Badge":  "3421",
        "PresentDays":  15,
        "WeekendCIN":  3,
        "UID":  1654,
        "COUT":  4,
        "Name":  "Jawahir",
        "Percent":  65,
        "CIN":  18
    },
    {
        "Badge":  "3818",
        "PresentDays":  12,
        "WeekendCIN":  4,
        "UID":  1719,
        "COUT":  15,
        "Name":  "Farah deeba",
        "Percent":  52,
        "CIN":  17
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
