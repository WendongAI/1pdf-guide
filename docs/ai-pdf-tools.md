# AI PDF tools

1PDF provides four focused AI workflows. They share the same privacy boundary: the original PDF
stays in the browser, readable text is extracted locally, and only extracted text plus the
instruction is sent after the user starts the task.

## Choose one workflow

| Need | Tool | Output |
| --- | --- | --- |
| Understand a long document quickly | [AI Summarize](https://1pdf.best/ai-summarize) | Overview, key points, risks, and next steps |
| Ask focused questions | [AI Chat with PDF](https://1pdf.best/ai-chat-with-pdf) | Document-grounded answers and follow-ups |
| Capture known fields | [AI Extract Info](https://1pdf.best/ai-extract-info) | Structured values for requested fields |
| Read the text in another language | [AI Translate PDF](https://1pdf.best/ai-translate-pdf) | Translated text with page markers |

## Before you start

- Use a text-based PDF or run [OCR PDF](https://1pdf.best/ocr-pdf) on a scan first.
- Remove pages that are irrelevant to the task.
- Do not submit highly sensitive text unless your policy permits third-party AI processing.
- Ask one concrete question or request one clearly defined result.
- Verify names, numbers, dates, obligations, and quotations against the original.

## Better prompts

Specific instructions produce more useful results:

- “List the termination notice period, renewal date, and governing law.”
- “Summarize the decision, evidence, risks, and assigned next steps.”
- “Extract invoice number, invoice date, due date, currency, subtotal, tax, and total.”
- “Translate into Spanish and preserve headings, numbered lists, and page markers.”

Avoid vague requests such as “tell me everything.” A focused task is easier to verify.

## Limits

AI output can omit context, misread extracted text, or generate an unsupported statement. Tables,
multi-column layouts, handwriting, and image-only pages can reduce extraction quality. The result
is an aid for review, not a certified interpretation of the document.

For an end-to-end example, see [Summarize a long PDF](recipes/summarize-a-pdf.md).

