// Tool registry. To add a tool: make a folder in /tools/, then add one entry here.
// "folder" must match the folder name; the home page links to tools/<folder>/index.htm
window.TOOLS = [
  {
    folder: "cds-fetcher",
    name: "CDS fetcher",
    description: "Paste gene symbols, fetch the MANE Select coding sequences from NCBI, pick the ones you want and download them as FASTA in a .zip."
  },
  {
    folder: "word-counter",
    name: "Word counter",
    description: "Count words, characters, sentences and estimated reading time as you type."
  },
  {
    folder: "base64",
    name: "Base64 encoder / decoder",
    description: "Convert text to Base64 and back, with full Unicode support."
  }
];
