const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

/**
 * Load an HTML file and return a JSDOM document
 * @param {string} filePath - Path to HTML file relative to project root
 * @returns {Document} - JSDOM document object
 */
function loadHTMLFile(filePath) {
  const fullPath = path.join(__dirname, '../../', filePath);
  
  if (!fs.existsSync(fullPath)) {
    throw new Error(`HTML file not found: ${fullPath}`);
  }
  
  const html = fs.readFileSync(fullPath, 'utf-8');
  const dom = new JSDOM(html);
  return dom.window.document;
}

/**
 * Check if a file exists
 * @param {string} filePath - Path to file relative to project root
 * @returns {boolean}
 */
function fileExists(filePath) {
  // Handle absolute URLs
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return true;
  }
  
  // Handle anchor links
  if (filePath.startsWith('#')) {
    return true;
  }
  
  const fullPath = path.join(__dirname, '../../', filePath);
  return fs.existsSync(fullPath);
}

/**
 * Get all HTML files in the project
 * @returns {string[]} - Array of HTML file paths
 */
function getAllHTMLFiles() {
  const projectRoot = path.join(__dirname, '../../');
  const files = fs.readdirSync(projectRoot);
  return files.filter(file => file.endsWith('.html'));
}

module.exports = {
  loadHTMLFile,
  fileExists,
  getAllHTMLFiles
};
