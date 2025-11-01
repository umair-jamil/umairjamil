/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL,
    generateRobotsTxt: true, // generates robots.txt too
    sitemapSize: 7000, // optional
}
