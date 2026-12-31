# Import Duty demo

A tiny Node.js program that shows [Import Duty](https://github.com/Deva-cpp/import-duty) at work on a pull request.

**The failed check on the [open pull request](https://github.com/Deva-cpp/import-duty-demo/pulls) is on purpose.** That
pull request adds `lodahs`, a misspelling of `lodash`. The real `lodahs` was malware, and npm replaced it with an empty
placeholder. Import Duty sees the report and blocks it before anyone installs it.

The whole setup is one file: [.github/workflows/packages.yml](.github/workflows/packages.yml). It needs no key and no
account.
