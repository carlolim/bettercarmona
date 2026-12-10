// Addresses that vulnerability scanners probe for. The site is a static React app, so none of these
// exist; visitors to them see the bait page in place of the plain "page does not exist" one.

// Any path segment that starts with a dot: /.env.local, /.git/config, /.aws/credentials.
// /.well-known/ is left out: browsers and crawlers ask for real files there, such as traffic-advice.
const DOT_SEGMENT = /\/\.(?!well-known(?:\/|$))[^/]/i;

// Server-side scripts and dumped files: /index.php, /accounts.sql, /apr-2026.zip, /backup.tar.gz.
const BAIT_EXTENSION = /\.(?:php\d?|phtml|asp|aspx|jsp|cgi|sql|db|sqlite|zip|rar|7z|tar|gz|tgz|bak|old|backup|swp|ini|log)$/i;

// Admin panels and other software this site does not run, matched on the first path segment.
const BAIT_PREFIX = /^\/(?:wp-[^/]*|wordpress|xmlrpc|phpmyadmin|pma|cgi-bin|vendor|server-status|actuator)(?:\/|$)/i;

export function isBotBaitPath(pathname: string): boolean {
  return DOT_SEGMENT.test(pathname) || BAIT_EXTENSION.test(pathname) || BAIT_PREFIX.test(pathname);
}
