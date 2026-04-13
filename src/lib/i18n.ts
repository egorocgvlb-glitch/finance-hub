export type Language = "ru" | "en" | "ka" | "es" | "de";

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ka", label: "ქართული", flag: "🇬🇪" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
];

export const LOCALE_MAP: Record<Language, string> = {
  ru: "ru-RU",
  en: "en-US",
  ka: "ka-GE",
  es: "es-ES",
  de: "de-DE",
};

export interface Translations {
  appTitle: string;
  add: string;
  cancel: string;
  save: string;
  settings: string;

  navCalendar: string;
  navAll: string;
  navInsights: string;
  navSavings: string;

  addTransaction: string;
  expense: string;
  income: string;
  amount: string;
  description: string;
  descriptionPlaceholder: string;
  category: string;
  date: string;
  addExpense: string;
  addIncome: string;

  allTransactions: string;
  totalIncome: string;
  totalExpenses: string;
  searchPlaceholder: string;
  noTransactions: string;

  insights: string;
  incomeLabel: string;
  spentLabel: string;
  netLabel: string;
  spendingByCategory: string;
  noTransactionsMonth: string;

  savings: string;
  addFunds: string;
  withdraw: string;
  addFundsTitle: string;
  withdrawFundsTitle: string;
  progressOverview: string;
  savedSoFar: string;
  goal: string;
  remaining: string;
  completion: string;
  saveTip: (amount: string) => string;
  goalReached: string;

  monthlyBudget: string;
  noBudgetSet: string;
  spendingLimit: string;
  savingsJar: string;
  jarName: string;
  jarNamePlaceholder: string;
  goalAmount: string;
  currentAmountSaved: string;
  saveSettings: string;
  percentUsed: (pct: number) => string;
  percentSaved: (pct: number) => string;
  overBudget: (amount: string) => string;
  leftBudget: (amount: string) => string;
  toGo: (amount: string) => string;
  goalReachedShort: string;

  noExpenseData: string;

  ofAmount: (amount: string) => string;
  languageLabel: string;
  changeLanguageLabel: string;

  categories: Record<string, string>;
}

const ru: Translations = {
  appTitle: "Трекер расходов",
  add: "Добавить",
  cancel: "Отмена",
  save: "Сохранить",
  settings: "Настройки",

  navCalendar: "Календарь",
  navAll: "Все",
  navInsights: "Аналитика",
  navSavings: "Сбережения",

  addTransaction: "Добавить транзакцию",
  expense: "Расход",
  income: "Доход",
  amount: "Сумма",
  description: "Описание",
  descriptionPlaceholder: "На что потрачено?",
  category: "Категория",
  date: "Дата",
  addExpense: "Добавить расход",
  addIncome: "Добавить доход",

  allTransactions: "Все транзакции",
  totalIncome: "Общий доход",
  totalExpenses: "Общие расходы",
  searchPlaceholder: "Поиск транзакций...",
  noTransactions: "Нет транзакций",

  insights: "Аналитика",
  incomeLabel: "Доход",
  spentLabel: "Расход",
  netLabel: "Баланс",
  spendingByCategory: "Расходы по категориям",
  noTransactionsMonth: "Нет транзакций за этот месяц",

  savings: "Сбережения",
  addFunds: "Пополнить",
  withdraw: "Снять",
  addFundsTitle: "Пополнение",
  withdrawFundsTitle: "Снятие средств",
  progressOverview: "Обзор прогресса",
  savedSoFar: "Накоплено",
  goal: "Цель",
  remaining: "Осталось",
  completion: "Выполнение",
  saveTip: (amount) => `Откладывайте ${amount} в месяц, чтобы достичь цели за 12 месяцев.`,
  goalReached: "Поздравляем! Вы достигли цели по сбережениям!",

  monthlyBudget: "Месячный бюджет",
  noBudgetSet: "Бюджет не задан. Нажмите на настройки, чтобы добавить.",
  spendingLimit: "Лимит расходов",
  savingsJar: "Копилка",
  jarName: "Название копилки",
  jarNamePlaceholder: "Например: Отпуск",
  goalAmount: "Сумма цели",
  currentAmountSaved: "Текущая сумма",
  saveSettings: "Сохранить настройки",
  percentUsed: (pct) => `${pct}% использовано`,
  percentSaved: (pct) => `${pct}% накоплено`,
  overBudget: (amount) => `${amount} превышение`,
  leftBudget: (amount) => `${amount} осталось`,
  toGo: (amount) => `ещё ${amount}`,
  goalReachedShort: "Цель достигнута!",

  noExpenseData: "Нет данных о расходах",

  ofAmount: (amount) => `из ${amount}`,
  languageLabel: "Язык",
  changeLanguageLabel: "Изменить язык",

  categories: {
    Groceries: "Продукты",
    Bills: "Счета",
    "Eating Out": "Кафе",
    Entertainment: "Развлечения",
    Transport: "Транспорт",
    Health: "Здоровье",
    Shopping: "Покупки",
    Education: "Образование",
    Travel: "Путешествия",
    Other: "Прочее",
  },
};

