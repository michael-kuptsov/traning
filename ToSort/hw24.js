import { writeFile } from "node:fs/promises";
const fridge = [
    {name: 'Bread', count: 2},
    {name: 'Milk', count: 1},
    {name: 'Eggs', count: 12},
    {name: 'Butter', count: 7},
    {name: 'Cheese', count: 4},
    {name: 'Yogurt', count: 3}

];

const csvRows = fridge.map((item) => `${item.name},${item.count}`)
console.log(csvRows)

const csvBody = csvRows.join('\n')
console.log(csvBody)
const csvData = `Name,Count\n${csvBody}`
console.log(csvData)

async function saveFridge(file, data){
    await writeFile(file, data);
    console.log('File Saved')
}
// saveFridge();
const userInput = "  QUIT  ";

const stopWords = ["exit", "quit", "выход"];

const shouldExit = stopWords.includes(userInput.trim().toLowerCase())
if (shouldExit) {
    console.log("Exiting...");
}else{
    console.log("Continuing...");
}
