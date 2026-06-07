declare module "pdfjs-dist/build/pdf.worker.entry" {
  const worker: string;
  export default worker;
}

declare module "pdfjs-dist/build/pdf" {
  export * from "pdfjs-dist";
}