const en: Translations = {
  appTitle: "Expense Tracker",
  add: "Add",
  cancel: "Cancel",
  save: "Save",
  settings: "Settings",

  navCalendar: "Calendar",
  navAll: "All",
  navInsights: "Insights",
  navSavings: "Savings",

  addTransaction: "Add Transaction",
  expense: "Expense",
  income: "Income",
  amount: "Amount",
  description: "Description",
  descriptionPlaceholder: "What was this for?",
  category: "Category",
  date: "Date",
  addExpense: "Add Expense",
  addIncome: "Add Income",

  allTransactions: "All Transactions",
  totalIncome: "Total Income",
  totalExpenses: "Total Expenses",
  searchPlaceholder: "Search transactions...",
  noTransactions: "No transactions yet",

  insights: "Insights",
  incomeLabel: "Income",
  spentLabel: "Spent",
  netLabel: "Net",
  spendingByCategory: "Spending by Category",
  noTransactionsMonth: "No transactions for this month",

  savings: "Savings",
  addFunds: "Add Funds",
  withdraw: "Withdraw",
  addFundsTitle: "Add Funds",
  withdrawFundsTitle: "Withdraw Funds",
  progressOverview: "Progress Overview",
  savedSoFar: "Saved so far",
  goal: "Goal",
  remaining: "Remaining",
  completion: "Completion",
  saveTip: (amount) => `Save ${amount} per month to reach your goal in 12 months.`,
  goalReached: "Congratulations! You have reached your savings goal!",

  monthlyBudget: "Monthly Budget",
  noBudgetSet: "No budget set. Tap settings to add one.",
  spendingLimit: "Spending Limit",
  savingsJar: "Savings Jar",
  jarName: "Jar Name",
  jarNamePlaceholder: "e.g. Vacation Fund",
  goalAmount: "Goal Amount",
  currentAmountSaved: "Current Amount Saved",
  saveSettings: "Save Settings",
  percentUsed: (pct) => `${pct}% used`,
  percentSaved: (pct) => `${pct}% saved`,
  overBudget: (amount) => `${amount} over`,
  leftBudget: (amount) => `${amount} left`,
  toGo: (amount) => `${amount} to go`,
  goalReachedShort: "Goal reached!",

  noExpenseData: "No expense data to display",

  ofAmount: (amount) => `of ${amount}`,
  languageLabel: "Language",
  changeLanguageLabel: "Change language",

  categories: {
    Groceries: "Groceries",
    Bills: "Bills",
    "Eating Out": "Eating Out",
    Entertainment: "Entertainment",
    Transport: "Transport",
    Health: "Health",
    Shopping: "Shopping",
    Education: "Education",
    Travel: "Travel",
    Other: "Other",
  },
};

