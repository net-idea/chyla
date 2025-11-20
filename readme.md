# chyla.de

Personal website of Anna Chyla.

This repository contains the source code of the public website, implemented with PHP and JavaScript.  
The publicly accessible part of the site is located in the `public` directory.

## Requirements

- Git
- PHP \>= 8.0 (CLI)
- A web browser

## Clone the repository

```bash
git clone git@github.com:bassix/chyla.git
cd chyla
```

## Start a local PHP server

Change into the project directory (if not already there) and start the PHP built\-in server with `public` as the document root.

```bash
php -S localhost:8000 -t public
```

After starting the server, the site is available in your browser at:

```text
http://localhost:8000
```

## Development

- Static assets and scripts are mainly located under `public/`.
- PHP files responsible for serving the site are also located under `public` (e.g. `public/index.php`).

You can apply changes directly and verify them by reloading the page in your browser.
