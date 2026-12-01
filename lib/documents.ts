export interface DocumentEntry {
  title: string;
  file: string;
  fileSizeLabel: string;
}

export const annualReports: DocumentEntry[] = [
  {
    title: "Annual Report 2025–26",
    file: "/documents/annual-report-2025-26.pdf",
    fileSizeLabel: "1.6 MB",
  },
];

export const statutoryDocuments: DocumentEntry[] = [
  {
    title: "12A Certificate",
    file: "/documents/12a-certificate.pdf",
    fileSizeLabel: "55 KB",
  },
  {
    title: "80G Certificate",
    file: "/documents/80g-certificate.pdf",
    fileSizeLabel: "54 KB",
  },
  // Hidden for now.
  // {
  //   title: "NGO Darpan Registration Certificate",
  //   file: "/documents/darpan-registration-certificate.pdf",
  //   fileSizeLabel: "30.5 MB",
  // },
];
