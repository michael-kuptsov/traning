function copyWeatherResults(result) {
  const copy = result.map((item) => ({ ...item }));

  return copy;
}

const results = [
  { city: "Бат-Ям", temperature: 24 },
  { city: "Бухарест", temperature: 15 },
  { city: "Проверка ошибки", error: "Некорректные координаты" },
];

const saved = copyWeatherResults(results);

saved[0].temperature = 5;
saved.push({ city: "Хайфа", temperature: 22 });


const original = [
    {
        city: "Бат-Ям",
        details: {
            temperature: 24,
            windSpeed: 12
        }
    }
];


function copyWeatherWithDetails(result) {
    const saved = result.map((item) =>{
        if(item.details){
            let copy = {...item};
            let detailsCopy = {...item.details};
            copy.details = detailsCopy;
            return copy;
        }
        return {...item};
    });
    return saved;
};



const draft = copyWeatherWithDetails(original);

draft[0].city = "Черновик";
draft[0].details.temperature = 5;

console.log(original[0].city);                // "Бат-Ям"
console.log(original[0].details.temperature); // 24
console.log(draft[0].details.windSpeed);      // 12
// const draft = copyWeatherWithDetails(original);
draft[0].details.temperature = 5;

console.log(original[0].details.temperature); // 24
console.log(draft[0].details.temperature);    // 5
