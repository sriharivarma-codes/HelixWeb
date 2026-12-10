// Tool registry. To add a tool: make a folder in /tools/, then add one entry here.
//   folder      (required) folder name inside /tools/
//   name        (required) display name
//   description (required) one or two sentences
//   well        (optional) pin the tool to a well on the plate, e.g. "C7". Default: next free well (A1, A2 ...)
//   dye         (optional) well colour: "dapi" | "fitc" | "tritc" | "cy5" | "cy3". Default: cycles through them
window.TOOLS = [
  {
    folder: "cds-fetcher",
    name: "CDS fetcher",
    description: "Paste gene symbols, fetch the MANE Select coding sequences from NCBI, pick the ones you want and download them as FASTA in a .zip.",
    dye: "dapi"
  },
    {
    folder: "primer-visualizer",
    name: "Primer visualizer",
    description: "Paste a template and primer pairs to see where each primer binds, the predicted PCR products, a virtual gel and an aligned sequence view.",
    dye: "cy5"
  },
  {
    folder: "word-counter",
    name: "Word counter",
    description: "Count words, characters, sentences and estimated reading time as you type.",
    dye: "fitc"
  },
  {
    folder: "base64",
    name: "Base64 encoder / decoder",
    description: "Convert text to Base64 and back, with full Unicode support.",
    dye: "tritc"
  }
];