const ka: Translations = {
  appTitle: "ხარჯების ტრეკერი",
  add: "დამატება",
  cancel: "გაუქმება",
  save: "შენახვა",
  settings: "პარამეტრები",

  navCalendar: "კალენდარი",
  navAll: "ყველა",
  navInsights: "ანალიზი",
  navSavings: "დანაზოგი",

  addTransaction: "ტრანზაქციის დამატება",
  expense: "ხარჯი",
  income: "შემოსავალი",
  amount: "თანხა",
  description: "აღწერა",
  descriptionPlaceholder: "რისთვის გახარჯე?",
  category: "კატეგორია",
  date: "თარიღი",
  addExpense: "ხარჯის დამატება",
  addIncome: "შემოსავლის დამატება",

  allTransactions: "ყველა ტრანზაქცია",
  totalIncome: "სულ შემოსავალი",
  totalExpenses: "სულ ხარჯები",
  searchPlaceholder: "ტრანზაქციების ძიება...",
  noTransactions: "ტრანზაქციები არ არის",

  insights: "ანალიზი",
  incomeLabel: "შემოსავალი",
  spentLabel: "დახარჯული",
  netLabel: "სულ",
  spendingByCategory: "ხარჯები კატეგორიების მიხედვით",
  noTransactionsMonth: "ამ თვეში ტრანზაქციები არ არის",

  savings: "დანაზოგი",
  addFunds: "შევსება",
  withdraw: "გამოტანა",
  addFundsTitle: "შევსება",
  withdrawFundsTitle: "გამოტანა",
  progressOverview: "პროგრესის მიმოხილვა",
  savedSoFar: "დაზოგილია",
  goal: "მიზანი",
  remaining: "დარჩენილი",
  completion: "დასრულება",
  saveTip: (amount) => `დაზოგეთ ${amount} თვეში, რომ მიაღწიოთ მიზანს 12 თვეში.`,
  goalReached: "გილოცავთ! თქვენ მიაღწიეთ დანაზოგის მიზანს!",

  monthlyBudget: "ყოველთვიური ბიუჯეტი",
  noBudgetSet: "ბიუჯეტი დადგენილი არ არის. პარამეტრებში დაამატეთ.",
  spendingLimit: "ხარჯის ლიმიტი",
  savingsJar: "დანაზოგის ქილა",
  jarName: "ქილის სახელი",
  jarNamePlaceholder: "მაგ. შვებულება",
  goalAmount: "მიზნის თანხა",
  currentAmountSaved: "ამჟამად დაზოგილი",
  saveSettings: "პარამეტრების შენახვა",
  percentUsed: (pct) => `${pct}% გამოყენებული`,
  percentSaved: (pct) => `${pct}% დაზოგილი`,
  overBudget: (amount) => `${amount} გადამეტება`,
  leftBudget: (amount) => `${amount} დარჩა`,
  toGo: (amount) => `${amount} დარჩა`,
  goalReachedShort: "მიზანი მიღწეულია!",

  noExpenseData: "ხარჯების მონაცემები არ არის",

  ofAmount: (amount) => `${amount}-დან`,
  languageLabel: "ენა",
  changeLanguageLabel: "ენის შეცვლა",

  categories: {
    Groceries: "პროდუქტები",
    Bills: "გადასახადები",
    "Eating Out": "კაფე",
    Entertainment: "გართობა",
    Transport: "ტრანსპორტი",
    Health: "ჯანმრთელობა",
    Shopping: "შოპინგი",
    Education: "განათლება",
    Travel: "მოგზაურობა",
    Other: "სხვა",
  },
};

const es: Translations = {
  appTitle: "Control de gastos",
  add: "Agregar",
  cancel: "Cancelar",
  save: "Guardar",
  settings: "Ajustes",

  navCalendar: "Calendario",
  navAll: "Todo",
  navInsights: "Análisis",
  navSavings: "Ahorros",

  addTransaction: "Agregar transacción",
  expense: "Gasto",
  income: "Ingreso",
  amount: "Monto",
  description: "Descripción",
  descriptionPlaceholder: "¿Para qué fue esto?",
  category: "Categoría",
  date: "Fecha",
  addExpense: "Agregar gasto",
  addIncome: "Agregar ingreso",

  allTransactions: "Todas las transacciones",
  totalIncome: "Ingresos totales",
  totalExpenses: "Gastos totales",
  searchPlaceholder: "Buscar transacciones...",
  noTransactions: "Sin transacciones",

  insights: "Análisis",
  incomeLabel: "Ingresos",
  spentLabel: "Gastado",
  netLabel: "Neto",
  spendingByCategory: "Gastos por categoría",
  noTransactionsMonth: "Sin transacciones este mes",

  savings: "Ahorros",
  addFunds: "Agregar fondos",
  withdraw: "Retirar",
  addFundsTitle: "Agregar fondos",
  withdrawFundsTitle: "Retirar fondos",
  progressOverview: "Resumen de progreso",
  savedSoFar: "Ahorrado hasta ahora",
  goal: "Meta",
  remaining: "Restante",
  completion: "Completado",
  saveTip: (amount) => `Ahorra ${amount} por mes para alcanzar tu meta en 12 meses.`,
  goalReached: "¡Felicidades! ¡Has alcanzado tu meta de ahorro!",

  monthlyBudget: "Presupuesto mensual",
  noBudgetSet: "Sin presupuesto. Toca ajustes para agregar uno.",
  spendingLimit: "Límite de gastos",
  savingsJar: "Alcancía",
  jarName: "Nombre de la alcancía",
  jarNamePlaceholder: "Ej. Fondo de vacaciones",
  goalAmount: "Monto de la meta",
  currentAmountSaved: "Monto actualmente ahorrado",
  saveSettings: "Guardar ajustes",
  percentUsed: (pct) => `${pct}% usado`,
  percentSaved: (pct) => `${pct}% ahorrado`,
  overBudget: (amount) => `${amount} excedido`,
  leftBudget: (amount) => `${amount} restante`,
  toGo: (amount) => `${amount} para llegar`,
  goalReachedShort: "¡Meta alcanzada!",

  noExpenseData: "Sin datos de gastos",

  ofAmount: (amount) => `de ${amount}`,
  languageLabel: "Idioma",
  changeLanguageLabel: "Cambiar idioma",

  categories: {
    Groceries: "Abarrotes",
    Bills: "Facturas",
    "Eating Out": "Restaurantes",
    Entertainment: "Entretenimiento",
    Transport: "Transporte",
    Health: "Salud",
    Shopping: "Compras",
    Education: "Educación",
    Travel: "Viajes",
    Other: "Otro",
  },
};

