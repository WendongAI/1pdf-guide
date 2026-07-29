# How 1PDF handles files

The privacy boundary depends on the workflow. This guide separates local browser processing from
opt-in AI processing so users can make an informed choice.

## Local browser tools

For merge, split, organize, edit, conversion, OCR, signing, comparison, and other local tools:

1. the user selects a file from the device;
2. the browser reads and processes that file locally;
3. the browser creates the result;
4. the result is downloaded to the device.

The original document is not uploaded for the document-processing operation.

Examples:

- [Merge PDF](https://1pdf.best/merge-pdf)
- [Compress PDF](https://1pdf.best/compress-pdf)
- [OCR PDF](https://1pdf.best/ocr-pdf)
- [Sign PDF](https://1pdf.best/sign-pdf)
- [Compare PDFs](https://1pdf.best/compare-pdfs)

## AI PDF tools

AI workflows have a different and explicit data flow:

1. the original PDF remains in the browser;
2. readable text is extracted locally;
3. the user reviews the notice and starts the AI task;
4. extracted text, the instruction, and limited recent chat context are sent to a third-party AI
   service;
5. the generated result is returned to the browser.

The original PDF file itself is not sent as the AI request. However, extracted text can still
contain confidential or personal information. Treat it with the same care as the source document.

Examples:

- [AI Summarize](https://1pdf.best/ai-summarize)
- [AI Chat with PDF](https://1pdf.best/ai-chat-with-pdf)
- [AI Extract Info](https://1pdf.best/ai-extract-info)
- [AI Translate PDF](https://1pdf.best/ai-translate-pdf)

## What “local” does not mean

Local document processing does not mean a website makes no network requests at all. The page,
scripts, fonts, analytics, authentication, advertising, billing, or updates may still involve
network services. The claim applies to the original document-processing path of the local tools.

## Sensitive documents

Before processing a confidential document:

- confirm that the selected workflow is local or AI-assisted;
- remove unnecessary pages and metadata;
- use realistic sample data when testing;
- avoid AI workflows when extracted text must not leave the device;
- follow your organization’s policy and applicable law;
- verify the result before distribution.

Useful preparation tools include [Remove Metadata](https://1pdf.best/remove-metadata),
[Sanitize PDF](https://1pdf.best/sanitize-pdf), and
[Redact PDF](https://1pdf.best/redact-pdf).

## Scanned PDFs

A scanned PDF can contain only images. Text extraction and AI tools may return little or no
content until OCR creates a searchable text layer. Run [OCR PDF](https://1pdf.best/ocr-pdf), then
verify the recognized text before continuing.

## Reporting an inaccurate privacy statement

Privacy documentation should match observable product behavior. If a page, recipe, or catalog
entry is inaccurate, open a documentation issue without attaching a private document. Security
concerns should follow [SECURITY.md](../SECURITY.md).

