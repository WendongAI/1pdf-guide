# Contributing to 1PDF Guide

Thank you for helping make practical PDF knowledge easier to find and verify.

## What belongs here

This repository accepts contributions to its public documentation and metadata:

- corrections to steps, links, terminology, or privacy descriptions;
- new task-oriented recipes;
- clearer examples and accessibility improvements;
- translations of existing material;
- updates to the public tool catalog;
- suggestions for documentation that does not exist yet.

The hosted 1PDF application source code is not part of this repository. Pull requests that claim
to modify the application, contain copied application code, expose credentials, or include private
documents cannot be accepted.

## Before opening an issue

1. Search existing issues for the same topic.
2. Reproduce the workflow on [1PDF](https://1pdf.best).
3. Remove all personal, confidential, regulated, or copyrighted document content.
4. Include the direct tool URL, browser/device, expected result, and actual result when relevant.

Do not report security vulnerabilities in a public issue. Use the private contact route described
in [SECURITY.md](SECURITY.md).

## Writing a workflow recipe

Use the existing files in `docs/recipes/` as the pattern. A useful recipe includes:

1. the outcome and when the workflow is appropriate;
2. the required input files;
3. numbered steps with direct tool links;
4. the expected output;
5. a privacy note;
6. limitations or verification advice.

Write for a person completing the task for the first time. Prefer direct language, short
paragraphs, and concrete examples. Do not repeat marketing claims or promise perfect results.

## Accuracy rules

- Say “local browser processing” only for tools where the document processing runs in the browser.
- For AI workflows, state that the original PDF stays local while extracted text and the
  instruction are sent after explicit user action.
- Do not claim legal, medical, archival, accessibility, or compliance certification unless a
  cited authoritative source supports it.
- Link to a specific tool page rather than the homepage whenever possible.
- Use one consistent sentence style in catalog entries.

## Pull request checklist

- [ ] I changed only public documentation, metadata, assets, or validation files.
- [ ] I did not include application source code, credentials, private paths, or user documents.
- [ ] All new links are relevant and open successfully.
- [ ] The instructions match the current public interface.
- [ ] I ran `npm run check`.
- [ ] I described what changed and why.

By contributing, you agree that your contribution is licensed under the repository's
[CC BY 4.0 license](LICENSE).