const de: Translations = {
  appTitle: "Ausgaben-Tracker",
  add: "Hinzufügen",
  cancel: "Abbrechen",
  save: "Speichern",
  settings: "Einstellungen",

  navCalendar: "Kalender",
  navAll: "Alle",
  navInsights: "Analyse",
  navSavings: "Ersparnisse",

  addTransaction: "Transaktion hinzufügen",
  expense: "Ausgabe",
  income: "Einnahme",
  amount: "Betrag",
  description: "Beschreibung",
  descriptionPlaceholder: "Wofür war das?",
  category: "Kategorie",
  date: "Datum",
  addExpense: "Ausgabe hinzufügen",
  addIncome: "Einnahme hinzufügen",

  allTransactions: "Alle Transaktionen",
  totalIncome: "Gesamteinnahmen",
  totalExpenses: "Gesamtausgaben",
  searchPlaceholder: "Transaktionen suchen...",
  noTransactions: "Keine Transaktionen",

  insights: "Analyse",
  incomeLabel: "Einnahmen",
  spentLabel: "Ausgegeben",
  netLabel: "Netto",
  spendingByCategory: "Ausgaben nach Kategorie",
  noTransactionsMonth: "Keine Transaktionen diesen Monat",

  savings: "Ersparnisse",
  addFunds: "Einzahlen",
  withdraw: "Auszahlen",
  addFundsTitle: "Einzahlen",
  withdrawFundsTitle: "Auszahlen",
  progressOverview: "Fortschrittsübersicht",
  savedSoFar: "Bisher gespart",
  goal: "Ziel",
  remaining: "Verbleibend",
  completion: "Fortschritt",
  saveTip: (amount) => `Spare ${amount} pro Monat, um dein Ziel in 12 Monaten zu erreichen.`,
  goalReached: "Glückwunsch! Du hast dein Sparziel erreicht!",

  monthlyBudget: "Monatsbudget",
  noBudgetSet: "Kein Budget gesetzt. Tippe auf Einstellungen.",
  spendingLimit: "Ausgabenlimit",
  savingsJar: "Spardose",
  jarName: "Name der Spardose",
  jarNamePlaceholder: "z.B. Urlaubsfonds",
  goalAmount: "Zielbetrag",
  currentAmountSaved: "Aktuell gespartes",
  saveSettings: "Einstellungen speichern",
  percentUsed: (pct) => `${pct}% verwendet`,
  percentSaved: (pct) => `${pct}% gespart`,
  overBudget: (amount) => `${amount} überschritten`,
  leftBudget: (amount) => `${amount} übrig`,
  toGo: (amount) => `noch ${amount}`,
  goalReachedShort: "Ziel erreicht!",

  noExpenseData: "Keine Ausgabendaten",

  ofAmount: (amount) => `von ${amount}`,
  languageLabel: "Sprache",
  changeLanguageLabel: "Sprache ändern",

  categories: {
    Groceries: "Lebensmittel",
    Bills: "Rechnungen",
    "Eating Out": "Restaurant",
    Entertainment: "Unterhaltung",
    Transport: "Transport",
    Health: "Gesundheit",
    Shopping: "Einkaufen",
    Education: "Bildung",
    Travel: "Reisen",
    Other: "Sonstiges",
  },
};

export const TRANSLATIONS: Record<Language, Translations> = { ru, en, ka, es, de };

const STORAGE_KEY = "expense_tracker_language";

export function getStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored in TRANSLATIONS) return stored as Language;
  } catch {}
  return "ru";
}

export function storeLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
}
