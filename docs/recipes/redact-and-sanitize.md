# Redact and sanitize a PDF before sharing

Covering text with a drawing is not always a safe redaction. The underlying text can remain
searchable or recoverable. Use purpose-built tools and verify the result.

## Redact visible text

1. Work on a copy of the original.
2. Open [Redact PDF](https://1pdf.best/redact-pdf).
3. Enter the text that must be removed.
4. Run the redaction.
5. Download the result.
6. Search for the removed terms and try to select or copy the redacted area.

## Remove hidden document content

After redaction:

1. run [Remove Metadata](https://1pdf.best/remove-metadata) to clear common document properties;
2. run [Sanitize PDF](https://1pdf.best/sanitize-pdf) to remove embedded files, JavaScript, and
   automatic actions;
3. consider [Rasterize PDF](https://1pdf.best/rasterize-pdf) when the recipient needs a flattened,
   image-based copy and the loss of selectable text is acceptable.

## Verification checklist

- Search for every sensitive name, number, email address, and identifier.
- Check comments, annotations, bookmarks, form fields, and attachments.
- Inspect metadata with [View Metadata](https://1pdf.best/view-metadata).
- Open the result in a second PDF viewer.
- Have another authorized person review high-risk redactions.

## Privacy

These document operations run locally in the browser. Your organization’s review and retention
rules still apply.

