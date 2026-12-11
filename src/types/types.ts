export interface SyntaxType {
  keywords: string[]
  functions: string[]
};

export const SYNTAX: SyntaxType
  = {
    keywords: [
      'SELECT',
      'FROM',
      'IN',
      'JOIN',
      'INNER',
      'OUTER',
      'WHERE',
      'AS',
      'ON',
      'BEGIN',
      'TRANSACTION',
    ],
    functions: [
      'COUNT',
      'COALESCE',
      'STUFF',
      'NULLIF',
    ],
  };
