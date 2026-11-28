import legalDocumentsJson from '@/lib/data/legal-documents.json';

export type LegalPageKind = 'privacy' | 'offer';
export type LegalCity = 'almaty' | 'astana';

export const legalDocuments: Record<LegalCity, Record<LegalPageKind, string>> = legalDocumentsJson;

export function getLegalContent(city: LegalCity, kind: LegalPageKind): string {
  return legalDocuments[city][kind].trim();
}
